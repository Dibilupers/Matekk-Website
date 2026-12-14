import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { matchesIosCommand } from "./iosCommandMatcher.js";
import { ENCOR_SWITCHING_LABS } from "./encorSwitchingLabs.js";

test("ENCOR challenges have aligned task instructions and complete command rows", () => {
	assert.equal(ENCOR_SWITCHING_LABS.length, 7);
	for (const lab of ENCOR_SWITCHING_LABS) {
		assert.equal(lab.instructions.length, lab.tasks.length, `${lab.id} instruction count`);
		for (const { prompt, answers } of lab.tasks.flatMap(({ rows }) => rows)) {
			assert.ok(typeof prompt === "string" && Array.isArray(answers) && answers.length > 0, `${lab.id} command row`);
			for (const answer of answers) {
				assert.equal(matchesIosCommand(answer.replace(/\|/g, ""), answer), true, `${lab.id}: ${answer}`);
			}
		}
		assert.ok(lab.packetTracerGuide.devices.length > 0, `${lab.id} Packet Tracer devices`);
	}
});

test("VTP, STP features and Local SPAN lab matches the supplied tasks and exact values", () => {
	const vtp = ENCOR_SWITCHING_LABS.find(({ id }) => id === "vtp-spanning-tree-span");
	const mst = ENCOR_SWITCHING_LABS.find(({ id }) => id === "mst-native-allowed-vlans");
	assert.equal(vtp.title, "VTP, Spanning-tree features and Local SPAN");
	assert.equal(vtp.tasks.length, 12);
	assert.equal(vtp.tasks.flatMap(({ rows }) => rows).length, 14);
	assert.equal(vtp.guideTasks.length, 12);
	assert.equal(matchesIosCommand("vtp domain matekkcybercore", vtp.tasks[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("vtp domain MatekkCybercore", vtp.tasks[0].rows[0].answers[0]), false);
	assert.equal(matchesIosCommand("vtp domain digitaltut", vtp.tasks[0].rows[0].answers[0]), false);
	assert.equal(matchesIosCommand("vtp version 2", vtp.tasks[1].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("vtp mode server", vtp.tasks[2].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("vtp mode client", vtp.tasks[3].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("vtp mode transparent", vtp.tasks[4].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("vtp password CCIE$way", vtp.tasks[5].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("vtp password ccie$way", vtp.tasks[5].rows[0].answers[0]), false);
	assert.equal(matchesIosCommand("vtp pruning", vtp.tasks[6].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("interface vlan 1", vtp.tasks[7].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("ip address 10.1.1.1 255.255.255.0", vtp.tasks[7].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("switchport host", vtp.tasks[8].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("spanning-tree portfast bpduguard default", vtp.tasks[9].rows[0].answers[0]), true);
	assert.equal(vtp.tasks[10].rows[0].answers.some((answer) =>
		matchesIosCommand("monitor session 1 source interface fa0/1 - 10 both", answer),
	), true);
	assert.equal(vtp.tasks[10].rows[0].answers.some((answer) =>
		matchesIosCommand("monitor session 1 source interface fastethernet 0/1 - 10", answer),
	), true);
	assert.equal(vtp.tasks[10].rows[1].answers.some((answer) =>
		matchesIosCommand("monitor session 1 destination interface fa0/15", answer),
	), true);
	assert.equal(matchesIosCommand("ip default-gateway 10.1.1.254", vtp.tasks[11].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("vlan range 10,20,30,40", mst.tasks[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("vlan 10,20,30,40", mst.tasks[0].rows[0].answers[0]), false);
	assert.equal(matchesIosCommand("spanning-tree mst 1 root primary", mst.tasks[1].rows[6].answers[0]), true);
});

test("ENCOR switching Packet Tracer guide contains the four-switch lab setup", () => {
	const privateVlan = ENCOR_SWITCHING_LABS.find(({ id }) => id === "private-vlan");
	const guide = buildCcnpPacketTracerGuide(privateVlan);
	assert.match(guide, /4 Cisco switches/);
	assert.match(guide, /VLAN 45/);
	assert.match(guide, /VLAN 15/);
	assert.match(guide, /VLAN 67/);
});

test("Port Security lab accepts valid host-security and spanning-tree priority commands", () => {
	const lab = ENCOR_SWITCHING_LABS.find(({ id }) => id === "port-security");
	assert.equal(matchesIosCommand("switchport port-security maximum 10", lab.tasks[2].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("errdisable recovery interval 600", lab.tasks[4].rows[1].answers[0]), true);
	assert.equal(lab.tasks[6].rows[0].answers.some((answer) =>
		matchesIosCommand("spanning-tree vlan 20 port-priority 112", answer),
	), true);
	assert.equal(lab.tasks[6].rows[0].answers.some((answer) =>
		matchesIosCommand("spanning-tree vlan 20 port-priority 128", answer),
	), false);
});

test("HSRP and IP SLA lab accepts the requested tracking, authentication, and schedule commands", () => {
	const lab = ENCOR_SWITCHING_LABS.find(({ id }) => id === "hsrp-ip-sla");
	assert.equal(matchesIosCommand("track 1 ip route 8.8.8.0/24 reachability", lab.tasks[0].rows[0].answers[1]), true);
	assert.equal(matchesIosCommand("standby 1 authentication md5 key-string digitaltut", lab.tasks[4].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("standby 1 authentication md5 key-string DigitalTut", lab.tasks[4].rows[0].answers[0]), false);
	assert.equal(matchesIosCommand("ip sla schedule 1 life forever start-time now", lab.tasks[10].rows[0].answers[1]), true);

	const guide = buildCcnpPacketTracerGuide(lab);
	assert.match(guide, /HSRP virtual IP: 192\.168\.30\.254/);
	assert.match(guide, /IP SLA operation 1/);
});

test("AAA, SNMP, Syslog and RSPAN lab accepts monitoring and authentication commands", () => {
	const lab = ENCOR_SWITCHING_LABS.find(({ id }) => id === "aaa-snmp-syslog-rspan");
	assert.equal(matchesIosCommand("aaa new-model", lab.tasks[0].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("radius-server host 10.6.4.1 key digitaltut", lab.tasks[1].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("radius-server host 10.6.4.1 key DigitalTut", lab.tasks[1].rows[0].answers[0]), false);
	assert.equal(matchesIosCommand("username localuser secret localpass", lab.tasks[3].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("username Localuser secret localpass", lab.tasks[3].rows[0].answers[0]), false);
	assert.equal(matchesIosCommand("snmp-server community secret$admin rw", lab.tasks[4].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("snmp-server community Secret$admin rw", lab.tasks[4].rows[1].answers[0]), false);
	assert.equal(matchesIosCommand("snmp-server host 192.168.12.22 publickey", lab.tasks[5].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("logging trap errors", lab.tasks[8].rows[0].answers[0]), true);
	assert.equal(matchesIosCommand("monitor session 1 destination remote vlan 40", lab.tasks[10].rows[1].answers[0]), true);
	assert.equal(matchesIosCommand("monitor session 1 destination interface fa0/5", lab.tasks[11].rows[1].answers[0]), true);

	const guide = buildCcnpPacketTracerGuide(lab);
	assert.match(guide, /RADIUS server at 10\.6\.4\.1/);
	assert.match(guide, /RSPAN transport VLAN: 40/);
});
