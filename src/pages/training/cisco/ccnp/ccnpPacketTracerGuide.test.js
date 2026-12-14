import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide.js";
import { ROUTER_PASSWORD_LAB_GUIDE } from "./routerPasswordLab.js";
import { STATIC_ROUTE_LAB_GUIDE } from "./staticRouteLab.js";

test("builds a downloadable router password lab guide", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "Router Password Security",
		guideTasks: ["Protect console access."],
		packetTracerGuide: ROUTER_PASSWORD_LAB_GUIDE,
	});

	assert.match(guide, /R1 Console port/);
	assert.match(guide, /No IP addresses are required/);
	assert.match(guide, /Protect console access/);
});

test("builds a downloadable static routing guide with both routers' addressing", () => {
	const guide = buildCcnpPacketTracerGuide({
		title: "Static Routing Between Routers",
		guideTasks: ["Add static routes between the loopback networks."],
		packetTracerGuide: STATIC_ROUTE_LAB_GUIDE,
	});

	assert.match(guide, /R0 Serial0\/0: 12\.12\.12\.1\/24/);
	assert.match(guide, /R1 Loopback0: 172\.16\.0\.1\/16/);
	assert.match(guide, /DCE end/);
	assert.match(guide, /Add static routes between the loopback networks/);
});
