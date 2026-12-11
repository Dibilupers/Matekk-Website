// Loads the CCNA question bank from the database (GET /questions/bank) once per visit and converts it
// for the exams. If it can't be loaded, the exams fall back to the questions built into the site.
import API_URL from "../config/api";
import { convertBank } from "./ccnaBankConverter";
import { isValidQuestion } from "./ccnaExamGrading";
import { isCcnaQuestionModule } from "./ccnaQuestionModule";
import { cacheCcnaAllQuestionsBank } from "./ccnaOfflineQuestionBank";
import { getBundledCcnaAfterExhibitImage } from "./ccnaAfterExhibits";
import { getCcnaExhibitImageByBankId } from "./ccnaExhibitImages";

let cached = null; // { questions, problems }
let pending = null;
let cachedAllQuestions = null;
let pendingAllQuestions = null;

let cachedCcnpEncorQuestions = null;
let pendingCcnpEncorQuestions = null;

async function convertBankWithoutBlocking(rows) {
  const questions = [];
  const problems = [];
  const batchSize = 32;
  for (let start = 0; start < rows.length; start += batchSize) {
    const converted = convertBank(rows.slice(start, start + batchSize));
    questions.push(...converted.questions);
    problems.push(...converted.problems);
    if (start + batchSize < rows.length) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }
  return { questions, problems };
}

export function loadCcnaQuestionBank() {
  if (cached) return Promise.resolve(cached);
  pending ??= fetch(`${API_URL}/questions/bank`, { credentials: "include" })
    .then(async (response) => {
      if (!response.ok) throw new Error(`Question bank request failed (${response.status}).`);
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new TypeError("Question bank response was not a list.");
      const ccnaRows = rows
        .filter((row) => isCcnaQuestionModule(row.module))
        .map((row) => {
          if (row.afterExhibitImageUrl || !/\bexhibit\b/i.test(row.question_text ?? "")) {
            return row;
          }
          const imageUrl = getCcnaExhibitImageByBankId(row.id);
          return imageUrl ? { ...row, imageUrl } : row;
        });
      const { questions, problems } = await convertBankWithoutBlocking(ccnaRows);
      cached = { questions: questions.filter(isValidQuestion), problems, rowCount: ccnaRows.length };
      if (problems.length) console.warn(`CCNA question bank: ${problems.length} question(s) could not be converted and were skipped.`, problems);
      return cached;
    })
    .finally(() => { pending = null; });
  return pending;
}

export function loadCcnpEncorQuestionBank() {
  if (cachedCcnpEncorQuestions) return Promise.resolve(cachedCcnpEncorQuestions);
  pendingCcnpEncorQuestions ??= fetch(`${API_URL}/questions/bank`, { credentials: "include" })
    .then(async (response) => {
      if (!response.ok) throw new Error(`ENCOR question bank request failed (${response.status}).`);
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new TypeError("ENCOR question bank response was not a list.");
      const encorRows = rows.filter((row) =>
        String(row.module ?? "").trim().toLocaleLowerCase() === "ccnp encor",
      );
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
          missingExhibit = converted.questions.length > 0;
          problem = converted.problems[0];
        }

        let question = converted.questions[0];
        if (question && isValidQuestion(question)) {
          question.bankId = row.id;
          if (missingExhibit || problem?.problem === "referenced exhibit has no available text or image") {
            delete question.exhibitImage;
            question.allQuestionsOnly = true;
            question.missingExhibit = true;
          }
          questions.push(question);
        } else {
          const reason = problem?.problem ?? "converted question did not pass exam validation";
          problems.push({
            id: row.id,
            module: row.module,
            problem: reason,
            text: String(row.question_text ?? "").slice(0, 160),
          });
          questions.push({
            bankId: row.id,
            moduleTitle: row.module,
            topic: row.topic,
            prompt: String(row.question_text ?? "").trim(),
            explanation: String(row.explanation ?? "").trim(),
            type: "study",
            studyNote: "This source item could not be converted to a gradable question.",
            allQuestionsOnly: true,
            missingExhibit,
            incompleteReason: "The source choices or answer could not be converted into a gradable question.",
          });
        }

        if ((index + 1) % 32 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
      }
      cachedCcnpEncorQuestions = {
        questions,
        problems,
        rowCount: encorRows.length,
      };
      if (problems.length) {
        console.warn(
          `ENCOR question bank: ${problems.length} question(s) could not be converted as scored items; they are included for reference in All Questions.`,
          problems,
        );
      }
      return cachedCcnpEncorQuestions;
    })
    .finally(() => { pendingCcnpEncorQuestions = null; });
  return pendingCcnpEncorQuestions;
}

export function loadCcnaAllQuestionsBank() {
  if (cachedAllQuestions) return Promise.resolve(cachedAllQuestions);
  pendingAllQuestions ??= Promise.all([
    loadCcnaQuestionBank(),
    fetch(`${API_URL}/questions/bank/all-usable`, { credentials: "include" })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Usable question bank request failed (${response.status}).`);
        const payload = await response.json();
        if (!payload || !Array.isArray(payload.questions) || !Number.isInteger(payload.skippedCount)) {
          throw new TypeError("Usable question bank response was invalid.");
        }
        return payload;
      }),
  ])
    .then(async ([rawBank, usableBank]) => {
      const questionsById = new Map(
        usableBank.questions
          .filter((question) => isCcnaQuestionModule(question.module))
          .filter(isValidQuestion)
          .map((question) => {
            if (
              question.afterExhibit ||
              question.hideExhibitImage ||
              !/\bexhibit\b/i.test(question.prompt ?? "")
            ) {
              return [question.bankId, question];
            }
            const imageUrl = getCcnaExhibitImageByBankId(question.bankId);
            return [question.bankId, imageUrl ? { ...question, exhibitImage: imageUrl } : question];
          }),
      );
      rawBank.questions.forEach((question) => {
        if (!questionsById.has(question.bankId)) questionsById.set(question.bankId, question);
      });
      const questions = [...questionsById.values()];
      try {
        const offlineQuestions = questions.map((question) => {
          const imageUrl = getBundledCcnaAfterExhibitImage(question.bankId);
          return question.afterExhibit && imageUrl
            ? { ...question, afterExhibit: { ...question.afterExhibit, imageUrl } }
            : question;
        });
        await cacheCcnaAllQuestionsBank(offlineQuestions);
      } catch (error) {
        console.warn("Unable to save the complete CCNA question bank for offline use.", error);
      }
      cachedAllQuestions = {
        questions,
        skippedCount: Math.max(0, rawBank.rowCount - questions.length),
      };
      return cachedAllQuestions;
    })
    .finally(() => { pendingAllQuestions = null; });
  return pendingAllQuestions;
}
