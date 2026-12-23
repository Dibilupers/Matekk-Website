import API_URL from "../config/api";
import { convertBank } from "./ccnaBankConverter";
import { isValidQuestion } from "./ccnaExamGrading";

const DEFAULT_ENCOR_MODULE = "CCNP ENCOR v1.2";
const cachedQuestions = new Map();
const pendingQuestions = new Map();
const VERIFIED_ANSWER_RECOVERIES = {
  7169: { fingerprint: "d672d1a0", answer: "A,C,D" },
  7207: { fingerprint: "2d8bf6a3", answer: "C,D" },
  7266: { fingerprint: "dac735a7", answer: "C,D,E" },
};

function splitEmbeddedOptions(row) {
  if (row.choices?.trim() || typeof row.question_text !== "string") return row;
  const marker = /Options \(not separable\):/i.exec(row.question_text);
  if (!marker) return row;

  const optionText = row.question_text.slice(marker.index + marker[0].length).trim();
  const options = [];
  let start = -1;
  const stack = [];
  let quote = null;
  let escaped = false;
  const matchingOpen = { "}": "{", "]": "[" };

  for (let index = 0; index < optionText.length; index += 1) {
    const character = optionText[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }

    if (character === "'" || character === '"') {
      quote = character;
      continue;
    }
    if (character === "{" || character === "[") {
      if (stack.length === 0) start = index;
      stack.push(character);
      continue;
    }
    if (character !== "}" && character !== "]") continue;
    if (stack.pop() !== matchingOpen[character]) return row;
    if (stack.length === 0 && start >= 0) {
      options.push(optionText.slice(start, index + 1).trim());
      start = -1;
    }
  }

  if (stack.length || options.length < 2) return row;
  const choices = Object.fromEntries(
    options.map((option, index) => [String.fromCharCode(65 + index), option]),
  );
  return {
    ...row,
    question_text: row.question_text.slice(0, marker.index).trim(),
    choices: JSON.stringify(choices),
  };
}

function getRecoveryOptions(row) {
  if (typeof row.choices !== "string" || !row.choices.trim()) return null;

  try {
    const parsed = JSON.parse(row.choices);
    const entries = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === "object"
        ? Object.values(parsed)
        : [];
    const options = entries.map((entry) =>
      typeof entry === "string"
        ? entry.trim()
        : entry && typeof entry === "object" && typeof entry.text === "string"
          ? entry.text.trim()
          : "",
    );
    return options.length > 1 && options.every(Boolean) ? options : null;
  } catch {
    return null;
  }
}

function getAnswerRecoveryFingerprint(row) {
  const options = getRecoveryOptions(row);
  if (!options) return null;

  const normalize = (value) => String(value ?? "").replace(/\s+/g, " ").trim().toLowerCase();
  const signature = [normalize(row.question_text), ...options.map(normalize)].join("\n");
  let hash = 2166136261;
  for (let index = 0; index < signature.length; index += 1) {
    hash = Math.imul(hash ^ signature.charCodeAt(index), 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function applyVerifiedAnswerRecovery(row) {
  const recovery = VERIFIED_ANSWER_RECOVERIES[row.id];
  const hasExistingAnswer = row.correct_answer !== undefined &&
    row.correct_answer !== null &&
    String(row.correct_answer).trim();
  if (!recovery || hasExistingAnswer) return row;
  if (getAnswerRecoveryFingerprint(row) !== recovery.fingerprint) return row;
  return { ...row, correct_answer: recovery.answer };
}

export function loadCcnpEncorQuestionBank(module = DEFAULT_ENCOR_MODULE) {
  const encorModule = String(module ?? "").trim() || DEFAULT_ENCOR_MODULE;
  if (cachedQuestions.has(encorModule)) return Promise.resolve(cachedQuestions.get(encorModule));
  if (pendingQuestions.has(encorModule)) return pendingQuestions.get(encorModule);
  const pending = fetch(
    `${API_URL}/questions/bank?module=${encodeURIComponent(encorModule)}`,
    { credentials: "include" },
  )
    .then(async (response) => {
      if (!response.ok) throw new Error(`ENCOR question bank request failed (${response.status}).`);
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new TypeError("ENCOR question bank response was not a list.");
      const encorRows = rows.filter((row) =>
        String(row.module ?? "").trim().toLocaleLowerCase() === encorModule.toLocaleLowerCase(),
      ).map((row) => applyVerifiedAnswerRecovery(splitEmbeddedOptions(row)));
      const questions = [];
      const problems = [];
      for (let index = 0; index < encorRows.length; index += 1) {
        const row = encorRows[index];
        let missingExhibit = Boolean(row.afterExhibitNeedsCheck) &&
          !row.imageUrl &&
          !row.afterExhibitImageUrl &&
          !row.afterExhibitText;
        let converted = convertBank([row]);
        let problem = converted.problems[0];
        if (!converted.questions.length && problem?.problem === "referenced exhibit has no available text or image") {
          converted = convertBank([{ ...row, imageUrl: "missing-encor-exhibit" }]);
          missingExhibit = true;
          problem = converted.problems[0];
        }

        const question = converted.questions[0];
        if (question && isValidQuestion(question)) {
          question.bankId = row.id;
          if (row.afterExhibitText?.trim()) {
            delete question.afterExhibit;
            question.exhibit = row.afterExhibitText.trim();
            question.exhibitLabel = "Exhibit";
            question.hideExhibitImage = true;
          }
          if (missingExhibit || problem?.problem === "referenced exhibit has no available text or image") {
            delete question.exhibitImage;
            question.allQuestionsOnly = true;
            question.missingExhibit = true;
          }
          questions.push(question);
        } else {
          problems.push({
            id: row.id,
            module: row.module,
            problem: problem?.problem ?? "converted question did not pass exam validation",
            text: String(row.question_text ?? "").slice(0, 160),
          });
          questions.push({
            bankId: row.id,
            moduleTitle: row.module,
            topic: row.topic,
            prompt: String(row.question_text ?? "").trim(),
            explanation: String(row.explanation ?? "").trim(),
            recoveryOptions: getRecoveryOptions(row),
            type: "study",
            studyNote: "This source item could not be converted to a gradable question.",
            allQuestionsOnly: true,
            missingExhibit,
            incompleteReason: "The source choices or answer could not be converted into a gradable question.",
          });
        }

        if ((index + 1) % 32 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
      }

      const result = { questions, problems, rowCount: encorRows.length };
      cachedQuestions.set(encorModule, result);
      if (problems.length) {
        console.warn(
          `ENCOR question bank: ${problems.length} question(s) could not be converted as scored items; they are included for reference in All Questions.`,
          problems,
        );
      }
      return result;
    })
    .finally(() => { pendingQuestions.delete(encorModule); });
  pendingQuestions.set(encorModule, pending);
  return pending;
}
