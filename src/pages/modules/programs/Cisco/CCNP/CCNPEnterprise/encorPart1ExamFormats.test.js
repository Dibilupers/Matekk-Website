import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidQuestion } from "../../../../../../utils/ccnaExamGrading.js";
import { CCNP_ENCOR_PART1_QUESTIONS } from "./encorPart1Questions.js";
import { buildCcnpEncorExamFormats } from "./encorPart1ExamFormats.js";

test("ENCOR Part 1 contains all 86 valid questions and every exhibit prompt has an exhibit", () => {
	assert.equal(CCNP_ENCOR_PART1_QUESTIONS.length, 86);
	assert.deepEqual(
		CCNP_ENCOR_PART1_QUESTIONS.map((question) => question.sourceQuestionNumber),
		Array.from({ length: 86 }, (_, index) => index + 1),
	);
	assert.ok(CCNP_ENCOR_PART1_QUESTIONS.every(isValidQuestion));
	assert.ok(CCNP_ENCOR_PART1_QUESTIONS.every((question) =>
		!/refer to the exhibit/i.test(question.prompt) || question.exhibit || question.exhibitImage,
	));
});

test("Part 1 only enables formats supported by its unique question count", () => {
	const formats = buildCcnpEncorExamFormats([
		...CCNP_ENCOR_PART1_QUESTIONS,
		...CCNP_ENCOR_PART1_QUESTIONS,
	]);

	assert.deepEqual(Object.keys(formats), ["short", "all_questions"]);
	assert.equal(formats.short.questionCount, 50);
	assert.equal(formats.all_questions.questionCount, 86);
	assert.equal(formats.all_questions.durationSeconds, null);

	for (const format of Object.values(formats)) {
		const questions = format.createQuestions();
		assert.equal(questions.length, format.questionCount);
		assert.equal(new Set(questions.map((question) => question.prompt)).size, questions.length);
	}
});

test("larger formats become available only when enough unique questions exist", () => {
	const additionalQuestions = Array.from({ length: 64 }, (_, index) => ({
		id: `ccnp-encor-extra-${index + 1}`,
		type: "single",
		prompt: `Additional unique ENCOR question ${index + 1}`,
		options: ["Option A", "Option B", "Option C", "Option D"],
		answer: 0,
	}));
	const formats = buildCcnpEncorExamFormats([...CCNP_ENCOR_PART1_QUESTIONS, ...additionalQuestions]);

	assert.deepEqual(Object.keys(formats), ["short", "medium", "long", "all_questions"]);
	for (const key of ["short", "medium", "long"]) {
		const questions = formats[key].createQuestions();
		assert.equal(questions.length, formats[key].questionCount);
		assert.equal(new Set(questions.map((question) => question.prompt)).size, questions.length);
	}
});
