import { getExamRoute } from "../../../../../../utils/examRoutes.js";
import { CCNP_ENCOR_PART1_QUESTIONS } from "./encorPart1Questions.js";

const PROGRAM_KEY = "ccnp-encor";
const PROGRAM_NAME = "CCNP ENCOR";
const FORMAT_DETAILS = [
	{ key: "short", name: "Short Exam", questionCount: 50, durationSeconds: 45 * 60 },
	{ key: "medium", name: "Medium Exam", questionCount: 100, durationSeconds: 90 * 60 },
	{ key: "long", name: "Long Exam", questionCount: 150, durationSeconds: 120 * 60 },
	{ key: "all_questions", name: "All Questions", durationSeconds: null },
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
		questionBank.map((question) => [
			String(question.prompt ?? "").trim().replace(/\s+/g, " ").toLowerCase(),
			question,
		]),
	).values()];
}

export function buildCcnpEncorExamFormats(questionBank = CCNP_ENCOR_PART1_QUESTIONS) {
	const uniqueQuestions = getUniqueQuestions(questionBank);
	const formats = {};

	for (const { key, name, questionCount, durationSeconds } of FORMAT_DETAILS) {
		const count = key === "all_questions" ? uniqueQuestions.length : questionCount;
		if (!count || count > uniqueQuestions.length) continue;

		formats[key] = {
			name,
			programName: PROGRAM_NAME,
			subtitle: key === "all_questions"
				? `${count} unique Part 1 questions`
				: `${count} unique Part 1 questions`,
			questionCount: count,
			durationSeconds,
			sessionKey: `ccnp-encor-part1-${key}-exam`,
			questionBank: uniqueQuestions,
			path: getExamRoute(PROGRAM_KEY, key),
			createQuestions: () => shuffle(uniqueQuestions).slice(0, count),
		};
	}

	return formats;
}

export const CCNP_ENCOR_EXAM_FORMATS = buildCcnpEncorExamFormats();
