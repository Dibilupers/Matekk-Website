import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	EIGRP_OSPF_REDISTRIBUTION_GUIDE,
	EIGRP_OSPF_REDISTRIBUTION_TASKS,
} from "./eigrpOspfRedistributionLab.js";

test("redistribution lab accepts EIGRP, OSPF, redistribution, and verification commands", () => {
	assert.equal(matchesIosCommand("router eigrp 1", EIGRP_OSPF_REDISTRIBUTION_TASKS[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("network 45.45.45.0 0.0.0.255 area 0", EIGRP_OSPF_REDISTRIBUTION_TASKS[4].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("redistribute eigrp 1 subnets", EIGRP_OSPF_REDISTRIBUTION_TASKS[7].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("redistribute ospf 1 metric 10000 100 255 1 1500", EIGRP_OSPF_REDISTRIBUTION_TASKS[7].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("ping 12.12.12.1", EIGRP_OSPF_REDISTRIBUTION_TASKS[8].rows[2].answers[0]), true);
	assert.equal(EIGRP_OSPF_REDISTRIBUTION_TASKS.flatMap((task) => task.rows).length, 28);
});

test("redistribution lab guide includes its topology, addressing, and starting state", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "EIGRP and OSPF Redistribution",
		packetTracerGuide: EIGRP_OSPF_REDISTRIBUTION_GUIDE,
		guideTasks: ["Redistribute EIGRP and OSPF routes on R4."],
	});

	assert.match(guide, /6 Cisco routers/);
	assert.match(guide, /34\.34\.34\.0\/24/);
	assert.match(guide, /56\.56\.56\.0\/24/);
	assert.match(guide, /Interface IP addresses are already configured/);
	assert.match(guide, /Redistribute EIGRP and OSPF routes on R4/);
});
