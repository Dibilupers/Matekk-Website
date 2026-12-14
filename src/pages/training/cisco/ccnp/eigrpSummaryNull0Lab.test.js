import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	EIGRP_SUMMARY_NULL0_GUIDE,
	EIGRP_SUMMARY_NULL0_TASKS,
} from "./eigrpSummaryNull0Lab.js";

test("EIGRP summary lab accepts loopback, auto-summary, and manual summary commands", () => {
	assert.equal(matchesIosCommand("interface loopback 2", EIGRP_SUMMARY_NULL0_TASKS[0].rows[0].answers[2]), true);
	assert.equal(matchesIosCommand("ip address 10.3.0.1 255.255.0.0", EIGRP_SUMMARY_NULL0_TASKS[0].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("auto-summary", EIGRP_SUMMARY_NULL0_TASKS[2].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("no auto-summary", EIGRP_SUMMARY_NULL0_TASKS[2].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("ip summary-address eigrp 100 10.0.0.0 255.0.0.0", EIGRP_SUMMARY_NULL0_TASKS[3].rows[1].answers[0]), true);
	assert.equal(EIGRP_SUMMARY_NULL0_TASKS.flatMap((task) => task.rows).length, 15);
});

test("EIGRP summary guide includes loopbacks, the transit link, and Null0 behavior", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "EIGRP summary and Null0",
		packetTracerGuide: EIGRP_SUMMARY_NULL0_GUIDE,
		guideTasks: ["Configure the 10.0.0.0/8 summary on R2."],
	});

	assert.match(guide, /2 Cisco routers/);
	assert.match(guide, /192\.168\.1\.2\/24/);
	assert.match(guide, /R2 Loopback2: 10\.3\.0\.1\/16/);
	assert.match(guide, /EIGRP installs the summary discard route via Null0 automatically/);
	assert.match(guide, /Configure the 10\.0\.0\.0\/8 summary on R2/);
});
