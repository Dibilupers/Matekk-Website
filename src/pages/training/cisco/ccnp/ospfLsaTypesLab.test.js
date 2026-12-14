import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	OSPF_LSA_TYPES_GUIDE,
	OSPF_LSA_TYPES_PAGES,
} from "./ospfLsaTypesLab.js";

test("OSPF LSA page 1 accepts OSPF, EIGRP redistribution, and LSA inspection commands", () => {
	const page1 = OSPF_LSA_TYPES_PAGES[0].tasks;
	assert.equal(matchesIosCommand("router-id 1.1.1.1", page1[0].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("network 24.24.24.0 0.0.0.255 area 1", page1[1].rows[4].answers[0]), true);
	assert.equal(matchesIosCommand("router eigrp 100", page1[7].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("redistribute eigrp 100 subnets", page1[9].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("show ip ospf database asbr-summary", page1[9].rows[4].answers[0]), true);
	assert.equal(page1.flatMap((task) => task.rows).length, 39);
});

test("OSPF LSA page 2 accepts stub-area and NSSA commands", () => {
	const page2 = OSPF_LSA_TYPES_PAGES[1].tasks;
	assert.equal(matchesIosCommand("area 1 stub", page2[0].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("no area 1 stub", page2[1].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("area 1 nssa", page2[1].rows[2].answers[0]), true);
	assert.equal(matchesIosCommand("show ip route", page2[1].rows[10].answers[0]), true);
	assert.equal(page2.flatMap((task) => task.rows).length, 18);
});

test("OSPF LSA guide covers both pages and the shared topology", () => {
	assert.equal(OSPF_LSA_TYPES_PAGES.length, 2);
	assert.deepEqual(
		OSPF_LSA_TYPES_PAGES.map((page) => page.instructions.length),
		OSPF_LSA_TYPES_PAGES.map((page) => page.tasks.length),
	);
	const guide = buildCcnpPacketTracerGuide({
		title: "OSPF LSA Types",
		packetTracerGuide: OSPF_LSA_TYPES_GUIDE,
		guideTasks: ["Page 1: Inspect LSA types 1 through 5.", "Page 2: Configure stub and NSSA area types."],
	});

	assert.match(guide, /8 Cisco routers/);
	assert.match(guide, /R3-R8: 38\.38\.38\.0\/24/);
	assert.match(guide, /OSPF area links/);
	assert.match(guide, /Page 2: Configure stub and NSSA area types/);
});
