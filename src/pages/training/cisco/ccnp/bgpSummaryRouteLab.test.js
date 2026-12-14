import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	BGP_SUMMARY_ROUTE_GUIDE,
	BGP_SUMMARY_ROUTE_TASKS,
} from "./bgpSummaryRouteLab.js";

test("BGP summary lab accepts peering, aggregate, and verification commands", () => {
	assert.equal(matchesIosCommand("neighbor 13.13.13.3 remote-as 3", BGP_SUMMARY_ROUTE_TASKS[0].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("network 10.10.20.0 mask 255.255.255.0", BGP_SUMMARY_ROUTE_TASKS[1].rows[2].answers[0]), true);
	assert.equal(matchesIosCommand("aggregate-address 10.10.0.0 255.255.0.0 summary-only as-set", BGP_SUMMARY_ROUTE_TASKS[4].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("aggregate-address 10.10.0.0 255.255.0.0 as-set summary-only", BGP_SUMMARY_ROUTE_TASKS[4].rows[0].answers[1]), true);
	assert.equal(matchesIosCommand("ping 10.10.10.1", BGP_SUMMARY_ROUTE_TASKS[5].rows[1].answers[0]), true);
	assert.equal(BGP_SUMMARY_ROUTE_TASKS.flatMap((task) => task.rows).length, 16);
});

test("BGP summary guide includes the hub topology, loopbacks, and starting state", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "BGP summary route",
		packetTracerGuide: BGP_SUMMARY_ROUTE_GUIDE,
		guideTasks: ["Aggregate the two loopback routes on R3."],
	});

	assert.match(guide, /4 Cisco routers/);
	assert.match(guide, /13\.13\.13\.0\/24/);
	assert.match(guide, /R1 Loopback0: 10\.10\.10\.1\/24/);
	assert.match(guide, /AS 3 on R3/);
	assert.match(guide, /Interface and loopback IP addresses are already configured/);
	assert.match(guide, /Aggregate the two loopback routes on R3/);
});
