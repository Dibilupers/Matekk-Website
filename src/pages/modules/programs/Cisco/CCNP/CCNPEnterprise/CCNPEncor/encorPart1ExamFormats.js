import { getExamRoute } from "../../../../../../../utils/examRoutes.js";
import { isValidQuestion } from "../../../../../../../utils/ccnaExamGrading.js";
import { CCNP_ENCOR_PART1_QUESTIONS } from "./encorPart1Questions.js";
import { CCNP_ENCOR_PART2_QUESTIONS } from "./encorPart2Questions.js";
import { CCNP_ENCOR_PART3_QUESTIONS } from "./encorPart3Questions.js";
import { CCNP_ENCOR_PART4_QUESTIONS } from "./encorPart4Questions.js";
import { CCNP_ENCOR_PART5_QUESTIONS } from "./encorPart5Questions.js";
import { CCNP_ENCOR_PART6_QUESTIONS } from "./encorPart6Questions.js";
import { CCNP_ENCOR_PART7_QUESTIONS } from "./encorPart7Questions.js";
import { CCNP_ENCOR_PART8_QUESTIONS } from "./encorPart8Questions.js";

const PROGRAM_KEY = "ccnp-encor";
const PROGRAM_NAME = "CCNP ENCOR";
const FORMAT_DETAILS = [
	{ key: "short", name: "Short Exam", questionCount: 50, durationSeconds: 45 * 60 },
	{ key: "medium", name: "Medium Exam", questionCount: 100, durationSeconds: 90 * 60 },
	{ key: "long", name: "Long Exam", questionCount: 150, durationSeconds: 120 * 60 },
	{ key: "all_questions", name: "All Questions Exam", durationSeconds: null },
];

// Reviewed parts join standard exams; unreviewed parts get a separate review preview.
const ADDITIONAL_QUESTION_PARTS = [
	{ partNumber: 2, questions: CCNP_ENCOR_PART2_QUESTIONS, reviewed: true },
	{ partNumber: 3, questions: CCNP_ENCOR_PART3_QUESTIONS, reviewed: true },
	{ partNumber: 4, questions: CCNP_ENCOR_PART4_QUESTIONS, reviewed: true },
	{ partNumber: 5, questions: CCNP_ENCOR_PART5_QUESTIONS, reviewed: true },
	{ partNumber: 6, questions: CCNP_ENCOR_PART6_QUESTIONS, reviewed: true },
	{ partNumber: 7, questions: CCNP_ENCOR_PART7_QUESTIONS, reviewed: true },
	{ partNumber: 8, questions: CCNP_ENCOR_PART8_QUESTIONS, reviewed: true },
];

export const CCNP_ENCOR_EXAM_FORMAT_OPTIONS = FORMAT_DETAILS.map((format) => ({ ...format }));

const REVERSED_LEFT_TO_RIGHT_PROMPT_PATTERNS = [
	/lisp components from the left onto the function they perform/,
	/methods from the left onto the actions that they are used for/,
	/solutions that comprise cisco cyber threat defense from the left onto the objectives/,
	/virtual components from the left onto their descriptions/,
	/lisp components on the left to the correct description/,
	/authentication methods from the left into the order of priority/,
	/ntp elements from the left onto the correct descriptions/,
	/rest api authentication method from the left to the description/,
	/qos mechanisms from the left onto their descriptions/,
];

function shuffle(items) {
	const shuffled = [...items];
	for (let index = shuffled.length - 1; index > 0; index -= 1) {
		const randomIndex = Math.floor(Math.random() * (index + 1));
		[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
	}
	return shuffled;
}

function getUniqueQuestions(questionBank) {
	return [...new Map(
		questionBank.map((question) => [getQuestionKey(question), question]),
	).values()];
}

function normalizeQuestionValue(value) {
	if (typeof value === "string") return value.trim().replace(/\s+/g, " ").toLowerCase();
	if (Array.isArray(value)) return value.map(normalizeQuestionValue);
	if (value && typeof value === "object") {
		return Object.fromEntries(
			Object.entries(value)
				.sort(([left], [right]) => left.localeCompare(right))
				.map(([key, entry]) => [key, normalizeQuestionValue(entry)]),
		);
	}
	return value;
}

function normalizeCharacteristicSelectionQuestion(question) {
	const prompt = typeof question?.prompt === "string"
		? question.prompt.trim().replace(/\s+/g, " ")
		: "";
	const multiMatch = prompt.match(/^select all characteristics of (.+?) that apply\.?$/i);
	const dragDropMatch = prompt.match(
		/^drag and drop the (.+?) from the left to the right\.\s*not all options are used\.?$/i,
	);
	const isLegacyBlankQuestion =
		question?.type === "drag_drop" &&
		dragDropMatch &&
		Array.isArray(question.items) &&
		question.items.length > 0 &&
		question.items.every((item, index) =>
			typeof item === "string" && item.trim().toLowerCase() === `blank ${index + 1}`,
		);
	if ((!multiMatch || question?.type !== "multi") && !isLegacyBlankQuestion) return null;

	const label = multiMatch ? multiMatch[1] : dragDropMatch[1];
	const topic = label
		.replace(/^characteristics\s+of\s+/i, "")
		.replace(/\s+characteristics$/i, "")
		.replace(/^the\s+/i, "")
		.trim();
	const options = question.type === "multi" ? question.options : question.choices;
	const selectedIndexes = question.answer;
	if (
		!topic ||
		!Array.isArray(options) ||
		options.length === 0 ||
		options.length > 9 ||
		!options.every((option) => typeof option === "string") ||
		!Array.isArray(selectedIndexes) ||
		selectedIndexes.length === 0 ||
		new Set(selectedIndexes).size !== selectedIndexes.length ||
		selectedIndexes.some((index) =>
			!Number.isInteger(index) || index < 0 || index >= options.length,
		)
	) return null;

	const normalizedQuestion = { ...question };
	delete normalizedQuestion.options;
	delete normalizedQuestion.dragDropMode;
	delete normalizedQuestion.dragDropAllowChoiceReuse;
	return {
		...normalizedQuestion,
		type: "match",
		matchStyle: "numbers",
		prompt: `Select the characteristics of ${topic} that apply.`,
		items: options,
		choices: ["Characteristics that apply"],
		answer: options.map((_, index) => selectedIndexes.includes(index) ? 0 : null),
	};
}

export function normalizeEncorNumberedLeftToRightQuestion(question) {
	const characteristicSelection = normalizeCharacteristicSelectionQuestion(question);
	if (characteristicSelection) return characteristicSelection;

	const normalizedPrompt = normalizeQuestionValue(question?.prompt ?? "");
	if (
		!["drag_drop", "match"].includes(question?.type) ||
		!/\bdrag and drop\b/.test(normalizedPrompt) ||
		!/\bleft\b/.test(normalizedPrompt) ||
		!/\bright\b/.test(normalizedPrompt) ||
		!Array.isArray(question.items) ||
		!Array.isArray(question.choices) ||
		question.items.length === 0 ||
		question.items.length > 9 ||
		question.choices.length === 0 ||
		!question.items.every((item) => typeof item === "string") ||
		question.items.some((item) => /^\s*blank(?:\s|:|$)/i.test(item)) ||
		!question.choices.every((choice) => typeof choice === "string") ||
		!Array.isArray(question.answer) ||
		question.answer.length !== question.items.length ||
		question.answer.some((answer) =>
			!Number.isInteger(answer) || answer < 0 || answer >= question.choices.length,
		)
	) return question;

	const isReversed = REVERSED_LEFT_TO_RIGHT_PROMPT_PATTERNS.some((pattern) =>
		pattern.test(normalizedPrompt),
	);
	let items = question.items;
	let choices = question.choices;
	let answer = question.answer;

	if (isReversed) {
		if (question.choices.length > 9 || new Set(question.answer).size !== question.answer.length) return question;
		items = question.choices;
		choices = question.items;
		answer = Array.from({ length: items.length }, () => null);
		question.answer.forEach((choiceIndex, itemIndex) => {
			answer[choiceIndex] = itemIndex;
		});
	}

	const normalizedQuestion = { ...question };
	delete normalizedQuestion.dragDropMode;
	delete normalizedQuestion.dragDropAllowChoiceReuse;
	return {
		...normalizedQuestion,
		type: "match",
		matchStyle: "numbers",
		prompt: question.prompt.replace(/\bdrag and drop\b/i, "Match"),
		items,
		choices,
		answer,
	};
}

export function shouldHideEncorRedundantMatchingImage(question) {
	if (
		!(question?.type === "drag_drop" ||
			question?.type === "match" && question.matchStyle === "numbers") ||
		!(question.exhibitImage || question.imageUrl) ||
		!Array.isArray(question.items) ||
		question.items.length === 0 ||
		!Array.isArray(question.choices) ||
		question.choices.length === 0 ||
		!question.items.every((item) => typeof item === "string")
	) return false;

	return !question.items.some((item) => /^\s*blank(?:\s|:|$)/i.test(item));
}

function getPromptWords(prompt) {
	return normalizeQuestionValue(prompt).match(/[a-z0-9]+/g) ?? [];
}

function getPromptEdgesKey(prompt) {
	const words = getPromptWords(prompt);
	if (words.length < 12) return null;
	return JSON.stringify([words.slice(0, 5), words.slice(-5)]);
}

function containsPromptWords(candidatePrompt, partialPrompt) {
	const candidateWords = getPromptWords(candidatePrompt);
	let candidateIndex = 0;
	for (const word of getPromptWords(partialPrompt)) {
		candidateIndex = candidateWords.indexOf(word, candidateIndex);
		if (candidateIndex < 0) return false;
		candidateIndex += 1;
	}
	return true;
}

function getPromptCandidates(prompt) {
	const normalizedPrompt = normalizeRecoveryPrompt(prompt);
	const exactMatches = recoverableQuestionsByPrompt.get(normalizedPrompt);
	if (exactMatches?.size === 1) return [...exactMatches.values()];
	if (exactMatches?.size > 1) return [...exactMatches.values()];

	const edgeKey = getPromptEdgesKey(normalizedPrompt);
	const edgeMatches = edgeKey ? recoverableQuestionsByPromptEdges.get(edgeKey) : null;
	if (edgeMatches?.size === 1) {
		const [candidate] = edgeMatches.values();
		if (containsPromptWords(candidate.prompt, normalizedPrompt)) return [candidate];
	}

	const partialWords = getPromptWords(normalizedPrompt);
	if (partialWords.length < 6) return null;

	const candidates = new Map();
	for (const candidateMap of recoverableQuestionsByPrompt.values()) {
		for (const candidate of candidateMap.values()) {
			if (containsPromptWords(candidate.prompt, normalizedPrompt)) {
				candidates.set(getQuestionKey(candidate), candidate);
			}
		}
	}

	return [...candidates.values()];
}

function getPartPromptCandidates(prompt, topic) {
	const candidates = getPartRecoverableQuestions(topic);
	if (!candidates.length) return [];
	const normalizedPrompt = normalizeRecoveryPrompt(prompt);
	return candidates.filter((candidate) =>
		getPromptWords(candidate.prompt).length >= 6 &&
		containsPromptWords(normalizedPrompt, candidate.prompt),
	);
}

function getPartRecoverableQuestions(topic) {
	const partNumber = String(topic ?? "").match(/\bpart\s*(\d+)\b/i)?.[1];
	return partNumber
		? [...(recoverableQuestionsByPart.get(partNumber)?.values() ?? [])]
		: [];
}

function normalizeRecoveryOption(option) {
	return normalizeQuestionValue(option).replace(/^(?:option\s+)?[a-d][.)]\s*/i, "");
}

function getRecoveryOptionScore(candidateOptions, recoveryOptions) {
	if (!Array.isArray(candidateOptions) || candidateOptions.length !== recoveryOptions.length) return null;

	const candidateTokens = candidateOptions.map((option) =>
		new Set(normalizeRecoveryOption(option).match(/[a-z0-9]+/g) ?? []),
	);
	let matchedOptions = 0;
	let totalScore = 0;

	for (const recoveryOption of recoveryOptions) {
		const recoveryTokens = new Set(normalizeRecoveryOption(recoveryOption).match(/[a-z0-9]+/g) ?? []);
		if (!recoveryTokens.size) continue;

		let bestScore = 0;
		for (const optionTokens of candidateTokens) {
			const sharedCount = [...recoveryTokens].filter((token) => optionTokens.has(token)).length;
			const unionCount = new Set([...recoveryTokens, ...optionTokens]).size;
			bestScore = Math.max(bestScore, unionCount ? sharedCount / unionCount : 0);
		}
		totalScore += bestScore;
		if (bestScore >= 0.6) matchedOptions += 1;
	}

	return {
		score: totalScore / recoveryOptions.length,
		matchedOptions,
	};
}

function findRecoverableQuestion(question) {
	const promptCandidates = getPromptCandidates(question.prompt);
	const candidates = new Map(
		(promptCandidates ?? []).map((candidate) => [getQuestionKey(candidate), candidate]),
	);
	for (const candidate of getPartPromptCandidates(question.prompt, question.topic)) {
		candidates.set(getQuestionKey(candidate), candidate);
	}
	const candidateList = [...candidates.values()];
	const partCandidates = getPartRecoverableQuestions(question.topic);
	if (!candidateList.length && !partCandidates.length) return null;
	const questionPart = String(question.topic ?? "").match(/\bpart\s*(\d+)\b/i)?.[1];
	const uniquePromptCandidate = candidateList.length === 1 ? candidateList[0] : null;
	const uniqueCandidatePart = String(uniquePromptCandidate?.id ?? "")
		.match(/ccnp-encor-part(\d+)-/i)?.[1];
	if (
		uniquePromptCandidate &&
		(!questionPart || !uniqueCandidatePart || questionPart === uniqueCandidatePart)
	) return uniquePromptCandidate;

	const recoveryOptions = question.recoveryOptions;
	if (!Array.isArray(recoveryOptions) || recoveryOptions.length < 2) return null;
	const rankedCandidates = (partCandidates.length ? partCandidates : candidateList)
		.map((candidate) => ({
			candidate,
			match: getRecoveryOptionScore(candidate.options ?? candidate.choices, recoveryOptions),
		}))
		.filter((entry) => entry.match)
		.sort((left, right) => right.match.score - left.match.score);
	const best = rankedCandidates[0];
	const runnerUp = rankedCandidates[1];
	if (
		!best ||
		best.match.matchedOptions < 2 ||
		best.match.score < 0.6 ||
		(runnerUp && best.match.score - runnerUp.match.score < 0.1)
	) return null;

	return best.candidate;
}

export function buildCcnpEncorExamFormats(questionBank = CCNP_ENCOR_PART1_QUESTIONS, latestAdditionQuestions = []) {
	const normalizedQuestionBank = questionBank.map(normalizeEncorNumberedLeftToRightQuestion);
	const recoveredQuestionBank = normalizedQuestionBank.map((question) => {
		if (question.type !== "study") return question;
		const fallbackQuestion = findRecoverableQuestion(question);
		if (!fallbackQuestion) return question;
		return normalizeEncorNumberedLeftToRightQuestion({
			...fallbackQuestion,
			...(question.bankId !== undefined ? { bankId: question.bankId } : {}),
			...(question.topic ? { topic: question.topic } : {}),
			explanation: typeof question.explanation === "string" && question.explanation.trim()
				? question.explanation
				: fallbackQuestion.explanation,
		});
	});
	const uniqueLatestAdditionQuestions = getUniqueQuestions(
		latestAdditionQuestions.map(normalizeEncorNumberedLeftToRightQuestion),
	);
	const completeQuestions = getUniqueQuestions(recoveredQuestionBank
		.filter((question) => !question.allQuestionsOnly));
	const completeQuestionKeys = new Set(completeQuestions.map(getQuestionKey));
	const allQuestionsOnly = getUniqueQuestions(recoveredQuestionBank.filter((question) => question.allQuestionsOnly))
		.filter((question) => !completeQuestionKeys.has(getQuestionKey(question)));
	const allQuestionsOnlyKeys = new Set(allQuestionsOnly.map(getQuestionKey));
	const referenceOnlyQuestions = getUniqueQuestions(recoveredQuestionBank.filter((question) =>
		question.type === "study" || question.incompleteReason,
	).filter((question) =>
		!completeQuestionKeys.has(getQuestionKey(question)) &&
		!allQuestionsOnlyKeys.has(getQuestionKey(question)),
	));
	const uniqueQuestions = [...completeQuestions, ...allQuestionsOnly, ...referenceOnlyQuestions];
	const formats = {};

	for (const { key, name, questionCount, durationSeconds } of FORMAT_DETAILS) {
		const isAllQuestions = key === "all_questions";
		const count = isAllQuestions ? uniqueQuestions.length : questionCount;
		const standardQuestionPool = completeQuestions.length >= questionCount
			? completeQuestions
			: [...completeQuestions, ...allQuestionsOnly];
		const availableQuestionCount = isAllQuestions ? uniqueQuestions.length : standardQuestionPool.length;
		if (!count || count > availableQuestionCount) continue;

		formats[key] = {
			name,
			programName: PROGRAM_NAME,
			subtitle: isAllQuestions ? "Every Supabase question in random order" : `${count} unique questions`,
			questionCount: count,
			durationSeconds,
			sessionKey: `ccnp-encor-part1-${key}-exam`,
			questionBank: isAllQuestions ? uniqueQuestions : standardQuestionPool,
			path: getExamRoute(PROGRAM_KEY, key),
			createQuestions: () => isAllQuestions
				? [...shuffle(completeQuestions), ...allQuestionsOnly, ...referenceOnlyQuestions]
				: shuffle(standardQuestionPool).slice(0, count),
		};
	}

	if (uniqueLatestAdditionQuestions.length > 0) {
		formats.latest_addition = {
			name: "Latest Addition Preview",
			programName: PROGRAM_NAME,
			subtitle: `${uniqueLatestAdditionQuestions.length} newest-part questions · review only`,
			questionCount: uniqueLatestAdditionQuestions.length,
			durationSeconds: null,
			sessionKey: "ccnp-encor-latest-addition-preview",
			questionBank: uniqueLatestAdditionQuestions,
			path: getExamRoute(PROGRAM_KEY, "latest_addition"),
			isReviewPreview: true,
			createQuestions: () => shuffle(uniqueLatestAdditionQuestions),
		};
	}

	return formats;
}

function normalizeRecoveryPrompt(prompt) {
	return normalizeQuestionValue(prompt)
		.replace(/^(?:refer to (?:the )?exhibit|see (?:the )?exhibit)\.?\s*/i, "");
}

function getQuestionKey(question) {
	return JSON.stringify({
		prompt: normalizeQuestionValue(question.prompt),
		type: normalizeQuestionValue(question.type),
		options: normalizeQuestionValue(question.options),
		items: normalizeQuestionValue(question.items),
		choices: normalizeQuestionValue(question.choices),
		answer: normalizeQuestionValue(question.answer),
		exhibit: normalizeQuestionValue(question.exhibit),
		exhibitImage: normalizeQuestionValue(question.exhibitImage),
		exhibitDiagram: normalizeQuestionValue(question.exhibitDiagram),
		exhibitPanels: normalizeQuestionValue(question.exhibitPanels),
		studyNote: normalizeQuestionValue(question.studyNote),
	});
}

const latestAdditionParts = ADDITIONAL_QUESTION_PARTS.filter((part) => !part.reviewed);
const reviewedParts = ADDITIONAL_QUESTION_PARTS.filter((part) => part.reviewed);
const supplementalRecoveryQuestions = [
	{
		id: "ccnp-encor-recovery-catalyst-center-hostname",
		type: "single",
		prompt: "Which code displays the hostname of each network device returned by Cisco Catalyst Center?",
		options: [
			"print(dnac.get_devices)",
			'for device in response.json()["response"]:\n    print(device["hostname"])',
			'for device in response["hostname"]:\n    print(device.json())',
			'print(response.status_code["hostname"])',
		],
		answer: 1,
		explanation: "The Catalyst Center response contains a `response` list. Iterate over each device record and print its `hostname` field.",
	},
];
const previousPartQuestions = [
	...CCNP_ENCOR_PART1_QUESTIONS,
	...reviewedParts.flatMap((part) => part.questions),
];
const latestAdditionQuestions = latestAdditionParts.flatMap((part) => part.questions);
const recoverableQuestionSources = [
	...previousPartQuestions,
	...latestAdditionQuestions,
	...supplementalRecoveryQuestions,
];
const recoverableQuestionsByPrompt = new Map();
const recoverableQuestionsByPromptEdges = new Map();
const recoverableQuestionsByPart = new Map();
for (const question of recoverableQuestionSources) {
	if (
		question.type === "study" ||
		question.allQuestionsOnly ||
		question.missingExhibit ||
		question.incompleteReason ||
		!isValidQuestion(question)
	) continue;

	const prompt = normalizeRecoveryPrompt(question.prompt);
	const candidates = recoverableQuestionsByPrompt.get(prompt) ?? new Map();
	const questionKey = getQuestionKey(question);
	candidates.set(questionKey, question);
	recoverableQuestionsByPrompt.set(prompt, candidates);

	const partNumber = String(question.id ?? "").match(/ccnp-encor-part(\d+)-/i)?.[1];
	if (partNumber) {
		const partCandidates = recoverableQuestionsByPart.get(partNumber) ?? new Map();
		partCandidates.set(questionKey, question);
		recoverableQuestionsByPart.set(partNumber, partCandidates);
	}

	const edgeKey = getPromptEdgesKey(prompt);
	if (edgeKey) {
		const edgeCandidates = recoverableQuestionsByPromptEdges.get(edgeKey) ?? new Map();
		edgeCandidates.set(questionKey, question);
		recoverableQuestionsByPromptEdges.set(edgeKey, edgeCandidates);
	}
}

export const CCNP_ENCOR_EXAM_FORMATS = buildCcnpEncorExamFormats(previousPartQuestions, latestAdditionQuestions);

export function normalizeCcnpEncorVersion(version) {
	return version === "v1.1" ? "v1.1" : "v1.2";
}

export function buildCcnpEncorExamFormatsForVersion(questionBank, version) {
	const selectedVersion = normalizeCcnpEncorVersion(version);
	const formats = buildCcnpEncorExamFormats([
		...questionBank,
		...(selectedVersion === "v1.2" ? CCNP_ENCOR_PART8_QUESTIONS : []),
	]);
	if (selectedVersion === "v1.2" && CCNP_ENCOR_EXAM_FORMATS.latest_addition) {
		formats.latest_addition = CCNP_ENCOR_EXAM_FORMATS.latest_addition;
	}
	for (const [key, format] of Object.entries(formats)) {
		format.sessionKey = `ccnp-encor-${selectedVersion}-bank-v2-${key}-exam`;
	}
	return formats;
}
