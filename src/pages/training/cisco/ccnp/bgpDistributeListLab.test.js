import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	BGP_DISTRIBUTE_LIST_GUIDE,
	BGP_DISTRIBUTE_LIST_TASKS,
} from "./bgpDistributeListLab.js";

test("BGP distribute-list lab accepts peering, filtering, and verification commands", () => {
	assert.equal(matchesIosCommand("router bgp 1", BGP_DISTRIBUTE_LIST_TASKS[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("neighbor 23.23.23.3 next-hop-self", BGP_DISTRIBUTE_LIST_TASKS[0].rows[5].answers[0]), true);
	assert.equal(matchesIosCommand("access-list 1 deny 1.1.1.0 0.0.0.255", BGP_DISTRIBUTE_LIST_TASKS[3].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("neighbor 12.12.12.1 distribute-list 1 in", BGP_DISTRIBUTE_LIST_TASKS[3].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("show ip access-list 1", BGP_DISTRIBUTE_LIST_TASKS[4].rows[0].answers[1]), true);
	assert.equal(BGP_DISTRIBUTE_LIST_TASKS.flatMap((task) => task.rows).length, 23);
});

test("BGP distribute-list guide includes the topology, AS numbers, and starting state", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "BGP distribute-list",
		packetTracerGuide: BGP_DISTRIBUTE_LIST_GUIDE,
		guideTasks: ["Filter the R1 loopback route on R2."],
	});

	assert.match(guide, /4 Cisco routers/);
	assert.match(guide, /12\.12\.12\.0\/24/);
	assert.match(guide, /AS 23 on R2 and R3/);
	assert.match(guide, /Interface IP addresses are already configured/);
	assert.match(guide, /Filter the R1 loopback route on R2/);
});
