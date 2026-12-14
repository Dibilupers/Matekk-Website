import assert from "node:assert/strict";
import fs from "node:fs";
import { after, before, test } from "node:test";
import { createServer } from "vite";

const csvPath = new URL("../../data/imports/ccnp-encor-v1.1-part-4.csv", import.meta.url);
let vite;
let convertBank;
let isValidQuestion;
let buildCcnpEncorExamFormats;

function parseCsv(text) {
	const rows = [];
	let row = [];
	let field = "";
	let quoted = false;

	for (let index = 0; index < text.length; index += 1) {
		const character = text[index];
		if (quoted) {
			if (character === '"' && text[index + 1] === '"') {
				field += '"';
				index += 1;
			} else if (character === '"') {
				quoted = false;
			} else {
				field += character;
			}
		} else if (character === '"') {
			quoted = true;
		} else if (character === ",") {
			row.push(field);
			field = "";
		} else if (character === "\n") {
			row.push(field.replace(/\r$/, ""));
			if (row.some(Boolean)) rows.push(row);
			row = [];
			field = "";
		} else {
			field += character;
		}
	}

	if (field || row.length) {
		row.push(field.replace(/\r$/, ""));
		rows.push(row);
	}
	const [headers, ...data] = rows;
	return data.map((values) => Object.fromEntries(
		headers.map((header, index) => [header, values[index] ?? ""]),
	)).map((record) => ({
		...record,
		match_items: record.match_items ? JSON.parse(record.match_items) : null,
		imageUrl: record.imageUrl || null,
	}));
}

before(async () => {
	vite = await createServer({
		configFile: false,
		server: { middlewareMode: true, hmr: false },
		optimizeDeps: { noDiscovery: true, include: [] },
		appType: "custom",
	});
	({ convertBank } = await vite.ssrLoadModule("/src/utils/ccnaBankConverter.js"));
	({ isValidQuestion } = await vite.ssrLoadModule("/src/utils/ccnaExamGrading.js"));
	({ buildCcnpEncorExamFormats } = await vite.ssrLoadModule(
		"/src/pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/encorPart1ExamFormats.js",
	));
});

after(async () => {
	await vite.close();
});

test("ENCOR v1.1 Part 4 CSV preserves all 19 scorable question records", () => {
	const records = parseCsv(fs.readFileSync(csvPath, "utf8"));
	const converted = convertBank(records);

	assert.equal(records.length, 19);
	assert.ok(records.every((record) => record.module === "CCNP ENCOR v1.1"));
	assert.equal(records.filter((record) => record.imageUrl).length, 6);
	assert.equal(converted.problems.length, 0, JSON.stringify(converted.problems));
	assert.equal(converted.questions.length, 19);
	assert.ok(converted.questions.every(isValidQuestion));
	assert.equal(converted.questions.filter((question) => question.type === "multi").length, 4);
	assert.equal(converted.questions.filter((question) => question.type === "drag_drop").length, 2);
	const virtualizationMatch = converted.questions.find((question) =>
		question.prompt.startsWith("Drag and drop the virtual components"),
	);
	assert.deepEqual(virtualizationMatch.items, ["VMX", "vNIC", "OVA", "VMDK"]);
	assert.deepEqual(virtualizationMatch.answer, [0, 1, 2, 3]);
	const qosMatch = converted.questions.find((question) =>
		question.prompt.startsWith("Drag and drop the characteristics"),
	);
	assert.deepEqual(qosMatch.choices, ["marking", "shaping", "classification", "trust"]);
	assert.deepEqual(qosMatch.answer, [0, 1, 2, 3]);

	const formats = buildCcnpEncorExamFormats(converted.questions);
	assert.deepEqual(Object.keys(formats), ["all_questions"]);
	assert.equal(formats.all_questions.questionCount, 19);
	assert.equal(formats.all_questions.createQuestions().length, 19);
});
