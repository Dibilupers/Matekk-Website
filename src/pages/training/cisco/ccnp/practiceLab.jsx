import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Circle, Download, Eye, X, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { buildCcnpPacketTracerGuide } from "./ccnpPacketTracerGuide";
import { matchesIosCommand } from "./iosCommandMatcher";
import { ROUTER_PASSWORD_LAB_GUIDE, ROUTER_PASSWORD_LAB_TASKS } from "./routerPasswordLab";
import { STATIC_ROUTE_LAB_GUIDE, STATIC_ROUTE_LAB_TASKS } from "./staticRouteLab";
import {
	EIGRP_OSPF_REDISTRIBUTION_GUIDE,
	EIGRP_OSPF_REDISTRIBUTION_TASKS,
} from "./eigrpOspfRedistributionLab";
import {
	BGP_NEXT_HOP_NO_EXPORT_GUIDE,
	BGP_NEXT_HOP_NO_EXPORT_TASKS,
} from "./bgpNextHopNoExportLab";
import {
	BGP_DISTRIBUTE_LIST_GUIDE,
	BGP_DISTRIBUTE_LIST_TASKS,
} from "./bgpDistributeListLab";
import {
	BGP_SUMMARY_ROUTE_GUIDE,
	BGP_SUMMARY_ROUTE_TASKS,
} from "./bgpSummaryRouteLab";
import {
	BGP_ROUTE_MAP_MED_GUIDE,
	BGP_ROUTE_MAP_MED_TASKS,
} from "./bgpRouteMapMedLab";
import {
	OSPF_EIGRP_BEST_PATH_GUIDE,
	OSPF_EIGRP_BEST_PATH_TASKS,
} from "./ospfEigrpBestPathLab";
import {
	EIGRP_SUMMARY_NULL0_GUIDE,
	EIGRP_SUMMARY_NULL0_TASKS,
} from "./eigrpSummaryNull0Lab";
import {
	POLICY_BASED_ROUTING_GUIDE,
	POLICY_BASED_ROUTING_TASKS,
} from "./policyBasedRoutingLab";
import {
	OSPF_LSA_TYPES_GUIDE,
	OSPF_LSA_TYPES_PAGES,
} from "./ospfLsaTypesLab";
import {
	LISP_BASICS_GUIDE,
	LISP_BASICS_TASKS,
} from "./lispBasicsLab";
import { ENCOR_SWITCHING_LABS, ENCOR_SWITCHING_LAB_IDS } from "./encorSwitchingLabs";
import CcnpTopologySandbox from "./CcnpTopologySandbox";

const ROUTER_PASSWORD_INSTRUCTIONS = [
	<>Enter privileged and global configuration mode. Set the enable password to <code>digitaltut</code> and the enable secret to <code>digitaltutSecret</code>.</>,
	<>Protect console line 0 with the password <code>cisco</code> and require login.</>,
	<>Protect VTY lines 0 to 4 with the password <code>cisco</code> and require login.</>,
	<>Encrypt the plain-text passwords.</>,
	<>Return to privileged mode, check the running configuration, and save it.</>,
];
const STATIC_ROUTE_INSTRUCTIONS = [
	<>On R0, set S0/0 to <code>12.12.12.1/24</code> and bring it up. Set Loopback0 to <code>10.0.0.1/8</code>.</>,
	<>On R1, set S0/0 to <code>12.12.12.2/24</code> and bring it up. Set Loopback0 to <code>172.16.0.1/16</code>.</>,
	<>On each router, add a static route to the other loopback network using the next-hop IP address.</>,
	<>Check the routing table on R0, then ping the far loopback from each router.</>,
];
const EIGRP_OSPF_INSTRUCTIONS = [
	<>Interface IP addresses are already configured. On R1, enable EIGRP AS 1, advertise 12.0.0.0, and disable auto-summary.</>,
	<>On R2, enable EIGRP AS 1, advertise 12.0.0.0 and 23.0.0.0, and disable auto-summary.</>,
	<>On R3, enable EIGRP AS 1, advertise 23.0.0.0 and 34.0.0.0, and disable auto-summary.</>,
	<>On R4, enable EIGRP AS 1, advertise 34.0.0.0, and disable auto-summary.</>,
	<>On R4, enable OSPF process 1 and advertise 45.45.45.0/24 in area 0.</>,
	<>On R5, enable OSPF process 1 and advertise 45.45.45.0/24 and 56.56.56.0/24 in area 0.</>,
	<>On R6, enable OSPF process 1 and advertise 56.56.56.0/24 in area 0.</>,
	<>On R4, redistribute EIGRP into OSPF including subnets, then redistribute OSPF into EIGRP with metric 10000 100 255 1 1500.</>,
	<>Check the routing tables on R5 and R1, then ping 12.12.12.1 from R5.</>,
];
const BGP_NEXT_HOP_NO_EXPORT_INSTRUCTIONS = [
	<>Interface IP addresses are already configured. Configure BGP peers on R1 and R2 using their AS numbers.</>,
	<>Configure BGP peers on R3 and R4, entering neighbors from the lowest IP address to the highest.</>,
	<>On R1, configure Loopback0 as 1.1.1.1/24 and advertise 1.1.1.0/24 through BGP.</>,
	<>Configure next-hop-self between R2 and R3, advertise 34.34.34.0/24 from R4, and verify that R4 can ping 1.1.1.1.</>,
	<>On R3, use ACL 1 and route-map NOEXPORT to tag 1.1.1.0/24 with no-export, permit other routes, refresh the inbound session, and check the BGP table on R4.</>,
];
const BGP_DISTRIBUTE_LIST_INSTRUCTIONS = [
	<>Interface IP addresses are already configured. Configure BGP peers on R1 and R2 using their AS numbers, then set next-hop-self on R2 for its R3 peer.</>,
	<>Configure BGP peers on R3 and R4, entering neighbors from the lowest IP address to the highest. Set next-hop-self on R3 for its R2 peer.</>,
	<>On R1, configure Loopback0 as 1.1.1.1/24 and advertise 1.1.1.0/24 through BGP.</>,
	<>On R2, use ACL 1 to deny 1.1.1.0/24 and permit all other routes. Apply the inbound distribute-list to R1's BGP neighbor and refresh the session.</>,
	<>Check ACL 1 on R2 and the BGP table on R4.</>,
];
const BGP_SUMMARY_ROUTE_INSTRUCTIONS = [
	<>Configure R1 in AS 1, peer with R3, and advertise the 10.10.10.0/24 loopback network.</>,
	<>Configure R2 in AS 2, peer with R3, and advertise the 10.10.20.0/24 loopback network.</>,
	<>Configure R4 in AS 4, peer with R3, and advertise the 34.34.34.0/24 network.</>,
	<>Configure R3 in AS 3 and enter its neighbors from the lowest IP address to the highest.</>,
	<>On R3, aggregate the two loopback networks into 10.10.0.0/16, advertise only the summary, and include AS information.</>,
	<>Check the BGP table on R4, then ping 10.10.10.1.</>,
];
const BGP_ROUTE_MAP_MED_INSTRUCTIONS = [
	<>In AS 123, configure R1's loopback BGP peers to R2 and R3 in ascending neighbor order, then add static routes to both loopbacks.</>,
	<>In AS 123, configure R2's loopback peers to R1 and R3, peer with R4 in AS 456, and add the static routes to R1 and R3 loopbacks.</>,
	<>In AS 123, configure R3's loopback peers to R1 and R2, peer with R5 in AS 456, and add the static routes to R1 and R2 loopbacks.</>,
	<>On R4, configure BGP AS 456, peer with R2 in AS 123 and R6 in AS 456, then set next-hop-self toward R6.</>,
	<>On R5, configure BGP AS 456, peer with R3 in AS 123 and R6 in AS 456, then set next-hop-self toward R6.</>,
	<>On R6, configure BGP AS 456 and peer with R4 and R5.</>,
	<>On R1, advertise 192.168.1.0/24 and 192.168.10.0/24.</>,
	<>On R2, use ACL 1 and route-map MED_to_456 to set MED 170 for 192.168.1.0/24 only, apply it outbound to R4, and refresh the session.</>,
	<>On R3, use ACL 1 and route-map MED_to_456 to set MED 150 for 192.168.1.0/24 only, apply it outbound to R5, and refresh the session.</>,
	<>Check the BGP table on R6.</>,
];
const OSPF_EIGRP_BEST_PATH_INSTRUCTIONS = [
	<>Interface IP addresses are already configured. On R1 and R2, configure EIGRP AS 100; also configure OSPF process 1 on R2 for area 24.</>,
	<>On R3, configure EIGRP AS 100 and OSPF process 1 for area 34.</>,
	<>On R4, configure OSPF process 1 for areas 24 and 34, and advertise Loopback0 in area 0.</>,
	<>On R2, redistribute EIGRP into OSPF as metric type 1 with subnets, then redistribute OSPF into EIGRP with metric 1544 2000 255 1 1500.</>,
	<>On R3, redistribute EIGRP into OSPF as metric type 1 with subnets, then redistribute OSPF into EIGRP with metric 10000 100 255 1 1500.</>,
	<>On R2, set the EIGRP external administrative distance to 105 so the route to 172.16.100.1 goes through R3.</>,
	<>Check the routes on R2 and trace to 172.16.100.1 from R1.</>,
];
const EIGRP_SUMMARY_NULL0_INSTRUCTIONS = [
	<>Most interface addresses are already configured. On R2, configure Loopback2 as 10.3.0.1/16.</>,
	<>Run EIGRP AS 100 on R1 and R2. Advertise 192.168.1.0 from R1; on R2 advertise 10.0.0.0 and 192.168.1.0.</>,
	<>Temporarily enable auto-summary on R2 and check its routing table, then disable auto-summary.</>,
	<>On R2 FastEthernet0/0, configure a manual EIGRP summary for 10.0.0.0/8. The summary creates a discard route to Null0.</>,
	<>Check the routing tables on R2 and R1.</>,
];
const POLICY_BASED_ROUTING_INSTRUCTIONS = [
	<>On R1, configure a default route using R2's next-hop address 12.12.12.2.</>,
	<>On R2, enable OSPF process 1 in area 0 and use one network statement to match all interfaces.</>,
	<>On R3, enable OSPF process 1 in area 0 and use one network statement to match all interfaces.</>,
	<>On R4, enable OSPF process 1 in area 0 and use one network statement to match all interfaces.</>,
	<>On R5, enable OSPF process 1 in area 0 and use one network statement to match all interfaces.</>,
	<>On R2, use ACL 100 and route-map OUT_R5 to policy-route traffic to 5.5.5.5 through R3, then apply the route-map on FastEthernet0/0.</>,
	<>Apply OUT_R5 as R2's local policy so traffic originated by R2 follows the same route.</>,
	<>Trace to 5.5.5.5 from R1, then check the route-map on R2.</>,
];

function getCommandFields(tasks) {
	return tasks.flatMap((task, taskIndex) =>
		task.rows.map((row, rowIndex) => ({
			...row,
			id: `${taskIndex}-${rowIndex}`,
		})),
	);
}

function createEmptyAnswers(fields) {
	return Object.fromEntries(fields.map(({ id }) => [id, ""]));
}

function RouterTopology() {
	return (
		<svg viewBox="0 0 400 170" role="img" aria-labelledby="router-password-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="router-password-topology-title">Admin PC connected to router R1 by console and Telnet</title>
			<path d="M80 60H310" stroke="#3b8fc4" strokeWidth="3" />
			<path d="M80 90H310" stroke="#c0392b" strokeWidth="3" strokeDasharray="7 5" />
			<text x="195" y="50" textAnchor="middle" fontSize="13">Console (line con 0)</text>
			<text x="195" y="111" textAnchor="middle" fontSize="13">Telnet (vty 0 4)</text>
			<rect x="25" y="45" width="60" height="46" rx="4" fill="#5b6b8c" />
			<rect x="31" y="51" width="48" height="34" fill="#9fc5e8" />
			<rect x="15" y="95" width="80" height="9" rx="3" fill="#5b6b8c" />
			<path d="M310 55v45c0 18 70 18 70 0V55z" fill="#1f5f8b" />
			<ellipse cx="345" cy="55" rx="35" ry="13" fill="#3b8fc4" />
			<text x="55" y="132" textAnchor="middle" fontSize="13">Admin PC</text>
			<text x="345" y="132" textAnchor="middle" fontSize="13">R1</text>
		</svg>
	);
}

function StaticRouteTopology() {
	return (
		<svg viewBox="0 0 400 150" role="img" aria-labelledby="static-route-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="static-route-topology-title">R0 and R1 connected by their S0/0 interfaces, each with a loopback network</title>
			<path d="M90 60H310" stroke="#c0392b" strokeWidth="3" />
			<text x="200" y="48" textAnchor="middle" fontSize="12">12.12.12.0/24</text>
			<text x="130" y="78" textAnchor="middle" fontSize="12">S0/0 .1</text>
			<text x="270" y="78" textAnchor="middle" fontSize="12">S0/0 .2</text>
			<g fill="#1f5f8b">
				<path d="M25 55v35c0 18 70 18 70 0V55z" />
				<path d="M305 55v35c0 18 70 18 70 0V55z" />
			</g>
			<g fill="#3b8fc4">
				<ellipse cx="60" cy="55" rx="35" ry="13" />
				<ellipse cx="340" cy="55" rx="35" ry="13" />
			</g>
			<text x="60" y="124" textAnchor="middle" fontSize="12">R0</text>
			<text x="60" y="142" textAnchor="middle" fontSize="10">Lo0 10.0.0.1/8</text>
			<text x="340" y="124" textAnchor="middle" fontSize="12">R1</text>
			<text x="340" y="142" textAnchor="middle" fontSize="10">Lo0 172.16.0.1/16</text>
		</svg>
	);
}

function EigrpOspfTopology() {
	const routers = [
		{ name: "R1", x: 40 },
		{ name: "R2", x: 144 },
		{ name: "R3", x: 248 },
		{ name: "R4", x: 352 },
		{ name: "R5", x: 456 },
		{ name: "R6", x: 560 },
	];
	const networks = [
		{ label: "12.12.12.0/24", x: 92, y: 112 },
		{ label: "23.23.23.0/24", x: 196, y: 132 },
		{ label: "34.34.34.0/24", x: 300, y: 112 },
		{ label: "45.45.45.0/24", x: 404, y: 132 },
		{ label: "56.56.56.0/24", x: 508, y: 112 },
	];

	return (
		<svg viewBox="0 0 600 150" role="img" aria-labelledby="eigrp-ospf-topology-title" className="mx-auto h-auto w-full max-w-2xl text-[#17233d]">
			<title id="eigrp-ospf-topology-title">Six-router topology with EIGRP on R1 through R4 and OSPF on R4 through R6</title>
			<path d="M40 70H560" stroke="#c0392b" strokeWidth="3" />
			<path d="M40 25H352" stroke="#3b8fc4" strokeWidth="4" />
			<path d="M360 25H560" stroke="#2e9e57" strokeWidth="4" />
			<text x="196" y="16" textAnchor="middle" fontSize="12">EIGRP 1</text>
			<text x="460" y="16" textAnchor="middle" fontSize="12">OSPF 1, area 0</text>
			{routers.map((router) => (
				<g key={router.name}>
					<circle cx={router.x} cy="70" r="22" fill="#1f5f8b" />
					<text x={router.x} y="75" fill="#fff" textAnchor="middle" fontSize="12">{router.name}</text>
				</g>
			))}
			{networks.map((network) => (
				<text key={network.label} x={network.x} y={network.y} textAnchor="middle" fontSize="10">
					{network.label}
				</text>
			))}
		</svg>
	);
}

function BgpFourRouterTopology() {
	return (
		<svg viewBox="0 0 420 130" role="img" aria-labelledby="bgp-four-router-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="bgp-four-router-topology-title">R1 in AS 1, R2 and R3 in AS 23, and R4 in AS 4, connected in a row</title>
			<path d="M45 60H375" stroke="#c0392b" strokeWidth="3" />
			<rect x="115" y="22" width="190" height="72" rx="8" fill="none" stroke="#3b8fc4" strokeWidth="2" />
			<g fill="#1f5f8b">
				<circle cx="45" cy="60" r="22" />
				<circle cx="155" cy="60" r="22" />
				<circle cx="265" cy="60" r="22" />
				<circle cx="375" cy="60" r="22" />
			</g>
			<g fill="#fff" fontSize="12">
				<text x="45" y="65">R1</text>
				<text x="155" y="65">R2</text>
				<text x="265" y="65">R3</text>
				<text x="375" y="65">R4</text>
			</g>
			<g fontSize="12">
				<text x="45" y="16">AS 1</text>
				<text x="210" y="16">AS 23</text>
				<text x="375" y="16">AS 4</text>
				<text x="100" y="112">12.12.12.0/24</text>
				<text x="210" y="112">23.23.23.0/24</text>
				<text x="320" y="112">34.34.34.0/24</text>
			</g>
		</svg>
	);
}

function BgpSummaryTopology() {
	return (
		<svg viewBox="0 0 420 220" role="img" aria-labelledby="bgp-summary-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]" textAnchor="middle">
			<title id="bgp-summary-topology-title">R1, R2, and R4 connect to R3, with loopback networks on R1 and R2</title>
			<path d="M60 60L210 105L60 165M210 105H360" fill="none" stroke="#c0392b" strokeWidth="3" />
			<g fill="#1f5f8b">
				<circle cx="60" cy="60" r="22" />
				<circle cx="60" cy="165" r="22" />
				<circle cx="210" cy="105" r="22" />
				<circle cx="360" cy="105" r="22" />
			</g>
			<g fill="#fff" fontSize="12">
				<text x="60" y="65">R1</text>
				<text x="60" y="170">R2</text>
				<text x="210" y="110">R3</text>
				<text x="360" y="110">R4</text>
			</g>
			<g fontSize="10">
				<text x="60" y="14">AS 1</text>
				<text x="60" y="29">Lo0 10.10.10.1/24</text>
				<text x="60" y="195">AS 2</text>
				<text x="60" y="210">Lo0 10.10.20.1/24</text>
				<text x="210" y="143">AS 3</text>
				<text x="360" y="143">AS 4</text>
				<text x="160" y="73">13.13.13.0/24</text>
				<text x="160" y="157">23.23.23.0/24</text>
				<text x="285" y="93">34.34.34.0/24</text>
			</g>
		</svg>
	);
}

function BgpRouteMapMedTopology() {
	const routers = [
		{ name: "R1", x: 45, y: 100 },
		{ name: "R2", x: 145, y: 45 },
		{ name: "R3", x: 145, y: 155 },
		{ name: "R4", x: 275, y: 45 },
		{ name: "R5", x: 275, y: 155 },
		{ name: "R6", x: 375, y: 100 },
	];
	const networks = [
		{ label: "12.12.12.0/24", x: 70, y: 62 },
		{ label: "13.13.13.0/24", x: 70, y: 148 },
		{ label: "24.24.24.0/24", x: 210, y: 36 },
		{ label: "35.35.35.0/24", x: 210, y: 176 },
		{ label: "46.46.46.0/24", x: 355, y: 62 },
		{ label: "56.56.56.0/24", x: 355, y: 148 },
	];

	return (
		<svg viewBox="0 0 420 200" role="img" aria-labelledby="bgp-med-topology-title" className="mx-auto h-auto w-full max-w-2xl text-[#17233d]">
			<title id="bgp-med-topology-title">Six-router BGP topology with R1, R2, and R3 in AS 123 and R4, R5, and R6 in AS 456</title>
			<path d="M45 100L145 45H275L375 100L275 155H145Z" fill="none" stroke="#c0392b" strokeWidth="3" />
			<rect x="22" y="15" width="183" height="170" rx="8" fill="none" stroke="#3b8fc4" strokeWidth="2" />
			<rect x="215" y="15" width="183" height="170" rx="8" fill="none" stroke="#3b8fc4" strokeWidth="2" />
			<text x="125" y="104" textAnchor="middle" fontSize="12">AS 123</text>
			<text x="295" y="104" textAnchor="middle" fontSize="12">AS 456</text>
			{routers.map((router) => (
				<g key={router.name}>
					<circle cx={router.x} cy={router.y} r="21" fill="#1f5f8b" />
					<text x={router.x} y={router.y + 5} fill="#fff" textAnchor="middle" fontSize="12">{router.name}</text>
				</g>
			))}
			{networks.map((network) => (
				<text key={network.label} x={network.x} y={network.y} textAnchor="middle" fontSize="9">
					{network.label}
				</text>
			))}
		</svg>
	);
}

function OspfEigrpBestPathTopology() {
	const routers = [
		{ name: "R1", x: 45, y: 60 },
		{ name: "R2", x: 175, y: 60 },
		{ name: "R3", x: 355, y: 60 },
		{ name: "R4", x: 355, y: 160 },
	];

	return (
		<svg viewBox="0 0 420 210" role="img" aria-labelledby="ospf-eigrp-best-path-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="ospf-eigrp-best-path-topology-title">R1 connects to R2 by serial, R2 connects to R3 by Ethernet and R4 by serial, and R3 connects to R4 by Ethernet</title>
			<path d="M45 60H175M175 60L355 160" fill="none" stroke="#c0392b" strokeWidth="3" strokeDasharray="8 4" />
			<path d="M175 60H355V160" fill="none" stroke="#3b8fc4" strokeWidth="4" />
			<g fontSize="10">
				<text x="110" y="48" textAnchor="middle">192.168.1.0/24</text>
				<text x="265" y="48" textAnchor="middle">192.168.2.0/24</text>
				<text x="230" y="130" textAnchor="middle">192.168.3.0/24</text>
				<text x="345" y="114" textAnchor="end">192.168.4.0/24</text>
				<text x="332" y="200" textAnchor="middle">Lo0 172.16.100.1/24</text>
				<text x="90" y="200" textAnchor="middle">Dashed: serial</text>
			</g>
			{routers.map((router) => (
				<g key={router.name}>
					<circle cx={router.x} cy={router.y} r="22" fill="#1f5f8b" />
					<text x={router.x} y={router.y + 5} fill="#fff" textAnchor="middle" fontSize="12">{router.name}</text>
				</g>
			))}
		</svg>
	);
}

function EigrpSummaryNull0Topology() {
	return (
		<svg viewBox="0 0 500 160" role="img" aria-labelledby="eigrp-summary-null0-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="eigrp-summary-null0-topology-title">R1 connects to R2 over 192.168.1.0/24; R2 has three loopback networks and an EIGRP summary to Null0</title>
			<path d="M60 60H250M274 60H315M315 38V94M315 38H335M315 66H335M315 94H335" fill="none" stroke="#c0392b" strokeWidth="3" />
			<circle cx="60" cy="60" r="24" fill="#1f5f8b" />
			<circle cx="250" cy="60" r="24" fill="#1f5f8b" />
			<text x="60" y="65" fill="#fff" textAnchor="middle" fontSize="12">R1</text>
			<text x="250" y="65" fill="#fff" textAnchor="middle" fontSize="12">R2</text>
			<g fontSize="10">
				<text x="155" y="48" textAnchor="middle">192.168.1.0/24</text>
				<text x="60" y="105" textAnchor="middle">Fa0/0 · .1</text>
				<text x="250" y="105" textAnchor="middle">Fa0/0 · .2</text>
				<text x="345" y="42">Lo0 · 10.1.0.1/16</text>
				<text x="345" y="70">Lo1 · 10.2.0.1/16</text>
				<text x="345" y="98">Lo2 · 10.3.0.1/16</text>
				<text x="315" y="132" textAnchor="middle">10.0.0.0/8 summary → Null0</text>
			</g>
		</svg>
	);
}

function PolicyBasedRoutingTopology() {
	const routers = [
		{ name: "R1", x: 45, y: 100 },
		{ name: "R2", x: 150, y: 100 },
		{ name: "R3", x: 260, y: 45 },
		{ name: "R4", x: 260, y: 155 },
		{ name: "R5", x: 370, y: 100 },
	];
	const networks = [
		{ label: "12.12.12.0/24", x: 97, y: 90 },
		{ label: "23.23.23.0/24", x: 175, y: 60 },
		{ label: "35.35.35.0/24", x: 345, y: 60 },
		{ label: "24.24.24.0/24", x: 170, y: 145 },
		{ label: "45.45.45.0/24", x: 350, y: 145 },
	];

	return (
		<svg viewBox="0 0 420 200" role="img" aria-labelledby="policy-based-routing-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="policy-based-routing-topology-title">R1 connects to R2; R2 reaches R5 through R3 or R4, with R2-R3 as a serial link</title>
			<path d="M45 100H150" stroke="#c0392b" strokeWidth="3" />
			<path d="M150 100L260 45" stroke="#c0392b" strokeWidth="3" strokeDasharray="8 4" />
			<path d="M260 45L370 100L260 155L150 100" fill="none" stroke="#3b8fc4" strokeWidth="3" />
			{routers.map((router) => (
				<g key={router.name}>
					<circle cx={router.x} cy={router.y} r="22" fill="#1f5f8b" />
					<text x={router.x} y={router.y + 5} fill="#fff" textAnchor="middle" fontSize="12">{router.name}</text>
				</g>
			))}
			{networks.map((network) => (
				<text key={network.label} x={network.x} y={network.y} textAnchor="middle" fontSize="9">
					{network.label}
				</text>
			))}
			<text x="370" y="180" textAnchor="middle" fontSize="10">Lo0 5.5.5.5</text>
			<text x="80" y="190" textAnchor="middle" fontSize="10">Dashed: serial</text>
		</svg>
	);
}

function OspfLsaTypesTopology() {
	const routers = [
		{ name: "R1", x: 210, y: 30 },
		{ name: "R2", x: 110, y: 50 },
		{ name: "R3", x: 70, y: 140 },
		{ name: "R4", x: 160, y: 140 },
		{ name: "R5", x: 310, y: 50 },
		{ name: "R6", x: 260, y: 140 },
		{ name: "R7", x: 360, y: 140 },
		{ name: "R8", x: 70, y: 225 },
	];

	return (
		<svg viewBox="0 0 420 260" role="img" aria-labelledby="ospf-lsa-types-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="ospf-lsa-types-topology-title">OSPF areas 0, 1, and 2 connect routers R1 through R7; R3 connects by serial to EIGRP router R8</title>
			<path d="M110 50L210 30L310 50M110 50L70 140M110 50L160 140M310 50L260 140M310 50L360 140" fill="none" stroke="#c0392b" strokeWidth="3" />
			<path d="M70 140V225" stroke="#3b8fc4" strokeWidth="3" strokeDasharray="8 4" />
			{routers.map((router) => (
				<g key={router.name}>
					<circle cx={router.x} cy={router.y} r="20" fill="#1f5f8b" />
					<text x={router.x} y={router.y + 5} fill="#fff" textAnchor="middle" fontSize="12">{router.name}</text>
				</g>
			))}
			<g fontSize="11" textAnchor="middle">
				<text x="210" y="72">Area 0</text>
				<text x="115" y="180">Area 1</text>
				<text x="310" y="180">Area 2</text>
				<text x="140" y="212">EIGRP 100</text>
				<text x="140" y="232">Lo0 8.8.8.8</text>
			</g>
		</svg>
	);
}

function LispBasicsTopology() {
	const routers = [
		{ name: "R1", x: 60, y: 110 },
		{ name: "R2", x: 360, y: 110 },
		{ name: "R3", x: 210, y: 40 },
		{ name: "R4", x: 210, y: 110 },
	];

	return (
		<svg viewBox="0 0 420 220" role="img" aria-labelledby="lisp-basics-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="lisp-basics-topology-title">LISP xTR routers R1 and R2 connect through underlay router R4 to map server and resolver R3</title>
			<path d="M60 110H188M232 110H360M210 62V88" fill="none" stroke="#c0392b" strokeWidth="3" />
			{routers.map((router) => (
				<g key={router.name}>
					<circle cx={router.x} cy={router.y} r="22" fill="#1f5f8b" />
					<text x={router.x} y={router.y + 5} fill="#fff" textAnchor="middle" fontSize="12">{router.name}</text>
				</g>
			))}
			<g fontSize="10" textAnchor="middle">
				<text x="135" y="98">10.10.14.0/24</text>
				<text x="285" y="98">10.10.24.0/24</text>
				<text x="275" y="72">10.10.34.0/24</text>
				<text x="270" y="35">MS/MR</text>
				<text x="210" y="155">Underlay</text>
				<text x="60" y="155">xTR, site A</text>
				<text x="60" y="173">Lo0 1.1.1.1</text>
				<text x="360" y="155">xTR, site B</text>
				<text x="360" y="173">Lo0 2.2.2.2</text>
			</g>
		</svg>
	);
}

function PortSecurityTopology() {
	return (
		<svg viewBox="0 0 420 200" role="img" aria-labelledby="port-security-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="port-security-topology-title">SW1 and SW2 connected by two VLAN 20 links, with SW3 port Fa0/10 connected to a hub or access point</title>
			<g stroke="#c0392b" strokeWidth="2.5">
				<path d="M108 40H312" />
				<path d="M108 60H312" />
				<path d="M108 150H300" />
			</g>
			<g fill="#1f5f8b">
				<rect x="52" y="32" width="56" height="36" rx="5" />
				<rect x="312" y="32" width="56" height="36" rx="5" />
				<rect x="52" y="132" width="56" height="36" rx="5" />
			</g>
			<g fill="white" fontSize="12" textAnchor="middle">
				<text x="80" y="55">SW1</text>
				<text x="340" y="55">SW2</text>
				<text x="80" y="155">SW3</text>
			</g>
			<rect x="300" y="132" width="96" height="36" rx="5" fill="none" stroke="#64748b" />
			<text x="348" y="155" textAnchor="middle" fontSize="12">Hub / AP</text>
			<g fontSize="11" textAnchor="middle">
				<text x="210" y="30">Fa0/23</text>
				<text x="210" y="80">Fa0/24</text>
				<text x="150" y="142">Fa0/10</text>
				<text x="210" y="190">VLAN 20 · 10-host limit</text>
			</g>
		</svg>
	);
}

function HsrpIpSlaTopology() {
	return (
		<svg viewBox="0 0 420 220" role="img" aria-labelledby="hsrp-ip-sla-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="hsrp-ip-sla-topology-title">Four-switch topology with SW1 and SW2 as HSRP gateways for VLAN 30</title>
			<g fill="none" stroke="#c0392b" strokeWidth="2.5">
				<path d="M80 60H340" />
				<path d="M80 60V165M340 60V165M80 60L340 165M340 60L80 165" />
			</g>
			<g fill="#1f5f8b">
				<rect x="52" y="42" width="56" height="36" rx="5" />
				<rect x="312" y="42" width="56" height="36" rx="5" />
				<rect x="52" y="147" width="56" height="36" rx="5" />
				<rect x="312" y="147" width="56" height="36" rx="5" />
			</g>
			<g fill="white" fontSize="12" textAnchor="middle">
				<text x="80" y="65">SW1</text>
				<text x="340" y="65">SW2</text>
				<text x="80" y="170">SW3</text>
				<text x="340" y="170">SW4</text>
			</g>
			<g fontSize="10" textAnchor="middle">
				<text x="80" y="16">Primary · Lo0 1.1.1.1</text>
				<text x="80" y="33">192.168.30.1</text>
				<text x="340" y="16">Backup · Lo0 2.2.2.2</text>
				<text x="210" y="52">VIP .254</text>
				<text x="210" y="213">VLAN 30 · HSRP group 1 · Fa0/19-24</text>
			</g>
		</svg>
	);
}

function AaaSnmpSyslogRspanTopology() {
	return (
		<svg viewBox="0 0 420 210" role="img" aria-labelledby="aaa-rspan-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="aaa-rspan-topology-title">SW2 source traffic is mirrored over RSPAN VLAN 40 to an analyzer on SW4</title>
			<g fill="none" stroke="#c0392b" strokeWidth="2.5">
				<path d="M108 40H170" />
				<path d="M108 150H170" />
				<path d="M226 40H312" />
				<path d="M340 60V130" />
			</g>
			<g fill="#1f5f8b">
				<rect x="52" y="132" width="56" height="36" rx="5" />
				<rect x="170" y="22" width="56" height="36" rx="5" />
				<rect x="312" y="22" width="56" height="36" rx="5" />
			</g>
			<g fill="white" fontSize="12" textAnchor="middle">
				<text x="80" y="155">SW3</text>
				<text x="198" y="45">SW2</text>
				<text x="340" y="45">SW4</text>
			</g>
			<g fill="none" stroke="#64748b">
				<rect x="30" y="22" width="78" height="36" rx="5" />
				<rect x="170" y="132" width="78" height="36" rx="5" />
				<rect x="296" y="130" width="88" height="36" rx="5" />
			</g>
			<g fontSize="11" textAnchor="middle">
				<text x="69" y="45">Source</text>
				<text x="209" y="155">Servers</text>
				<text x="340" y="153">Analyzer</text>
				<text x="139" y="32">Fa0/3</text>
				<text x="269" y="32">VLAN 40</text>
				<text x="368" y="98">Fa0/5</text>
				<text x="210" y="190">RADIUS · Syslog · SNMP management</text>
			</g>
		</svg>
	);
}

function FourSwitchTopology() {
	return (
		<svg viewBox="0 0 420 190" role="img" aria-labelledby="encor-switch-topology-title" className="mx-auto h-auto w-full max-w-lg text-[#17233d]">
			<title id="encor-switch-topology-title">Four-switch topology for ENCOR switching labs</title>
			<g stroke="#3b8fc4" strokeWidth="3">
				<path d="M110 55H310" />
				<path d="M110 135H310" />
				<path d="M110 55L110 135" />
				<path d="M310 55L310 135" />
				<path d="M110 55L310 135" strokeDasharray="7 5" />
				<path d="M310 55L110 135" strokeDasharray="7 5" />
			</g>
			<g fill="#1f5f8b">
				<rect x="65" y="35" width="90" height="40" rx="8" />
				<rect x="265" y="35" width="90" height="40" rx="8" />
				<rect x="65" y="115" width="90" height="40" rx="8" />
				<rect x="265" y="115" width="90" height="40" rx="8" />
			</g>
			<g fill="white" fontSize="14" fontWeight="700" textAnchor="middle">
				<text x="110" y="60">SW1</text>
				<text x="310" y="60">SW2</text>
				<text x="110" y="140">SW3</text>
				<text x="310" y="140">SW4</text>
			</g>
			<text x="210" y="180" textAnchor="middle" fontSize="11">FastEthernet trunk links</text>
		</svg>
	);
}

const PRACTICE_LABS = [
	{
		id: "router-password",
		title: "Router Password Security",
		summary: "Secure privileged access, protect console and VTY lines, encrypt passwords, and save the router configuration.",
		instructions: ROUTER_PASSWORD_INSTRUCTIONS,
		tasks: ROUTER_PASSWORD_LAB_TASKS,
		topologyDescription: "Admin PC · Console / Telnet · R1",
		packetTracerGuide: ROUTER_PASSWORD_LAB_GUIDE,
		guideTasks: [
			"Enter privileged and global configuration mode. Set the enable password to digitaltut and the enable secret to digitaltutSecret.",
			"Protect console line 0 with the password cisco and require login.",
			"Protect VTY lines 0 to 4 with the password cisco and require login.",
			"Encrypt the plain-text passwords.",
			"Return to privileged mode, check the running configuration, and save it.",
		],
	},
	{
		id: "static-routes",
		title: "Static Routing Between Routers",
		summary: "Address a point-to-point serial link, configure loopbacks, add static routes, and verify reachability.",
		instructions: STATIC_ROUTE_INSTRUCTIONS,
		tasks: STATIC_ROUTE_LAB_TASKS,
		topologyDescription: "R0 ↔ R1 · S0/0 link · Loopback networks",
		packetTracerGuide: STATIC_ROUTE_LAB_GUIDE,
		guideTasks: [
			"On R0, set S0/0 to 12.12.12.1/24 and bring it up. Set Loopback0 to 10.0.0.1/8.",
			"On R1, set S0/0 to 12.12.12.2/24 and bring it up. Set Loopback0 to 172.16.0.1/16.",
			"On each router, add a static route to the other loopback network using the next-hop IP address.",
			"Check the routing table on R0, then ping the far loopback from each router.",
		],
	},
	{
		id: "eigrp-ospf-redistribution",
		title: "EIGRP and OSPF Redistribution",
		summary: "Run EIGRP and OSPF across six routers, redistribute routes on R4, and verify end-to-end reachability.",
		instructions: EIGRP_OSPF_INSTRUCTIONS,
		tasks: EIGRP_OSPF_REDISTRIBUTION_TASKS,
		topologyDescription: "R1-R4 · EIGRP 1  |  R4-R6 · OSPF 1 area 0",
		packetTracerGuide: EIGRP_OSPF_REDISTRIBUTION_GUIDE,
		guideTasks: [
			"Interface IP addresses are already configured. On R1, enable EIGRP AS 1, advertise 12.0.0.0, and disable auto-summary.",
			"On R2, enable EIGRP AS 1, advertise 12.0.0.0 and 23.0.0.0, and disable auto-summary.",
			"On R3, enable EIGRP AS 1, advertise 23.0.0.0 and 34.0.0.0, and disable auto-summary.",
			"On R4, enable EIGRP AS 1, advertise 34.0.0.0, and disable auto-summary.",
			"On R4, enable OSPF process 1 and advertise 45.45.45.0/24 in area 0.",
			"On R5, enable OSPF process 1 and advertise 45.45.45.0/24 and 56.56.56.0/24 in area 0.",
			"On R6, enable OSPF process 1 and advertise 56.56.56.0/24 in area 0.",
			"On R4, redistribute EIGRP into OSPF including subnets, then redistribute OSPF into EIGRP with metric 10000 100 255 1 1500.",
			"Check the routing tables on R5 and R1, then ping 12.12.12.1 from R5.",
		],
	},
	{
		id: "bgp-next-hop-no-export",
		title: "BGP Next-Hop-Self and No-Export",
		summary: "Configure eBGP and iBGP peers, preserve next-hop reachability, and control route propagation with the no-export community.",
		instructions: BGP_NEXT_HOP_NO_EXPORT_INSTRUCTIONS,
		tasks: BGP_NEXT_HOP_NO_EXPORT_TASKS,
		topologyDescription: "R1 · AS 1  |  R2-R3 · AS 23  |  R4 · AS 4",
		packetTracerGuide: BGP_NEXT_HOP_NO_EXPORT_GUIDE,
		guideTasks: [
			"Interface IP addresses are already configured. Configure BGP peers on R1 and R2 using their AS numbers.",
			"Configure BGP peers on R3 and R4, entering neighbors from the lowest IP address to the highest.",
			"On R1, configure Loopback0 as 1.1.1.1/24 and advertise 1.1.1.0/24 through BGP.",
			"Configure next-hop-self between R2 and R3, advertise 34.34.34.0/24 from R4, and verify that R4 can ping 1.1.1.1.",
			"On R3, use ACL 1 and route-map NOEXPORT to tag 1.1.1.0/24 with no-export, permit other routes, refresh the inbound session, and check the BGP table on R4.",
		],
	},
	{
		id: "bgp-distribute-list",
		title: "BGP Distribute-List",
		summary: "Filter a BGP route with an ACL-based distribute-list, refresh the neighbor session, and verify the filter and routing table.",
		instructions: BGP_DISTRIBUTE_LIST_INSTRUCTIONS,
		tasks: BGP_DISTRIBUTE_LIST_TASKS,
		topologyDescription: "R1 · AS 1  |  R2-R3 · AS 23  |  R4 · AS 4",
		packetTracerGuide: BGP_DISTRIBUTE_LIST_GUIDE,
		guideTasks: [
			"Interface IP addresses are already configured. Configure BGP peers on R1 and R2 using their AS numbers, then set next-hop-self on R2 for its R3 peer.",
			"Configure BGP peers on R3 and R4, entering neighbors from the lowest IP address to the highest. Set next-hop-self on R3 for its R2 peer.",
			"On R1, configure Loopback0 as 1.1.1.1/24 and advertise 1.1.1.0/24 through BGP.",
			"On R2, use ACL 1 to deny 1.1.1.0/24 and permit all other routes. Apply the inbound distribute-list to R1's BGP neighbor and refresh the session.",
			"Check ACL 1 on R2 and the BGP table on R4.",
		],
	},
	{
		id: "bgp-summary-route",
		title: "BGP Summary Route",
		summary: "Advertise a single aggregate route from R3, suppress more-specific prefixes, and preserve AS-path information.",
		instructions: BGP_SUMMARY_ROUTE_INSTRUCTIONS,
		tasks: BGP_SUMMARY_ROUTE_TASKS,
		topologyDescription: "R1 · AS 1  |  R2 · AS 2  |  R3 · AS 3  |  R4 · AS 4",
		packetTracerGuide: BGP_SUMMARY_ROUTE_GUIDE,
		guideTasks: [
			"Configure R1 in AS 1, peer with R3, and advertise the 10.10.10.0/24 loopback network.",
			"Configure R2 in AS 2, peer with R3, and advertise the 10.10.20.0/24 loopback network.",
			"Configure R4 in AS 4, peer with R3, and advertise the 34.34.34.0/24 network.",
			"Configure R3 in AS 3 and enter its neighbors from the lowest IP address to the highest.",
			"On R3, aggregate the two loopback networks into 10.10.0.0/16, advertise only the summary, and include AS information.",
			"Check the BGP table on R4, then ping 10.10.10.1.",
		],
	},
	{
		id: "bgp-route-map-med",
		title: "BGP Route-Map and MED",
		summary: "Build loopback-based iBGP in AS 123, connect AS 456, and steer one prefix with different MED values.",
		instructions: BGP_ROUTE_MAP_MED_INSTRUCTIONS,
		tasks: BGP_ROUTE_MAP_MED_TASKS,
		topologyDescription: "R1-R3 · AS 123  |  R4-R6 · AS 456",
		packetTracerGuide: BGP_ROUTE_MAP_MED_GUIDE,
		guideTasks: [
			"In AS 123, configure R1's loopback BGP peers to R2 and R3 in ascending neighbor order, then add static routes to both loopbacks.",
			"In AS 123, configure R2's loopback peers to R1 and R3, peer with R4 in AS 456, and add the static routes to R1 and R3 loopbacks.",
			"In AS 123, configure R3's loopback peers to R1 and R2, peer with R5 in AS 456, and add the static routes to R1 and R2 loopbacks.",
			"On R4, configure BGP AS 456, peer with R2 in AS 123 and R6 in AS 456, then set next-hop-self toward R6.",
			"On R5, configure BGP AS 456, peer with R3 in AS 123 and R6 in AS 456, then set next-hop-self toward R6.",
			"On R6, configure BGP AS 456 and peer with R4 and R5.",
			"On R1, advertise 192.168.1.0/24 and 192.168.10.0/24.",
			"On R2, use ACL 1 and route-map MED_to_456 to set MED 170 for 192.168.1.0/24 only, apply it outbound to R4, and refresh the session.",
			"On R3, use ACL 1 and route-map MED_to_456 to set MED 150 for 192.168.1.0/24 only, apply it outbound to R5, and refresh the session.",
			"Check the BGP table on R6.",
		],
	},
	{
		id: "ospf-eigrp-best-path",
		title: "OSPF and EIGRP Best Path",
		summary: "Redistribute between OSPF and EIGRP, then adjust EIGRP external distance to select the preferred route.",
		instructions: OSPF_EIGRP_BEST_PATH_INSTRUCTIONS,
		tasks: OSPF_EIGRP_BEST_PATH_TASKS,
		topologyDescription: "R1-R3 · EIGRP 100  |  R2-R4 · OSPF 1 · areas 24, 34, and 0",
		packetTracerGuide: OSPF_EIGRP_BEST_PATH_GUIDE,
		guideTasks: [
			"Interface IP addresses are already configured. On R1 and R2, configure EIGRP AS 100; also configure OSPF process 1 on R2 for area 24.",
			"On R3, configure EIGRP AS 100 and OSPF process 1 for area 34.",
			"On R4, configure OSPF process 1 for areas 24 and 34, and advertise Loopback0 in area 0.",
			"On R2, redistribute EIGRP into OSPF as metric type 1 with subnets, then redistribute OSPF into EIGRP with metric 1544 2000 255 1 1500.",
			"On R3, redistribute EIGRP into OSPF as metric type 1 with subnets, then redistribute OSPF into EIGRP with metric 10000 100 255 1 1500.",
			"On R2, set the EIGRP external administrative distance to 105 so the route to 172.16.100.1 goes through R3.",
			"Check the routes on R2 and trace to 172.16.100.1 from R1.",
		],
	},
	{
		id: "eigrp-summary-null0",
		title: "EIGRP Summary and Null0",
		summary: "Compare EIGRP auto-summary with a manual interface summary and inspect the resulting Null0 discard route.",
		instructions: EIGRP_SUMMARY_NULL0_INSTRUCTIONS,
		tasks: EIGRP_SUMMARY_NULL0_TASKS,
		topologyDescription: "R1 ↔ R2 · EIGRP AS 100 · 10.0.0.0/8 summary to Null0",
		packetTracerGuide: EIGRP_SUMMARY_NULL0_GUIDE,
		guideTasks: [
			"Most interface addresses are already configured. On R2, configure Loopback2 as 10.3.0.1/16.",
			"Run EIGRP AS 100 on R1 and R2. Advertise 192.168.1.0 from R1; on R2 advertise 10.0.0.0 and 192.168.1.0.",
			"Temporarily enable auto-summary on R2 and check its routing table, then disable auto-summary.",
			"On R2 FastEthernet0/0, configure a manual EIGRP summary for 10.0.0.0/8. The summary creates a discard route to Null0.",
			"Check the routing tables on R2 and R1.",
		],
	},
	{
		id: "policy-based-routing",
		title: "Policy-Based Routing",
		summary: "Configure OSPF, then use an ACL and route-map to steer selected and router-originated traffic through R3.",
		instructions: POLICY_BASED_ROUTING_INSTRUCTIONS,
		tasks: POLICY_BASED_ROUTING_TASKS,
		topologyDescription: "R1 → R2 → R3/R4 → R5 · OSPF area 0",
		packetTracerGuide: POLICY_BASED_ROUTING_GUIDE,
		guideTasks: [
			"On R1, configure a default route using R2's next-hop address 12.12.12.2.",
			"On R2, enable OSPF process 1 in area 0 and use one network statement to match all interfaces.",
			"On R3, enable OSPF process 1 in area 0 and use one network statement to match all interfaces.",
			"On R4, enable OSPF process 1 in area 0 and use one network statement to match all interfaces.",
			"On R5, enable OSPF process 1 in area 0 and use one network statement to match all interfaces.",
			"On R2, use ACL 100 and route-map OUT_R5 to policy-route traffic to 5.5.5.5 through R3, then apply the route-map on FastEthernet0/0.",
			"Apply OUT_R5 as R2's local policy so traffic originated by R2 follows the same route.",
			"Trace to 5.5.5.5 from R1, then check the route-map on R2.",
		],
	},
	{
		id: "ospf-lsa-types",
		title: "OSPF LSA Types",
		summary: "Explore OSPF LSA types across three areas, redistribute EIGRP, and compare stub and NSSA behavior.",
		pages: OSPF_LSA_TYPES_PAGES,
		topologyDescription: "R1-R7 · OSPF areas 0, 1, and 2  |  R3-R8 · EIGRP 100",
		packetTracerGuide: OSPF_LSA_TYPES_GUIDE,
		guideTasks: [
			"Page 1: Configure OSPF across areas 0, 1, and 2, run EIGRP AS 100, redistribute EIGRP on R3, and inspect LSA types 1 through 5.",
			"Page 2: Start from the completed Page 1 setup, configure area 1 as a stub, then convert it to an NSSA and verify the database and routes.",
		],
	},
	{
		id: "lisp-basics",
		title: "LISP Basics",
		summary: "Configure two LISP xTR sites with a map server, map resolver, and static underlay reachability.",
		instructions: [
			<>Interface IP addresses are already configured. On R1, R2, and R3, add a static route for <code>10.0.0.0/8</code> through R4.</>,
			<>Configure R1 as an xTR. Map EID prefix <code>1.1.1.0/24</code> to <code>10.10.14.1</code> and use R3 at <code>10.10.34.3</code> as map resolver and map server with key <code>tut_siteA</code>.</>,
			<>Configure R2 as an xTR. Map EID prefix <code>2.2.2.0/24</code> to <code>10.10.24.2</code> and use R3 at <code>10.10.34.3</code> as map resolver and map server with key <code>tut_siteB</code>.</>,
			<>On R3, define siteA and siteB with their EID prefixes and authentication keys, then enable the IPv4 map server and map resolver.</>,
			<>Verify the LISP sites on R3. From R1, ping R2's loopback using R1's Loopback0 as the source, then check the map cache.</>,
		],
		tasks: LISP_BASICS_TASKS,
		topologyDescription: "R1/R2 · LISP xTR sites  |  R3 · MS/MR  |  R4 · underlay",
		packetTracerGuide: LISP_BASICS_GUIDE,
		guideTasks: [
			"Add static routes for 10.0.0.0/8 on R1, R2, and R3 through R4.",
			"Configure R1 as the site A xTR with EID prefix 1.1.1.0/24 and R3 as its map resolver and map server.",
			"Configure R2 as the site B xTR with EID prefix 2.2.2.0/24 and R3 as its map resolver and map server.",
			"On R3, configure the site prefixes and matching case-sensitive keys, then enable IPv4 map server and resolver functions.",
			"Verify the sites, ping 2.2.2.2 from R1 using Loopback0 as the source, and inspect the LISP map cache.",
		],
	},
];

const CCNP_PROGRESS_STORAGE_KEY = "matekk-ccnp-practice-lab:progress:v1";
const ENCOR_CHALLENGE_PROGRESS_STORAGE_KEY = "matekk-ccnp-encor-challenges:progress:v1";

function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isStringRecord(value) {
	return isRecord(value) && Object.values(value).every((entry) => typeof entry === "string");
}

function isValidTerminalSessions(value) {
	return isRecord(value) && Object.values(value).every((session) =>
		isRecord(session)
		&& typeof session.device === "string"
		&& typeof session.input === "string"
		&& isStringRecord(session.answers)
		&& Array.isArray(session.history)
		&& session.history.every((entry) =>
			isRecord(entry)
			&& typeof entry.command === "string"
			&& Array.isArray(entry.output)
			&& entry.output.every((line) => typeof line === "string"),
		),
	);
}

function readCcnpProgress(allowedLabs = PRACTICE_LABS, storageKey = CCNP_PROGRESS_STORAGE_KEY) {
	try {
		const serialized = window.localStorage.getItem(storageKey);
		if (serialized === null) return { value: null, error: null };
		const value = JSON.parse(serialized);
		if (!isRecord(value)) {
			throw new TypeError("Saved CCNP practice lab progress has an invalid structure.");
		}
		const activeLab = allowedLabs.find(({ id }) => id === value.activeLabId);
		const pageCount = activeLab?.pages?.length ?? 1;
		if (
			value.version !== 1
			|| !activeLab
			|| !Number.isInteger(value.activeLabPageIndex)
			|| value.activeLabPageIndex < 0
			|| value.activeLabPageIndex >= pageCount
			|| !["worksheet", "terminal"].includes(value.labView)
			|| typeof value.showMoreLabs !== "boolean"
			|| !isRecord(value.answersByPage)
			|| !Object.values(value.answersByPage).every(isStringRecord)
			|| !isValidTerminalSessions(value.terminalSessionsByPage)
		) {
			throw new TypeError("Saved CCNP practice lab progress has an invalid structure.");
		}
		return { value, error: null };
	} catch (error) {
		console.error("Unable to restore saved CCNP practice lab progress.", error);
		return { value: null, error };
	}
}

function createEmptyTerminalSession(device = "") {
	return { device, input: "", answers: {}, history: [] };
}

function getPromptDevice(prompt) {
	return prompt.split(/[>(#]/, 1)[0];
}

const PACKET_TRACER_URL = "https://www.netacad.com/resources/lab-downloads";

function PacketTracerSection({ lab }) {
	const [showDownloadPicker, setShowDownloadPicker] = useState(false);
	const [showSteps, setShowSteps] = useState(false);
	const guide = useMemo(() => buildCcnpPacketTracerGuide(lab), [lab]);
	const guideUrl = useMemo(() => URL.createObjectURL(new Blob([guide], { type: "text/plain" })), [guide]);
	useEffect(() => () => URL.revokeObjectURL(guideUrl), [guideUrl]);

	useEffect(() => {
		if (!showDownloadPicker) return undefined;
		const onKeyDown = (event) => {
			if (event.key === "Escape") setShowDownloadPicker(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [showDownloadPicker]);

	return (
		<section className="flex flex-col gap-5 rounded-2xl bg-[#EBF5FD] p-6">
			<div className="flex flex-col gap-1">
				<h2 className="text-lg font-bold text-[#17233d]">Practice This Lab in Cisco Packet Tracer</h2>
				<p className="max-w-3xl text-sm leading-6 text-[#334155]">
					Build this CCNP lab in Cisco Packet Tracer using the downloadable setup guide. The guide lists the devices, cabling, addressing, starting configuration, and tasks. A ready-to-open .PKT project is not included yet.
				</p>
			</div>
			<div className="flex flex-wrap gap-3">
				<button
					type="button"
					onClick={() => setShowDownloadPicker(true)}
					className="inline-flex w-fit items-center gap-2 rounded-full bg-[#005b6b] px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-[#004653]"
				>
					<Download className="h-4 w-4" aria-hidden="true" /> Download Lab Files
				</button>
				<button
					type="button"
					onClick={() => setShowSteps((visible) => !visible)}
					className="inline-flex w-fit items-center gap-2 rounded-full border border-[#1775EE] px-5 py-3 text-[#1775EE] transition hover:bg-[#1775EE] hover:text-white"
				>
					{showSteps ? "Hide build steps" : "Show build steps"}
				</button>
				<a
					href={PACKET_TRACER_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex w-fit items-center gap-2 rounded-full border border-[#1775EE] px-5 py-3 text-[#1775EE] transition hover:bg-[#1775EE] hover:text-white"
				>
					Get Packet Tracer
				</a>
			</div>
			{showSteps && (
				<pre className="max-h-[28rem] overflow-auto whitespace-pre-wrap rounded-xl bg-[#0f1b2d] p-4 text-xs leading-5 text-[#e2e8f0]">
					{guide}
				</pre>
			)}
			<p className="text-xs text-gray-600">
				Packet Tracer is available from Cisco Networking Academy. Sign in with a free NetAcad account to download the installer.
			</p>
			{showDownloadPicker && createPortal(
				<div
					className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#071126]/55 p-2 backdrop-blur-sm sm:p-4"
					onMouseDown={(event) => {
						if (event.target === event.currentTarget) setShowDownloadPicker(false);
					}}
				>
					<section
						role="dialog"
						aria-modal="true"
						aria-labelledby={`ccnp-lab-download-title-${lab.id}`}
						className="ccna-page-enter my-auto max-h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-3xl overflow-y-auto rounded-3xl bg-white p-4 shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:w-full sm:p-8"
					>
						<header className="flex items-start justify-between gap-4">
							<div>
								<p className="text-sm font-semibold text-[#005b6b]">CCNP practice · {lab.title}</p>
								<h2 id={`ccnp-lab-download-title-${lab.id}`} className="mt-1 text-xl font-bold text-[#071126] sm:text-2xl">Choose a lab file</h2>
							</div>
							<button
								type="button"
								onClick={() => setShowDownloadPicker(false)}
								aria-label="Close lab file selection"
								className="rounded-full p-2 text-[#71819b] transition hover:bg-[#f0f7f7] hover:text-[#005b6b]"
							>
								<X size={20} aria-hidden="true" />
							</button>
						</header>
						<p className="mt-3 text-sm leading-6 text-[#71819b]">
							Download the configuration guide to build the topology yourself. This lab does not have a ready-to-open Packet Tracer project yet.
						</p>
						<div className="mt-6 grid gap-3 sm:grid-cols-2">
							<a
								href={guideUrl}
								download={`ccnp-${lab.id}-setup-guide.txt`}
								onClick={() => setShowDownloadPicker(false)}
								className="min-w-0 rounded-2xl border border-[#d6e5e7] p-4 text-left text-[#263654] transition-colors hover:border-[#a9cdd2] hover:bg-[#f8fbfc] sm:p-5"
							>
								<span className="block text-lg font-bold">Configuration/context file</span>
								<span className="mt-3 block text-3xl font-extrabold">.TXT</span>
								<span className="block text-sm font-medium text-[#71819b]">Text file</span>
								<span className="mt-4 block text-sm leading-5 text-[#71819b]">Devices, cabling, addressing, starting configuration, and lab tasks.</span>
							</a>
							<div aria-disabled="true" className="min-w-0 rounded-2xl border border-dashed border-[#d6e5e7] p-4 text-left text-[#71819b] sm:p-5">
								<span className="block text-lg font-bold">Packet Tracer project</span>
								<span className="mt-3 block text-3xl font-extrabold">.PKT</span>
								<span className="block text-sm font-medium">Not available yet</span>
								<span className="mt-4 block text-sm leading-5">No project file was supplied for this CCNP lab.</span>
							</div>
						</div>
					</section>
				</div>,
				document.body,
			)}
		</section>
	);
}

export default function CCNPPracticeLab({ challengeOnly = false } = {}) {
	const availableLabs = useMemo(
		() => challengeOnly
			? ENCOR_SWITCHING_LABS
			: PRACTICE_LABS,
		[challengeOnly],
	);
	const progressStorageKey = challengeOnly
		? ENCOR_CHALLENGE_PROGRESS_STORAGE_KEY
		: CCNP_PROGRESS_STORAGE_KEY;
	const trackName = challengeOnly ? "ENCOR challenge" : "CCNP practice";
	const [restoreResult] = useState(() => readCcnpProgress(availableLabs, progressStorageKey));
	const restored = restoreResult.value;
	const [activeLabId, setActiveLabId] = useState(() => restored?.activeLabId ?? availableLabs[0].id);
	const [activeLabPageIndex, setActiveLabPageIndex] = useState(() => restored?.activeLabPageIndex ?? 0);
	const [showMoreLabs, setShowMoreLabs] = useState(() => restored?.showMoreLabs ?? false);
	const [answersByPage, setAnswersByPage] = useState(() => restored?.answersByPage ?? {});
	const [terminalSessionsByPage, setTerminalSessionsByPage] = useState(() => restored?.terminalSessionsByPage ?? {});
	const [labView, setLabView] = useState(() => restored?.labView ?? "worksheet");
	const [showTopologySandbox, setShowTopologySandbox] = useState(false);
	const [persistenceMessage, setPersistenceMessage] = useState(() => (
		restoreResult.error
			? `The previous ${trackName} work could not be restored; a fresh lab was opened.`
			: restored
				? "Restored saved work from this device."
				: `Your ${trackName} work saves automatically on this device.`
	));
	const saveErrorLogged = useRef(false);
	const activeLab = availableLabs.find(({ id }) => id === activeLabId) ?? null;
	const activeLabPage = activeLab
		? activeLab.pages?.[activeLabPageIndex] ?? activeLab
		: null;
	const activeAnswerKey = activeLab
		? `${activeLab.id}:${activeLab.pages ? activeLabPageIndex : 0}`
		: null;
	const commandFields = activeLabPage ? getCommandFields(activeLabPage.tasks) : [];
	const answers = activeAnswerKey
		? { ...createEmptyAnswers(commandFields), ...answersByPage[activeAnswerKey] }
		: {};
	const terminalDevices = [...new Set(commandFields.map(({ prompt }) => getPromptDevice(prompt)))];
	const storedTerminalSession = activeAnswerKey
		? terminalSessionsByPage[activeAnswerKey] ?? createEmptyTerminalSession(terminalDevices[0] ?? "")
		: createEmptyTerminalSession();
	const terminalDevice = terminalDevices.includes(storedTerminalSession.device)
		? storedTerminalSession.device
		: terminalDevices[0] ?? "";
	const terminalSession = terminalDevice === storedTerminalSession.device
		? storedTerminalSession
		: { ...storedTerminalSession, device: terminalDevice };
	const nextTerminalField = commandFields.find(({ id, prompt }) =>
		getPromptDevice(prompt) === terminalDevice && !terminalSession.answers[id],
	);
	const terminalScore = commandFields.filter(({ id, answers: acceptedAnswers }) =>
		acceptedAnswers.some((accepted) => matchesIosCommand(terminalSession.answers[id] ?? "", accepted)),
	).length;
	const [submitted, setSubmitted] = useState(false);
	const [showingAnswers, setShowingAnswers] = useState(false);
	const inputRefs = useRef([]);
	const terminalInputRef = useRef(null);
	const labWorkspaceRef = useRef(null);
	const shouldScrollToLabRef = useRef(false);
	const score = commandFields.filter(({ id, answers: acceptedAnswers }) =>
		acceptedAnswers.some((accepted) => matchesIosCommand(answers[id] ?? "", accepted)),
	).length;
	const savedProgress = useMemo(() => ({
		version: 1,
		activeLabId,
		activeLabPageIndex,
		showMoreLabs,
		answersByPage,
		terminalSessionsByPage,
		labView,
	}), [
		activeLabId,
		activeLabPageIndex,
		showMoreLabs,
		answersByPage,
		terminalSessionsByPage,
		labView,
	]);

	useEffect(() => {
		let nextMessage;
		try {
			window.localStorage.setItem(progressStorageKey, JSON.stringify(savedProgress));
			saveErrorLogged.current = false;
			nextMessage = (
				restoreResult.error
					? "Current work is saved. The previous saved work could not be restored."
					: "Saved on this device."
			);
		} catch (error) {
			if (!saveErrorLogged.current) {
				console.error(`Unable to save ${trackName} lab progress.`, error);
			}
			saveErrorLogged.current = true;
			nextMessage = `Could not save this ${trackName} work on your device.`;
		}
		const statusTimer = window.setTimeout(() => setPersistenceMessage(nextMessage), 0);
		return () => window.clearTimeout(statusTimer);
	}, [savedProgress, progressStorageKey, restoreResult.error, trackName]);

	useEffect(() => {
		if (!shouldScrollToLabRef.current || !activeLab) return;
		shouldScrollToLabRef.current = false;
		requestAnimationFrame(() => {
			labWorkspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
		});
	}, [activeLabId, activeLab]);

	function selectLab(labId) {
		if (labId === activeLabId) {
			requestAnimationFrame(() => {
				labWorkspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
			});
			return;
		}
		const selectedLab = availableLabs.find(({ id }) => id === labId);
		if (!selectedLab) return;
		const labPages = selectedLab.pages ?? [selectedLab];
		shouldScrollToLabRef.current = true;
		setActiveLabId(labId);
		setActiveLabPageIndex(0);
		setLabView("worksheet");
		setAnswersByPage((current) => {
			const next = { ...current };
			for (let pageIndex = 0; pageIndex < labPages.length; pageIndex += 1) {
				delete next[`${labId}:${pageIndex}`];
				next[`${labId}:${pageIndex}`] = createEmptyAnswers(
					getCommandFields(labPages[pageIndex].tasks),
				);
			}
			return next;
		});
		setTerminalSessionsByPage((current) => {
			const next = { ...current };
			for (let pageIndex = 0; pageIndex < labPages.length; pageIndex += 1) {
				const fields = getCommandFields(labPages[pageIndex].tasks);
				const firstDevice = getPromptDevice(fields[0]?.prompt ?? "");
				next[`${labId}:${pageIndex}`] = createEmptyTerminalSession(firstDevice);
			}
			return next;
		});
		setSubmitted(false);
		setShowingAnswers(false);
		inputRefs.current = [];
	}

	function selectLabPage(pageIndex) {
		if (!activeLab?.pages || pageIndex === activeLabPageIndex) return;
		setActiveLabPageIndex(pageIndex);
		setSubmitted(false);
		setShowingAnswers(false);
		inputRefs.current = [];
	}

	function updateActiveAnswers(nextAnswers) {
		if (!activeAnswerKey) return;
		setAnswersByPage((current) => {
			const currentAnswers = current[activeAnswerKey] ?? {};
			const updatedAnswers = typeof nextAnswers === "function"
				? nextAnswers(currentAnswers)
				: nextAnswers;
			return { ...current, [activeAnswerKey]: updatedAnswers };
		});
	}

	function updateActiveTerminalSession(update) {
		if (!activeAnswerKey) return;
		setTerminalSessionsByPage((current) => {
			const currentSession = current[activeAnswerKey] ?? createEmptyTerminalSession(terminalDevices[0] ?? "");
			return {
				...current,
				[activeAnswerKey]: typeof update === "function" ? update(currentSession) : update,
			};
		});
	}

	function submit(event) {
		event.preventDefault();
		setSubmitted(true);
		setShowingAnswers(false);
	}

	function submitTerminal(event) {
		event.preventDefault();
		const command = terminalSession.input.trim();
		if (!command || !activeAnswerKey) return;
		const correct = Boolean(nextTerminalField?.answers.some((accepted) => matchesIosCommand(command, accepted)));
		const prompt = nextTerminalField?.prompt ?? `${terminalDevice}#`;
		const output = !nextTerminalField
			? ["No remaining task commands for this device."]
			: correct
				? ["Command accepted."]
				: ["Command not accepted for the current task. Check the prompt and try again."];
		updateActiveTerminalSession((current) => ({
			...current,
			device: terminalDevice,
			input: "",
			answers: correct
				? { ...current.answers, [nextTerminalField.id]: command }
				: current.answers,
			history: [...current.history, { command: `${prompt}${command}`, output }].slice(-100),
		}));
		terminalInputRef.current?.focus();
	}

	function reset() {
		updateActiveAnswers(createEmptyAnswers(commandFields));
		setSubmitted(false);
		setShowingAnswers(false);
		inputRefs.current[0]?.focus();
	}

	function resetTerminal() {
		updateActiveTerminalSession(createEmptyTerminalSession(terminalDevices[0] ?? ""));
		terminalInputRef.current?.focus();
	}

	function showAnswers() {
		updateActiveAnswers(Object.fromEntries(commandFields.map(({ id, answers: acceptedAnswers }) => [
			id,
			acceptedAnswers[0].replace(/\|/g, ""),
		])));
		setSubmitted(false);
		setShowingAnswers(true);
	}

	return (
		<main className="ccna-page-enter ccna-lab-theme mx-[2.063rem] flex flex-col gap-8 py-10 md:mx-16 xl:mx-[7.438rem]">
			<header className="flex flex-col gap-4">
				<Link to="/modules/programs/ccnp/enterprise/encor" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#1775EE] underline underline-offset-4">
					<ArrowLeft size={16} aria-hidden="true" /> Back to your ENCOR dashboard
				</Link>
				<div>
					<div className="flex flex-wrap items-center gap-2">
						<p className="w-fit rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#1775EE]">
							{challengeOnly ? "ENCOR Lab Challenges" : "CCNP Practice Labs"}
						</p>
						<Link
							to={challengeOnly
								? "/modules/programs/ccnp/enterprise/practice-lab"
								: "/modules/programs/ccnp/enterprise/encor-lab-challenges"}
							className="inline-flex w-fit items-center rounded-full border border-[#c9dfe2] bg-[#f0f7f7] px-4 py-2 text-sm font-semibold text-[#005b6b] transition hover:bg-[#e4f0f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005b6b]"
						>
							{challengeOnly ? "All CCNP Practice Labs" : "ENCOR Lab Challenges"}
						</Link>
					</div>
					<h1 className="mt-4 text-3xl font-bold tracking-tight text-[#17233d] sm:text-4xl">
						Hands-on <span className="text-[#005b6b]">Network Labs</span>
					</h1>
					<p className="mt-3 max-w-3xl leading-7 text-gray-600">
						{challengeOnly
							? "Choose an ENCOR switching challenge and practice Cisco IOS commands in the worksheet or guided terminal."
							: "Choose a lab and practice Cisco IOS commands in your browser. Configure routers in the command worksheet, then verify your work."}
					</p>
				</div>
				<section aria-labelledby="ccnp-practice-library-title" className="flex flex-col gap-3">
					<div>
						<p className="text-xs font-bold uppercase tracking-[0.16em] text-[#005b6b]">
							{challengeOnly ? "ENCOR Lab Challenges" : "Practice library"}
						</p>
						<h2 id="ccnp-practice-library-title" className="mt-1 text-lg font-bold text-[#17233d]">
							{challengeOnly ? "Choose a switching challenge" : "Choose a lab"}
						</h2>
						<p className="mt-1 text-sm text-[#71819b]">
							{activeLab ? `Currently open: ${activeLab.title}` : "Select a lab title to begin."}
						</p>
					</div>
					<div id="ccnp-practice-library-labs" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{availableLabs.slice(0, showMoreLabs ? availableLabs.length : 6).map((lab) => {
							const selected = lab.id === activeLabId;
							return (
								<button
									key={lab.id}
									type="button"
									onClick={() => selectLab(lab.id)}
									aria-pressed={selected}
									aria-expanded={selected}
									aria-controls="ccnp-practice-lab-workspace"
									className={`group h-full rounded-2xl border-2 p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${selected ? "border-[#1775EE] bg-white shadow-md" : "border-transparent bg-[#EBF5FD] hover:border-[#c5e1f4] hover:bg-white hover:shadow-sm"}`}
								>
									<span className="inline-flex items-center gap-1.5 text-left font-bold text-[#005b6b]">
										{lab.title}
										<ArrowRight size={15} aria-hidden="true" />
									</span>
									<span className="mt-2 block text-left text-sm font-normal leading-5 text-gray-600">{lab.summary}</span>
								</button>
							);
						})}
					</div>
					{availableLabs.length > 6 && (
						<button
							type="button"
							aria-expanded={showMoreLabs}
							aria-controls="ccnp-practice-library-labs"
							onClick={() => setShowMoreLabs((expanded) => !expanded)}
							className="inline-flex w-fit self-center items-center gap-2 rounded-full border border-[#005b6b] px-5 py-2.5 font-semibold text-[#005b6b] transition hover:bg-[#f0f7f7]"
						>
							{showMoreLabs ? "Fewer labs" : `More labs (${availableLabs.length - 6})`}
							<ChevronDown size={16} aria-hidden="true" className={`transition-transform ${showMoreLabs ? "rotate-180" : ""}`} />
						</button>
					)}
				</section>
			</header>

			{activeLab && (
				<section className="space-y-4 rounded-2xl border border-[#d6e0ee] bg-white p-4 sm:p-5">
					<div className="flex flex-wrap items-center gap-2" role="group" aria-label="Practice lab format">
						<span className="mr-1 text-sm font-semibold text-[#334155]">Lab format:</span>
						<button
							type="button"
							aria-pressed={labView === "worksheet"}
							onClick={() => setLabView("worksheet")}
							className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${labView === "worksheet" ? "border-[#005b6b] bg-[#005b6b] text-white" : "border-[#005b6b] bg-white text-[#005b6b] hover:bg-[#f0f7f7]"}`}
						>
							Current worksheet (default)
						</button>
						<button
							type="button"
							aria-pressed={labView === "terminal"}
							onClick={() => setLabView("terminal")}
							className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${labView === "terminal" ? "border-[#005b6b] bg-[#005b6b] text-white" : "border-[#005b6b] bg-white text-[#005b6b] hover:bg-[#f0f7f7]"}`}
						>
							Terminal
						</button>
					</div>
					<p className="text-sm text-[#66738d]">Worksheet and Terminal keep separate configurations. Switching views preserves both.</p>
					<p role="status" aria-live="polite" className="text-xs text-[#66738d]">{persistenceMessage}</p>
					{!challengeOnly && <div>
						<button
							type="button"
							onClick={() => setShowTopologySandbox((visible) => !visible)}
							aria-expanded={showTopologySandbox}
							aria-controls="ccnp-topology-sandbox"
							className={`w-full rounded-2xl border-2 p-4 text-left transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005b6b] focus-visible:ring-offset-2 ${showTopologySandbox ? "border-[#005b6b] bg-white shadow-md" : "border-transparent bg-[#EBF5FD] hover:shadow-md"}`}
						>
							<span className="flex items-center gap-2 font-bold text-[#17233d]">
								<ChevronDown size={17} aria-hidden="true" className={`transition-transform ${showTopologySandbox ? "rotate-180" : ""}`} />
								{showTopologySandbox ? "Close topology sandbox" : "Build your own topology"}
							</span>
							<span className="mt-1 block text-sm text-gray-600">Create a small network and test it with router commands and ping.</span>
						</button>
						<div id="ccnp-topology-sandbox" hidden={!showTopologySandbox} className="pt-4">
							{showTopologySandbox && <CcnpTopologySandbox />}
						</div>
					</div>}
				</section>
			)}

			{activeLab && <div key={activeLab.id} id="ccnp-practice-lab-workspace" ref={labWorkspaceRef} className="scroll-mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
				<div className="flex flex-col gap-6">
					{activeLab.pages?.length > 1 && (
						<nav aria-label="Practice lab pages" className="flex items-center gap-1 self-start text-xs">
							<span className="mr-1 font-semibold text-[#71819b]">Pages:</span>
							{activeLab.pages.map((_, pageIndex) => (
								<button
									key={pageIndex}
									type="button"
									aria-label={`Page ${pageIndex + 1}`}
									aria-current={pageIndex === activeLabPageIndex ? "page" : undefined}
									onClick={() => selectLabPage(pageIndex)}
									className={`min-w-7 rounded-sm px-2 py-1 font-semibold ${pageIndex === activeLabPageIndex ? "border border-[#d6dce5] text-[#1775EE]" : "border border-transparent text-[#17233d] hover:text-[#1775EE]"}`}
								>
									{pageIndex + 1}
								</button>
							))}
						</nav>
					)}
					<section className="rounded border border-[#9ca3af] bg-white p-4">
						<h2 className="mb-3 text-xs font-bold uppercase tracking-wide text-[#b91c1c]">Tasks</h2>
						<ol className="list-decimal space-y-3 pl-5 text-xs leading-5 text-[#1f2937]">
							{activeLabPage.instructions.map((instruction, index) => (
								<li key={index}>
									{instruction}
									{submitted && labView === "worksheet" && (
										<span className="ml-2 inline-flex align-middle" aria-label="Task status">
											{activeLabPage.tasks[index].rows.every((row, rowIndex) =>
												row.answers.some((accepted) =>
													matchesIosCommand(answers[`${index}-${rowIndex}`] ?? "", accepted),
												),
											)
												? <CheckCircle2 size={14} className="text-green-600" />
												: <XCircle size={14} className="text-red-500" />}
										</span>
									)}
									{labView === "terminal" && activeLabPage.tasks[index].rows.every((_, rowIndex) =>
										Boolean(terminalSession.answers[`${index}-${rowIndex}`]),
									) && (
										<span className="ml-2 inline-flex align-middle" aria-label="Task complete">
											<CheckCircle2 size={14} className="text-green-600" />
										</span>
									)}
								</li>
							))}
						</ol>
					</section>

					<section className="rounded border border-[#cbd5e1] bg-white p-3">
						<div className="mb-2 flex items-center justify-between gap-2">
							<h2 className="text-xs font-bold text-[#334155]">Topology</h2>
							<span className="text-[11px] text-[#64748b]">{activeLab.topologyDescription}</span>
						</div>
						<div className={`mx-auto w-full ${activeLab.id === "eigrp-ospf-redistribution" || activeLab.id === "bgp-route-map-med" ? "max-w-2xl" : "max-w-lg"}`}>
							{activeLab.id === "port-security"
								? <PortSecurityTopology />
								: activeLab.id === "hsrp-ip-sla"
									? <HsrpIpSlaTopology />
									: activeLab.id === "aaa-snmp-syslog-rspan"
										? <AaaSnmpSyslogRspanTopology />
									: ENCOR_SWITCHING_LAB_IDS.includes(activeLab.id)
								? <FourSwitchTopology />
								: activeLab.id === "static-routes"
								? <StaticRouteTopology />
								: activeLab.id === "eigrp-ospf-redistribution"
									? <EigrpOspfTopology />
										: activeLab.id === "bgp-next-hop-no-export" || activeLab.id === "bgp-distribute-list"
											? <BgpFourRouterTopology />
											: activeLab.id === "bgp-summary-route"
												? <BgpSummaryTopology />
												: activeLab.id === "bgp-route-map-med"
													? <BgpRouteMapMedTopology />
													: activeLab.id === "ospf-eigrp-best-path"
														? <OspfEigrpBestPathTopology />
														: activeLab.id === "eigrp-summary-null0"
															? <EigrpSummaryNull0Topology />
															: activeLab.id === "policy-based-routing"
																? <PolicyBasedRoutingTopology />
																: activeLab.id === "ospf-lsa-types"
																	? <OspfLsaTypesTopology />
																			: activeLab.id === "lisp-basics"
																				? <LispBasicsTopology />
																				: <RouterTopology />}
						</div>
					</section>
				</div>

				<section className="min-w-0 rounded border border-[#cbd5e1] bg-white p-4 sm:p-5">
					{labView === "worksheet" ? (
						<>
					<p className="mb-4 font-mono text-xs text-[#111827]">Please type configuration commands here:</p>
					<p className="mb-3 text-xs text-[#334155]">
						Common IOS abbreviations are accepted. {["router-password", "lisp-basics", "vtp-spanning-tree-span", "hsrp-ip-sla", "aaa-snmp-syslog-rspan"].includes(activeLab.id) && "Some passwords, RADIUS keys, communities, VTP domains, and site keys are case-sensitive. "}Press Enter to move to the next command.
					</p>

					<form onSubmit={submit} className="space-y-4">
							{activeLabPage.tasks.map((task, taskIndex) => (
								<fieldset key={task.title} className="min-w-0 space-y-1">
									<legend className="mb-1 text-xs font-semibold leading-5 text-[#111827]">{task.title}</legend>
									{task.rows.map((row, rowIndex) => {
										const fieldIndex = commandFields.findIndex((field) => field.id === `${taskIndex}-${rowIndex}`);
										const field = commandFields[fieldIndex];
										const correct = field.answers.some((accepted) =>
											matchesIosCommand(answers[field.id] ?? "", accepted),
										);
										const statusClass = submitted && !correct
											? "border-red-500 bg-red-50"
											: "border-[#9ca3af] bg-[#d1d1d1]";

										return (
											<label key={field.id} className="flex min-w-0 items-center gap-1 font-mono text-[11px] sm:text-xs">
												<span className="w-fit shrink-0 text-[#111827]">{row.prompt}</span>
												<input
													ref={(element) => { inputRefs.current[fieldIndex] = element; }}
													value={answers[field.id] ?? ""}
													onChange={(event) => {
														updateActiveAnswers((current) => ({ ...current, [field.id]: event.target.value }));
														setSubmitted(false);
														setShowingAnswers(false);
													}}
													onKeyDown={(event) => {
														if (event.key !== "Enter") return;
														event.preventDefault();
														if (fieldIndex === commandFields.length - 1) submit(event);
														else inputRefs.current[fieldIndex + 1]?.focus();
													}}
													aria-label={`Command ${fieldIndex + 1} at ${row.prompt}`}
													aria-invalid={submitted && !correct}
													autoComplete="off"
													autoCapitalize="off"
													spellCheck={false}
													className={`h-7 min-w-0 flex-1 border px-2 font-mono text-xs text-[#111827] outline-none focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb] ${statusClass}`}
												/>
												<span className="w-6 shrink-0 text-[#374151]">({fieldIndex + 1})</span>
											</label>
										);
									})}
								</fieldset>
							))}

						<div className="flex flex-wrap items-center justify-center gap-3 pt-1">
							<button type="submit" className="rounded border border-[#6b7280] bg-[#f3f4f6] px-4 py-1 text-xs font-semibold text-[#111827] hover:bg-[#e5e7eb]">
								Submit
							</button>
							<button type="button" onClick={reset} className="rounded border border-[#9ca3af] px-3 py-1 text-xs text-[#374151] hover:bg-gray-100">
								Reset worksheet
							</button>
							<button type="button" onClick={showAnswers} className="rounded border border-[#9ca3af] px-3 py-1 text-xs text-[#374151] hover:bg-gray-100">
								<Eye size={14} className="mr-1 inline" aria-hidden="true" /> Show answers
							</button>
						</div>
					</form>

					<div role="status" aria-live="polite" className="mt-3 flex min-h-8 items-center gap-2 border border-[#9ca3af] bg-[#d1d1d1] px-2 text-xs text-[#111827]">
						<span className="font-semibold">Result:</span>
						{showingAnswers && <span>Answers shown. Reset the worksheet to try again.</span>}
						{submitted && (
							<span>
								{score} of {commandFields.length} commands correct
								{score === commandFields.length ? " · Lab complete." : " · Fix the red boxes and submit again."}
							</span>
						)}
						{!submitted && !showingAnswers && <Circle size={12} className="text-[#6b7280]" />}
					</div>
						</>
					) : (
						<div className="space-y-4">
							<div>
								<h2 className="font-bold text-[#17233d]">Terminal</h2>
								<p className="mt-1 text-xs text-[#64748b]">Commands are checked against this lab. Terminal progress stays separate from the worksheet.</p>
							</div>
							<div className="flex flex-wrap items-center gap-2" role="group" aria-label="Terminal device">
								{terminalDevices.map((deviceName) => (
									<button
										key={deviceName}
										type="button"
										aria-pressed={deviceName === terminalDevice}
										onClick={() => updateActiveTerminalSession((current) => ({ ...current, device: deviceName }))}
										className={`rounded-full px-3 py-1.5 text-sm font-semibold ${deviceName === terminalDevice ? "bg-[#005b6b] text-white" : "border border-[#005b6b] text-[#005b6b] hover:bg-[#f0f7f7]"}`}
									>
										{deviceName}
									</button>
								))}
							</div>
							<div className="max-h-[34rem] min-h-56 overflow-auto rounded-2xl bg-[#0b1220] p-4 font-mono text-xs leading-5 text-[#d1fae5]">
								{terminalSession.history.map((entry, entryIndex) => (
									<div key={`${entryIndex}-${entry.command}`} className="mb-2">
										<div className="whitespace-pre-wrap break-words">{entry.command}</div>
										{entry.output.map((line, lineIndex) => (
											<div key={`${lineIndex}-${line}`} className="whitespace-pre-wrap break-words">{line || "\u00a0"}</div>
										))}
									</div>
								))}
								<form id="ccnp-terminal-command" onSubmit={submitTerminal} className="flex">
									<span className="whitespace-pre">{nextTerminalField?.prompt ?? `${terminalDevice}#`}</span>
									<input
										ref={terminalInputRef}
										value={terminalSession.input}
										onChange={(event) => updateActiveTerminalSession((current) => ({ ...current, device: terminalDevice, input: event.target.value }))}
										aria-label={`${terminalDevice} terminal command`}
										autoComplete="off"
										autoCapitalize="off"
										spellCheck={false}
										className="min-w-0 flex-1 bg-transparent outline-none"
									/>
								</form>
							</div>
							<div className="flex flex-wrap items-center gap-3">
								<button type="submit" form="ccnp-terminal-command" className="rounded-full bg-[#005b6b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#004653]">
									Submit command
								</button>
								<button type="button" onClick={resetTerminal} className="rounded-full border border-[#005b6b] px-4 py-2 text-sm font-semibold text-[#005b6b] transition hover:bg-[#f0f7f7]">
									Reset terminal
								</button>
								<span role="status" aria-live="polite" className="text-xs text-[#64748b]">
									{terminalScore} of {commandFields.length} commands completed
									{terminalScore === commandFields.length ? " · Lab complete." : ""}
								</span>
							</div>
						</div>
					)}
				</section>
			</div>}
			{activeLab && <PacketTracerSection key={activeLab.id} lab={activeLab} />}
		</main>
	);
}
