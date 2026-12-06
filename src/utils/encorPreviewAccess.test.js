import assert from "node:assert/strict";
import test from "node:test";
import { canAccessEncorLatestAdditionPreview } from "./encorPreviewAccess.js";

test("allows the configured admin account to access the ENCOR preview", () => {
	assert.equal(canAccessEncorLatestAdditionPreview({ username: " Noah ", role: " Admin " }), true);
});

test("denies students and other admin accounts access to the ENCOR preview", () => {
	assert.equal(canAccessEncorLatestAdditionPreview({ username: "noah", role: "student" }), false);
	assert.equal(canAccessEncorLatestAdditionPreview({ username: "another-admin", role: "admin" }), false);
	assert.equal(canAccessEncorLatestAdditionPreview(null), false);
});
