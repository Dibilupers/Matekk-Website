import assert from "node:assert/strict";
import { test } from "node:test";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import { STATIC_ROUTE_LAB_TASKS } from "./staticRouteLab.js";

test("static route lab accepts the requested IOS interface, route, and verification commands", () => {
	assert.equal(matchesIosCommand("int s0/0", STATIC_ROUTE_LAB_TASKS[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("ip add 12.12.12.1 255.255.255.0", STATIC_ROUTE_LAB_TASKS[0].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("ip route 172.16.0.0 255.255.0.0 12.12.12.2", STATIC_ROUTE_LAB_TASKS[2].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("ping 10.0.0.1", STATIC_ROUTE_LAB_TASKS[3].rows[2].answers[0]), true);
	assert.equal(matchesIosCommand("ip route 172.16.0.0 255.255.0.0 12.12.12.1", STATIC_ROUTE_LAB_TASKS[2].rows[0].answers[0]), false);
});

test("static route lab provides four task groups and 15 command slots", () => {
	assert.equal(STATIC_ROUTE_LAB_TASKS.length, 4);
	assert.equal(STATIC_ROUTE_LAB_TASKS.flatMap((task) => task.rows).length, 15);
});
