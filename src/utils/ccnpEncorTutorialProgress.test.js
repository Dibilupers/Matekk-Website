import assert from "node:assert/strict";
import test from "node:test";
import { markCcnpEncorTutorialCompleted, readCcnpEncorTutorialProgress } from "./ccnpEncorTutorialProgress.js";

function withLocalStorage(run) {
	const originalWindow = globalThis.window;
	const storage = new Map();
	globalThis.window = {
		localStorage: {
			getItem(key) {
				return storage.get(key) ?? null;
			},
			setItem(key, value) {
				storage.set(key, value);
			},
		},
	};

	try {
		run();
	} finally {
		if (originalWindow === undefined) delete globalThis.window;
		else globalThis.window = originalWindow;
	}
}

test("marks an ENCOR tutorial complete by its route and isolates progress per user", () => {
	withLocalStorage(() => {
		const completed = markCcnpEncorTutorialCompleted("student-1", "/modules/programs/ccnp/enterprise/knowledge-hub/sd-wan-architecture-overview");

		assert.ok(completed.has("1.2"));
		assert.deepEqual(readCcnpEncorTutorialProgress("student-1"), new Set(["1.2"]));
		assert.deepEqual(readCcnpEncorTutorialProgress("student-2"), new Set());
	});
});

test("ignores saved tutorial numbers outside the ENCOR curriculum", () => {
	withLocalStorage(() => {
		window.localStorage.setItem("matekk-ccnp-encor-tutorial-progress:student-1", JSON.stringify(["1.2", "99.1"]));

		assert.deepEqual(readCcnpEncorTutorialProgress("student-1"), new Set(["1.2"]));
	});
});
