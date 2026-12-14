import { ArrowRight, BookOpen, Clock, Folder } from "lucide-react";
import { Link } from "react-router-dom";
import { TutorialDiagramFrame } from "../../../CCNA/ccnaTutorialDiagramFrame";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";

function AclTopologyDiagram() {
	return (
		<svg viewBox="0 0 1080 560" role="img" aria-labelledby="acl-topology-title" className="mx-auto h-auto w-full min-w-[800px] max-w-5xl">
			<title id="acl-topology-title">Standard and extended IPv4 ACL placement between source network, router interfaces, and destination server</title>
			<defs>
				<linearGradient id="acl-topology-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#173c73" />
					<stop offset="100%" stopColor="#111f49" />
				</linearGradient>
				<marker id="acl-topology-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#4384b8" />
				</marker>
				<marker id="acl-standard-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#8a60b4" />
				</marker>
				<filter id="acl-topology-shadow" x="-20%" y="-20%" width="140%" height="150%">
					<feDropShadow dx="0" dy="7" stdDeviation="9" floodColor="#14294c" floodOpacity=".13" />
				</filter>
			</defs>
			<rect x="8" y="8" width="1064" height="544" rx="27" fill="#f7faff" stroke="#d3e0ee" strokeWidth="3" />
			<path d="M10 36a26 26 0 0 1 26-26h1008a26 26 0 0 1 26 26v72H10z" fill="url(#acl-topology-header)" />
			<text x="44" y="58" fill="#fff" fontSize="26" fontWeight="700">ACLs inspect packets as they cross router interfaces</text>
			<text x="44" y="84" fill="#d5e5f7" fontSize="14">Direction is always described from the router's point of view: inbound enters; outbound leaves.</text>

			<rect x="36" y="148" width="244" height="227" rx="21" fill="#eaf4ff" stroke="#bfd3eb" strokeWidth="2" filter="url(#acl-topology-shadow)" />
			<rect x="55" y="165" width="206" height="31" rx="15" fill="#d7e9fc" />
			<text x="158" y="186" textAnchor="middle" fill="#315e8b" fontSize="13" fontWeight="700">SOURCE NETWORK</text>
			<circle cx="107" cy="243" r="25" fill="#fff" stroke="#c3d6e8" strokeWidth="2" />
			<rect x="94" y="232" width="26" height="18" rx="3" fill="#7fa7cd" />
			<path d="M98 255h18m-9-5v5" stroke="#56799c" strokeWidth="2" strokeLinecap="round" />
			<circle cx="209" cy="243" r="25" fill="#fff" stroke="#c3d6e8" strokeWidth="2" />
			<rect x="196" y="232" width="26" height="18" rx="3" fill="#7fa7cd" />
			<path d="M200 255h18m-9-5v5" stroke="#56799c" strokeWidth="2" strokeLinecap="round" />
			<text x="158" y="291" textAnchor="middle" fill="#233d5b" fontSize="18" fontWeight="700">10.0.0.0/8</text>
			<text x="158" y="316" textAnchor="middle" fill="#5b718c" fontSize="12">permitted source example</text>
			<text x="158" y="347" textAnchor="middle" fill="#65809d" fontSize="11">other source networks</text>

			<rect x="425" y="160" width="230" height="205" rx="23" fill="#fff" stroke="#cbd8e8" strokeWidth="2" filter="url(#acl-topology-shadow)" />
			<text x="540" y="188" textAnchor="middle" fill="#384f70" fontSize="13" fontWeight="700">ROUTER · ACL DECISION POINT</text>
			<circle cx="540" cy="264" r="52" fill="#edf4fb" stroke="#aac4df" strokeWidth="2" />
			<circle cx="540" cy="264" r="34" fill="#fff" stroke="#557eaa" strokeWidth="3" />
			<path d="M517 258h45m-11-11 11 11-11 11m-22 8h-12m12 0-7-7m7 7-7 7m34-15h12m-12 0 7-7m-7 7 7 7" fill="none" stroke="#3576aa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
			<text x="540" y="338" textAnchor="middle" fill="#6a7f99" fontSize="12">top-to-bottom · first match wins</text>

			<rect x="797" y="148" width="247" height="227" rx="21" fill="#eaf8f5" stroke="#b8ded5" strokeWidth="2" filter="url(#acl-topology-shadow)" />
			<rect x="817" y="165" width="207" height="31" rx="15" fill="#d6eee8" />
			<text x="920" y="186" textAnchor="middle" fill="#286d64" fontSize="13" fontWeight="700">DESTINATION NETWORK</text>
			<rect x="889" y="218" width="62" height="70" rx="9" fill="#fff" stroke="#c4ddd8" strokeWidth="2" />
			<rect x="900" y="230" width="40" height="9" rx="3" fill="#84bdb3" />
			<rect x="900" y="246" width="40" height="9" rx="3" fill="#a3d0c8" />
			<rect x="900" y="262" width="40" height="9" rx="3" fill="#c1e1dc" />
			<circle cx="906" cy="234.5" r="1.5" fill="#fff" /><circle cx="906" cy="250.5" r="1.5" fill="#fff" />
			<text x="920" y="316" textAnchor="middle" fill="#214f4b" fontSize="17" fontWeight="700">187.100.1.6</text>
			<text x="920" y="341" textAnchor="middle" fill="#5a7c77" fontSize="12">protected server</text>

			<line x1="282" y1="262" x2="414" y2="262" stroke="#4384b8" strokeWidth="4" markerEnd="url(#acl-topology-arrow)" />
			<rect x="310" y="225" width="89" height="28" rx="14" fill="#e5f1fb" />
			<text x="354" y="244" textAnchor="middle" fill="#315e8b" fontSize="11" fontWeight="700">Fa0/0 · IN</text>
			<line x1="667" y1="262" x2="785" y2="262" stroke="#4384b8" strokeWidth="4" markerEnd="url(#acl-topology-arrow)" />
			<rect x="683" y="225" width="87" height="28" rx="14" fill="#e5f1fb" />
			<text x="726" y="244" textAnchor="middle" fill="#315e8b" fontSize="11" fontWeight="700">Fa0/1 · OUT</text>

			<path d="M329 305h66" stroke="#147da3" strokeWidth="3" strokeDasharray="7 6" markerEnd="url(#acl-topology-arrow)" />
			<rect x="296" y="315" width="136" height="38" rx="12" fill="#eef8fc" stroke="#cfe5ed" />
			<text x="364" y="331" textAnchor="middle" fill="#24637c" fontSize="10" fontWeight="700">EXTENDED ACL</text>
			<text x="364" y="346" textAnchor="middle" fill="#61778d" fontSize="9">near the source</text>
			<path d="M688 305h70" stroke="#8a60b4" strokeWidth="3" strokeDasharray="7 6" markerEnd="url(#acl-standard-arrow)" />
			<rect x="658" y="315" width="142" height="38" rx="12" fill="#f5effb" stroke="#e0d3ed" />
			<text x="729" y="331" textAnchor="middle" fill="#68448c" fontSize="10" fontWeight="700">STANDARD ACL</text>
			<text x="729" y="346" textAnchor="middle" fill="#746b87" fontSize="9">near destination</text>

			<rect x="43" y="411" width="478" height="96" rx="18" fill="#eef8fc" stroke="#c7e1eb" strokeWidth="2" />
			<circle cx="76" cy="444" r="15" fill="#1880a0" />
			<text x="76" y="449" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">E</text>
			<text x="102" y="440" fill="#1e5d75" fontSize="14" fontWeight="700">Extended ACL</text>
			<text x="102" y="462" fill="#516b83" fontSize="12">Can match source, destination, protocol, and ports.</text>
			<text x="102" y="484" fill="#516b83" fontSize="12">Usually place close to the traffic source.</text>

			<rect x="559" y="411" width="478" height="96" rx="18" fill="#f5effb" stroke="#dfd0ed" strokeWidth="2" />
			<circle cx="592" cy="444" r="15" fill="#8155a9" />
			<text x="592" y="449" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">S</text>
			<text x="618" y="440" fill="#68448c" fontSize="14" fontWeight="700">Standard ACL</text>
			<text x="618" y="462" fill="#625b75" fontSize="12">Matches the source IPv4 address only.</text>
			<text x="618" y="484" fill="#625b75" fontSize="12">Usually place close to the destination.</text>
			<text x="540" y="533" textAnchor="middle" fill="#74869d" fontSize="11">Placement guidance is a design rule of thumb; choose the interface and direction that meet the actual policy.</text>
		</svg>
	);
}

function AclEvaluationDiagram() {
	return (
		<svg viewBox="0 0 1000 500" role="img" aria-labelledby="acl-evaluation-title" className="mx-auto h-auto w-full min-w-[760px] max-w-5xl">
			<title id="acl-evaluation-title">An IP packet is compared to ACL entries in order until the first match; unmatched traffic reaches the implicit deny</title>
			<defs>
				<linearGradient id="acl-evaluation-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#674a91" />
					<stop offset="100%" stopColor="#39285e" />
				</linearGradient>
				<marker id="acl-evaluation-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#79619e" />
				</marker>
			</defs>
			<rect x="8" y="8" width="984" height="484" rx="25" fill="#fff" stroke="#ddd3ea" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h932a24 24 0 0 1 24 24v66H10z" fill="url(#acl-evaluation-header)" />
			<text x="42" y="57" fill="#fff" fontSize="24" fontWeight="700">ACL processing · read the rules in order</text>
			<text x="42" y="81" fill="#e6dcf4" fontSize="14">The router stops at the first matching entry. A later permit cannot override an earlier deny.</text>

			<rect x="42" y="126" width="196" height="70" rx="17" fill="#eef5fc" stroke="#cadced" strokeWidth="2" />
			<circle cx="78" cy="161" r="20" fill="#dbeaf8" />
			<path d="M67 161h22m-8-8 8 8-8 8" fill="none" stroke="#3479a5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
			<text x="111" y="155" fill="#243f5e" fontSize="13" fontWeight="700">Packet arrives</text>
			<text x="111" y="175" fill="#62758d" fontSize="11">on the interface</text>
			<line x1="242" y1="161" x2="286" y2="161" stroke="#79619e" strokeWidth="3" markerEnd="url(#acl-evaluation-arrow)" />
			<rect x="295" y="126" width="256" height="70" rx="17" fill="#f6f1fb" stroke="#ddd0eb" strokeWidth="2" />
			<text x="423" y="153" textAnchor="middle" fill="#65458a" fontSize="13" fontWeight="700">Compare source / destination</text>
			<text x="423" y="175" textAnchor="middle" fill="#6b6280" fontSize="11">plus protocol and ports (extended)</text>
			<line x1="555" y1="161" x2="601" y2="161" stroke="#79619e" strokeWidth="3" markerEnd="url(#acl-evaluation-arrow)" />
			<rect x="610" y="126" width="346" height="70" rx="17" fill="#f2f5f9" stroke="#dce3eb" strokeWidth="2" />
			<text x="783" y="153" textAnchor="middle" fill="#3c526f" fontSize="13" fontWeight="700">First matching entry decides</text>
			<text x="783" y="175" textAnchor="middle" fill="#667a91" fontSize="11">permit or deny · no further entries checked</text>

			<text x="70" y="235" fill="#6f6282" fontSize="11" fontWeight="700">ACL ENTRY</text>
			<text x="290" y="235" fill="#6f6282" fontSize="11" fontWeight="700">MATCH CONDITION</text>
			<text x="758" y="235" fill="#6f6282" fontSize="11" fontWeight="700">RESULT</text>
			{[
				{ y: 249, sequence: "10", line: "deny tcp 10.0.0.0/8 → 187.100.1.6 : 21", result: "DROP", color: "#bd4651", tint: "#fff1f1" },
				{ y: 306, sequence: "20", line: "deny tcp 10.0.0.0/8 → 187.100.1.6 : 20", result: "DROP", color: "#bd4651", tint: "#fff1f1" },
				{ y: 363, sequence: "30", line: "permit ip any → any", result: "FORWARD", color: "#27805e", tint: "#eef9f2" },
			].map((item) => (
				<g key={item.sequence}>
					<rect x="52" y={item.y} width="904" height="46" rx="13" fill={item.tint} stroke="#e8e4ed" />
					<circle cx="81" cy={item.y + 23} r="14" fill={item.color} />
					<text x="81" y={item.y + 27} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">{item.sequence}</text>
					<text x="109" y={item.y + 28} fill="#334862" fontSize="12" fontWeight="700">Rule {item.sequence}</text>
					<text x="290" y={item.y + 28} fill="#3f526b" fontSize="12" fontFamily="Consolas, monospace">{item.line}</text>
					<rect x="772" y={item.y + 8} width="132" height="30" rx="15" fill="#fff" stroke={item.color} />
					<text x="838" y={item.y + 28} textAnchor="middle" fill={item.color} fontSize="11" fontWeight="700">{item.result}</text>
				</g>
			))}
			<line x1="80" y1="296" x2="80" y2="302" stroke="#79619e" strokeWidth="2" markerEnd="url(#acl-evaluation-arrow)" />
			<line x1="80" y1="353" x2="80" y2="359" stroke="#79619e" strokeWidth="2" markerEnd="url(#acl-evaluation-arrow)" />
			<line x1="80" y1="410" x2="80" y2="421" stroke="#79619e" strokeWidth="2" markerEnd="url(#acl-evaluation-arrow)" />
			<rect x="52" y="426" width="904" height="43" rx="13" fill="#f4f1f6" stroke="#d9d2e0" />
			<text x="86" y="453" fill="#664c79" fontSize="12" fontWeight="700">No entry matches?</text>
			<text x="272" y="453" fill="#4d5e75" fontSize="12">Implicit deny at the end of every IPv4 ACL — unmatched traffic is discarded.</text>
		</svg>
	);
}

function WildcardMaskDiagram() {
	const networkBits = ["10101100", "00010111", "00010000", "00000000"].join("");
	const wildcardBits = ["00000000", "00000000", "00001111", "11111111"].join("");
	const octets = ["172", "23", "16", "0"];
	const wildcardOctets = ["0", "0", "15", "255"];

	function renderBits(bits, y) {
		return bits.split("").map((bit, index) => {
			const maskBit = wildcardBits[index];
			const x = 270 + index * 21 + Math.floor(index / 8) * 13;
			const match = maskBit === "0";
			return (
				<g key={`${y}-${index}`}>
					<rect x={x} y={y} width="18" height="28" rx="5" fill={match ? "#e5f2ff" : "#fff0dc"} stroke={match ? "#9dc2e4" : "#e4bd83"} />
					<text x={x + 9} y={y + 19} textAnchor="middle" fill={match ? "#2d6798" : "#9b641f"} fontSize="12" fontWeight="700">{bit}</text>
				</g>
			);
		});
	}

	return (
		<svg viewBox="0 0 1080 545" role="img" aria-labelledby="acl-wildcard-title" className="mx-auto h-auto w-full min-w-[800px] max-w-5xl">
			<title id="acl-wildcard-title">Wildcard mask 0.0.15.255 matches network 172.23.16.0 through 172.23.31.255</title>
			<defs>
				<linearGradient id="acl-wildcard-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#087e8b" />
					<stop offset="100%" stopColor="#075466" />
				</linearGradient>
			</defs>
			<rect x="8" y="8" width="1064" height="529" rx="25" fill="#fff" stroke="#c9dfe2" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h1008a24 24 0 0 1 24 24v68H10z" fill="url(#acl-wildcard-header)" />
			<text x="42" y="57" fill="#fff" fontSize="25" fontWeight="700">Wildcard mask · which address bits should the ACL check?</text>
			<text x="42" y="81" fill="#d8f1f1" fontSize="14">0 = match / care · 1 = ignore / don't care</text>

			{[
				{ x: 352, label: "OCTET 1" },
				{ x: 533, label: "OCTET 2" },
				{ x: 715, label: "OCTET 3" },
				{ x: 896, label: "OCTET 4" },
			].map((item) => <text key={item.label} x={item.x} y="137" textAnchor="middle" fill="#5e758b" fontSize="11" fontWeight="700">{item.label}</text>)}

			<text x="45" y="184" fill="#2c5e87" fontSize="14" fontWeight="700">NETWORK</text>
			{octets.map((octet, index) => <text key={`octet-${index}`} x={[352, 533, 715, 896][index]} y="184" textAnchor="middle" fill="#23496a" fontSize="13" fontFamily="Consolas, monospace" fontWeight="700">{octet}</text>)}
			{renderBits(networkBits, 198)}

			<text x="45" y="260" fill="#a06b2c" fontSize="14" fontWeight="700">WILDCARD</text>
			{wildcardOctets.map((octet, index) => <text key={`wild-${index}`} x={[352, 533, 715, 896][index]} y="260" textAnchor="middle" fill="#875c2a" fontSize="13" fontFamily="Consolas, monospace" fontWeight="700">{octet}</text>)}
			{renderBits(wildcardBits, 274)}

			<rect x="45" y="329" width="475" height="74" rx="17" fill="#eef7ff" stroke="#cfe2f3" />
			<circle cx="79" cy="365" r="15" fill="#3b7fb0" />
			<text x="79" y="370" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">0</text>
			<text x="106" y="356" fill="#315b7d" fontSize="13" fontWeight="700">MATCH THIS BIT</text>
			<text x="106" y="380" fill="#5f7388" fontSize="12">All bits in the first two octets; high 4 bits in octet 3.</text>

			<rect x="560" y="329" width="475" height="74" rx="17" fill="#fff7eb" stroke="#eed9b7" />
			<circle cx="594" cy="365" r="15" fill="#d08a31" />
			<text x="594" y="370" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">1</text>
			<text x="621" y="356" fill="#8e6128" fontSize="13" fontWeight="700">IGNORE THIS BIT</text>
			<text x="621" y="380" fill="#806b4e" fontSize="12">Low 4 bits in octet 3 and every bit in octet 4.</text>

			<rect x="45" y="429" width="990" height="75" rx="17" fill="#f5f2fa" stroke="#ded5eb" />
			<text x="540" y="459" textAnchor="middle" fill="#5c447e" fontSize="14" fontWeight="700">172.23.16.0  0.0.15.255</text>
			<text x="540" y="482" textAnchor="middle" fill="#5f6e82" fontSize="12">Matches 172.23.16.0 through 172.23.31.255 · equivalent to network 172.23.16.0/20</text>
			<text x="540" y="523" textAnchor="middle" fill="#71819b" fontSize="11">Wildcard masks are the inverse of subnet masks: a zero checks the address bit; a one ignores it.</text>
		</svg>
	);
}

function CodeBlock({ children, label = "Cisco IOS / IOS XE · example configuration" }) {
	return (
		<div className="my-5 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#0d1728] shadow-[0_12px_28px_rgba(13,23,40,0.12)]">
			<div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#15243a] px-4 py-3">
				<span className="text-sm font-bold text-[#dceaff]">{label}</span>
				<span className="rounded-full bg-[#2b7286]/30 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#b8e4ed]">Illustrative</span>
			</div>
			<pre className="overflow-x-auto p-4 text-xs leading-6 text-[#d5e7f2] sm:p-5 sm:text-sm"><code>{children}</code></pre>
		</div>
	);
}

export default function CCNPEncorAclArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">5.1 Access List Tutorial</span>
				</nav>
				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#eaf1fa] px-4 py-2 text-sm font-semibold text-[#315d8c]"><Folder size={15} /> CCNP ENCOR · 5.1 Security</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">Access Control List (ACL) tutorial</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 12 min read · CCNP ENCOR 5.1 · Security</p>

						<div className="mt-8 rounded-2xl border border-[#cbdced] bg-gradient-to-br from-[#f3f8ff] to-[#f6f1fb] p-5 leading-7 text-[#3d4d61]">
							<p>An <strong className="text-[#172642]">access control list (ACL)</strong> is a sequence of permit and deny rules that a router evaluates to decide whether matching packets can cross an interface. Think of it as a checkpoint: the administrator defines the criteria and applies the list where it can control the intended traffic.</p>
							<p className="mt-3 text-sm leading-6">IPv4 ACLs are stateless packet filters. They do not automatically track a connection or permit its return traffic. Match fields, rule order, interface, and direction all matter.</p>
						</div>

						<section id="acl-how-it-works" className="mt-10 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">How ACLs filter traffic</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">An ACL is configured first, then attached to an interface. For a routed IPv4 packet, IOS compares the packet against entries from top to bottom. The first matching entry is applied and evaluation stops. If nothing matches, the implicit deny at the end discards the packet.</p>
							<TutorialDiagramFrame caption="ACLs process entries in order. A match ends evaluation; unmatched traffic reaches the implicit deny.">
								<AclEvaluationDiagram />
							</TutorialDiagramFrame>
							<div className="mt-4 grid gap-4 sm:grid-cols-3">
								<div className="rounded-2xl border border-[#d6e3f0] bg-[#f7fbff] p-5">
									<h3 className="font-bold text-[#294968]">Match precisely</h3>
									<p className="mt-2 text-sm leading-6">Standard IPv4 ACLs match the source address. Extended ACLs can also match destination, IP protocol, and transport ports.</p>
								</div>
								<div className="rounded-2xl border border-[#eadbd0] bg-[#fff9f3] p-5">
									<h3 className="font-bold text-[#805538]">Order matters</h3>
									<p className="mt-2 text-sm leading-6">Put specific rules before broader rules. An early permit or deny may prevent later entries from being reached.</p>
								</div>
								<div className="rounded-2xl border border-[#e1d8ec] bg-[#faf7fd] p-5">
									<h3 className="font-bold text-[#60467f]">Plan for implicit deny</h3>
									<p className="mt-2 text-sm leading-6">Add an explicit permit for traffic that should continue; otherwise anything not matched is denied.</p>
								</div>
							</div>
						</section>

						<section id="standard-acl" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Standard IPv4 ACL</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">A standard ACL checks only the source IPv4 address. The traditional numbered range is 1–99 and 1300–1999. Because it cannot distinguish destinations or applications, the usual design guidance is to place it close to the destination.</p>
							<div className="mt-4 rounded-xl border border-[#d8e0e8] bg-[#f7f9fc] p-4 font-mono text-sm text-[#253c5b]"><strong>Syntax:</strong> access-list &lt;1–99 | 1300–1999&gt; {'{'} permit | deny {'}'} source {'{'} source-wildcard {'}'}</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">In this example, allow sources in <code>10.0.0.0/8</code> to reach the server through Fa0/1. Other sources reaching this interface are denied by the implicit deny.</p>
							<TutorialDiagramFrame caption="Example topology: place this source-only standard ACL near the destination interface (Fa0/1).">
								<AclTopologyDiagram />
							</TutorialDiagramFrame>
							<CodeBlock>{`Router(config)# access-list 1 permit 10.0.0.0 0.255.255.255
Router(config)# interface FastEthernet0/1
Router(config-if)# ip access-group 1 out`}</CodeBlock>
							<p className="text-sm leading-6 text-[#71819b]">The wildcard mask <code>0.255.255.255</code> matches the first octet exactly (10) and ignores the remaining three octets.</p>
						</section>

						<section id="extended-acl" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Extended IPv4 ACL</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">An extended ACL can check source and destination addresses, IP protocol, and—when applicable—TCP or UDP ports. Traditional numbered ranges are 100–199 and 2000–2699. Extended ACLs are usually placed close to the source to stop unwanted traffic before it traverses the network.</p>
							<div className="mt-4 rounded-xl border border-[#d8e0e8] bg-[#f7f9fc] p-4 font-mono text-sm leading-6 text-[#253c5b]"><strong>Syntax:</strong> access-list &lt;100–199 | 2000–2699&gt; {'{'} permit | deny {'}'} protocol source source-wildcard destination destination-wildcard [operator port]</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">This classic example denies TCP traffic from <code>10.0.0.0/8</code> to server <code>187.100.1.6</code> when the destination port is 21 or 20, then permits other IPv4 traffic.</p>
							<CodeBlock>{`Router(config)# access-list 101 deny tcp 10.0.0.0 0.255.255.255 host 187.100.1.6 eq 21
Router(config)# access-list 101 deny tcp 10.0.0.0 0.255.255.255 host 187.100.1.6 eq 20
Router(config)# access-list 101 permit ip any any
Router(config)# interface FastEthernet0/1
Router(config-if)# ip access-group 101 out`}</CodeBlock>
							<div className="mt-4 rounded-xl border border-[#f0dfc4] bg-[#fff9ed] p-4 text-sm leading-6 text-[#715c36]"><strong>FTP caveat:</strong> TCP port 21 is commonly used for FTP control; port 20 is associated with active-mode data. Passive FTP negotiates data ports, so these two destination-port entries do not reliably block every FTP mode. Use an application-aware firewall or suitable inspection when complete FTP control is required.</div>
						</section>

						<section id="wildcard-masks" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Wildcard masks</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">ACL wildcard masks tell IOS which address bits to compare. A <strong>0 bit means “check this bit”</strong>; a <strong>1 bit means “ignore this bit.”</strong> The wildcard is the inverse of the subnet mask for a normal contiguous network.</p>
							<TutorialDiagramFrame caption="A wildcard of 0.0.15.255 matches 172.23.16.0–172.23.31.255, the 172.23.16.0/20 network.">
								<WildcardMaskDiagram />
							</TutorialDiagramFrame>
							<CodeBlock label="Wildcard and port examples">{`! Match the 172.23.16.0/20 network
access-list 1 permit 172.23.16.0 0.0.15.255

! Match 192.23.130.128/29 (addresses .128 through .135)
access-list 101 permit ip 192.23.130.128 0.0.0.7 any

! Deny TCP destination port 30, then explicitly permit other IPv4 traffic
access-list 102 deny tcp any any eq 30
access-list 102 permit ip any any

! Match one host; "host 187.100.1.6" is shorthand for wildcard 0.0.0.0
access-list 103 permit ip host 187.100.1.6 any`}</CodeBlock>
							<p className="mt-4 leading-7 text-[#3d4d61]">For example, subnet mask <code>255.255.240.0</code> becomes wildcard <code>0.0.15.255</code>: subtract each subnet-mask octet from 255. The third octet’s wildcard value 15 ignores its four low-order bits, allowing values 16 through 31.</p>
						</section>

						<section id="named-acl" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Named ACLs and editing entries</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Named ACLs make the policy purpose easier to recognize. Use <code>ip access-list standard NAME</code> or <code>ip access-list extended NAME</code>, then enter the permit and deny statements in configuration mode.</p>
							<CodeBlock>{`Router(config)# ip access-list extended TELNET-TO-SERVER
Router(config-ext-nacl)# permit tcp host 10.0.0.1 host 187.100.1.6 eq 23
Router(config)# interface FastEthernet0/0
Router(config-if)# ip access-group TELNET-TO-SERVER in`}</CodeBlock>
							<p className="mt-3 leading-7 text-[#3d4d61]">This permits the specified Telnet flow into the router from Fa0/0. Because there is no later permit, all other unmatched IPv4 traffic on that direction is denied. Telnet is unencrypted; use SSH for real device management.</p>
							<CodeBlock label="Named standard ACL · sequence-number example">{`R1(config)# ip access-list standard nat_traffic
R1(config-std-nacl)# 10 permit 10.1.0.0 0.0.255.255
R1(config-std-nacl)# 20 permit 10.2.0.0 0.0.255.255
R1(config-std-nacl)# 30 permit 10.3.0.0 0.0.255.255
R1(config-std-nacl)# no 20`}</CodeBlock>
							<p className="mt-3 text-sm leading-6 text-[#71819b]">Named ACLs support descriptive names and sequence-numbered entries. Some IOS versions also allow a named extended ACL entry to match several non-contiguous ports; verify the syntax on the target release. IOS versions differ in editing features for numbered ACLs and VTY access, and some older VTY workflows require a numbered standard ACL.</p>
						</section>

						<section id="apply-acl" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Apply an ACL: interface and direction</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Use <code>ip access-group</code> on an IPv4 interface. Inbound applies as packets enter the router on that interface; outbound applies as packets leave it. Select the direction based on where the traffic enters and where you want to filter it.</p>
							<CodeBlock label="Apply an IPv4 ACL">{`Router(config)# interface FastEthernet0/0
Router(config-if)# ip access-group <acl-name-or-number> in

! Remove it from the interface when needed:
Router(config-if)# no ip access-group <acl-name-or-number> in`}</CodeBlock>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<h3 className="font-bold text-[#315d8c]">How many ACLs?</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">For a given protocol on an interface, one ACL can be applied inbound and one outbound. You cannot attach two separate IPv4 ACLs to the same interface in the same direction.</p>
								</div>
								<div className="rounded-2xl border border-[#e1d8ec] bg-[#faf7fd] p-5">
									<h3 className="font-bold text-[#60467f]">Subinterfaces</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">An ACL on a physical interface does not automatically filter traffic on its subinterfaces. Apply the required ACL to each relevant logical interface.</p>
								</div>
							</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">VTY access uses <code>access-class</code> under the line configuration (not <code>ip access-group</code>), for example:</p>
							<CodeBlock label="Restrict VTY management sources">{`Router(config)# access-list 23 permit 10.10.10.0 0.0.0.255
Router(config)# line vty 0 15
Router(config-line)# access-class 23 in
Router(config-line)# transport input ssh`}</CodeBlock>
							<p className="text-sm leading-6 text-[#71819b]">Named ACL support for VTY access varies by IOS release. An access-class is a management-plane restriction and should be paired with SSH and strong authentication.</p>
						</section>

						<section id="acl-placement" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Where should you place the ACL?</h2>
							<div className="mt-4 grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#e1d8ec] bg-[#faf7fd] p-5">
									<h3 className="font-bold text-[#60467f]">Standard ACL → near destination</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">It filters by source only. Placing it too close to the source could block that source from reaching other destinations that should remain allowed.</p>
								</div>
								<div className="rounded-2xl border border-[#cce1ee] bg-[#f2f9fc] p-5">
									<h3 className="font-bold text-[#23617b]">Extended ACL → near source</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">It can specify source, destination, protocol, and ports, so unwanted traffic can usually be dropped before crossing more of the network.</p>
								</div>
							</div>
							<p className="mt-4 rounded-xl border border-[#e4d8b8] bg-[#fff9e9] p-4 text-sm leading-6 text-[#705b31]"><strong>Design rule, not a substitute for analysis:</strong> real placement depends on routing paths, interface direction, other policies, and the intended scope. Verify both permitted and denied paths after applying an ACL.</p>
						</section>

						<section id="acl-ranges" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Traditional numbered ACL ranges</h2>
							<div className="mt-4 overflow-x-auto rounded-2xl border border-[#d8e0e8]">
								<table className="w-full min-w-[450px] border-collapse text-left text-sm">
									<thead className="bg-[#eef4fb] text-[#243d5c]"><tr><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">ACL type</th><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Traditional number ranges</th><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">What it matches</th></tr></thead>
									<tbody>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3 font-semibold">Standard IPv4</td><td className="border-b border-[#e5ebf0] px-4 py-3 font-mono text-[#315d8c]">1–99, 1300–1999</td><td className="border-b border-[#e5ebf0] px-4 py-3">Source address</td></tr>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="px-4 py-3 font-semibold">Extended IPv4</td><td className="px-4 py-3 font-mono text-[#315d8c]">100–199, 2000–2699</td><td className="px-4 py-3">Source, destination, protocol, and ports</td></tr>
									</tbody>
								</table>
							</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">An ACL filters traffic according to its ordered rules; it is not a stateful firewall. Test the effective policy with <code>show access-lists</code> and <code>show ip interface</code>, and verify that the intended ACL is attached in the correct direction.</p>
						</section>

						<div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1e8f3] pt-6">
							<Link to={hubPath} className="inline-flex items-center gap-2 rounded-xl border border-[#c9dfe2] px-4 py-3 text-sm font-bold text-[#005b6b] transition hover:bg-[#f0f8f8]"><BookOpen size={16} /> Back to Knowledge Hub</Link>
							<Link to="/modules/programs/ccnp/enterprise/knowledge-hub/snmp-tutorial" className="inline-flex items-center gap-2 rounded-xl bg-[#005b6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#004653]">Next: SNMP <ArrowRight size={16} /></Link>
						</div>
					</article>
					<CCNPEncorTutorialSidebar activeNumber="5.1" />
				</div>
			</div>
		</main>
	);
}
