import assert from "node:assert/strict";
import { test } from "node:test";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import { ROUTER_PASSWORD_LAB_TASKS } from "./routerPasswordLab.js";

test("router password lab matches the supplied commands and exact password casing", () => {
	assert.equal(matchesIosCommand("en", "en|able"), true);
	assert.equal(matchesIosCommand("CONF T", "co|nfigure t|erminal"), true);
	assert.equal(matchesIosCommand("enable password matekk", ROUTER_PASSWORD_LAB_TASKS[0].rows[2].answers[0]), true);
	assert.equal(matchesIosCommand("enable password Matekk", ROUTER_PASSWORD_LAB_TASKS[0].rows[2].answers[0]), false);
	assert.equal(matchesIosCommand("enable password digitaltut", ROUTER_PASSWORD_LAB_TASKS[0].rows[2].answers[0]), false);
	assert.equal(matchesIosCommand("enable secret matekkSecret", ROUTER_PASSWORD_LAB_TASKS[0].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("enable secret matekksecret", ROUTER_PASSWORD_LAB_TASKS[0].rows[3].answers[0]), false);
	assert.equal(matchesIosCommand("line console 0", ROUTER_PASSWORD_LAB_TASKS[1].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("line vty 0 4", ROUTER_PASSWORD_LAB_TASKS[2].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("service password-encryption", ROUTER_PASSWORD_LAB_TASKS[3].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("end", ROUTER_PASSWORD_LAB_TASKS[4].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("show running-config", ROUTER_PASSWORD_LAB_TASKS[4].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("password cisco ", "pas|sword cisco"), true);
});

test("router password lab covers all five requested task groups and 16 command slots", () => {
	assert.equal(ROUTER_PASSWORD_LAB_TASKS.length, 5);
	assert.equal(ROUTER_PASSWORD_LAB_TASKS.flatMap((task) => task.rows).length, 16);
});
