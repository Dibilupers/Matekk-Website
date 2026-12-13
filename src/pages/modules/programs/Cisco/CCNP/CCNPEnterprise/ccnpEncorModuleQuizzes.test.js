import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpEncorModuleQuizzes } from "./ccnpEncorQuizBuilder.js";

const moduleQuestions = [
	["1.0", "How does SD-WAN architecture use the control plane?"],
	["2.0", "How does VXLAN virtualization use an overlay?"],
	["3.0", "How does OSPF routing choose a route?"],
	["4.0", "How does SNMP monitor network performance?"],
	["5.0", "Which ACL access list protects network security?"],
	["6.0", "How does Python automation use a RESTCONF API?"],
];

function createBank() {
	return moduleQuestions.flatMap(([moduleNumber, prompt]) =>
		Array.from({ length: 20 }, (_, index) => ({
			bankId: `${moduleNumber}-${index}`,
			prompt: `${prompt} (question ${index + 1})`,
			options: ["Correct", "Incorrect"],
			answer: 0,
			explanation: "",
		})),
	);
}

test("builds a separate 20-question Supabase quiz for each ENCOR curriculum module", () => {
	const bank = createBank();
	bank.push({
		bankId: "missing-exhibit",
		prompt: "How does SD-WAN architecture use the control plane?",
		options: ["Correct", "Incorrect"],
		answer: 0,
		allQuestionsOnly: true,
	});
	bank.push({
		bankId: "multi-select",
		prompt: "How does SD-WAN architecture use the control plane?",
		options: ["Correct", "Incorrect"],
		answer: 0,
		type: "multi",
	});

	const quizzes = buildCcnpEncorModuleQuizzes(bank);

	assert.equal(quizzes.length, 6);
	assert.deepEqual(
		quizzes.map(({ number, title, questions }) => [number, title, questions.length]),
		[
			["1.0", "Architecture", 20],
			["2.0", "Virtualization", 20],
			["3.0", "Infrastructure", 20],
			["4.0", "Network Assurance", 20],
			["5.0", "Security", 20],
			["6.0", "Automation", 20],
		],
	);
	assert.ok(quizzes.every(({ questions }) =>
		questions.every((question) =>
			(!question.type || question.type === "single") && !question.allQuestionsOnly,
		),
	));
});

test("uses explicit Supabase topic tags before prompt keywords to classify module quizzes", () => {
	const topics = [
		"1.0 Architecture",
		"Virtualization",
		"3.0 Infrastructure",
		"Network Assurance",
		"5.0 Security",
		"Automation",
	];
	const bank = topics.flatMap((topic, moduleIndex) =>
		Array.from({ length: 20 }, (_, index) => ({
			bankId: `${moduleIndex}-${index}`,
			topic,
			prompt: "How does OSPF select a route?",
			options: ["Correct", "Incorrect"],
			answer: 0,
		})),
	);

	const quizzes = buildCcnpEncorModuleQuizzes(bank);

	assert.deepEqual(
		quizzes.map(({ number, questions }) => [number, questions.length]),
		[["1.0", 20], ["2.0", 20], ["3.0", 20], ["4.0", 20], ["5.0", 20], ["6.0", 20]],
	);
});

test("reports a module with fewer than 20 gradable bank questions instead of borrowing another module's items", () => {
	assert.throws(
		() => buildCcnpEncorModuleQuizzes([]),
		/The Supabase CCNP ENCOR bank has only 0 gradable questions for module 1\.0 Architecture; 20 are required/,
	);
});
