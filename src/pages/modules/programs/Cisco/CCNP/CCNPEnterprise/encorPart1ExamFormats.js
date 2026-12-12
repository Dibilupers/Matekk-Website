import { getExamRoute } from "../../../../../../utils/examRoutes.js";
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
	{ key: "all_questions", name: "All Questions", durationSeconds: null },
];

// Standard formats include reviewed parts; the newest unreviewed part stays preview-only.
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
		questionBank.map((question) => [
			JSON.stringify([
				question.type ?? "single",
				String(question.prompt ?? "").trim().replace(/\s+/g, " ").toLowerCase(),
				question.options ?? null,
				question.items ?? null,
				question.choices ?? null,
				question.answer ?? null,
				question.exhibit ?? null,
				question.exhibitImage ?? null,
				question.exhibitDiagram ?? null,
				question.exhibitPanels ?? null,
			]),
			question,
		]),
	).values()];
}

export function buildCcnpEncorExamFormats(questionBank = CCNP_ENCOR_PART1_QUESTIONS, latestAdditionQuestions = []) {
	const uniqueLatestAdditionQuestions = getUniqueQuestions(latestAdditionQuestions);
	const uniqueQuestions = getUniqueQuestions(questionBank);
	const formats = {};

	for (const { key, name, questionCount, durationSeconds } of FORMAT_DETAILS) {
		const count = key === "all_questions" ? uniqueQuestions.length : questionCount;
		if (!count || count > uniqueQuestions.length) continue;

		formats[key] = {
			name,
			programName: PROGRAM_NAME,
			subtitle: `${count} unique questions`,
			questionCount: count,
			durationSeconds,
			sessionKey: `ccnp-encor-part1-${key}-exam`,
			questionBank: uniqueQuestions,
			path: getExamRoute(PROGRAM_KEY, key),
			createQuestions: () => shuffle(uniqueQuestions).slice(0, count),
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

const latestAdditionParts = ADDITIONAL_QUESTION_PARTS.filter((part) => !part.reviewed);
const reviewedParts = ADDITIONAL_QUESTION_PARTS.filter((part) => part.reviewed);
const previousPartQuestions = [
	...CCNP_ENCOR_PART1_QUESTIONS,
	...reviewedParts.flatMap((part) => part.questions),
];
const latestAdditionQuestions = latestAdditionParts.flatMap((part) => part.questions);

export const CCNP_ENCOR_EXAM_FORMATS = buildCcnpEncorExamFormats(previousPartQuestions, latestAdditionQuestions);
