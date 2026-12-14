import assert from "node:assert/strict";
import test from "node:test";
import { refreshSavedExamQuestion } from "./ccnaExamSession.js";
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
