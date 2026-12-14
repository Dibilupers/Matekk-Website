import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	BGP_NEXT_HOP_NO_EXPORT_GUIDE,
	BGP_NEXT_HOP_NO_EXPORT_TASKS,
} from "./bgpNextHopNoExportLab.js";

test("BGP lab accepts peering, next-hop-self, and no-export commands", () => {
	assert.equal(matchesIosCommand("router bgp 1", BGP_NEXT_HOP_NO_EXPORT_TASKS[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("neighbor 12.12.12.2 remote-as 23", BGP_NEXT_HOP_NO_EXPORT_TASKS[0].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("neighbor 23.23.23.3 next-hop-self", BGP_NEXT_HOP_NO_EXPORT_TASKS[3].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("set community no-export", BGP_NEXT_HOP_NO_EXPORT_TASKS[4].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("clear ip bgp 23.23.23.2 soft in", BGP_NEXT_HOP_NO_EXPORT_TASKS[4].rows[7].answers[0]), true);
	assert.equal(BGP_NEXT_HOP_NO_EXPORT_TASKS.flatMap((task) => task.rows).length, 30);
});

test("BGP lab guide includes its routers, AS numbers, and addressing", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "BGP next-hop-self and no-export",
		packetTracerGuide: BGP_NEXT_HOP_NO_EXPORT_GUIDE,
		guideTasks: ["Apply the no-export route map on R3."],
	});

	assert.match(guide, /4 Cisco routers/);
	assert.match(guide, /23\.23\.23\.0\/24/);
	assert.match(guide, /AS 23 on R2 and R3/);
	assert.match(guide, /Interface IP addresses are already configured/);
	assert.match(guide, /Apply the no-export route map on R3/);
});
