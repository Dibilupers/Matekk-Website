import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	POLICY_BASED_ROUTING_GUIDE,
	POLICY_BASED_ROUTING_TASKS,
} from "./policyBasedRoutingLab.js";

test("policy-based routing lab accepts default route, OSPF, route-map, and local policy commands", () => {
	assert.equal(matchesIosCommand("ip route 0.0.0.0 0.0.0.0 12.12.12.2", POLICY_BASED_ROUTING_TASKS[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("network 0.0.0.0 255.255.255.255 area 0", POLICY_BASED_ROUTING_TASKS[1].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("access-list 100 permit ip any host 5.5.5.5", POLICY_BASED_ROUTING_TASKS[5].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("set ip next-hop 23.23.23.3", POLICY_BASED_ROUTING_TASKS[5].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("ip policy route-map OUT_R5", POLICY_BASED_ROUTING_TASKS[5].rows[5].answers[0]), true);
	assert.equal(matchesIosCommand("ip local policy route-map OUT_R5", POLICY_BASED_ROUTING_TASKS[6].rows[0].answers[0]), true);
	assert.equal(POLICY_BASED_ROUTING_TASKS.flatMap((task) => task.rows).length, 18);
});

test("policy-based routing guide includes five routers, links, and local-policy tasks", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "Policy-based routing",
		packetTracerGuide: POLICY_BASED_ROUTING_GUIDE,
		guideTasks: ["Apply OUT_R5 as an interface and local policy."],
	});

	assert.match(guide, /5 Cisco routers/);
	assert.match(guide, /R2-R3 serial: 23\.23\.23\.0\/24/);
	assert.match(guide, /R5 Loopback0: 5\.5\.5\.5/);
	assert.match(guide, /OSPF process 1 in area 0/);
	assert.match(guide, /Apply OUT_R5 as an interface and local policy/);
});
