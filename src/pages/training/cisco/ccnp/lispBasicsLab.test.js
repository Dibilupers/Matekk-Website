import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	LISP_BASICS_GUIDE,
	LISP_BASICS_TASKS,
} from "./lispBasicsLab.js";

test("LISP basics lab accepts static routes, xTR, MS/MR, and verification commands", () => {
	assert.equal(matchesIosCommand("ip route 10.0.0.0 255.0.0.0 10.10.14.4", LISP_BASICS_TASKS[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("database-mapping 1.1.1.0/24 10.10.14.1 priority 1 weight 100", LISP_BASICS_TASKS[1].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("ipv4 etr map-server 10.10.34.3 key tut_siteA", LISP_BASICS_TASKS[1].rows[5].answers[0]), true);
	assert.equal(matchesIosCommand("authentication-key tut_siteB", LISP_BASICS_TASKS[3].rows[7].answers[0]), true);
	assert.equal(matchesIosCommand("ping 2.2.2.2 source loopback0", LISP_BASICS_TASKS[4].rows[1].answers[1]), true);
	assert.equal(matchesIosCommand("show ip lisp map-cache", LISP_BASICS_TASKS[4].rows[2].answers[0]), true);
	assert.equal(matchesIosCommand("authentication-key tut_siteb", LISP_BASICS_TASKS[3].rows[7].answers[0]), false);
	assert.equal(LISP_BASICS_TASKS.flatMap((task) => task.rows).length, 29);
});

test("LISP basics guide describes the four-router topology and both LISP sites", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "LISP Basics",
		packetTracerGuide: LISP_BASICS_GUIDE,
		guideTasks: ["Configure R1/R2 as xTRs and R3 as map server/map resolver."],
	});

	assert.match(guide, /4 Cisco routers/);
	assert.match(guide, /10\.10\.34\.3\/24/);
	assert.match(guide, /site A EID prefix 1\.1\.1\.0\/24/);
	assert.match(guide, /site B EID prefix 2\.2\.2\.0\/24/);
	assert.match(guide, /case-sensitive/);
});
