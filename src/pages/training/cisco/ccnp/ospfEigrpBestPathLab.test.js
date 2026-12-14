import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import {
	OSPF_EIGRP_BEST_PATH_GUIDE,
	OSPF_EIGRP_BEST_PATH_TASKS,
} from "./ospfEigrpBestPathLab.js";

test("OSPF and EIGRP lab accepts redistribution, metric, distance, and verification commands", () => {
	assert.equal(matchesIosCommand("router eigrp 100", OSPF_EIGRP_BEST_PATH_TASKS[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("network 192.168.3.0 0.0.0.255 area 24", OSPF_EIGRP_BEST_PATH_TASKS[0].rows[6].answers[0]), true);
	assert.equal(matchesIosCommand("redistribute eigrp 100 metric-type 1 subnets", OSPF_EIGRP_BEST_PATH_TASKS[3].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("redistribute ospf 1 metric 1544 2000 255 1 1500", OSPF_EIGRP_BEST_PATH_TASKS[3].rows[3].answers[0]), true);
	assert.equal(matchesIosCommand("distance eigrp 90 105", OSPF_EIGRP_BEST_PATH_TASKS[5].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("traceroute 172.16.100.1", OSPF_EIGRP_BEST_PATH_TASKS[6].rows[1].answers[0]), true);
	assert.equal(OSPF_EIGRP_BEST_PATH_TASKS.flatMap((task) => task.rows).length, 27);
});

test("OSPF and EIGRP guide includes link types, routing domains, and loopback", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "OSPF and EIGRP best path",
		packetTracerGuide: OSPF_EIGRP_BEST_PATH_GUIDE,
		guideTasks: ["Set R2's EIGRP external distance to 105."],
	});

	assert.match(guide, /4 Cisco routers/);
	assert.match(guide, /R2-R4 serial link: 192\.168\.3\.0\/24/);
	assert.match(guide, /R4 Loopback0: 172\.16\.100\.1\/24/);
	assert.match(guide, /EIGRP AS 100/);
	assert.match(guide, /serial DCE\/DTE cable pair/);
	assert.match(guide, /Set R2's EIGRP external distance to 105/);
});
