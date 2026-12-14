import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	BGP_ROUTE_MAP_MED_GUIDE,
	BGP_ROUTE_MAP_MED_TASKS,
} from "./bgpRouteMapMedLab.js";

test("BGP MED lab accepts loopback peering, network, route-map, and refresh commands", () => {
	assert.equal(matchesIosCommand("neighbor 2.2.2.2 update-source loopback0", BGP_ROUTE_MAP_MED_TASKS[0].rows[2].answers[0]), true);
	assert.equal(matchesIosCommand("ip route 3.3.3.3 255.255.255.255 12.12.12.1", BGP_ROUTE_MAP_MED_TASKS[1].rows[7].answers[0]), true);
	assert.equal(matchesIosCommand("neighbor 46.46.46.6 next-hop-self", BGP_ROUTE_MAP_MED_TASKS[3].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("network 192.168.10.0", BGP_ROUTE_MAP_MED_TASKS[6].rows[2].answers[1]), true);
	assert.equal(matchesIosCommand("set metric 170", BGP_ROUTE_MAP_MED_TASKS[7].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("neighbor 24.24.24.4 route-map MED_to_456 out", BGP_ROUTE_MAP_MED_TASKS[7].rows[5].answers[0]), true);
	assert.equal(matchesIosCommand("clear ip bgp 35.35.35.5 soft out", BGP_ROUTE_MAP_MED_TASKS[8].rows[6].answers[0]), true);
	assert.equal(BGP_ROUTE_MAP_MED_TASKS.flatMap((task) => task.rows).length, 52);
});

test("BGP MED guide includes six-router topology, addressing, and starting state", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "BGP route-map and MED",
		packetTracerGuide: BGP_ROUTE_MAP_MED_GUIDE,
		guideTasks: ["Apply MED 170 on R2 and MED 150 on R3."],
	});

	assert.match(guide, /6 Cisco routers/);
	assert.match(guide, /35\.35\.35\.0\/24/);
	assert.match(guide, /R1 1\.1\.1\.1, R2 2\.2\.2\.2, and R3 3\.3\.3\.3/);
	assert.match(guide, /AS 123 on R1, R2, and R3/);
	assert.match(guide, /Interface and loopback IP addresses are already configured/);
	assert.match(guide, /Apply MED 170 on R2 and MED 150 on R3/);
});
