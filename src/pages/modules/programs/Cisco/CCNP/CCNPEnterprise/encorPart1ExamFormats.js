import { getExamRoute } from "../../../../../../utils/examRoutes.js";
import { isValidQuestion } from "../../../../../../utils/ccnaExamGrading.js";
import { CCNP_ENCOR_PART1_QUESTIONS } from "./encorPart1Questions.js";
import { CCNP_ENCOR_PART2_QUESTIONS } from "./encorPart2Questions.js";
import { CCNP_ENCOR_PART3_QUESTIONS } from "./encorPart3Questions.js";
import { CCNP_ENCOR_PART4_QUESTIONS } from "./encorPart4Questions.js";
import { CCNP_ENCOR_PART5_QUESTIONS } from "./encorPart5Questions.js";
import { CCNP_ENCOR_PART6_QUESTIONS } from "./encorPart6Questions.js";
import { CCNP_ENCOR_PART7_QUESTIONS } from "./encorPart7Questions.js";

const PROGRAM_KEY = "ccnp-encor";
const PROGRAM_NAME = "CCNP ENCOR";
const FORMAT_DETAILS = [
	{ key: "short", name: "Short Exam", questionCount: 50, durationSeconds: 45 * 60 },
	{ key: "medium", name: "Medium Exam", questionCount: 100, durationSeconds: 90 * 60 },
	{ key: "long", name: "Long Exam", questionCount: 150, durationSeconds: 120 * 60 },
	{ key: "all_questions", name: "All Questions Exam", durationSeconds: null },
];

// Standard formats include all parts; the newest unreviewed part also gets a review preview.
const ADDITIONAL_QUESTION_PARTS = [
	{ partNumber: 2, questions: CCNP_ENCOR_PART2_QUESTIONS, reviewed: true },
	{ partNumber: 3, questions: CCNP_ENCOR_PART3_QUESTIONS, reviewed: true },
	{ partNumber: 4, questions: CCNP_ENCOR_PART4_QUESTIONS, reviewed: true },
	{ partNumber: 5, questions: CCNP_ENCOR_PART5_QUESTIONS, reviewed: false },
	{ partNumber: 6, questions: CCNP_ENCOR_PART6_QUESTIONS, reviewed: false },
	{ partNumber: 7, questions: CCNP_ENCOR_PART7_QUESTIONS, reviewed: false },
];

export const CCNP_ENCOR_EXAM_FORMAT_OPTIONS = FORMAT_DETAILS.map((format) => ({ ...format }));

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

function findRecoverableQuestion(prompt) {
	const exactMatches = recoverableQuestionsByPrompt.get(normalizeQuestionValue(prompt));
	if (exactMatches?.size === 1) return exactMatches.values().next().value;

	const edgeKey = getPromptEdgesKey(prompt);
	const edgeMatches = edgeKey ? recoverableQuestionsByPromptEdges.get(edgeKey) : null;
	if (!edgeMatches || edgeMatches.size !== 1) return null;

	const [candidate] = edgeMatches.values();
	return containsPromptWords(candidate.prompt, prompt) ? candidate : null;
}

export function buildCcnpEncorExamFormats(questionBank = CCNP_ENCOR_PART1_QUESTIONS, latestAdditionQuestions = []) {
	const recoveredQuestionBank = questionBank.map((question) => {
		if (question.type !== "study") return question;
		const fallbackQuestion = findRecoverableQuestion(question.prompt);
		if (!fallbackQuestion) return question;
		return {
			...fallbackQuestion,
			...(question.bankId !== undefined ? { bankId: question.bankId } : {}),
			...(question.topic ? { topic: question.topic } : {}),
			explanation: typeof question.explanation === "string" && question.explanation.trim()
				? question.explanation
				: fallbackQuestion.explanation,
		};
	});
	const uniqueLatestAdditionQuestions = getUniqueQuestions(latestAdditionQuestions);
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
const previousPartQuestions = [
	...CCNP_ENCOR_PART1_QUESTIONS,
	...reviewedParts.flatMap((part) => part.questions),
];
const latestAdditionQuestions = latestAdditionParts.flatMap((part) => part.questions);
const recoverableQuestionSources = [...previousPartQuestions, ...latestAdditionQuestions];
const recoverableQuestionsByPrompt = new Map();
const recoverableQuestionsByPromptEdges = new Map();
for (const question of recoverableQuestionSources) {
	if (
		question.type === "study" ||
		question.allQuestionsOnly ||
		question.missingExhibit ||
		question.incompleteReason ||
		!isValidQuestion(question)
	) continue;

	const prompt = normalizeQuestionValue(question.prompt);
	const candidates = recoverableQuestionsByPrompt.get(prompt) ?? new Map();
	const questionKey = getQuestionKey(question);
	candidates.set(questionKey, question);
	recoverableQuestionsByPrompt.set(prompt, candidates);

	const edgeKey = getPromptEdgesKey(prompt);
	if (edgeKey) {
		const edgeCandidates = recoverableQuestionsByPromptEdges.get(edgeKey) ?? new Map();
		edgeCandidates.set(questionKey, question);
		recoverableQuestionsByPromptEdges.set(edgeKey, edgeCandidates);
	}
}

export const CCNP_ENCOR_EXAM_FORMATS = buildCcnpEncorExamFormats(previousPartQuestions, latestAdditionQuestions);
