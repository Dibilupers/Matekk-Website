import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidQuestion } from "../../../../../../utils/ccnaExamGrading.js";
import { CCNP_ENCOR_PART1_QUESTIONS } from "./encorPart1Questions.js";
import {
	buildCcnpEncorExamFormats,
	CCNP_ENCOR_EXAM_FORMAT_OPTIONS,
	CCNP_ENCOR_EXAM_FORMATS,
} from "./encorPart1ExamFormats.js";

test("ENCOR Part 1 contains 86 valid questions with native exhibits and no exhibit images", () => {
	assert.equal(CCNP_ENCOR_PART1_QUESTIONS.length, 86);
	assert.deepEqual(
		CCNP_ENCOR_PART1_QUESTIONS.map((question) => question.sourceQuestionNumber),
		Array.from({ length: 86 }, (_, index) => index + 1),
	);
	assert.ok(CCNP_ENCOR_PART1_QUESTIONS.every(isValidQuestion));
	assert.ok(CCNP_ENCOR_PART1_QUESTIONS.every((question) =>
		!/refer to the exhibit/i.test(question.prompt) ||
			question.exhibit ||
			question.exhibitPanels?.length ||
			question.exhibitDiagram,
	));
	assert.ok(CCNP_ENCOR_PART1_QUESTIONS.every((question) => !question.exhibitImage && !question.imageUrl));

	const exhibitQuestionNumbers = [2, 4, 6, 15, 16, 17, 20, 25, 26, 27, 33, 56, 69, 73, 75, 77, 80];
	const exhibitQuestions = CCNP_ENCOR_PART1_QUESTIONS.filter((question) =>
		exhibitQuestionNumbers.includes(question.sourceQuestionNumber),
	);
	assert.deepEqual(exhibitQuestions.map((question) => question.sourceQuestionNumber), exhibitQuestionNumbers);
	assert.ok(exhibitQuestions.every((question) =>
		question.exhibit || question.exhibitPanels?.length || question.exhibitDiagram,
	));
	assert.equal(exhibitQuestions.filter((question) => question.exhibitDiagram).length, 10);
	assert.equal(CCNP_ENCOR_PART1_QUESTIONS.find((question) => question.sourceQuestionNumber === 25).exhibitPanels.length, 2);
});

test("uses drag-and-drop inputs for every Part 1 drag-and-drop prompt", () => {
	const expectedQuestionNumbers = [2, 5, 6, 16, 30, 31, 33, 43, 48, 50, 58, 81];
	const dragDropQuestions = CCNP_ENCOR_PART1_QUESTIONS.filter((question) =>
		/drag and drop/i.test(question.prompt),
	);

	assert.deepEqual(
		dragDropQuestions.map((question) => question.sourceQuestionNumber),
		expectedQuestionNumbers,
	);
	assert.deepEqual(
		CCNP_ENCOR_PART1_QUESTIONS
			.filter((question) => question.type === "drag_drop")
			.map((question) => question.sourceQuestionNumber),
		expectedQuestionNumbers,
	);
	assert.deepEqual(
		dragDropQuestions
			.filter((question) => question.dragDropMode === "items-to-choices")
			.map((question) => question.sourceQuestionNumber),
		[5, 31, 43, 50, 58],
	);
	assert.deepEqual(
		dragDropQuestions
			.filter((question) => question.dragDropMode !== "items-to-choices")
			.map((question) => question.sourceQuestionNumber),
		[2, 6, 16, 30, 33, 48, 81],
	);
	assert.deepEqual(
		dragDropQuestions
			.filter((question) => question.dragDropAllowChoiceReuse)
			.map((question) => question.sourceQuestionNumber),
		[31, 43, 50, 58],
	);
	assert.deepEqual(
		dragDropQuestions
			.filter((question) => question.dragDropAllowChoiceReuse === false)
			.map((question) => question.sourceQuestionNumber),
		[5],
	);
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
	assert.equal(formats.all_questions.questionBank.length, 86);

	for (const format of Object.values(formats)) {
		const questions = format.createQuestions();
		assert.equal(questions.length, format.questionCount);
		assert.equal(new Set(questions.map((question) => question.prompt)).size, questions.length);
	}
});

test("shows all format options while only enabling supported formats", () => {
	assert.deepEqual(
		CCNP_ENCOR_EXAM_FORMAT_OPTIONS.map((format) => format.key),
		["short", "medium", "long", "all_questions"],
	);

	const availableFormats = buildCcnpEncorExamFormats(CCNP_ENCOR_PART1_QUESTIONS);
	assert.deepEqual(Object.keys(availableFormats), ["short", "all_questions"]);
	assert.equal(CCNP_ENCOR_EXAM_FORMAT_OPTIONS.find((format) => format.key === "medium").questionCount, 100);
	assert.equal(CCNP_ENCOR_EXAM_FORMAT_OPTIONS.find((format) => format.key === "long").questionCount, 150);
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

test("keeps the newest part in standard exams and isolates it in the review preview", () => {
	const latestPartQuestions = Array.from({ length: 64 }, (_, index) => ({
		id: `ccnp-encor-part2-q${index + 1}`,
		type: "single",
		prompt: `Additional Part 2 question ${index + 1}`,
		options: ["Option A", "Option B", "Option C", "Option D"],
		answer: 0,
	}));
	const formats = buildCcnpEncorExamFormats(CCNP_ENCOR_PART1_QUESTIONS, latestPartQuestions);

	assert.equal(formats.all_questions.questionCount, 150);
	for (const key of ["short", "medium", "long", "all_questions"]) {
		assert.equal(formats[key].questionBank.length, 150, `${key} includes the newest part in its bank`);
	}
	assert.equal(formats.latest_addition.questionCount, latestPartQuestions.length);
	assert.deepEqual(
		new Set(formats.latest_addition.questionBank.map((question) => question.id)),
		new Set(latestPartQuestions.map((question) => question.id)),
	);
	assert.equal(formats.latest_addition.isReviewPreview, true);
	assert.equal(formats.latest_addition.durationSeconds, null);
	assert.equal(CCNP_ENCOR_EXAM_FORMATS.latest_addition, undefined);
});
