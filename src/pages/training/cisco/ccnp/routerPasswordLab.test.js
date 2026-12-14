import assert from "node:assert/strict";
import { test } from "node:test";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import { ROUTER_PASSWORD_LAB_TASKS } from "./routerPasswordLab.js";

test("router password lab accepts IOS command abbreviations and exact password casing", () => {
	assert.equal(matchesIosCommand("en", "en|able"), true);
	assert.equal(matchesIosCommand("CONF T", "co|nfigure t|erminal"), true);
	assert.equal(matchesIosCommand("ENABLE PASSWORD digitaltut", "en|able pas|sword digitaltut"), true);
	assert.equal(matchesIosCommand("enable secret digitaltutsecret", "en|able sec|ret digitaltutSecret"), false);
	assert.equal(matchesIosCommand("password cisco ", "pas|sword cisco"), true);
});

test("router password lab covers all five requested task groups and 16 command slots", () => {
	assert.equal(ROUTER_PASSWORD_LAB_TASKS.length, 5);
	assert.equal(ROUTER_PASSWORD_LAB_TASKS.flatMap((task) => task.rows).length, 16);
});
