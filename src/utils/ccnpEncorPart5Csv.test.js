import assert from "node:assert/strict";
import fs from "node:fs";
import { after, before, test } from "node:test";
import { createServer } from "vite";

const csvPath = new URL("../../data/imports/ccnp-encor-v1.1-part-5.csv", import.meta.url);
const part4CsvPath = new URL("../../data/imports/ccnp-encor-v1.1-part-4.csv", import.meta.url);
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

test("ENCOR v1.1 Part 5 CSV converts all 54 questions into an exam bank", () => {
	const records = parseCsv(fs.readFileSync(csvPath, "utf8"));
	const converted = convertBank(records);

	assert.equal(records.length, 54);
	assert.ok(records.every((record) => record.module === "CCNP ENCOR v1.1"));
	assert.equal(records.filter((record) => record.imageUrl).length, 24);
	assert.equal(converted.problems.length, 0, JSON.stringify(converted.problems));
	assert.equal(converted.questions.length, 54);
	assert.equal(
		converted.questions.filter((question) => !isValidQuestion(question)).length,
		0,
		JSON.stringify(converted.questions.filter((question) => !isValidQuestion(question))),
	);
	assert.equal(converted.questions.filter((question) => question.type === "multi").length, 13);
	assert.equal(converted.questions.filter((question) => question.type === "drag_drop").length, 1);
	assert.equal(converted.questions.filter((question) => question.type === "match").length, 2);

	const formats = buildCcnpEncorExamFormats(converted.questions);
	assert.deepEqual(Object.keys(formats), ["short", "all_questions"]);
	assert.equal(formats.short.questionCount, 50);
	assert.equal(formats.all_questions.questionCount, 54);
	assert.equal(formats.all_questions.createQuestions().length, 54);

	const part4 = convertBank(parseCsv(fs.readFileSync(part4CsvPath, "utf8")));
	assert.equal(part4.problems.length, 0, JSON.stringify(part4.problems));
	const completeBankFormats = buildCcnpEncorExamFormats([
		...part4.questions,
		...converted.questions,
	]);
	assert.equal(completeBankFormats.short.questionCount, 50);
	assert.equal(completeBankFormats.all_questions.questionCount, 73);
	assert.equal(completeBankFormats.all_questions.createQuestions().length, 73);
});
