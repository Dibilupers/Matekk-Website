import assert from "node:assert/strict";
import test from "node:test";
import { indexExamQuestionBank, refreshSavedExamQuestion } from "./ccnaExamSession.js";
import { CCNP_ENCOR_PART1_QUESTIONS } from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/encorPart1Questions.js";

test("restores the HSRP question prompt from the current bank in a saved exam", () => {
	const currentBankQuestion = CCNP_ENCOR_PART1_QUESTIONS.find((question) => question.sourceQuestionNumber === 20);
	assert.ok(currentBankQuestion);
	assert.match(currentBankQuestion.prompt, /Which configuration change ensures that R1 is the active gateway/);
	assert.ok(currentBankQuestion.exhibitDiagram);
	const savedQuestion = { ...currentBankQuestion, prompt: "" };

	const result = refreshSavedExamQuestion(savedQuestion, currentBankQuestion);

	assert.equal(result.question.prompt, currentBankQuestion.prompt);
	assert.equal(result.question.exhibitDiagram, currentBankQuestion.exhibitDiagram);
	assert.equal(result.questionTypeChanged, false);
});

test("keeps a saved prompt when the current bank prompt is empty", () => {
	const savedQuestion = {
		id: "saved-question",
		type: "single",
		prompt: "Existing saved prompt",
		exhibit: "Existing exhibit",
	};
	const currentBankQuestion = {
		...savedQuestion,
		prompt: "   ",
	};

	const result = refreshSavedExamQuestion(savedQuestion, currentBankQuestion);

	assert.equal(result.question.prompt, savedQuestion.prompt);
});

test("refreshes a stale study item from its current bankId after the bank row becomes gradable", () => {
	const currentQuestion = {
		bankId: 812,
		type: "single",
		prompt: "What is a characteristic of a next-generation firewall?",
		options: ["Answer A", "Answer B"],
		answer: 1,
	};
	const savedStudyQuestion = {
		bankId: 812,
		type: "study",
		prompt: currentQuestion.prompt,
		studyNote: "This source item could not be converted to a gradable question.",
	};
	const bankIndex = indexExamQuestionBank([currentQuestion]);
	const result = refreshSavedExamQuestion(
		savedStudyQuestion,
		bankIndex.get(savedStudyQuestion.bankId),
	);

	assert.equal(result.questionTypeChanged, true);
	assert.deepEqual(result.question, currentQuestion);
});
