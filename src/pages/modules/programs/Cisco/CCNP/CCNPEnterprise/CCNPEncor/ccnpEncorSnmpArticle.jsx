import { ArrowRight, BookOpen, Clock, Folder, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { TutorialDiagramFrame } from "../../../CCNA/ccnaTutorialDiagramFrame";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";

function SnmpManagementDiagram() {
	return (
		<svg viewBox="0 0 1080 620" role="img" aria-labelledby="snmp-management-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="snmp-management-title">SNMP manager monitors router, switch, and server agents using MIB objects</title>
			<defs>
				<linearGradient id="snmp-management-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#173a77" />
					<stop offset="100%" stopColor="#0d2451" />
				</linearGradient>
				<linearGradient id="snmp-manager-card" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#e9f4ff" />
					<stop offset="100%" stopColor="#d9e8ff" />
				</linearGradient>
				<marker id="snmp-query-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#1682a5" />
				</marker>
				<marker id="snmp-notify-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#e09a36" />
				</marker>
				<filter id="snmp-soft-shadow" x="-20%" y="-20%" width="140%" height="150%">
					<feDropShadow dx="0" dy="7" stdDeviation="9" floodColor="#14294c" floodOpacity=".13" />
				</filter>
			</defs>
			<rect x="8" y="8" width="1064" height="604" rx="28" fill="#f7faff" stroke="#d4e0f0" strokeWidth="3" />
			<path d="M10 36a26 26 0 0 1 26-26h1008a26 26 0 0 1 26 26v77H10z" fill="url(#snmp-management-header)" />
			<text x="44" y="59" fill="#fff" fontSize="27" fontWeight="700">SNMP · one manager, many managed devices</text>
			<text x="44" y="86" fill="#cfe2ff" fontSize="15">Monitor operational values through agents and well-defined MIB object identifiers.</text>

			<rect x="46" y="158" width="259" height="310" rx="24" fill="url(#snmp-manager-card)" stroke="#b7cfee" strokeWidth="2" filter="url(#snmp-soft-shadow)" />
			<circle cx="174" cy="216" r="37" fill="#fff" stroke="#a9c5e9" strokeWidth="2" />
			<rect x="151" y="197" width="46" height="33" rx="4" fill="#2c5e9e" />
			<rect x="156" y="202" width="36" height="23" rx="2" fill="#c9eff5" />
			<path d="M169 231v9m-11 0h32" stroke="#2c5e9e" strokeWidth="4" strokeLinecap="round" />
			<text x="174" y="280" textAnchor="middle" fill="#17345f" fontSize="20" fontWeight="700">SNMP Manager</text>
			<text x="174" y="303" textAnchor="middle" fill="#526987" fontSize="13">NMS / monitoring platform</text>
			<rect x="68" y="326" width="215" height="46" rx="13" fill="#fff" stroke="#d0dfef" />
			<circle cx="91" cy="349" r="8" fill="#2a91a1" />
			<text x="109" y="354" fill="#25476c" fontSize="13" fontWeight="600">Poll values · UDP 161</text>
			<rect x="68" y="382" width="215" height="46" rx="13" fill="#fff8ea" stroke="#f0ddb8" />
			<circle cx="91" cy="405" r="8" fill="#e2a03a" />
			<text x="109" y="410" fill="#7c5926" fontSize="13" fontWeight="600">Receive events · UDP 162</text>
			<text x="174" y="451" textAnchor="middle" fill="#647793" fontSize="12">Charts · alerts · inventory</text>

			<rect x="355" y="170" width="300" height="280" rx="25" fill="#fff" stroke="#ccd9ea" strokeWidth="2" filter="url(#snmp-soft-shadow)" />
			<text x="505" y="203" textAnchor="middle" fill="#314e75" fontSize="13" fontWeight="700">MANAGEMENT NETWORK</text>
			<path d="M414 287h182M505 250v72" stroke="#7894b5" strokeWidth="7" strokeLinecap="round" />
			<path d="M414 287l91-37 91 37-91 35z" fill="#e7f0fb" stroke="#54759d" strokeWidth="3" strokeLinejoin="round" />
			<path d="M414 287v42l91 38v-45zm182 0v42l-91 38v-45z" fill="#d4e2f2" stroke="#54759d" strokeWidth="3" strokeLinejoin="round" />
			<path d="M444 288v-10m23 19v-10m23 20v-10m31 10v-10m23-9v-10m23-9v-10" stroke="#32849a" strokeWidth="6" strokeLinecap="round" />
			<circle cx="505" cy="250" r="10" fill="#1e92a2" stroke="#fff" strokeWidth="4" />
			<circle cx="414" cy="287" r="8" fill="#1e92a2" stroke="#fff" strokeWidth="3" />
			<circle cx="596" cy="287" r="8" fill="#1e92a2" stroke="#fff" strokeWidth="3" />
			<rect x="414" y="394" width="182" height="34" rx="17" fill="#f1f5fa" />
			<text x="505" y="416" textAnchor="middle" fill="#506782" fontSize="12">Reachability + access controls</text>

			<path d="M305 258h94" fill="none" stroke="#1682a5" strokeWidth="4" markerEnd="url(#snmp-query-arrow)" />
			<text x="350" y="241" textAnchor="middle" fill="#176d88" fontSize="12" fontWeight="700">GET / SET</text>
			<path d="M399 315h-94" fill="none" stroke="#1682a5" strokeWidth="3" markerEnd="url(#snmp-query-arrow)" />
			<text x="350" y="339" textAnchor="middle" fill="#176d88" fontSize="11">RESPONSE</text>

			<rect x="708" y="153" width="330" height="331" rx="22" fill="#edf8f7" stroke="#9bd1cb" strokeWidth="2" />
			<rect x="728" y="167" width="290" height="43" rx="13" fill="#d8efec" />
			<text x="873" y="194" textAnchor="middle" fill="#1c6765" fontSize="15" fontWeight="700">MANAGED NODES · SNMP AGENTS</text>

			<g>
				<rect x="728" y="226" width="290" height="71" rx="14" fill="#fff" stroke="#d8e8e7" />
				<circle cx="767" cy="261" r="22" fill="#eaf3ff" />
				<ellipse cx="767" cy="253" rx="15" ry="6" fill="#4a8cc7" />
				<path d="M752 253v15c0 4 7 7 15 7s15-3 15-7v-15m-30 7c0 4 7 7 15 7s15-3 15-7" fill="#347bb8" stroke="#286497" strokeWidth="1.5" />
				<text x="802" y="255" fill="#1e3857" fontSize="14" fontWeight="700">Router agent</text>
				<text x="802" y="276" fill="#657895" fontSize="11">interfaces · CPU · routes</text>
				<rect x="946" y="244" width="53" height="32" rx="9" fill="#e7f2ff" />
				<text x="972" y="265" textAnchor="middle" fill="#356490" fontSize="11" fontWeight="700">MIB</text>
			</g>
			<g>
				<rect x="728" y="307" width="290" height="71" rx="14" fill="#fff" stroke="#d8e8e7" />
				<circle cx="767" cy="342" r="22" fill="#eff0ff" />
				<path d="M753 331h28v8h-28zm0 12h28v8h-28zm0 12h28v5h-28z" fill="#7770bb" />
				<circle cx="758" cy="335" r="1.5" fill="#fff" /><circle cx="758" cy="347" r="1.5" fill="#fff" />
				<text x="802" y="336" fill="#1e3857" fontSize="14" fontWeight="700">Switch agent</text>
				<text x="802" y="357" fill="#657895" fontSize="11">ports · errors · bandwidth</text>
				<rect x="946" y="325" width="53" height="32" rx="9" fill="#efefff" />
				<text x="972" y="346" textAnchor="middle" fill="#5b529c" fontSize="11" fontWeight="700">MIB</text>
			</g>
			<g>
				<rect x="728" y="388" width="290" height="71" rx="14" fill="#fff" stroke="#d8e8e7" />
				<circle cx="767" cy="423" r="22" fill="#fff4e8" />
				<rect x="754" y="409" width="26" height="29" rx="4" fill="#d29855" />
				<path d="M759 415h16m-16 6h16m-16 6h12" stroke="#fff3db" strokeWidth="2" strokeLinecap="round" />
				<text x="802" y="417" fill="#1e3857" fontSize="14" fontWeight="700">Server agent</text>
				<text x="802" y="438" fill="#657895" fontSize="11">health · storage · services</text>
				<rect x="946" y="406" width="53" height="32" rx="9" fill="#fff4e8" />
				<text x="972" y="427" textAnchor="middle" fill="#996b32" fontSize="11" fontWeight="700">MIB</text>
			</g>

			<path d="M656 235h42" fill="none" stroke="#1682a5" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#snmp-query-arrow)" />
			<path d="M699 282h-42" fill="none" stroke="#e09a36" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#snmp-notify-arrow)" />
			<path d="M656 316h42" fill="none" stroke="#1682a5" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#snmp-query-arrow)" />
			<path d="M699 363h-42" fill="none" stroke="#e09a36" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#snmp-notify-arrow)" />
			<path d="M656 397h42" fill="none" stroke="#1682a5" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#snmp-query-arrow)" />
			<path d="M699 444h-42" fill="none" stroke="#e09a36" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#snmp-notify-arrow)" />

			<rect x="46" y="506" width="992" height="75" rx="18" fill="#fff" stroke="#d9e2ef" />
			<rect x="64" y="522" width="85" height="42" rx="12" fill="#eaf5fb" />
			<text x="106" y="548" textAnchor="middle" fill="#24637d" fontSize="13" fontWeight="700">MIB / OID</text>
			<text x="168" y="535" fill="#334c6d" fontSize="13" fontWeight="700">Definitions describe what an object means and how it is named.</text>
			<text x="168" y="558" fill="#637792" fontSize="12">The agent provides current values; the manager queries selected objects or receives notifications.</text>
			<text x="1018" y="600" textAnchor="end" fill="#6c819c" fontSize="11">Solid arrows: manager requests · Amber arrows: device notifications</text>
		</svg>
	);
}

function SnmpMessagesDiagram() {
	return (
		<svg viewBox="0 0 1000 570" role="img" aria-labelledby="snmp-messages-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="snmp-messages-title">SNMP request, response, trap, and inform message directions</title>
			<defs>
				<linearGradient id="snmp-messages-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#5b3e92" />
					<stop offset="100%" stopColor="#38266d" />
				</linearGradient>
				<marker id="snmp-message-request" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#2388a0" />
				</marker>
				<marker id="snmp-message-response" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#5073b4" />
				</marker>
				<marker id="snmp-message-notify" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#d68c2f" />
				</marker>
			</defs>
			<rect x="8" y="8" width="984" height="554" rx="25" fill="#fff" stroke="#ddd5ed" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h932a24 24 0 0 1 24 24v68H10z" fill="url(#snmp-messages-header)" />
			<text x="42" y="57" fill="#fff" fontSize="25" fontWeight="700">SNMP messages · who starts the conversation?</text>
			<text x="42" y="82" fill="#e3dafa" fontSize="14">Requests are initiated by the manager; notifications are initiated by the managed device.</text>

			<rect x="64" y="130" width="872" height="54" rx="16" fill="#f2effa" />
			<text x="500" y="164" textAnchor="middle" fill="#4d3b7c" fontSize="15" fontWeight="700">MANAGER-INITIATED OPERATIONS · typically UDP port 161</text>
			<text x="180" y="211" textAnchor="middle" fill="#263e61" fontSize="16" fontWeight="700">SNMP Manager</text>
			<text x="820" y="211" textAnchor="middle" fill="#263e61" fontSize="16" fontWeight="700">SNMP Agent</text>
			<line x1="180" y1="226" x2="180" y2="412" stroke="#cfd9e7" strokeWidth="3" strokeDasharray="5 7" />
			<line x1="820" y1="226" x2="820" y2="412" stroke="#cfd9e7" strokeWidth="3" strokeDasharray="5 7" />

			<rect x="276" y="225" width="448" height="38" rx="12" fill="#f0f8fa" />
			<text x="500" y="249" textAnchor="middle" fill="#176a80" fontSize="13" fontWeight="700">GET · GET-NEXT · GET-BULK (v2c/v3) · SET</text>
			<line x1="218" y1="277" x2="782" y2="277" stroke="#2388a0" strokeWidth="4" markerEnd="url(#snmp-message-request)" />
			<rect x="417" y="260" width="166" height="29" rx="14" fill="#fff" stroke="#d7e7ec" />
			<text x="500" y="280" textAnchor="middle" fill="#176a80" fontSize="12" fontWeight="700">request PDU →</text>

			<rect x="343" y="302" width="314" height="35" rx="11" fill="#f1f4fb" />
			<text x="500" y="325" textAnchor="middle" fill="#425e97" fontSize="12">Agent reads or updates the requested MIB objects</text>
			<line x1="782" y1="354" x2="218" y2="354" stroke="#5073b4" strokeWidth="4" markerEnd="url(#snmp-message-response)" />
			<rect x="419" y="337" width="162" height="29" rx="14" fill="#fff" stroke="#d8e1f1" />
			<text x="500" y="357" textAnchor="middle" fill="#425e97" fontSize="12" fontWeight="700">← RESPONSE</text>

			<line x1="180" y1="418" x2="180" y2="458" stroke="#cfd9e7" strokeWidth="3" strokeDasharray="5 7" />
			<line x1="820" y1="418" x2="820" y2="458" stroke="#cfd9e7" strokeWidth="3" strokeDasharray="5 7" />
			<rect x="64" y="425" width="872" height="54" rx="16" fill="#fff6e8" />
			<text x="500" y="459" textAnchor="middle" fill="#895c21" fontSize="15" fontWeight="700">DEVICE-INITIATED NOTIFICATIONS · typically sent to UDP port 162</text>

			<line x1="782" y1="505" x2="218" y2="505" stroke="#d68c2f" strokeWidth="4" markerEnd="url(#snmp-message-notify)" />
			<rect x="383" y="486" width="234" height="34" rx="15" fill="#fff" stroke="#f0dfc3" />
			<text x="500" y="508" textAnchor="middle" fill="#895c21" fontSize="12" fontWeight="700">← TRAP · unacknowledged</text>
			<line x1="782" y1="541" x2="218" y2="541" stroke="#2388a0" strokeWidth="3" markerEnd="url(#snmp-message-request)" />
			<rect x="366" y="522" width="268" height="31" rx="15" fill="#f0f8fa" stroke="#d7e7ec" />
			<text x="500" y="543" textAnchor="middle" fill="#176a80" fontSize="11" fontWeight="700">← INFORM · receiver returns RESPONSE</text>
		</svg>
	);
}

function SnmpPollingDiagram() {
	return (
		<svg viewBox="0 0 1000 410" role="img" aria-labelledby="snmp-polling-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="snmp-polling-title">Comparison of periodic SNMP polling and event-driven traps or informs</title>
			<defs>
				<linearGradient id="snmp-polling-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#0e8078" />
					<stop offset="100%" stopColor="#075b61" />
				</linearGradient>
				<marker id="snmp-polling-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#25869b" />
				</marker>
				<marker id="snmp-alert-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#dc8a2c" />
				</marker>
			</defs>
			<rect x="8" y="8" width="984" height="394" rx="25" fill="#fff" stroke="#c9e2df" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h932a24 24 0 0 1 24 24v64H10z" fill="url(#snmp-polling-header)" />
			<text x="42" y="56" fill="#fff" fontSize="24" fontWeight="700">Scheduled checks vs. event-driven alerts</text>
			<text x="42" y="79" fill="#d8f1ed" fontSize="14">Use polling for regular state; use notifications to report events between polls.</text>

			<rect x="42" y="122" width="444" height="228" rx="20" fill="#f1f8fd" stroke="#c8ddeb" strokeWidth="2" />
			<rect x="58" y="138" width="178" height="33" rx="16" fill="#deeff8" />
			<text x="147" y="160" textAnchor="middle" fill="#24647f" fontSize="13" fontWeight="700">POLLING · MANAGER-LED</text>
			<circle cx="107" cy="235" r="27" fill="#dcecf5" />
			<path d="M107 216v19l14 9" fill="none" stroke="#387e9a" strokeWidth="4" strokeLinecap="round" />
			<text x="107" y="284" textAnchor="middle" fill="#405a76" fontSize="12" fontWeight="600">Every interval</text>
			<line x1="164" y1="212" x2="405" y2="212" stroke="#25869b" strokeWidth="3" markerEnd="url(#snmp-polling-arrow)" />
			<line x1="405" y1="236" x2="164" y2="236" stroke="#6382b2" strokeWidth="3" markerEnd="url(#snmp-polling-arrow)" />
			<line x1="164" y1="260" x2="405" y2="260" stroke="#25869b" strokeWidth="3" markerEnd="url(#snmp-polling-arrow)" />
			<text x="285" y="203" textAnchor="middle" fill="#24647f" fontSize="11" fontWeight="700">GET · UDP 161</text>
			<text x="285" y="255" textAnchor="middle" fill="#4b6596" fontSize="11" fontWeight="700">RESPONSE</text>
			<text x="285" y="284" textAnchor="middle" fill="#24647f" fontSize="11" fontWeight="700">next poll · UDP 161</text>
			<text x="264" y="323" textAnchor="middle" fill="#5e7189" fontSize="12">Predictable trends; polling interval affects freshness and load.</text>

			<rect x="514" y="122" width="444" height="228" rx="20" fill="#fff8ed" stroke="#efd9b7" strokeWidth="2" />
			<rect x="530" y="138" width="213" height="33" rx="16" fill="#ffefd7" />
			<text x="636" y="160" textAnchor="middle" fill="#8a5c1e" fontSize="13" fontWeight="700">NOTIFICATIONS · AGENT-LED</text>
			<circle cx="585" cy="235" r="27" fill="#ffedce" />
			<path d="M585 247v-22m-10 7a10 10 0 0 1 20 0m-25-5a15 15 0 0 1 30 0" fill="none" stroke="#bd7a25" strokeWidth="3" strokeLinecap="round" />
			<text x="585" y="284" textAnchor="middle" fill="#795622" fontSize="12" fontWeight="600">Event occurs</text>
			<line x1="642" y1="216" x2="882" y2="216" stroke="#dc8a2c" strokeWidth="3" markerEnd="url(#snmp-alert-arrow)" />
			<line x1="882" y1="248" x2="642" y2="248" stroke="#2388a0" strokeWidth="3" markerEnd="url(#snmp-polling-arrow)" />
			<text x="762" y="207" textAnchor="middle" fill="#895c21" fontSize="11" fontWeight="700">TRAP · UDP 162</text>
			<text x="762" y="243" textAnchor="middle" fill="#176a80" fontSize="11" fontWeight="700">INFORM response</text>
			<text x="762" y="276" textAnchor="middle" fill="#895c21" fontSize="11" fontWeight="700">INFORM · UDP 162</text>
			<text x="762" y="323" textAnchor="middle" fill="#796748" fontSize="12">Trap has no acknowledgement; Inform is acknowledged.</text>

			<text x="500" y="378" textAnchor="middle" fill="#6e8096" fontSize="12">Notifications complement polling; they do not guarantee that every event is delivered or replace state checks.</text>
		</svg>
	);
}

function SnmpOidDiagram() {
	const branches = [
		{ y: 190, oid: "1.3.6.1.2.1.1.3.0", object: "sysUpTime.0", value: "time since last re-initialization", tone: "#dceeff", color: "#326caa" },
		{ y: 266, oid: "1.3.6.1.2.1.2.2.1.10.1", object: "ifInOctets.1", value: "inbound octet counter · interface 1", tone: "#e1f5e8", color: "#38865d" },
		{ y: 342, oid: "1.3.6.1.4.1.…", object: "enterprise branch", value: "vendor-specific objects", tone: "#fff0db", color: "#a66b26" },
	];
	return (
		<svg viewBox="0 0 1000 430" role="img" aria-labelledby="snmp-oid-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="snmp-oid-title">MIB object identifier tree with standard and enterprise SNMP object examples</title>
			<defs>
				<linearGradient id="snmp-oid-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#7652a6" />
					<stop offset="100%" stopColor="#513777" />
				</linearGradient>
			</defs>
			<rect x="8" y="8" width="984" height="414" rx="24" fill="#fff" stroke="#ded5ec" strokeWidth="3" />
			<path d="M10 32a22 22 0 0 1 22-22h936a22 22 0 0 1 22 22v62H10z" fill="url(#snmp-oid-header)" />
			<text x="40" y="54" fill="#fff" fontSize="24" fontWeight="700">MIB objects are addressed by an OID tree</text>
			<text x="40" y="76" fill="#e9dcf7" fontSize="13">A MIB module names and describes objects; OIDs identify them in SNMP requests.</text>

			<circle cx="110" cy="267" r="37" fill="#f0e9fb" stroke="#c4b1df" strokeWidth="2" />
			<text x="110" y="263" textAnchor="middle" fill="#573b7c" fontSize="17" fontWeight="700">root</text>
			<text x="110" y="282" textAnchor="middle" fill="#735e8e" fontSize="11">OID tree</text>
			<path d="M147 267h58m0 0v-77m0 77v76m0-153h48m-48 77h48m-48 76h48" fill="none" stroke="#9d87b9" strokeWidth="3" strokeLinecap="round" />
			<circle cx="253" cy="190" r="8" fill="#698bb5" />
			<circle cx="253" cy="267" r="8" fill="#5fa884" />
			<circle cx="253" cy="343" r="8" fill="#d29345" />
			<text x="253" y="166" textAnchor="middle" fill="#7a6a8d" fontSize="11">iso / org / dod / internet</text>
			<path d="M261 190h40m-40 77h40m-40 76h40" stroke="#b9aacb" strokeWidth="2" />
			{branches.map((branch) => (
				<g key={branch.object}>
					<rect x="300" y={branch.y - 29} width="655" height="58" rx="15" fill={branch.tone} stroke="#e2dce9" />
					<rect x="316" y={branch.y - 15} width="8" height="30" rx="4" fill={branch.color} />
					<text x="340" y={branch.y - 2} fill="#293d5d" fontSize="13" fontWeight="700">{branch.object}</text>
					<text x="340" y={branch.y + 17} fill="#60728c" fontSize="11">{branch.value}</text>
					<text x="932" y={branch.y + 4} textAnchor="end" fill="#564471" fontSize="11" fontFamily="Consolas, monospace">{branch.oid}</text>
				</g>
			))}
			<rect x="300" y="380" width="655" height="24" rx="12" fill="#f3f5f8" />
			<text x="627" y="397" textAnchor="middle" fill="#64748a" fontSize="11">The agent returns a current value for supported, accessible objects.</text>
		</svg>
	);
}

function CodeBlock({ children, label = "Cisco IOS XE · SNMPv3 example" }) {
	return (
		<div className="my-5 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#0d1728] shadow-[0_12px_28px_rgba(13,23,40,0.12)]">
			<div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#15243a] px-4 py-3">
				<span className="text-sm font-bold text-[#e6ddf7]">{label}</span>
				<span className="rounded-full bg-[#8767b3]/30 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#d9c7fb]">Example</span>
			</div>
			<pre className="overflow-x-auto p-4 text-xs leading-6 text-[#d5e7f2] sm:p-5 sm:text-sm"><code>{children}</code></pre>
		</div>
	);
}

export default function CCNPEncorSnmpArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">4.4 SNMP Tutorial</span>
				</nav>
				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#eee8f8] px-4 py-2 text-sm font-semibold text-[#5b3e83]"><Folder size={15} /> CCNP ENCOR · 4.4 Network Assurance</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">Simple Network Management Protocol (SNMP)</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 11 min read · CCNP ENCOR 4.4 · Network Assurance</p>

						<div className="mt-8 rounded-2xl border border-[#ddd2ed] bg-gradient-to-br from-[#faf7ff] to-[#f0f7fb] p-5 leading-7 text-[#3d4d61]">
							<p><strong className="text-[#172642]">SNMP</strong> is an application-layer protocol used by a management system to read information from network devices and, when authorized, modify selected managed objects. It also lets devices notify a manager about events. SNMP is widely used for inventory, interface statistics, health checks, and alerting.</p>
							<p className="mt-3 text-sm leading-6">In a typical deployment, the NMS polls agents for current values and receives event notifications. Keep management traffic on a protected network and prefer SNMPv3 with authentication and privacy.</p>
						</div>

						<section id="snmp-components" className="mt-10 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Manager, agents, and managed objects</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The manager is the network management system (NMS). An agent runs on a managed router, switch, server, or other device. The manager sends requests to an agent; the agent returns a response. Agents can also send notifications when configured events occur.</p>
							<TutorialDiagramFrame caption="SNMP manager queries agents over the management network; agents expose supported values and can send event notifications back.">
								<SnmpManagementDiagram />
							</TutorialDiagramFrame>
							<div className="grid gap-4 sm:grid-cols-3">
								<div className="rounded-2xl border border-[#cbdcf1] bg-[#f5f9ff] p-5">
									<h3 className="font-bold text-[#253f68]">SNMP Manager</h3>
									<p className="mt-2 text-sm leading-6">Initiates polling and displays collected values, inventory, and alerts. Often part of an NMS.</p>
								</div>
								<div className="rounded-2xl border border-[#c8e3df] bg-[#f3faf9] p-5">
									<h3 className="font-bold text-[#206b67]">SNMP Agent</h3>
									<p className="mt-2 text-sm leading-6">Responds to requests for supported objects and can originate notifications about events.</p>
								</div>
								<div className="rounded-2xl border border-[#e1d7ed] bg-[#faf7fd] p-5">
									<h3 className="font-bold text-[#5b4679]">MIB and OID</h3>
									<p className="mt-2 text-sm leading-6">MIB modules define managed objects; an object identifier (OID) identifies an object in the hierarchy.</p>
								</div>
							</div>
							<p className="mt-4 rounded-xl border border-[#e5dcae] bg-[#fffbe8] p-4 text-sm leading-6 text-[#665728]"><strong>Useful distinction:</strong> A MIB is not a shared database copied between manager and agent. It describes object names, types, and meaning. The agent provides the current values it implements and allows the manager to access.</p>
						</section>

						<section id="mib-oids" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">MIB objects and OIDs</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">A MIB (Management Information Base) gives names and definitions to managed objects. Each object is identified by an OID, a sequence of numbers in a hierarchical tree. Standard MIBs support common objects; vendors may also define enterprise-specific branches.</p>
							<TutorialDiagramFrame caption="Examples of standard system/interface objects and a vendor enterprise branch. The exact OID and availability depend on the object and device.">
								<SnmpOidDiagram />
							</TutorialDiagramFrame>
							<p className="leading-7 text-[#3d4d61]">For example, <code className="rounded bg-[#f0ecf7] px-1.5 py-0.5 text-[#5b3e83]">sysUpTime.0</code> reports the time since the management system on the device was reinitialized. Interface tables expose per-interface objects and counters. A MIB browser can map numeric OIDs to readable names when the corresponding definitions are available.</p>
						</section>

						<section id="snmp-messages" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Requests, responses, and notifications</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The manager usually sends requests to UDP port 161 on the agent, and the response returns to the manager. An agent sends notifications to the manager, commonly listening on UDP port 162.</p>
							<TutorialDiagramFrame caption="Request direction and notification direction are different. GET-BULK and INFORM are available in SNMPv2c and SNMPv3, not SNMPv1.">
								<SnmpMessagesDiagram />
							</TutorialDiagramFrame>
							<div className="mt-5 overflow-x-auto rounded-2xl border border-[#ddd5ed]">
								<table className="w-full min-w-[600px] border-collapse text-left text-sm">
									<thead className="bg-[#f3eff9] text-[#352759]"><tr><th className="border-b border-[#e1d9ee] px-4 py-3 font-bold">Operation</th><th className="border-b border-[#e1d9ee] px-4 py-3 font-bold">Direction / purpose</th></tr></thead>
									<tbody>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-mono font-semibold text-[#5b3e83]">GET</td><td className="border-b border-[#ece7f2] px-4 py-3">Manager reads one or more specified object values.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-mono font-semibold text-[#5b3e83]">GET-NEXT</td><td className="border-b border-[#ece7f2] px-4 py-3">Manager walks to the next OID in lexicographic order, often to traverse a table.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-mono font-semibold text-[#5b3e83]">GET-BULK</td><td className="border-b border-[#ece7f2] px-4 py-3">SNMPv2c/v3 operation that retrieves multiple values efficiently.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-mono font-semibold text-[#5b3e83]">SET</td><td className="border-b border-[#ece7f2] px-4 py-3">Manager requests a change to writable objects; restrict access carefully.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-mono font-semibold text-[#5b3e83]">RESPONSE</td><td className="border-b border-[#ece7f2] px-4 py-3">Agent replies to a manager request with values or an error status.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-mono font-semibold text-[#5b3e83]">TRAP</td><td className="border-b border-[#ece7f2] px-4 py-3">Agent-originated, unacknowledged event notification.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="px-4 py-3 font-mono font-semibold text-[#5b3e83]">INFORM</td><td className="px-4 py-3">SNMPv2c/v3 notification that requests a response acknowledgement.</td></tr>
									</tbody>
								</table>
							</div>
						</section>

						<section id="polling-notifications" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Polling vs. traps and informs</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Polling is manager-initiated and happens on a schedule. It provides regular measurements, but an event between polls may not be noticed immediately. A trap is sent when an event occurs, without an acknowledgement. An inform also reports an event but expects a response, allowing the sender to retry if no acknowledgement arrives.</p>
							<TutorialDiagramFrame caption="Polling provides scheduled snapshots. Traps are one-way notifications; informs add acknowledgement and possible retransmission behavior.">
								<SnmpPollingDiagram />
							</TutorialDiagramFrame>
							<p className="rounded-xl border border-[#e5dcae] bg-[#fffbe8] p-4 text-sm leading-6 text-[#665728]"><strong>Operational note:</strong> SNMP commonly uses UDP. An inform can detect a missing acknowledgement and retry, but delivery still depends on reachability, configuration, and implementation. Notifications complement polling; they do not replace regular state checks.</p>
						</section>

						<section id="snmp-versions" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">SNMP versions and security</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">SNMPv1 and SNMPv2c use community strings for access control and do not provide cryptographic privacy. SNMPv3 adds the User-based Security Model (USM) and View-based Access Control Model (VACM).</p>
							<div className="mt-5 grid gap-4 md:grid-cols-3">
								<div className="rounded-2xl border border-[#e5d8c9] bg-[#fffaf4] p-5">
									<span className="rounded-full bg-[#f7eadb] px-3 py-1 text-xs font-bold text-[#875d2b]">SNMPv1</span>
									<h3 className="mt-3 font-bold text-[#172642]">Legacy · community-based</h3>
									<p className="mt-2 text-sm leading-6">Basic operations and community access. No encryption or cryptographic message authentication; avoid in production where possible.</p>
								</div>
								<div className="rounded-2xl border border-[#e5d8c9] bg-[#fffaf4] p-5">
									<span className="rounded-full bg-[#f7eadb] px-3 py-1 text-xs font-bold text-[#875d2b]">SNMPv2c</span>
									<h3 className="mt-3 font-bold text-[#172642]">Efficient · community-based</h3>
									<p className="mt-2 text-sm leading-6">Adds operations such as GET-BULK and INFORM, but the community string is not encrypted. Use only with compensating controls if legacy support is required.</p>
								</div>
								<div className="rounded-2xl border border-[#c9e2d3] bg-[#f3fbf6] p-5">
									<span className="rounded-full bg-[#dff2e7] px-3 py-1 text-xs font-bold text-[#216447]">SNMPv3</span>
									<h3 className="mt-3 flex items-center gap-2 font-bold text-[#172642]"><ShieldCheck size={17} className="text-[#24835b]" /> Secure framework</h3>
									<p className="mt-2 text-sm leading-6">USM supports authentication and privacy; VACM controls access to MIB views. Prefer authPriv when supported and configured correctly.</p>
								</div>
							</div>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<h3 className="font-bold text-[#172642]">USM security levels</h3>
									<ul className="mt-3 space-y-2 text-sm leading-6 text-[#526584]">
										<li><code className="text-[#005b6b]">noAuthNoPriv</code> — no authentication or privacy.</li>
										<li><code className="text-[#005b6b]">authNoPriv</code> — authentication, without encryption.</li>
										<li><code className="text-[#005b6b]">authPriv</code> — authentication plus message privacy.</li>
									</ul>
								</div>
								<div className="rounded-2xl border border-[#ded5ed] bg-[#faf7fd] p-5">
									<h3 className="font-bold text-[#4c376d]">VACM access control</h3>
									<p className="mt-3 text-sm leading-6 text-[#526584]">Associate users with groups and restrict read, write, and notification access to the MIB views they need. SNMPv3 does not automatically make an over-permissive view safe.</p>
								</div>
							</div>
						</section>

						<section id="snmp-configuration" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Configure SNMPv3 on IOS XE</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">This illustrative configuration creates a read-only view limited to system and interface objects, a v3 group that requires privacy, a user, and an event destination. The example uses a documentation-only IP address and placeholders—replace them only in your authorized lab and never commit real secrets.</p>
							<CodeBlock>{`! Limit the manager to the objects it needs.
snmp-server view NMS-READ 1.3.6.1.2.1.1 included
snmp-server view NMS-READ 1.3.6.1.2.1.2 included
snmp-server group NMS-GROUP v3 priv read NMS-READ

! Replace placeholders with unique, strong secrets in your lab.
snmp-server user nmsUser NMS-GROUP v3 auth sha <AUTH_SECRET> priv aes 128 <PRIV_SECRET>

! Send SNMPv3 notifications to the manager.
snmp-server host 192.0.2.50 version 3 priv nmsUser
snmp-server enable traps snmp linkdown linkup`}</CodeBlock>
<p className="mt-3 text-sm leading-6 text-[#71819b]">The example uses SHA authentication and AES-128 privacy for compatibility. Use stronger algorithms when both the IOS XE release and NMS support them; add only the MIB subtrees your monitoring requirements need.</p>
							<div className="rounded-2xl border border-[#c9e2d3] bg-[#f3fbf6] p-5">
								<h3 className="font-bold text-[#17623d]">Harden the management plane</h3>
								<ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#526584]">
									<li>Use SNMPv3 authPriv and the strongest algorithms supported by both the device software and NMS.</li>
									<li>Limit allowed NMS sources with management-plane ACLs and network segmentation.</li>
									<li>Grant read-only access unless write access is explicitly required; narrow the MIB view.</li>
									<li>Store secrets in an approved secret manager and protect configuration backups.</li>
								</ul>
							</div>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">IOS / IOS XE syntax and supported authentication/privacy algorithms can vary by platform and software release. Check the device CLI help and current platform documentation before applying configuration.</p>
						</section>

						<section id="verify-snmp" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Verify and troubleshoot</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Verify user and group configuration, confirm the destination and notification types, then test from the NMS using its configured SNMPv3 credentials and security level.</p>
							<CodeBlock label="Useful IOS / IOS XE checks">{`show snmp
show snmp user
show snmp group
show snmp host
show running-config | include snmp-server`}</CodeBlock>
							<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d8e0e8]">
								<table className="w-full min-w-[560px] border-collapse text-left text-sm">
									<thead className="bg-[#f3eff9] text-[#352759]"><tr><th className="border-b border-[#e1d9ee] px-4 py-3 font-bold">Symptom</th><th className="border-b border-[#e1d9ee] px-4 py-3 font-bold">What to check</th></tr></thead>
									<tbody>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-semibold">Polling times out</td><td className="border-b border-[#ece7f2] px-4 py-3">Reachability, UDP 161 filtering, agent configuration, source ACLs, and matching SNMPv3 user/security settings.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-semibold">Authentication / privacy error</td><td className="border-b border-[#ece7f2] px-4 py-3">Username, security level, authentication/privacy algorithms, and local secret values on both ends.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-3 font-semibold">No trap or inform arrives</td><td className="border-b border-[#ece7f2] px-4 py-3">Configured host, enabled event types, manager listener, UDP 162 reachability, and notification credentials.</td></tr>
										<tr className="odd:bg-white even:bg-[#fbfaff]"><td className="px-4 py-3 font-semibold">Object is unavailable</td><td className="px-4 py-3">Supported MIB/OID, correct index, read view, and device/software implementation.</td></tr>
									</tbody>
								</table>
							</div>
						</section>

						<div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1e8f3] pt-6">
							<Link to="/modules/programs/ccnp/enterprise/knowledge-hub/netflow-tutorial" className="inline-flex items-center gap-2 rounded-xl border border-[#c9dfe2] px-4 py-3 text-sm font-bold text-[#005b6b] transition hover:bg-[#f0f8f8]"><BookOpen size={16} /> Previous: NetFlow</Link>
							<Link to={hubPath} className="inline-flex items-center gap-2 rounded-xl bg-[#005b6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#004653]">Back to Knowledge Hub <ArrowRight size={16} /></Link>
						</div>
					</article>
					<CCNPEncorTutorialSidebar activeNumber="4.4" />
				</div>
			</div>
		</main>
	);
}
