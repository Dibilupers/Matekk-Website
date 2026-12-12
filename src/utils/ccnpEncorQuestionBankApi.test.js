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

test("loads only the Supabase CCNP ENCOR module instead of the shared CCNA bank", async () => {
  let requestUrl;
  globalThis.fetch = async (url, options) => {
    requestUrl = String(url);
    assert.deepEqual(options, { credentials: "include" });
    return {
      ok: true,
      json: async () => [
        {
          id: 7001,
          module: "CCNP ENCOR",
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
      ],
    };
  };

  const bank = await loadCcnpEncorQuestionBank();

  assert.equal(new URL(requestUrl, "http://localhost").pathname, "/api/questions/bank");
  assert.equal(new URL(requestUrl, "http://localhost").searchParams.get("module"), "CCNP ENCOR");
  assert.equal(bank.rowCount, 1);
  assert.deepEqual(bank.questions.map((question) => question.bankId), [7001]);
  const question = bank.questions[0];
  assert.equal(question.exhibitLabel, "Exhibit");
  assert.match(question.exhibit, /\[root@HostTime\]#ip route/);
  assert.equal(question.afterExhibit, undefined);
});
