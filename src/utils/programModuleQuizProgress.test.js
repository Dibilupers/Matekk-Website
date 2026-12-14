import assert from "node:assert/strict";
import test from "node:test";
import {
	getProgramModuleQuizVersion,
	readProgramModuleQuizProgress,
} from "./programModuleQuizProgress.js";

test("supports reading the empty CCNP ENARSI quiz progress state", () => {
	const originalWindow = globalThis.window;
	globalThis.window = {
		localStorage: {
			getItem: () => null,
		},
	};

	try {
		assert.deepEqual(readProgramModuleQuizProgress("ccnp-enarsi", "student-1"), {
			activeModule: null,
			modules: {},
		});
		assert.equal(getProgramModuleQuizVersion("ccnp-enarsi", "1.0"), 1);
	} finally {
		if (originalWindow === undefined) delete globalThis.window;
		else globalThis.window = originalWindow;
	}
});

test("still rejects unsupported program quiz keys", () => {
	const originalWindow = globalThis.window;
	globalThis.window = { localStorage: { getItem: () => null } };

	try {
		assert.throws(
			() => readProgramModuleQuizProgress("unknown-program", "student-1"),
			/Unsupported program quiz key/,
		);
	} finally {
		if (originalWindow === undefined) delete globalThis.window;
		else globalThis.window = originalWindow;
	}
});
