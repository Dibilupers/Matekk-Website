import assert from "node:assert/strict";
import test from "node:test";
import { tokenizeExhibitBlankMarkers } from "./exhibitBlankMarkers.js";
import { CCNP_ENCOR_PART1_QUESTIONS } from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/encorPart1Questions.js";

test("identifies adjacent numbered blank markers without changing surrounding terminal text", () => {
	assert.deepEqual(
		tokenizeExhibitBlankMarkers('<item>[Blank 1]</item>[Blank 2][Blank 3]'),
		[
			{ text: "<item>", isBlankMarker: false },
			{ text: "[Blank 1]", isBlankMarker: true },
			{ text: "</item>", isBlankMarker: false },
			{ text: "[Blank 2]", isBlankMarker: true },
			{ text: "[Blank 3]", isBlankMarker: true },
		],
	);
});

test("recognizes numbered blank labels with or without brackets", () => {
	assert.deepEqual(tokenizeExhibitBlankMarkers("Blank 4 and [Blank 5]"), [
		{ text: "Blank 4", isBlankMarker: true },
		{ text: " and ", isBlankMarker: false },
		{ text: "[Blank 5]", isBlankMarker: true },
	]);
});

test("recognizes blank markers in every ENCOR Part 1 exhibit that contains them", () => {
	const questionsWithBlankMarkers = CCNP_ENCOR_PART1_QUESTIONS.filter(
		(question) => typeof question.exhibit === "string" && /\[?Blank \d+\]?/i.test(question.exhibit),
	);

	assert.ok(questionsWithBlankMarkers.length > 0);
	for (const question of questionsWithBlankMarkers) {
		const expectedMarkers = Array.from(question.exhibit.matchAll(/\[?Blank \d+\]?/gi), ([marker]) => marker);
		const actualMarkers = tokenizeExhibitBlankMarkers(question.exhibit)
			.filter(({ isBlankMarker }) => isBlankMarker)
			.map(({ text }) => text);
		assert.deepEqual(actualMarkers, expectedMarkers, `source question ${question.sourceQuestionNumber}`);
	}
});
