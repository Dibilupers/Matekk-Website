import assert from "node:assert/strict";
import { test } from "node:test";
import {
	isAnswerCorrect,
	isQuestionAnswered,
	isValidQuestion,
	matchMode,
	parseGroupCode,
} from "../../../../../../../utils/ccnaExamGrading.js";
import { CCNP_ENCOR_PART1_QUESTIONS } from "./encorPart1Questions.js";
import { CCNP_ENCOR_PART2_QUESTIONS } from "./encorPart2Questions.js";
import { CCNP_ENCOR_PART3_QUESTIONS } from "./encorPart3Questions.js";
import { CCNP_ENCOR_PART4_QUESTIONS } from "./encorPart4Questions.js";
import { CCNP_ENCOR_PART5_QUESTIONS } from "./encorPart5Questions.js";
import { CCNP_ENCOR_PART6_QUESTIONS } from "./encorPart6Questions.js";
import { CCNP_ENCOR_PART7_QUESTIONS } from "./encorPart7Questions.js";
import { CCNP_ENCOR_PART8_QUESTIONS } from "./encorPart8Questions.js";
import {
	buildCcnpEncorExamFormatsForVersion,
	buildCcnpEncorExamFormats,
	normalizeCcnpEncorVersion,
	normalizeEncorNumberedLeftToRightQuestion,
	shouldHideEncorRedundantMatchingImage,
	CCNP_ENCOR_EXAM_FORMAT_OPTIONS,
	CCNP_ENCOR_EXAM_FORMATS,
} from "./encorPart1ExamFormats.js";
import { existsSync, readFileSync } from "node:fs";
import { looksLikeCode } from "../../../../../../../utils/answerTextStyle.js";

test("Part 3 contains 77 valid source questions with its intended interactive types", () => {
	assert.equal(CCNP_ENCOR_PART3_QUESTIONS.length, 77);
	assert.deepEqual(
		CCNP_ENCOR_PART3_QUESTIONS.map((question) => question.sourceQuestionNumber),
		Array.from({ length: 78 }, (_, index) => index + 1).filter((number) => number !== 36),
	);
	assert.ok(CCNP_ENCOR_PART3_QUESTIONS.every(isValidQuestion));
	assert.deepEqual(
		CCNP_ENCOR_PART3_QUESTIONS.reduce((counts, question) => {
			counts[question.type] = (counts[question.type] ?? 0) + 1;
			return counts;
		}, {}),
		{ drag_drop: 7, single: 61, multi: 8, match: 1 },
	);
});

test("Part 3 ERSPAN question uses its local original exhibit", () => {
	const question = CCNP_ENCOR_PART3_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 37);
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);

	assert.equal(question.exhibitImage, "/images/encor-part3/redrawn/q37.svg");
	const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
	assert.ok(existsSync(exhibitPath));
	assert.match(readFileSync(exhibitPath, "utf8"), /<title id="title">ERSPAN tunnel path and session details<\/title>/);
});

test("Part 3 BGP path question uses its local original exhibit", () => {
	const question = CCNP_ENCOR_PART3_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 69);
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);

	assert.equal(question.exhibitImage, "/images/encor-part3/redrawn/q69.svg");
	const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
	assert.ok(existsSync(exhibitPath));
	assert.match(readFileSync(exhibitPath, "utf8"), /<title id="title">BGP path choices between two autonomous systems<\/title>/);
});

test("Part 3 VACL question uses its local original exhibit", () => {
	const question = CCNP_ENCOR_PART3_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 70);
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);

	assert.equal(question.exhibitImage, "/images/encor-part3/redrawn/q70.svg");
	const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
	assert.ok(existsSync(exhibitPath));
	assert.match(readFileSync(exhibitPath, "utf8"), /<title id="title">VLAN 10 switch and host topology<\/title>/);
});

test("Part 3 HSRP question uses its local original exhibit", () => {
	const question = CCNP_ENCOR_PART3_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 5);
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);

	assert.equal(question.exhibitImage, "/images/encor-part3/redrawn/q5.svg");
	const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
	assert.ok(existsSync(exhibitPath));
	assert.match(readFileSync(exhibitPath, "utf8"), /<title id="title">HSRP gateway and spanning-tree topology<\/title>/);
});

test("Part 3 guest WLAN question uses its local original exhibit", () => {
	const question = CCNP_ENCOR_PART3_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 53);
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);

	assert.equal(question.exhibitImage, "/images/encor-part3/redrawn/q53.svg");
	const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
	assert.ok(existsSync(exhibitPath));
	assert.match(readFileSync(exhibitPath, "utf8"), /<title id="title">Customer guest WLAN peer policy<\/title>/);
});

test("EEM script answers omit option labels and render as code", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 73);
	assert.ok(question);
	assert.ok(question.options.every((option) => !/^Option [A-D]\b/i.test(option)));
	assert.ok(looksLikeCode(question.options[0]));
});

test("CoPP configuration answers omit option labels and render as code", () => {
	const question = CCNP_ENCOR_PART3_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 56);
	assert.ok(question);
	assert.ok(question.options.every((option) => !/^Option [A-D]\b/i.test(option)));
	assert.ok(question.options.slice(0, 2).every((option) => looksLikeCode(option)));
	assert.ok(looksLikeCode(question.options[3]));
});

test("Part 4 contains 83 valid questions with the expected interactive types", () => {
	assert.equal(CCNP_ENCOR_PART4_QUESTIONS.length, 83);
	assert.deepEqual(
		CCNP_ENCOR_PART4_QUESTIONS.map((question) => question.sourceQuestionNumber),
		Array.from({ length: 83 }, (_, index) => index + 1),
	);
	assert.ok(CCNP_ENCOR_PART4_QUESTIONS.every(isValidQuestion));
	assert.deepEqual(
		CCNP_ENCOR_PART4_QUESTIONS.reduce((counts, question) => {
			counts[question.type] = (counts[question.type] ?? 0) + 1;
			return counts;
		}, {}),
		{ single: 68, drag_drop: 12, multi: 3 },
	);

	const jsonQuestions = CCNP_ENCOR_PART4_QUESTIONS.filter(
		(question) => question.prompt === "Which JSON script is properly formatted?",
	);
	assert.equal(jsonQuestions.length, 2);
	assert.notDeepEqual(jsonQuestions[0].options, jsonQuestions[1].options);
	assert.match(jsonQuestions[0].explanation, /Option A is valid JSON/);
	assert.equal(
		CCNP_ENCOR_PART4_QUESTIONS[82].prompt,
		"Which API does Cisco Catalyst Center use to retrieve information about images?",
	);
});

test("Part 4 preserves the corrected SD-WAN answer and Python exhibit casing", () => {
	const sdWanQuestion = CCNP_ENCOR_PART4_QUESTIONS.find((question) => question.sourceQuestionNumber === 2);
	const pythonQuestion = CCNP_ENCOR_PART4_QUESTIONS.find((question) => question.sourceQuestionNumber === 53);

	assert.deepEqual(sdWanQuestion.answer, [1, 0, 0, 0, 1, 1]);
	assert.deepEqual(pythonQuestion.answer, [1, 4, 3]);
	assert.match(pythonQuestion.exhibit, /Device_Number/);
	assert.doesNotMatch(pythonQuestion.exhibit, /device_number/);
});

test("Part 4 question 4 has a valid Python loop matching its answer", () => {
	const question = CCNP_ENCOR_PART4_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 4);

	assert.match(question.exhibit, /^count = 8\nwhile count > 4:\n {4}print\(count\)\n {4}count -= 1$/);
	assert.equal(question.options[question.answer], "8 7 6 5");
});

test("Part 4 question 20 has an executable-looking Python exhibit with sample input", () => {
	const question = CCNP_ENCOR_PART4_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 20);

	assert.match(question.exhibit, /^vlan_list = "VLAN 10 => active"/);
	assert.match(question.exhibit, /for line in vlan_list\.split\("\\n"\):\n {8}if not line\.strip\(\):\n {12}continue/);
	assert.match(question.exhibit, /\n {4}return vlan_list_dict/);
	assert.equal(question.options[question.answer], "dictionary with a key-value pair");
});

test("Part 4 question 46 prints two correctly formatted dictionary entries", () => {
	const question = CCNP_ENCOR_PART4_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 46);

	assert.match(question.exhibit, /for key, value in args_dict\.items\(\):\n {4}txt = .+\n {4}print\(txt\)/);
	assert.equal(
		question.options[question.answer],
		"1st_item####### : 645298791871446\n2nd_item_that_must_display : jlugyydt##",
	);
});

test("Part 4 reviewed single-choice questions match their clarified stems and keys", () => {
	const questionByNumber = new Map(
		CCNP_ENCOR_PART4_QUESTIONS.map((question) => [question.sourceQuestionNumber, question]),
	);
	const privilegeQuestion = questionByNumber.get(5);
	const routeFilterQuestion = questionByNumber.get(14);
	const virtualLinkQuestion = questionByNumber.get(57);
	const siteAssignmentQuestion = questionByNumber.get(61);

	assert.match(privilegeQuestion.prompt, /local username configuration rather than the VTY line default/);
	assert.match(privilegeQuestion.options[privilegeQuestion.answer], /user “cisco” with privilege level 15/);
	assert.match(routeFilterQuestion.options[routeFilterQuestion.answer], /access-list 1 permit any/);
	assert.match(virtualLinkQuestion.prompt, /non-stub transit area/);
	assert.match(virtualLinkQuestion.options[virtualLinkQuestion.answer], /nonbackbone area to Area 0/);
	assert.match(siteAssignmentQuestion.prompt, /assigning a network device to a site/);
});

test("Part 4 RADIUS fallback answers require local authentication", () => {
	for (const sourceQuestionNumber of [67, 73]) {
		const question = CCNP_ENCOR_PART4_QUESTIONS.find(
			(entry) => entry.sourceQuestionNumber === sourceQuestionNumber,
		);

		assert.equal(question.options[question.answer], "aaa authentication login default group radius local");
	}
});

test("Part 4 question 65 distinguishes a Type 1 hypervisor from a hosted hypervisor", () => {
	const question = CCNP_ENCOR_PART4_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 65);

	assert.match(question.options[question.answer], /directly on server hardware without requiring a host operating system/);
});

test("Part 4 question 71 uses the NETCONF base namespace for its RPC", () => {
	const question = CCNP_ENCOR_PART4_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 71);

	assert.match(question.exhibit, /xmlns:nc="urn:ietf:params:xml:ns:netconf:base:1\.0"/);
});

test("Part 4 question 78 explains the 802.1Q priority field correctly", () => {
	const question = CCNP_ENCOR_PART4_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 78);

	assert.match(question.explanation, /3-bit field with values from 0 to 7/);
});

test("Part 4 question 72 explains the role of Catalyst Center northbound APIs", () => {
	const question = CCNP_ENCOR_PART4_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 72);

	assert.match(question.explanation, /intent-based capabilities to external applications/);
});

test("Part 4 has local redraws for every image exhibit", () => {
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);
	const imageQuestions = CCNP_ENCOR_PART4_QUESTIONS.filter((question) => question.exhibitImage);
	const promptsReferencingExhibits = CCNP_ENCOR_PART4_QUESTIONS.filter((question) =>
		/refer to (?:the )?(?:exhibit|terminal)/i.test(question.prompt),
	);

	assert.ok(promptsReferencingExhibits.every((question) =>
		question.exhibitQuality === "partial" ||
			question.exhibit ||
			question.exhibitImage ||
			question.exhibitDiagram ||
			question.exhibitPanels?.length,
	));
	assert.ok(imageQuestions.every((question) => {
		assert.match(question.exhibitImage, /^\/images\/encor-part4\/redrawn\/.+\.svg$/);
		const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
		assert.ok(existsSync(exhibitPath), question.exhibitImage);
		assert.match(readFileSync(exhibitPath, "utf8"), /<svg\b[^>]*\bwidth="\d+"[^>]*\bheight="\d+"/);
		return true;
	}));
	assert.deepEqual(
		imageQuestions.map((question) => question.sourceQuestionNumber),
		[3, 7, 14, 31, 39, 42, 77, 82],
	);
});

test("Part 5 has local redraws for its image exhibits", () => {
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);
	const imageQuestions = CCNP_ENCOR_PART5_QUESTIONS.filter((question) => question.exhibitImage);

	assert.deepEqual(
		imageQuestions.map((question) => question.sourceQuestionNumber),
		[8, 21, 25, 30, 31, 38, 39, 46, 48, 53, 57, 60, 64, 71, 77],
	);
	assert.ok(imageQuestions.every((question) => {
		assert.match(question.exhibitImage, /^\/images\/encor-part5\/redrawn\/q\d+\.svg$/);
		const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
		assert.ok(existsSync(exhibitPath), question.exhibitImage);
		assert.match(readFileSync(exhibitPath, "utf8"), /<svg\b[^>]*\bwidth="\d+"[^>]*\bheight="\d+"/);
		return true;
	}));
});

test("Part 3 matching and drag-and-drop questions preserve their answer mappings", () => {
	const questionByNumber = new Map(
		CCNP_ENCOR_PART3_QUESTIONS.map((question) => [question.sourceQuestionNumber, question]),
	);
	const qosQuestion = questionByNumber.get(21);
	const jsonQuestion = questionByNumber.get(67);
	const accessMapQuestion = questionByNumber.get(70);
	const disabledInterfacesQuestion = questionByNumber.get(73);

	assert.equal(qosQuestion.type, "match");
	assert.equal(qosQuestion.matchStyle, "numbers");
	assert.deepEqual(qosQuestion.answer, [0, 1, 0, 1, 0, 1]);
	assert.deepEqual(jsonQuestion.answer, [3, 1, 0, 5]);
	assert.equal(accessMapQuestion.dragDropAllowChoiceReuse, true);
	assert.deepEqual(accessMapQuestion.answer, [5, 5, 0, 1]);
	assert.equal(disabledInterfacesQuestion.answer, 2);
	assert.match(disabledInterfacesQuestion.options[2], /enabled.*!=.*"true"/s);
});

test("Part 3 Q76 presents TACACS+ logs as a terminal exhibit and stays single-select", () => {
	const question = CCNP_ENCOR_PART3_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 76);

	assert.equal(question.type, "single");
	assert.equal(question.exhibitLabel, "Terminal");
	assert.doesNotMatch(question.prompt, /AAA\/BIND|TPLUS:/);
	assert.match(question.exhibit, /AAA\/BIND\(00000055\)/);
	assert.match(question.exhibit, /Invalid AUTHEN packet \(check keys\)/);
	assert.equal(question.answer, 1);
	assert.match(question.options[question.answer], /key cisco123/);
});

test("Part 3 CLI and API output stays separate from question prompts", () => {
	for (const sourceQuestionNumber of [12, 15, 31, 33, 35, 39, 42, 49, 59, 60, 65]) {
		const question = CCNP_ENCOR_PART3_QUESTIONS.find(
			(entry) => entry.sourceQuestionNumber === sourceQuestionNumber,
		);

		assert.ok(question.exhibit, `Q${sourceQuestionNumber} has an exhibit`);
		assert.doesNotMatch(question.prompt, /R1#|R1\\(config\\)#|aaa new-model|ntp source|inventoryStatus/);
	}
});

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

	for (const format of Object.values(formats)) {
		const questions = format.createQuestions();
		assert.equal(questions.length, format.questionCount);
		assert.equal(new Set(questions.map((question) => question.prompt)).size, questions.length);
	}
});

test("v1.1 and v1.2 exam formats keep their question banks and sessions separate", () => {
	const question = {
		id: "encor-v11-only",
		type: "single",
		prompt: "Version-specific sentinel question",
		options: ["Answer A", "Answer B"],
		answer: 0,
	};
	const v11Formats = buildCcnpEncorExamFormatsForVersion([question], "v1.1");
	const v12Formats = buildCcnpEncorExamFormatsForVersion([question], "v1.2");
	const part8Ids = new Set(CCNP_ENCOR_PART8_QUESTIONS.map((entry) => entry.id));

	assert.equal(normalizeCcnpEncorVersion("v1.1"), "v1.1");
	assert.equal(normalizeCcnpEncorVersion("unknown"), "v1.2");
	assert.equal(v11Formats.all_questions.questionCount, 1);
	assert.equal(v12Formats.all_questions.questionCount, 51);
	assert.ok(v11Formats.all_questions.questionBank.every((entry) => !part8Ids.has(entry.id)));
	assert.ok(v12Formats.all_questions.questionBank.some((entry) => part8Ids.has(entry.id)));
	assert.equal(v11Formats.all_questions.sessionKey, "ccnp-encor-v1.1-bank-v2-all_questions-exam");
	assert.equal(v12Formats.all_questions.sessionKey, "ccnp-encor-v1.2-bank-v2-all_questions-exam");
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
		options: ["Answer A", "Answer B", "Answer C", "Answer D"],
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

test("every live-bank format creates a complete, valid, deduplicated exam", () => {
	const liveQuestions = Array.from({ length: 589 }, (_, index) => ({
		id: `ccnp-encor-live-${index + 1}`,
		type: "single",
		prompt: `Live ENCOR question ${index + 1}`,
		options: ["Answer A", "Answer B", "Answer C", "Answer D"],
		answer: index % 4,
	}));
	const formats = buildCcnpEncorExamFormats(liveQuestions);

	assert.deepEqual(Object.keys(formats), ["short", "medium", "long", "all_questions"]);
	for (const [examKey, format] of Object.entries(formats)) {
		const questions = format.createQuestions();
		assert.equal(questions.length, format.questionCount);
		assert.ok(questions.every(isValidQuestion));
		assert.equal(new Set(questions.map((question) => question.id)).size, format.questionCount);
		assert.equal(format.path, `/modules/programs/ccnp-encor/exam/${examKey}`);
	}
});

test("keeps answerable reference items and hides unanswerable items from All Questions", () => {
	const completeQuestions = Array.from({ length: 150 }, (_, index) => ({
		id: `ccnp-encor-complete-${index + 1}`,
		type: "single",
		prompt: `Complete ENCOR question ${index + 1}`,
		options: ["Answer A", "Answer B", "Answer C", "Answer D"],
		answer: 0,
	}));
	const allQuestionsOnly = [
		{
			id: "ccnp-encor-missing-exhibit",
			type: "single",
			prompt: "ENCOR question whose exhibit is missing",
			options: ["Answer A", "Answer B"],
			answer: 0,
			allQuestionsOnly: true,
			missingExhibit: true,
		},
		{
			id: "ccnp-encor-unparsed-source",
			type: "study",
			prompt: "ENCOR source question with unparsed choices",
			allQuestionsOnly: true,
		},
		{
			id: "ccnp-encor-incomplete-answer",
			type: "single",
			prompt: "ENCOR source question with an incomplete answer",
			options: ["Answer A", "Answer B"],
			answer: 0,
			allQuestionsOnly: true,
			incompleteReason: "The source answer could not be verified.",
		},
	];
	const formats = buildCcnpEncorExamFormats([...completeQuestions, ...allQuestionsOnly]);
	assert.equal(formats.short.questionCount, 50);
	assert.equal(formats.medium.questionCount, 100);
	assert.equal(formats.long.questionCount, 150);
	assert.equal(formats.all_questions.questionCount, 151);
	assert.ok(formats.short.questionBank.every((question) => !question.allQuestionsOnly));
	assert.deepEqual(
		formats.all_questions.createQuestions().slice(-1).map((question) => question.id),
		["ccnp-encor-missing-exhibit"],
	);
	assert.ok(formats.all_questions.questionBank.every((question) =>
		question.type !== "study" && !question.incompleteReason,
	));

	const unanswerableFormats = buildCcnpEncorExamFormats([allQuestionsOnly[1]]);
	assert.equal(unanswerableFormats.all_questions, undefined);
});

test("recovers answer choices for an incomplete Supabase item with a unique bundled match", () => {
	const question = {
		bankId: 7001,
		type: "study",
		prompt: "Which two security mechanisms are used by Cisco Threat Defense to gain visibility into the most dangerous cyber threats? (Choose two)",
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const formats = buildCcnpEncorExamFormats([question]);
	const [recoveredQuestion] = formats.all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 7001);
	assert.equal(recoveredQuestion.type, "multi");
	assert.equal(recoveredQuestion.options.length, 5);
	assert.deepEqual(recoveredQuestion.answer, [1, 3]);
	assert.equal(isValidQuestion(recoveredQuestion), true);
});

test("recovers the ACL drag-and-drop item when the live prompt adds an exhibit lead-in", () => {
	const question = {
		bankId: 7005,
		type: "study",
		prompt: "Refer to the exhibit. Drag and drop the code snippets from the bottom onto the blanks in the code to construct a request that configures a deny rule on an access list.",
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const [recoveredQuestion] = buildCcnpEncorExamFormats([question]).all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 7005);
	assert.equal(recoveredQuestion.id, "ccnp-encor-part1-q2");
	assert.equal(recoveredQuestion.type, "drag_drop");
	assert.deepEqual(recoveredQuestion.choices, ["access-list-seq-rule", "deny", "ip", "dst-any"]);
	assert.deepEqual(recoveredQuestion.answer, [0, 1, 2, 3]);
	assert.equal(isValidQuestion(recoveredQuestion), true);
});

test("recovers a Supabase prompt with a missing middle section only when the match is unique", () => {
	const question = {
		bankId: 7002,
		type: "study",
		prompt: "Refer to the exhibit. A network engineer must log in to the Which credentials allow console access?",
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const [recoveredQuestion] = buildCcnpEncorExamFormats([question]).all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 7002);
	assert.equal(recoveredQuestion.type, "single");
	assert.equal(recoveredQuestion.options.length, 4);
	assert.equal(recoveredQuestion.answer, 2);
	assert.match(recoveredQuestion.exhibit, /aaa authentication login group2 group radius local/);

	const unmatchedQuestion = {
		...question,
		bankId: 7003,
		prompt: "Refer to the exhibit. A network engineer must log in to the switch. Which credentials allow console access?",
	};
	const unmatchedFormats = buildCcnpEncorExamFormats([unmatchedQuestion]);
	assert.equal(unmatchedFormats.all_questions, undefined);
});

test("recovers the truncated router-B configuration prompt to its reviewed exhibit question", () => {
	const question = {
		bankId: 6860,
		type: "study",
		prompt: "Refer to the exhibit. A network administrator must configure Which configuration must be applied?",
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const [recoveredQuestion] = buildCcnpEncorExamFormats([question]).all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 6860);
	assert.equal(recoveredQuestion.id, "ccnp-encor-part1-q4");
	assert.equal(recoveredQuestion.type, "single");
	assert.equal(recoveredQuestion.answer, 3);
	assert.equal(recoveredQuestion.exhibitDiagram.title, "Router B access-list topology");
	assert.equal(isValidQuestion(recoveredQuestion), true);
});

test("uses choice content to recover a repeated generic JSON-question prompt", () => {
	const question = {
		bankId: 6869,
		type: "study",
		prompt: "Which JSON script is properly formatted?",
		recoveryOptions: [
			'{"car": [{"type": "Ford", "color": "red", "year": "1998"}]}',
			'{"truck": [{"type": "Dodge", "color": "blue" "year": "2015"}]}',
			'{"device": [{"type": "switch, "model": "Catalyst"}]}',
			'{"book": ["title": "Engineering", "edition": "4"]}',
		],
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const [recoveredQuestion] = buildCcnpEncorExamFormats([question]).all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 6869);
	assert.equal(recoveredQuestion.id, "ccnp-encor-part1-q13");
	assert.equal(recoveredQuestion.type, "single");
	assert.equal(recoveredQuestion.answer, 0);
	assert.equal(isValidQuestion(recoveredQuestion), true);
});

test("recovers a reviewed question when answer text is appended to its source prompt", () => {
	const question = {
		bankId: 7115,
		topic: "ENCOR Part 4",
		type: "study",
		prompt: "High bandwidth utilization is occurring on interface Gig0/1 of a router. An engineer must identify the flows that are consuming the most bandwidth. Cisco Catalyst Center is used as a flow exporter and is configured with the IP address 192.168.23.1 and UDP port 23000. Which configuration must be applied to set NetFlow data export and capture on the router? Option A R1(config)# ip flow-export Option C R1(config)# ip flow-export version 9",
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const [recoveredQuestion] = buildCcnpEncorExamFormats([question]).all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 7115);
	assert.equal(recoveredQuestion.id, "ccnp-encor-part4-q68");
	assert.equal(recoveredQuestion.type, "single");
	assert.equal(recoveredQuestion.answer, 2);
	assert.equal(isValidQuestion(recoveredQuestion), true);
});

test("uses a unique same-part choice match when an exhibit prompt is incomplete", () => {
	const question = {
		bankId: 6898,
		topic: "ENCOR Part 1",
		type: "study",
		prompt: "Which two effects are caused by this configuration?",
		recoveryOptions: [
			"R1 becomes the active router",
			"R1 becomes the standby router",
			"If R2 goes down, R1 becomes active but reverts to standby when R2 comes back online",
			"If R1 goes down, R2 becomes active but reverts to standby when R1 comes back online",
			"If R1 goes down, R2 becomes active and remains the active device when R1 comes back online",
		],
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const [recoveredQuestion] = buildCcnpEncorExamFormats([question]).all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 6898);
	assert.equal(recoveredQuestion.id, "ccnp-encor-part1-q42");
	assert.equal(recoveredQuestion.type, "multi");
	assert.deepEqual(recoveredQuestion.answer, [0, 4]);
	assert.equal(isValidQuestion(recoveredQuestion), true);
});

test("recovers the Catalyst Center hostname question with its answer choices", () => {
	const question = {
		bankId: 6895,
		type: "study",
		prompt: "Refer to the exhibit. Which code displays the hostname of each network device returned by Cisco Catalyst Center?",
		recoveryOptions: [
			"print(dnac.get_devices)",
			'for device in response.json()["response"]: print(device["hostname"])',
			'for device in response["hostname"]: print(device.json())',
			'print(response.status_code["hostname"])',
		],
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const [recoveredQuestion] = buildCcnpEncorExamFormats([question]).all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 6895);
	assert.equal(recoveredQuestion.id, "ccnp-encor-recovery-catalyst-center-hostname");
	assert.equal(recoveredQuestion.type, "single");
	assert.equal(recoveredQuestion.answer, 1);
	assert.match(recoveredQuestion.options[1], /response\.json\(\)\["response"\]/);
	assert.equal(isValidQuestion(recoveredQuestion), true);
});

test("recovers incomplete prompts from bundled latest-addition questions", () => {
	const question = {
		bankId: 7004,
		type: "study",
		prompt: "A router already has AAA and HTTPS configured. Which two additions enable RESTCONF access and exec authorization? (Choose two)",
		incompleteReason: "The source choices or answer could not be converted into a gradable question.",
	};
	const [recoveredQuestion] = buildCcnpEncorExamFormats([question]).all_questions.createQuestions();

	assert.equal(recoveredQuestion.bankId, 7004);
	assert.equal(recoveredQuestion.type, "multi");
	assert.equal(recoveredQuestion.options.length, 4);
	assert.deepEqual(recoveredQuestion.answer, [0, 1]);
});

test("makes standard formats available from the full valid bank when complete-only questions are insufficient", () => {
	const questions = Array.from({ length: 589 }, (_, index) => ({
		id: `ccnp-encor-reference-${index + 1}`,
		type: "single",
		prompt: `Reference-only ENCOR question ${index + 1}`,
		options: ["Answer A", "Answer B", "Answer C", "Answer D"],
		answer: index % 4,
		allQuestionsOnly: true,
		missingExhibit: true,
	}));
	const formats = buildCcnpEncorExamFormats(questions);

	assert.deepEqual(Object.keys(formats), ["short", "medium", "long", "all_questions"]);
	for (const [examKey, format] of Object.entries(formats)) {
		const examQuestions = format.createQuestions();
		assert.equal(examQuestions.length, format.questionCount);
		assert.ok(examQuestions.every(isValidQuestion));
		assert.equal(new Set(examQuestions.map((question) => question.id)).size, format.questionCount);
		assert.equal(format.path, `/modules/programs/ccnp-encor/exam/${examKey}`);
	}
});

test("deduplicates identical questions without dropping distinct answer variants", () => {
	const question = {
		type: "single",
		prompt: "Which behavior does this feature provide?",
		options: ["Answer A", "Answer B"],
		answer: 0,
	};
	const formats = buildCcnpEncorExamFormats([
		{ ...question, id: "duplicate-a" },
		{ ...question, id: "duplicate-b" },
		{ ...question, id: "variant", answer: 1 },
	]);

	assert.equal(formats.all_questions.questionCount, 2);
	assert.equal(formats.short, undefined);
});

test("isolates the newest part in the review preview", () => {
	const latestPartQuestions = Array.from({ length: 64 }, (_, index) => ({
		id: `ccnp-encor-part2-q${index + 1}`,
		type: "single",
		prompt: `Additional Part 2 question ${index + 1}`,
		options: ["Option A", "Option B", "Option C", "Option D"],
		answer: 0,
	}));
	const formats = buildCcnpEncorExamFormats(CCNP_ENCOR_PART1_QUESTIONS, latestPartQuestions);

	assert.equal(formats.all_questions.questionCount, CCNP_ENCOR_PART1_QUESTIONS.length);
	for (const key of ["short", "all_questions"]) {
		assert.equal(formats[key].questionBank.length, CCNP_ENCOR_PART1_QUESTIONS.length, `${key} excludes the newest part`);
	}
	assert.equal(formats.latest_addition.questionCount, latestPartQuestions.length);
	assert.deepEqual(
		new Set(formats.latest_addition.questionBank.map((question) => question.id)),
		new Set(latestPartQuestions.map((question) => question.id)),
	);
	assert.ok(latestPartQuestions.every((question) => !formats.short.questionBank.includes(question)));
	assert.ok(latestPartQuestions.every((question) => !formats.all_questions.questionBank.includes(question)));
	assert.equal(formats.latest_addition.isReviewPreview, true);
	assert.equal(formats.latest_addition.durationSeconds, null);
});

test("Parts 5-8 are reviewed and included in standard exams", () => {
	const standardFormats = Object.values(CCNP_ENCOR_EXAM_FORMATS)
		.filter((format) => format !== CCNP_ENCOR_EXAM_FORMATS.latest_addition);
	const standardQuestionBank = CCNP_ENCOR_EXAM_FORMATS.all_questions.questionBank;
	const standardQuestionIds = new Set(standardQuestionBank.map((question) => question.id));
	const normalizePrompt = (prompt) => prompt
		.replace(/\bdrag and drop\b/i, "Match")
		.trim()
		.replace(/\s+/g, " ")
		.toLowerCase();
	const standardQuestionPrompts = new Set(standardQuestionBank.map((question) => normalizePrompt(question.prompt)));

	assert.equal(CCNP_ENCOR_EXAM_FORMATS.latest_addition, undefined);
	assert.ok(CCNP_ENCOR_PART4_QUESTIONS.every((question) => standardQuestionIds.has(question.id)));
	assert.ok(CCNP_ENCOR_PART2_QUESTIONS.every((question) => standardQuestionPrompts.has(normalizePrompt(question.prompt))));
	assert.ok(CCNP_ENCOR_PART3_QUESTIONS.every((question) => standardQuestionPrompts.has(normalizePrompt(question.prompt))));
	assert.ok(CCNP_ENCOR_PART5_QUESTIONS.every((question) => standardQuestionPrompts.has(
		normalizePrompt(normalizeEncorNumberedLeftToRightQuestion(question).prompt),
	)));
	assert.ok(CCNP_ENCOR_PART6_QUESTIONS.every((question) => standardQuestionPrompts.has(
		normalizePrompt(normalizeEncorNumberedLeftToRightQuestion(question).prompt),
	)));
	assert.ok(CCNP_ENCOR_PART7_QUESTIONS.every((question) => standardQuestionPrompts.has(
		normalizePrompt(normalizeEncorNumberedLeftToRightQuestion(question).prompt),
	)));
	assert.ok(CCNP_ENCOR_PART8_QUESTIONS.every((question) => standardQuestionIds.has(question.id)));

	const liveFormats = buildCcnpEncorExamFormats([
		...CCNP_ENCOR_PART1_QUESTIONS,
		...CCNP_ENCOR_PART8_QUESTIONS,
	]);
	assert.equal(liveFormats.latest_addition, undefined);
	assert.ok(CCNP_ENCOR_PART8_QUESTIONS.every((question) =>
		liveFormats.all_questions.questionBank.some((entry) => entry.id === question.id),
	));

	for (const format of standardFormats) {
		assert.ok(
			CCNP_ENCOR_PART2_QUESTIONS.every((partQuestion) =>
				format.questionBank.some((question) =>
					normalizePrompt(question.prompt) === normalizePrompt(partQuestion.prompt),
				),
			),
			`${format.name} contains the reviewed Part 2 questions`,
		);
	}

	for (const format of standardFormats) {
		assert.ok(
			CCNP_ENCOR_PART4_QUESTIONS.every((partQuestion) =>
				format.questionBank.some((question) =>
					normalizePrompt(question.prompt) === normalizePrompt(partQuestion.prompt),
				),
			),
			`${format.name} contains the reviewed Part 4 questions`,
		);
	}

	assert.equal(CCNP_ENCOR_PART5_QUESTIONS.length, 78);
	assert.equal(CCNP_ENCOR_PART6_QUESTIONS.length, 78);
	assert.deepEqual(
		CCNP_ENCOR_PART5_QUESTIONS.map((question) => question.sourceQuestionNumber),
		Array.from({ length: 78 }, (_, index) => index + 1),
	);
	assert.equal(new Set(CCNP_ENCOR_PART5_QUESTIONS.map((question) => question.prompt)).size, 78);
	assert.ok(CCNP_ENCOR_PART5_QUESTIONS.every(isValidQuestion));
	assert.ok(CCNP_ENCOR_PART6_QUESTIONS.every(isValidQuestion));
	assert.equal(CCNP_ENCOR_PART7_QUESTIONS.length, 108);
	assert.deepEqual(
		CCNP_ENCOR_PART7_QUESTIONS.map((question) => question.sourceQuestionNumber),
		Array.from({ length: 108 }, (_, index) => index + 1),
	);
	assert.equal(new Set(CCNP_ENCOR_PART7_QUESTIONS.map((question) => question.id)).size, 108);
	assert.ok(CCNP_ENCOR_PART7_QUESTIONS.every(isValidQuestion));
	assert.equal(CCNP_ENCOR_PART8_QUESTIONS.length, 50);
	assert.deepEqual(
		CCNP_ENCOR_PART8_QUESTIONS.map((question) => question.sourceQuestionNumber),
		Array.from({ length: 50 }, (_, index) => index + 1),
	);
	assert.equal(new Set(CCNP_ENCOR_PART8_QUESTIONS.map((question) => question.id)).size, 50);
	assert.ok(CCNP_ENCOR_PART8_QUESTIONS.every(isValidQuestion));
});

test("Part 8 uses numbered matching, preserves code blanks, and redraws exhibits locally", () => {
	const questionByNumber = new Map(
		CCNP_ENCOR_PART8_QUESTIONS.map((question) => [question.sourceQuestionNumber, question]),
	);
	const runtimeQuestionByNumber = new Map(
		CCNP_ENCOR_EXAM_FORMATS.all_questions.questionBank.map((question) => [
			question.sourceQuestionNumber,
			question,
		]),
	);
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);
	const imageQuestions = CCNP_ENCOR_PART8_QUESTIONS.filter((question) => question.exhibitImage);
	const matchQuestions = [5, 10, 31, 32].map((number) => questionByNumber.get(number));

	assert.deepEqual(
		CCNP_ENCOR_PART8_QUESTIONS.reduce((counts, question) => {
			counts[question.type] = (counts[question.type] ?? 0) + 1;
			return counts;
		}, {}),
		{ single: 37, multi: 7, match: 4, drag_drop: 2 },
	);
	assert.ok(matchQuestions.every((question) =>
		question.type === "match" &&
		question.matchStyle === "numbers" &&
		isValidQuestion(question) &&
		runtimeQuestionByNumber.get(question.sourceQuestionNumber)?.matchStyle === "numbers",
	));
	assert.deepEqual(questionByNumber.get(5).answer, [0, 1, 2]);
	assert.deepEqual(questionByNumber.get(6).answer, [0, 2, 5]);
	assert.deepEqual(questionByNumber.get(10).answer, [0, 1, 2]);
	assert.deepEqual(questionByNumber.get(28).answer, [2, 1, 0]);
	assert.deepEqual(questionByNumber.get(31).answer, [0, 1, 2, 3]);
	assert.deepEqual(questionByNumber.get(32).answer, [0, 0, 1, 1]);
	assert.ok([6, 28].every((number) =>
		questionByNumber.get(number).type === "drag_drop" &&
		/Blank 1/.test(questionByNumber.get(number).exhibit) &&
		isValidQuestion(questionByNumber.get(number)),
	));
	assert.equal(questionByNumber.get(17).answer, 3);
	assert.equal(questionByNumber.get(41).answer, 1);
	assert.deepEqual(imageQuestions.map((question) => question.sourceQuestionNumber), [17, 18]);
	assert.ok(imageQuestions.every((question) => {
		assert.match(question.exhibitImage, /^\/images\/encor-part8\/redrawn\/q\d+\.svg$/);
		const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
		assert.ok(existsSync(exhibitPath), question.exhibitImage);
		assert.match(readFileSync(exhibitPath, "utf8"), /<svg\b[^>]*\bwidth="\d+"[^>]*\bheight="\d+"/);
		return true;
	}));
});

test("hides redundant drag-and-drop images but keeps image-only blank layouts", () => {
	const imageBackedDragDropQuestions = [
		...CCNP_ENCOR_PART3_QUESTIONS.map((question) => [3, question]),
		...CCNP_ENCOR_PART5_QUESTIONS.map((question) => [5, question]),
		...CCNP_ENCOR_PART7_QUESTIONS.map((question) => [7, question]),
	]
		.map(([part, question]) => ({ part, question }))
		.filter(({ question }) => question.type === "drag_drop" && question.exhibitImage);
	const hiddenQuestionIds = imageBackedDragDropQuestions
		.filter(({ question }) => shouldHideEncorRedundantMatchingImage(question))
		.map(({ question }) => question.id)
		.sort();
	const preservedQuestionIds = imageBackedDragDropQuestions
		.filter(({ question }) => !shouldHideEncorRedundantMatchingImage(question))
		.map(({ question }) => question.id)
		.sort();

	assert.deepEqual(hiddenQuestionIds, [
		"ccnp-encor-part5-q30",
		"ccnp-encor-part5-q38",
		"ccnp-encor-part5-q39",
		"ccnp-encor-part5-q46",
		"ccnp-encor-part5-q48",
		"ccnp-encor-part5-q57",
		"ccnp-encor-part5-q60",
		"ccnp-encor-part5-q64",
		"ccnp-encor-part5-q77",
		"ccnp-encor-part7-q9",
	].sort());
	assert.deepEqual(preservedQuestionIds, [
		"ccnp-encor-part3-q70",
		"ccnp-encor-part7-q29",
		"ccnp-encor-part7-q47",
		"ccnp-encor-part7-q86",
	].sort());
	const numberedPart7Match = CCNP_ENCOR_EXAM_FORMATS.all_questions.questionBank.find(
		(question) => question.id === "ccnp-encor-part7-q9",
	);
	assert.equal(numberedPart7Match.type, "match");
	assert.equal(shouldHideEncorRedundantMatchingImage(numberedPart7Match), true);
});

test("Part 7 referenced exhibits are present, local, and source-aligned", () => {
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);
	const referencedQuestions = CCNP_ENCOR_PART7_QUESTIONS.filter((question) =>
		/refer to (?:the )?(?:exhibit|terminal)|output in the exhibit|shown in the exhibit/i.test(question.prompt),
	);
	const imageQuestions = CCNP_ENCOR_PART7_QUESTIONS.filter((question) => question.exhibitImage);
	const questionById = new Map(CCNP_ENCOR_PART7_QUESTIONS.map((question) => [question.id, question]));

	assert.ok(referencedQuestions.length > 0);
	assert.ok(referencedQuestions.every((question) =>
		question.exhibit ||
		question.exhibitImage ||
		question.exhibitDiagram ||
		question.exhibitPanels?.length,
	));
	assert.ok(imageQuestions.every((question) => {
		assert.match(question.exhibitImage, /^\/images\/encor-part7\/redrawn\/q\d+\.svg$/);
		const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
		assert.ok(existsSync(exhibitPath), question.exhibitImage);
		assert.match(readFileSync(exhibitPath, "utf8"), /<svg\b[^>]*\bwidth="\d+"[^>]*\bheight="\d+"/);
		return true;
	}));

	const catalystCenterQuestion = questionById.get("ccnp-encor-part7-q87");
	assert.match(catalystCenterQuestion.exhibit, /404 Not Found/);
	assert.equal(catalystCenterQuestion.answer, 2);

	const jsonAddressQuestion = questionById.get("ccnp-encor-part7-q78");
	assert.match(jsonAddressQuestion.exhibit, /"address":\[\{/);
	assert.equal(jsonAddressQuestion.answer, 3);

	const jsonRpcQuestion = questionById.get("ccnp-encor-part7-q106");
	assert.match(jsonRpcQuestion.exhibit, /"result":\{"body"/);
	assert.equal(jsonRpcQuestion.answer, 2);
});

test("ENCOR A-D choices are native options, not embedded exhibits", () => {
	const publicDirectory = new URL("../../../../../../../../public/", import.meta.url);
	const encorBanks = [
		CCNP_ENCOR_PART1_QUESTIONS,
		CCNP_ENCOR_PART2_QUESTIONS,
		CCNP_ENCOR_PART3_QUESTIONS,
		CCNP_ENCOR_PART4_QUESTIONS,
		CCNP_ENCOR_PART5_QUESTIONS,
		CCNP_ENCOR_PART6_QUESTIONS,
		CCNP_ENCOR_PART7_QUESTIONS,
		CCNP_ENCOR_PART8_QUESTIONS,
	];
	const exhibitChoiceQuestions = encorBanks.flat().filter((question) => {
		const exhibitParts = [
			question.exhibit,
			JSON.stringify(question.exhibitPanels ?? ""),
			JSON.stringify(question.exhibitDiagram ?? ""),
		];
		if (question.exhibitImage && /\.svg$/i.test(question.exhibitImage)) {
			const exhibitPath = new URL(question.exhibitImage.slice(1), publicDirectory);
			if (existsSync(exhibitPath)) exhibitParts.push(readFileSync(exhibitPath, "utf8"));
		}
		const exhibitContent = exhibitParts.join("\n");
		return /\bOption [A-D]\b/.test(exhibitContent) ||
			/(?:^|\n)\s*[A-D][.):]\s+\S/m.test(exhibitContent);
	});
	const optionLabelAnswers = encorBanks.flat().filter((question) =>
		typeof question.answer === "string" && /^Option [A-D]$/.test(question.answer),
	);
	const placeholderOptionQuestions = encorBanks.flat().filter((question) =>
		Array.isArray(question.options) &&
		question.options.some((option) => /^Use Option [A-D]$/i.test(option)),
	);
	const questionByNumber = new Map(
		CCNP_ENCOR_PART7_QUESTIONS.map((question) => [question.sourceQuestionNumber, question]),
	);
	const erspanQuestion = questionByNumber.get(44);
	const ipsecQuestion = questionByNumber.get(62);
	const netflowQuestion = questionByNumber.get(73);
	const vrfQuestion = questionByNumber.get(90);
	const samplerQuestion = CCNP_ENCOR_PART2_QUESTIONS.find((question) =>
		question.sourceQuestionNumber === 80,
	);

	assert.deepEqual(exhibitChoiceQuestions, []);
	assert.deepEqual(optionLabelAnswers, []);
	assert.deepEqual(placeholderOptionQuestions, []);
	assert.ok([erspanQuestion, ipsecQuestion].every((question) =>
		question.type === "single" &&
		question.options.length === 4 &&
		isValidQuestion(question) &&
		CCNP_ENCOR_EXAM_FORMATS.all_questions.questionBank.includes(question) &&
		question.exhibitImage === undefined,
	));
	assert.equal(erspanQuestion.answer, 3);
	assert.match(erspanQuestion.prompt, /source IP 172\.30\.120\.2 and destination IP 172\.30\.130\.2/);
	assert.match(erspanQuestion.options[3], /destination ip address 172\.30\.130\.2; origin ip address 172\.30\.120\.2/);
	assert.equal(ipsecQuestion.answer, 2);
	assert.match(ipsecQuestion.prompt, /peer is 10\.0\.2\.1.*crypto map is CRYPTOMAP 10.*ACL 100/s);
	assert.match(ipsecQuestion.options[2], /set peer 10\.0\.2\.1; match address 100/);
	assert.equal(netflowQuestion.type, "single");
	assert.ok(isValidQuestion(netflowQuestion));
	assert.equal(netflowQuestion.answer, 1);
	assert.deepEqual(netflowQuestion.options, [
		"match ipv6 traffic-class; match ipv6 protocol",
		"match interface input; match interface output",
		"match transport source-port; match transport destination-port",
		"match ipv4 source address; match ipv4 destination address",
	]);
	assert.match(netflowQuestion.exhibit, /transport udp 90$/);
	assert.equal(vrfQuestion.type, "single");
	assert.ok(isValidQuestion(vrfQuestion));
	assert.equal(vrfQuestion.answer, 0);
	assert.match(vrfQuestion.exhibit, /"address-family": \{"ipv6": \{\}\}/);
	assert.deepEqual(vrfQuestion.options, [
		"if (\"address-family\" in VRF) and (\"ipv6\" in VRF[\"address-family\"]):",
		"if \"ipv6\" in VRF:",
		"if (\"ipv6\" in VRF[\"address-family\"]) and (\"address-family\" in VRF):",
		"if \"ipv6\" in VRF[\"address-family\"]:",
	]);
	assert.equal(samplerQuestion.type, "single");
	assert.ok(isValidQuestion(samplerQuestion));
	assert.equal(samplerQuestion.answer, 2);
	assert.equal(samplerQuestion.exhibitPanels, undefined);
	assert.deepEqual(samplerQuestion.options, [
		"sampler SAMPLER-1\n mode random 1-out-of 2\n flow FLOW-MONITOR-1\n\ninterface GigabitEthernet0/0/0\n ip flow monitor SAMPLER-1 input",
		"sampler SAMPLER-1\n no mode random 1-out-of 2\n mode percent 50\n\ninterface GigabitEthernet0/0/0\n ip flow monitor FLOW-MONITOR-1 sampler SAMPLER-1 input",
		"interface GigabitEthernet0/0/0\n ip flow monitor FLOW-MONITOR-1 sampler SAMPLER-1 input",
		"flow monitor FLOW-MONITOR-1\n record v4_r1\n sampler SAMPLER-1\n\ninterface GigabitEthernet0/0/0\n ip flow monitor FLOW-MONITOR-1 sampler SAMPLER-1 input",
	]);
});

test("Part 7 keeps code drags and numbers its left-to-right matches", () => {
	const dragDropQuestions = CCNP_ENCOR_PART7_QUESTIONS.filter((question) =>
		/drag and drop/i.test(question.prompt),
	);
	const questionByNumber = new Map(
		dragDropQuestions.map((question) => [question.sourceQuestionNumber, question]),
	);
	const runtimeQuestionByNumber = new Map(
		CCNP_ENCOR_EXAM_FORMATS.all_questions.questionBank
			.filter((question) => question.id.startsWith("ccnp-encor-part7-"))
			.map((question) => [question.sourceQuestionNumber, question]),
	);

	assert.deepEqual(
		dragDropQuestions.map((question) => question.sourceQuestionNumber),
		[9, 29, 40, 47, 86],
	);
	assert.ok(dragDropQuestions.every((question) =>
		question.type === "drag_drop" && isValidQuestion(question),
	));
	assert.ok(dragDropQuestions.every((question) =>
		runtimeQuestionByNumber.has(question.sourceQuestionNumber),
	));

	assert.deepEqual(questionByNumber.get(9).answer, [0, 0, 1, 1]);
	assert.equal(questionByNumber.get(9).dragDropAllowChoiceReuse, true);
	assert.equal(runtimeQuestionByNumber.get(9).type, "match");
	assert.equal(runtimeQuestionByNumber.get(9).matchStyle, "numbers");
	assert.deepEqual(questionByNumber.get(29).answer, [0, 1, 2, 3, 4]);
	assert.equal(runtimeQuestionByNumber.get(29).type, "drag_drop");
	assert.deepEqual(questionByNumber.get(40).items, ["leaf-list", "list", "leaf", "container"]);
	assert.deepEqual(questionByNumber.get(40).answer, [0, 1, 2, 3]);
	assert.equal(runtimeQuestionByNumber.get(40).type, "match");
	assert.equal(runtimeQuestionByNumber.get(40).matchStyle, "numbers");
	assert.deepEqual(questionByNumber.get(47).answer, [0, 1, 2]);
	assert.equal(runtimeQuestionByNumber.get(47).type, "drag_drop");
	assert.deepEqual(questionByNumber.get(86).answer, [0, 1, 2, 3]);
	assert.equal(runtimeQuestionByNumber.get(86).type, "drag_drop");
});

test("Part 5 drag-and-drop questions align draggable sides with their prompts", () => {
	const questionByNumber = new Map(
		CCNP_ENCOR_PART5_QUESTIONS.map((question) => [question.sourceQuestionNumber, question]),
	);
	const codeBlankQuestions = [30, 39, 60].map((number) => questionByNumber.get(number));

	assert.ok(codeBlankQuestions.every((question) =>
		question.type === "drag_drop" &&
		question.dragDropMode === undefined &&
		question.items.length === question.answer.length &&
		question.choices.length > question.items.length &&
		isValidQuestion(question),
	));
	assert.equal(questionByNumber.get(30).items.length, 3);
	assert.equal(questionByNumber.get(30).choices.length, 5);
	assert.deepEqual(questionByNumber.get(30).answer, [0, 1, 2]);

	const sdAccessQuestion = questionByNumber.get(38);
	assert.deepEqual(sdAccessQuestion.items, ["Control-plane node", "Border node", "Edge node"]);
	assert.deepEqual(sdAccessQuestion.choices, [
		"Maintains endpoint-ID to location mappings",
		"Connects the fabric to external Layer 3 networks",
		"Connects wired endpoints to the fabric",
		"Provides wireless-controller services for APs and wireless endpoints",
	]);
	assert.equal(sdAccessQuestion.dragDropMode, "items-to-choices");
	assert.equal(sdAccessQuestion.dragDropAllowChoiceReuse, false);
	assert.deepEqual(sdAccessQuestion.answer, [0, 1, 2]);
	assert.deepEqual(questionByNumber.get(47).items, ["VNID", "NVE", "VTEP", "VXLAN"]);
	assert.deepEqual(questionByNumber.get(47).answer, [0, 2, 1, 3]);
	assert.deepEqual(questionByNumber.get(67).items, [
		"Secure Network Analytics",
		"Secure Email Gateway",
		"Secure Endpoint",
		"Umbrella",
		"Firepower Threat Defense",
	]);
});

test("Part 6 drag-and-drop questions preserve source options and mappings", () => {
	const dragDropQuestions = CCNP_ENCOR_PART6_QUESTIONS.filter((question) =>
		question.type === "drag_drop",
	);
	const questionByNumber = new Map(
		dragDropQuestions.map((question) => [question.sourceQuestionNumber, question]),
	);

	assert.deepEqual(
		dragDropQuestions.map((question) => question.sourceQuestionNumber),
		[16, 25, 29, 77],
	);
	assert.ok(dragDropQuestions.every((question) =>
		question.type === "drag_drop" && isValidQuestion(question),
	));
	assert.ok(dragDropQuestions.every((question) =>
		CCNP_ENCOR_EXAM_FORMATS.all_questions.questionBank.some((entry) => entry.id === question.id),
	));
	assert.ok([16, 25, 29].every((number) =>
		CCNP_ENCOR_EXAM_FORMATS.all_questions.questionBank.some((question) =>
			question.id === `ccnp-encor-part6-q${number}` &&
			question.type === "match" &&
			question.matchStyle === "numbers",
		),
	));
	assert.deepEqual(questionByNumber.get(16).answer, [1, 1, 0]);
	assert.deepEqual(questionByNumber.get(25).answer, [0, 1, 1, 0]);
	assert.deepEqual(questionByNumber.get(29).answer, [0, 2, 1, 0]);
	const restconfQuestion = questionByNumber.get(77);
	assert.equal(restconfQuestion.items.length, 3);
	assert.equal(restconfQuestion.choices.length, 6);
	assert.deepEqual(restconfQuestion.answer, [5, 3, 2]);
	assert.equal(restconfQuestion.exhibitLabel, "RESTCONF response");
	const response = JSON.parse(restconfQuestion.exhibit);
	assert.equal(
		response["Cisco-IOS-XE-native:GigabitEthernet"].ip.address.primary.address,
		"10.0.0.151",
	);
});

test("converts every ENCOR left-to-right question to numbered matching", () => {
	const sourceQuestions = [
		CCNP_ENCOR_PART1_QUESTIONS,
		CCNP_ENCOR_PART2_QUESTIONS,
		CCNP_ENCOR_PART3_QUESTIONS,
		CCNP_ENCOR_PART4_QUESTIONS,
		CCNP_ENCOR_PART5_QUESTIONS,
		CCNP_ENCOR_PART6_QUESTIONS,
		CCNP_ENCOR_PART7_QUESTIONS,
		CCNP_ENCOR_PART8_QUESTIONS,
		CCNP_ENCOR_PART8_QUESTIONS,
	].flat();
	const selectionIds = new Set(["ccnp-encor-part6-q43", "ccnp-encor-part6-q62"]);
	const sourceMatches = sourceQuestions.filter((question) =>
		selectionIds.has(question.id) ||
		question.type === "match" && question.matchStyle === "numbers" ||
		/drag and drop/i.test(question.prompt) && /\bleft\b[\s\S]*\bright\b/i.test(question.prompt),
	);
	const builtQuestions = buildCcnpEncorExamFormats(sourceQuestions).all_questions.questionBank;
	const builtQuestionsById = new Map(builtQuestions.map((question) => [question.id, question]));

	assert.equal(sourceMatches.length, 38);
	for (const sourceQuestion of sourceMatches) {
		const question = builtQuestionsById.get(sourceQuestion.id);
		assert.ok(question, `${sourceQuestion.id} should remain in the exam`);
		assert.equal(question.type, "match", `${sourceQuestion.id} should use the numbered matching input`);
		assert.equal(question.matchStyle, "numbers", `${sourceQuestion.id} should explicitly use numbered mode`);
		assert.doesNotMatch(question.prompt, /drag and drop/i, `${sourceQuestion.id} should not instruct dragging`);
		assert.ok(isValidQuestion(question), `${sourceQuestion.id} should remain gradable`);
	}

	const reversedIds = [
		"ccnp-encor-part1-q30",
		"ccnp-encor-part1-q48",
		"ccnp-encor-part1-q81",
		"ccnp-encor-part2-q75",
		"ccnp-encor-part3-q46",
		"ccnp-encor-part4-q21",
		"ccnp-encor-part4-q40",
		"ccnp-encor-part4-q48",
		"ccnp-encor-part4-q78",
	];
	for (const id of reversedIds) {
		const sourceQuestion = sourceQuestions.find((question) => question.id === id);
		const question = builtQuestionsById.get(id);
		const expectedAnswer = Array.from({ length: sourceQuestion.choices.length }, () => null);
		sourceQuestion.answer.forEach((choiceIndex, itemIndex) => {
			expectedAnswer[choiceIndex] = itemIndex;
		});
		assert.deepEqual(question.items, sourceQuestion.choices, `${id} left-side items`);
		assert.deepEqual(question.choices, sourceQuestion.items, `${id} right-side targets`);
		assert.deepEqual(question.answer, expectedAnswer, `${id} inverted answer mapping`);
	}

	const directSource = sourceQuestions.find((question) => question.id === "ccnp-encor-part1-q5");
	const directMatch = builtQuestionsById.get(directSource.id);
	assert.deepEqual(directMatch.items, directSource.items);
	assert.deepEqual(directMatch.choices, directSource.choices);
	assert.deepEqual(directMatch.answer, directSource.answer);

	const prioritySource = sourceQuestions.find((question) => question.id === "ccnp-encor-part4-q21");
	const priorityMatch = builtQuestionsById.get(prioritySource.id);
	assert.deepEqual(priorityMatch.items, prioritySource.choices);
	assert.deepEqual(priorityMatch.choices, prioritySource.items);
	assert.deepEqual(priorityMatch.answer, [1, null, 0, null, 2, 3]);
});

test("converts Part 6 choose-three questions and live blank-slot records to numbered selection", () => {
	const questionByNumber = new Map(
		CCNP_ENCOR_PART6_QUESTIONS.map((question) => [question.sourceQuestionNumber, question]),
	);
	const staticQuestions = [43, 62].map((number) => questionByNumber.get(number));
	assert.ok(staticQuestions.every((question) =>
		question.type === "multi" &&
		isValidQuestion(question) &&
		CCNP_ENCOR_EXAM_FORMATS.all_questions.questionBank.some((entry) =>
			entry.id === question.id && entry.type === "match" && entry.matchStyle === "numbers",
		),
	));

	const makeLiveBlankQuestion = (question, legacyPrompt) => {
		const { options, ...fields } = question;
		return {
			...fields,
			type: "drag_drop",
			prompt: legacyPrompt,
			items: ["Blank 1", "Blank 2", "Blank 3"],
			choices: options,
		};
	};
	const pimQuestion = makeLiveBlankQuestion(
		questionByNumber.get(43),
		"Drag and drop the characteristics of PIM Sparse Mode from the left to the right. Not all options are used.",
	);
	const apiQuestion = makeLiveBlankQuestion(
		questionByNumber.get(62),
		"Drag and drop the Cisco Catalyst Center (formerly DNA Center) southbound API characteristics from the left to the right. Not all options are used.",
	);
	const liveExamQuestions = buildCcnpEncorExamFormats([pimQuestion, apiQuestion])
		.all_questions.questionBank;
	assert.ok(liveExamQuestions.every((question) =>
		question.type === "match" &&
		question.matchStyle === "numbers" &&
		question.items.length === 6 &&
		question.choices.length === 1,
	));

	for (const sourceQuestion of [pimQuestion, apiQuestion]) {
		const normalized = normalizeEncorNumberedLeftToRightQuestion(sourceQuestion);
		assert.equal(normalized.type, "match");
		assert.equal(normalized.matchStyle, "numbers");
		assert.match(normalized.prompt, /^Select the characteristics of .+ that apply\.$/);
		assert.deepEqual(normalized.items, sourceQuestion.choices);
		assert.deepEqual(normalized.choices, ["Characteristics that apply"]);
		assert.equal(normalized.answer.filter(Number.isInteger).length, sourceQuestion.answer.length);
		assert.ok(isValidQuestion(normalized));
	}

	const withExhibit = normalizeEncorNumberedLeftToRightQuestion({
		...pimQuestion,
		exhibitImage: "/needed.svg",
	});
	assert.equal(withExhibit.type, "match");
	assert.equal(withExhibit.exhibitImage, "/needed.svg");
	assert.equal(
		normalizeEncorNumberedLeftToRightQuestion({ ...pimQuestion, items: ["Blank 1", "Blank 3", "Blank 3"] }).type,
		"drag_drop",
	);
});

test("numbered matching supports unused left-side distractors and grades typed item numbers", () => {
	const question = {
		type: "match",
		matchStyle: "numbers",
		prompt: "Match each item.",
		items: ["First", "Unused", "Third", "Unused"],
		choices: ["Group A", "Group B"],
		answer: [0, null, 1, null],
	};
	const parsed = parseGroupCode(question, "13");

	assert.ok(isValidQuestion(question));
	assert.equal(matchMode(question), "group");
	assert.deepEqual(parsed, { value: [0, null, 1, null], error: "" });
	assert.equal(isQuestionAnswered(question, parsed.value), true);
	assert.equal(isAnswerCorrect(question, parsed.value), true);
	assert.equal(isQuestionAnswered(question, parseGroupCode(question, "1").value), false);
	assert.match(parseGroupCode(question, "123").error, /no more than 2 item numbers/);
	assert.equal(isValidQuestion({ ...question, matchStyle: undefined }), false);
});

test("Part 2 question 1 remains valid and included in standard exams after review", () => {
	const [question] = CCNP_ENCOR_PART2_QUESTIONS;

	assert.ok(isValidQuestion(question));
	assert.equal(question.sourceQuestionNumber, 1);
	assert.equal(question.prompt, "Which technology does REST-API security use?");
	assert.deepEqual(question.options, [
		"HTTP and SSH",
		"built-in protocols known as Web Services Security",
		"combination of XML encryption and signatures",
		"HTTPS and SSL",
	]);
	assert.equal(question.answer, 3);
	assert.equal(
		CCNP_ENCOR_EXAM_FORMATS.all_questions.questionCount,
		638,
	);
	assert.ok(Object.values(CCNP_ENCOR_EXAM_FORMATS)
		.filter((format) => format !== CCNP_ENCOR_EXAM_FORMATS.latest_addition)
		.every((format) => format.questionBank.some((entry) => entry.prompt === question.prompt),
	));
});

test("Part 2 questions 2 and 3 preserve their source options and answer keys", () => {
	const [vtyQuestion, netconfQuestion] = CCNP_ENCOR_PART2_QUESTIONS.slice(1);

	assert.equal(CCNP_ENCOR_PART2_QUESTIONS.length, 83);
	assert.ok(CCNP_ENCOR_PART2_QUESTIONS.every(isValidQuestion));
	assert.equal(vtyQuestion.sourceQuestionNumber, 2);
	assert.equal(vtyQuestion.answer, 1);
	assert.match(vtyQuestion.options[1], /transport input ssh/);
	assert.equal(netconfQuestion.sourceQuestionNumber, 3);
	assert.equal(netconfQuestion.answer, 0);
	assert.deepEqual(netconfQuestion.options, [
		"in an XML tree format",
		"as strict data structures defined by RFC 6020",
		"in an HTML format",
		"as modules within a tree",
	]);
});

test("Part 2 question 4 preserves its HSRP topology and router configurations without source images", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 4);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.prompt, /R2 can take over as the primary router/);
	assert.ok(question.exhibitDiagram.nodes.some((node) => node.name === "Wide Area Network"));
	assert.equal(question.exhibitDiagram.links.length, 6);
	assert.equal(question.exhibitPanels.length, 2);
	assert.match(question.exhibitPanels[0], /standby 100 track 26/);
	assert.match(question.exhibitPanels[1], /ip address 10\.10\.10\.3 255\.255\.255\.0/);
	assert.equal(question.exhibitImage, undefined);
	assert.equal(question.imageUrl, undefined);
});

test("Part 2 question 5 keeps the NETCONF script as a native exhibit", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 5);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.match(question.prompt, /retrieve the running configuration/);
	assert.match(question.exhibit, /port=22/);
	assert.match(question.exhibit, /get_config\('running'\)/);
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 11 preserves the NTP master configuration and authoritative-server answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 11);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.exhibit, /ntp master/);
	assert.match(question.exhibit, /ntp source loopback 0/);
	assert.match(question.options[question.answer], /even if it is not synchronized/);
});

test("Part 2 question 10 identifies virtual-switch connectivity", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 10);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.equal(question.options[question.answer], "connectivity between virtual machines");
	assert.ok(question.exhibitDiagram.zones.some((zone) => zone.label === "Physical Host"));
});

test("Part 2 question 9 preserves the NAT mapping exhibit and inside-local answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 9);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.exhibit, /ip nat inside source static 10\.10\.10\.10 10\.0\.3\.10/);
	assert.deepEqual(question.options, [
		"outside global",
		"inside global",
		"outside local",
		"inside local",
	]);
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 12 preserves the NAT pool exhaustion exhibit and cause", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 12);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.exhibit, /total addresses 2, allocated 2 \(100%\), misses 7/);
	assert.match(question.exhibit, /Address allocation failed for 10\.0\.3\.1/);
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 13 preserves both OSPF and EIGRP differences", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 13);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "multi");
	assert.deepEqual(question.answer, [0, 1]);
	assert.match(question.options[0], /equal-cost load balancing/);
	assert.match(question.options[1], /maximum of 255 hops/);
});

test("Part 2 question 14 preserves the EEM applet and manual-trigger answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 14);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.exhibit, /event manager applet script_1/);
	assert.match(question.options[3], /event none sync yes/);
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 15 identifies stateful switchover", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 15);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.match(question.options[question.answer], /failed RP while maintaining connectivity/);
});

test("Part 2 question 16 preserves the RSPAN configuration and disabled-port behavior", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 16);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.exhibit, /destination remote vlan 222/);
	assert.match(question.options[question.answer], /inactive state/);
});

test("Part 2 question 17 checks RADIUS then local authorization and denies on failure", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 17);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.equal(question.options[question.answer], "aaa authorization exec default group radius local");
});

test("Part 2 question 18 identifies the southbound API's network-device interface", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 18);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.options[question.answer], /controller and the network devices/);
});

test("Part 2 question 19 preserves the NETCONF script and XML-filter answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 19);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.exhibit, /m\.get_config\('running'\)\.data_xml/);
	assert.match(question.options[question.answer], /XML filter/);
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 20 identifies both next-generation firewall features", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 20);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "multi");
	assert.deepEqual(question.answer, [1, 3]);
	assert.deepEqual(question.answer.map((index) => question.options[index]), [
		"deep packet inspection",
		"application awareness",
	]);
});

test("Part 2 question 21 describes a Type 2 hypervisor", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 21);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.options[question.answer], /installed on an operating system/);
});

test("Part 2 question 22 preserves the CoPP output and ACL classification answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 22);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.exhibit, /deny tcp host 10\.0\.0\.5 any eq 22/);
	assert.match(question.exhibit, /class-default/);
	assert.match(question.options[question.answer], /always allowed/);
});

test("Part 2 question 23 identifies YANG as a data-modeling language", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 23);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.equal(question.options[question.answer], "to model data for NETCONF");
});

test("Part 2 question 24 identifies the SD-WAN controller's VPN-route function", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 24);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 2);
	assert.match(question.options[question.answer], /aggregation and distribution of VPN routing information/);
});

test("Part 2 question 25 preserves the flexible NetFlow command sets and marked answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 25);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.match(question.options[question.answer], /cache timeout inactive 20/);
	assert.match(question.options[question.answer], /cache type immediate/);
});

test("Part 2 question 26 preserves the SSH show-command script and unformatted-output answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 26);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.exhibit, /client\.exec_command/);
	assert.match(question.exhibit, /show ip bgp 192\.168\.10\.100 bestpath\\n/);
	assert.match(question.options[question.answer], /unformatted way/);
});

test("Part 2 question 27 preserves the ERSPAN source configuration and destination fix", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 27);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.exhibit, /origin ip address 10\.10\.0\.1/);
	assert.match(question.options[question.answer], /ip address 10\.10\.0\.1/);
});

test("Part 2 question 28 checks local authentication before TACACS+", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 28);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.exhibit, /default local group tacacs\+/);
	assert.match(question.options[question.answer], /local database is checked first/);
});

test("Part 2 question 29 preserves the CoPP verification output and marked result", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 29);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.exhibit, /Service-policy input:CISCO/);
	assert.match(question.exhibit, /Match:access-group 120/);
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 30 identifies the SD-Access border-node function", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 30);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.options[question.answer], /connectivity to traditional layer 3 networks/);
});

test("Part 2 question 31 preserves all three Catalyst Center discovery methods", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 31);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "multi");
	assert.deepEqual(question.answer, [0, 1, 5]);
	assert.deepEqual(question.answer.map((index) => question.options[index]), [
		"CDP",
		"LLDP",
		"a specified range of IP addresses",
	]);
});

test("Part 2 question 32 identifies EIGRP and OSPF's shared neighbor discovery", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 32);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.match(question.options[question.answer], /use hello packets to discover neighbors/);
});

test("Part 2 question 33 identifies complete mediation", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 33);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.equal(question.options[question.answer], "Complete mediation");
});

test("Part 2 question 34 identifies the RIB-to-FIB population relationship", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 34);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.equal(question.options[question.answer], "The FIB is populated based on RIB content");
});

test("Part 2 question 35 preserves the TTL packet exhibit and both source answers", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 35);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "multi");
	assert.deepEqual(question.answer, [1, 3]);
	assert.match(question.exhibit, /Time to live: 2/);
	assert.match(question.exhibit, /No response seen/);
});

test("Part 2 question 36 identifies HSRP group reinitialization after version change", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 36);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.options[question.answer], /virtual MAC address has changed/);
});

test("Part 2 question 37 identifies VXLAN multitenant segments", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 37);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.equal(question.options[question.answer], "It supports multitenant segments.");
});

test("Part 2 question 38 identifies the IP ToS field for QoS classification", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 38);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.equal(question.options[question.answer], "the ToS field in the Layer 3 header");
});

test("Part 2 question 39 identifies the Template Editor's parameterized configurations", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 39);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 2);
	assert.match(question.options[question.answer], /parameterized elements or variables/);
});

test("Part 2 question 40 identifies the TrustSec security group tag", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 40);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 2);
	assert.match(question.options[question.answer], /security group tag number/);
});

test("Part 2 question 41 identifies VTEP encapsulation", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 41);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.equal(question.options[question.answer], "to encapsulate the tunnel");
});

test("Part 2 question 42 identifies overlay virtual-network isolation", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 42);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.options[question.answer], /isolation among the virtual networks/);
});

test("Part 2 question 43 identifies both QoS traffic descriptors", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 43);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "multi");
	assert.deepEqual(question.answer, [0, 2]);
	assert.deepEqual(question.answer.map((index) => question.options[index]), ["MPLS EXP bits", "DSCP"]);
});

test("Part 2 question 44 uses drag-and-drop to classify configuration tools", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 44);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "drag_drop");
	assert.deepEqual(question.items, ["Puppet", "SaltStack", "Ansible"]);
	assert.deepEqual(question.choices, ["Agent-based", "Agentless"]);
	assert.deepEqual(question.answer, [0, 0, 1]);
	assert.equal(question.dragDropAllowChoiceReuse, true);
});

test("Part 2 question 45 identifies a Type 1 hypervisor", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 45);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.match(question.options[question.answer], /directly on a physical server/);
});

test("Part 2 question 46 preserves the NETCONF schema output and command", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 46);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.exhibit, /<rpc-reply>/);
	assert.match(question.options[question.answer], /show netconf schema/);
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 47 preserves the source data and valid JSON answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 47);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.match(question.exhibit, /Favorite foods are:[\s\S]*Onions/);
	assert.match(question.options[question.answer], /"Age": 75/);
	assert.match(question.options[question.answer], /"Alive": true/);
});

test("Part 2 question 48 preserves the certificate enrollment sequence", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 48);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.options[question.answer], /crypto pki trustpoint Core-Switch/);
	assert.match(question.options[question.answer], /crypto pki enroll Core-Switch/);
});

test("Part 2 question 49 identifies BFD's dynamic-routing convergence role", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 49);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.options[question.answer], /dynamic routing protocols/);
});

test("Part 2 question 50 identifies both BFD failure-detection benefits", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 50);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "multi");
	assert.deepEqual(question.answer, [1, 2]);
	assert.deepEqual(question.answer.map((index) => question.options[index]), [
		"BFD speeds up routing convergence time.",
		"BFD provides path failure detection in less than a second.",
	]);
});

test("Part 2 question 51 preserves the person data and nested JSON arrays", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 51);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.match(question.exhibit, /Person#1:[\s\S]*Person#2:/);
	assert.match(question.options[question.answer], /'Hobbies': \['Running', 'Video games'\]/);
});

test("Part 2 question 52 preserves the BGP topology and MED answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 52);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.ok(question.exhibitDiagram.zones.some((zone) => zone.label === "AS 100"));
	assert.equal(question.exhibitPanels.length, 5);
	assert.match(question.exhibitPanels[4], /209\.165\.201\.0\/27/);
	assert.match(question.options[question.answer], /MED to 1/);
});

test("Part 2 question 53 uses drag-and-drop for orchestration tool characteristics", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 53);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "drag_drop");
	assert.deepEqual(question.items, [
		"utilizes a push model",
		"primary/secondary architecture",
		"utilizes a pull model",
		"multimaster architecture",
	]);
	assert.deepEqual(question.choices, ["Ansible", "Puppet"]);
	assert.deepEqual(question.answer, [0, 0, 1, 1]);
});

test("Part 2 question 54 identifies Catalyst Center's location-based hierarchy", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 54);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.equal(question.options[question.answer], "by location");
});

test("Part 2 question 55 preserves the valid nested JSON option", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 55);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 2);
	assert.match(question.options[question.answer], /"switch":\{"name":"dist1"/);
});

test("Part 2 question 56 identifies next-generation firewall malware protection", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 56);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 0);
	assert.equal(question.options[question.answer], "malware protection");
});

test("Part 2 question 57 preserves its RESTCONF exhibit and 204 response answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 57);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.match(question.exhibit, /interface-Loopback100$/);
	assert.equal(question.options[question.answer], "Interface loopback 100 is removed from the configuration.");
});

test("Part 2 questions 58 through 61 preserve their source answers and formats", () => {
	const questions = CCNP_ENCOR_PART2_QUESTIONS.filter((question) =>
		[58, 59, 60, 61].includes(question.sourceQuestionNumber),
	);

	assert.equal(questions.length, 4);
	assert.ok(questions.every(isValidQuestion));
	assert.deepEqual(questions.map((question) => question.answer), [3, 3, [0, 4], 1]);
	assert.equal(questions[2].type, "multi");
	assert.match(questions[1].options[3], /"frames"/);
});

test("Part 2 questions 62 through 83 preserve their source answers, exhibits, and interactions", () => {
	const questions = CCNP_ENCOR_PART2_QUESTIONS.filter((question) =>
		question.sourceQuestionNumber >= 62 && question.sourceQuestionNumber <= 83,
	);

	assert.equal(questions.length, 22);
	assert.ok(questions.every(isValidQuestion));
	assert.deepEqual(
		questions.map((question) => question.answer),
		[2, 2, 3, 2, 3, 1, 1, 0, 0, 0, 0, 0, 3, [0, 1, 2, 3], 2, 2, 2, 2, 2, 2, 2, 2],
	);
	assert.equal(questions.find((question) => question.sourceQuestionNumber === 75).type, "drag_drop");
	assert.ok(questions.find((question) => question.sourceQuestionNumber === 62).exhibitDiagram);
	assert.ok(questions.find((question) => question.sourceQuestionNumber === 78).exhibitPanels.length);
	assert.ok(questions.find((question) => question.sourceQuestionNumber === 79).exhibitDiagram);
	assert.equal(questions.find((question) => question.sourceQuestionNumber === 80).options.length, 4);
	assert.equal(questions.find((question) => question.sourceQuestionNumber === 80).exhibitPanels, undefined);
	assert.ok(questions.find((question) => question.sourceQuestionNumber === 81).exhibit);
	assert.ok(questions.find((question) => question.sourceQuestionNumber === 82).exhibitDiagram);
});

test("Part 2 question 8 keeps its Python JSON-RPC exhibit and response answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 8);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 3);
	assert.match(question.exhibit, /"method": "cli"/);
	assert.match(question.exhibit, /cmd": "show clock"/);
	assert.match(question.options[3], /result'\]\['body'\]\['simple_time'/);
	assert.equal(question.exhibitQuality, "partial");
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 7 preserves its prefix exhibit and logging answer", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 7);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.answer, 1);
	assert.match(question.exhibit, /10\.0\.32\.0\/24[\s\S]*10\.0\.39\.0\/24/);
	assert.match(question.options[1], /0\.0\.7\.255 log/);
	assert.equal(question.exhibitImage, undefined);
});

test("Part 2 question 6 preserves its HSRP output and both source answers", () => {
	const question = CCNP_ENCOR_PART2_QUESTIONS.find((entry) => entry.sourceQuestionNumber === 6);

	assert.ok(question);
	assert.ok(isValidQuestion(question));
	assert.equal(question.type, "multi");
	assert.deepEqual(question.answer, [1, 4]);
	assert.match(question.exhibit, /Virtual IP address is 10\.1\.1\.1/);
	assert.match(question.exhibit, /Hello time 3 sec, hold time 10 sec/);
	assert.match(question.exhibit, /Priority 100 \(default 100\)/);
	assert.equal(question.exhibitImage, undefined);
});
