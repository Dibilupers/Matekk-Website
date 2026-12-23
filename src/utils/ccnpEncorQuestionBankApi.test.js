import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createServer } from "vite";

let vite;
let loadCcnpEncorQuestionBank;
let originalFetch;

before(async () => {
  vite = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false },
    optimizeDeps: { noDiscovery: true, include: [] },
    appType: "custom",
  });
  ({ loadCcnpEncorQuestionBank } = await vite.ssrLoadModule("/src/utils/ccnpEncorQuestionBankApi.js"));
  originalFetch = globalThis.fetch;
});

after(async () => {
  globalThis.fetch = originalFetch;
  await vite.close();
});

test("loads only the selected Supabase CCNP ENCOR v1.2 module instead of the shared CCNA bank", async () => {
  let requestUrl;
  globalThis.fetch = async (url, options) => {
    requestUrl = String(url);
    assert.deepEqual(options, { credentials: "include" });
    return {
      ok: true,
      json: async () => [
        {
          id: 7001,
          module: "CCNP ENCOR v1.2",
          topic: "Routing",
          question_text: "Which route is selected?",
          choices: JSON.stringify({ A: "Route A", B: "Route B" }),
          correct_answer: "B",
          explanation: "",
          question_type: "single",
          match_items: null,
          imageUrl: null,
          afterExhibitTitle: "Exhibit",
          afterExhibitText: "[root@HostTime]#ip route\n0.0.0.0/0 via 192.168.1.1",
          afterExhibitNeedsCheck: true,
        },
        {
          id: 7002,
          module: "CCNA Part 1",
          question_text: "This CCNA row must not enter the ENCOR bank.",
          choices: JSON.stringify({ A: "Option A", B: "Option B" }),
          correct_answer: "A",
          question_type: "single",
        },
        {
          id: 7003,
          module: "CCNP ENCOR v1.2",
          topic: "ENCOR Part 8",
          question_text: "Refer to the exhibit. Which JSON structure represents this data as a named Person collection containing hobby arrays? Options (not separable): {[{'First Name': 'Johnny', 'Last Name': 'Table', 'Hobbies': 'Running', 'Hobbies': 'Video games'}, {'First Name': 'Billy', 'Last Name': 'Smith', 'Hobbies': 'Napping', 'Hobbies': 'Reading'}]} {'Person': [{'First Name': 'Johnny', 'Last Name': 'Table', 'Hobbies': 'Running', 'Video games'}, {'First Name': 'Billy', 'Last Name': 'Smith', 'Hobbies': 'Napping', 'Reading'}]} {'Person': [{'First Name': 'Johnny', 'Last Name': 'Table', 'Hobbies': ['Running', 'Video games']}, {'First Name': 'Billy', 'Last Name': 'Smith', 'Hobbies': ['Napping', 'Reading']}]} {[{'First Name': 'Johnny', 'Last Name': 'Table', 'Hobbies': ['Running', 'Video games']}, {'First Name': 'Billy', 'Last Name': 'Smith', 'Hobbies': ['Napping', 'Reading']}]}",
          choices: "",
          correct_answer: "C",
          explanation: "Option C is correct.",
          question_type: "single",
          match_items: null,
          afterExhibitTitle: "Exhibit",
          afterExhibitText: "Person#1: First Name is Johnny",
          afterExhibitNeedsCheck: true,
        },
        {
          id: 7004,
          module: "CCNP ENCOR v1.2",
          topic: "ENCOR Part 1",
          question_text: "Which JSON script is properly formatted?",
          choices: JSON.stringify({
            A: '{"car": [{"type": "Ford", "color": "red"}]}',
            B: '{"truck": [{"type": "Dodge", "color": "blue" "year": "2015"}]}',
          }),
          question_type: "single",
          match_items: null,
          imageUrl: null,
        },
      ],
    };
  };

  const bank = await loadCcnpEncorQuestionBank("CCNP ENCOR v1.2");

  assert.equal(new URL(requestUrl, "http://localhost").pathname, "/api/questions/bank");
  assert.equal(new URL(requestUrl, "http://localhost").searchParams.get("module"), "CCNP ENCOR v1.2");
  assert.equal(bank.rowCount, 3);
  assert.deepEqual(bank.questions.map((question) => question.bankId), [7001, 7003, 7004]);
  const question = bank.questions[0];
  assert.equal(question.exhibitLabel, "Exhibit");
  assert.match(question.exhibit, /\[root@HostTime\]#ip route/);
  assert.equal(question.afterExhibit, undefined);

  const recoveredQuestion = bank.questions[1];
  assert.equal(recoveredQuestion.studyNote, undefined);
  assert.equal(recoveredQuestion.allQuestionsOnly, undefined);
  assert.match(recoveredQuestion.prompt, /named Person collection/);
  assert.doesNotMatch(recoveredQuestion.prompt, /Options \(not separable\)/);
  assert.equal(recoveredQuestion.options.length, 4);
  assert.match(recoveredQuestion.options[2], /'Hobbies': \['Running', 'Video games'\]/);
  assert.equal(recoveredQuestion.answer, 2);
  assert.match(recoveredQuestion.exhibit, /Person#1/);

  const missingAnswerQuestion = bank.questions[2];
  assert.equal(missingAnswerQuestion.type, "study");
  assert.deepEqual(missingAnswerQuestion.recoveryOptions, [
    '{"car": [{"type": "Ford", "color": "red"}]}',
    '{"truck": [{"type": "Dodge", "color": "blue" "year": "2015"}]}',
  ]);
});

test("loads only the selected Supabase CCNP ENCOR v1.1 module", async () => {
  let requestUrl;
  globalThis.fetch = async (url) => {
    requestUrl = String(url);
    return {
      ok: true,
      json: async () => [
        {
          id: 7101,
          module: "CCNP ENCOR v1.1",
          topic: "ENCOR Part 5",
          question_text: "Which v1.1 answer is correct?",
          choices: JSON.stringify({ A: "Answer A", B: "Answer B" }),
          correct_answer: "A",
          explanation: "",
          question_type: "single",
          match_items: null,
          imageUrl: null,
        },
        {
          id: 7102,
          module: "CCNP ENCOR v1.2",
          topic: "ENCOR Part 8",
          question_text: "This v1.2 item must not enter the v1.1 bank.",
          choices: JSON.stringify({ A: "Answer A", B: "Answer B" }),
          correct_answer: "A",
          explanation: "",
          question_type: "single",
          match_items: null,
          imageUrl: null,
        },
      ],
    };
  };

  const bank = await loadCcnpEncorQuestionBank("CCNP ENCOR v1.1");

  assert.equal(new URL(requestUrl, "http://localhost").searchParams.get("module"), "CCNP ENCOR v1.1");
  assert.equal(bank.rowCount, 1);
  assert.deepEqual(bank.questions.map((question) => question.bankId), [7101]);
});

test("restores only source-verified answers for exact fingerprints", async () => {
  const moduleName = "CCNP ENCOR v1.2 answer-recovery-test";
  const northboundApiRow = {
    id: 7169,
    module: moduleName,
    topic: "ENCOR Part 4",
    question_text: "Which three of these describe DNA Center northbound API? (Choose three)",
    choices: JSON.stringify({
      A: "referred to as Intent API",
      B: "uses SNMP as its only protocol",
      C: "RESTful API based on HTTP methods",
      D: "uses JSON exclusively",
      E: "accepts XML over SOAP only",
    }),
    question_type: "single",
    match_items: null,
  };
  const trustSecRow = {
    id: 7207,
    module: moduleName,
    topic: "ENCOR Part 5",
    question_text: "What are two benefits of using Cisco TrustSec? (Choose two)",
    choices: JSON.stringify({
      A: "advanced endpoint protection against malware",
      B: "end-to-end traffic encryption",
      C: "consistent network segmentation",
      D: "simplified management of network access",
      E: "unknown file analysis using sandboxing",
    }),
    question_type: "single",
    match_items: null,
  };
  const southboundApiRow = {
    id: 7266,
    module: moduleName,
    topic: "ENCOR Part 6",
    question_text: "Which three of these describe Cisco DNA Center southbound API? (Choose three)",
    choices: JSON.stringify({
      A: "referred to as Intent API",
      B: "uses JSON exclusively",
      C: "multivendor focus",
      D: "extendable by device packages",
      E: "supports NETCONF, SSH, SNMP, and others",
    }),
    question_type: "single",
    match_items: null,
  };
  const changedFingerprintRow = {
    ...northboundApiRow,
    choices: JSON.stringify({
      A: "referred to as Intent API",
      B: "uses SNMP as its only protocol",
      C: "RESTful API based on HTTP methods",
      D: "uses XML exclusively",
      E: "accepts XML over SOAP only",
    }),
  };
  globalThis.fetch = async () => ({
    ok: true,
    json: async () => [
      northboundApiRow,
      { ...northboundApiRow, correct_answer: "B" },
      changedFingerprintRow,
      trustSecRow,
      southboundApiRow,
    ],
  });

  const bank = await loadCcnpEncorQuestionBank(moduleName);

  assert.equal(bank.problems.length, 1);
  const [recoveredQuestion, existingAnswerQuestion, unverifiedQuestion] = bank.questions;
  assert.equal(recoveredQuestion.type, "multi");
  assert.deepEqual(recoveredQuestion.answer, [0, 2, 3]);
  assert.equal(existingAnswerQuestion.answer, 1);
  assert.notEqual(existingAnswerQuestion.type, "multi");
  assert.equal(unverifiedQuestion.type, "study");
  assert.equal(unverifiedQuestion.answer, undefined);
  assert.ok(unverifiedQuestion.incompleteReason);
  assert.equal(bank.questions[3].type, "multi");
  assert.deepEqual(bank.questions[3].answer, [2, 3]);
  assert.equal(bank.questions[4].type, "multi");
  assert.deepEqual(bank.questions[4].answer, [2, 3, 4]);
});
