import { ArrowRight, BookOpen, Clock, Folder } from "lucide-react";
import { Link } from "react-router-dom";
import { TutorialDiagramFrame } from "../../../CCNA/ccnaTutorialDiagramFrame";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";

function NetflowPipelineDiagram() {
	return (
		<svg viewBox="0 0 1080 500" role="img" aria-labelledby="netflow-pipeline-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="netflow-pipeline-title">Flexible NetFlow traffic flow from monitored interface to analysis dashboard</title>
			<defs>
				<linearGradient id="netflow-pipeline-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#087e8b" />
					<stop offset="100%" stopColor="#075466" />
				</linearGradient>
				<marker id="netflow-pipeline-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#16889a" />
				</marker>
				<marker id="netflow-export-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#e28a33" />
				</marker>
			</defs>
			<rect x="8" y="8" width="1064" height="484" rx="26" fill="#fff" stroke="#c9dfe2" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h1012a24 24 0 0 1 24 24v68H10z" fill="url(#netflow-pipeline-header)" />
			<text x="42" y="57" fill="#fff" fontSize="26" fontWeight="700">Flexible NetFlow · from packets to insight</text>
			<text x="42" y="82" fill="#d8f1f1" fontSize="15">The router exports metadata records; the collector turns them into usable traffic views.</text>

			<text x="94" y="137" textAnchor="middle" fill="#477180" fontSize="13" fontWeight="700">OBSERVE</text>
			<text x="354" y="137" textAnchor="middle" fill="#477180" fontSize="13" fontWeight="700">BUILD A FLOW</text>
			<text x="644" y="137" textAnchor="middle" fill="#477180" fontSize="13" fontWeight="700">EXPORT RECORDS</text>
			<text x="934" y="137" textAnchor="middle" fill="#477180" fontSize="13" fontWeight="700">ANALYZE</text>

			<rect x="34" y="163" width="140" height="188" rx="19" fill="#f1f8fb" stroke="#c5dfe6" strokeWidth="2" />
			<circle cx="104" cy="218" r="31" fill="#d9eef2" />
			<path d="M78 219h52m-42-9 10 9-10 9m32-9-10-9m10 9-10 9" fill="none" stroke="#087e8b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
			<text x="104" y="275" textAnchor="middle" fill="#172642" fontSize="17" fontWeight="700">IP traffic</text>
			<text x="104" y="299" textAnchor="middle" fill="#526584" fontSize="13">packets enter</text>
			<text x="104" y="319" textAnchor="middle" fill="#526584" fontSize="13">or leave a link</text>

			<line x1="180" y1="257" x2="222" y2="257" stroke="#16889a" strokeWidth="4" markerEnd="url(#netflow-pipeline-arrow)" />
			<text x="201" y="241" textAnchor="middle" fill="#477180" fontSize="11">interface</text>

			<rect x="228" y="163" width="252" height="188" rx="19" fill="#f3f8ff" stroke="#bfd3ef" strokeWidth="2" />
			<rect x="247" y="184" width="214" height="39" rx="12" fill="#e2efff" />
			<text x="354" y="209" textAnchor="middle" fill="#1e5385" fontSize="15" fontWeight="700">FLOW MONITOR</text>
			<rect x="247" y="235" width="98" height="91" rx="13" fill="#fff" stroke="#d3e2f4" />
			<rect x="363" y="235" width="98" height="91" rx="13" fill="#fff" stroke="#d3e2f4" />
			<text x="296" y="260" textAnchor="middle" fill="#172642" fontSize="13" fontWeight="700">Record</text>
			<text x="296" y="282" textAnchor="middle" fill="#526584" fontSize="11">match keys</text>
			<text x="296" y="301" textAnchor="middle" fill="#526584" fontSize="11">+ collect data</text>
			<text x="412" y="260" textAnchor="middle" fill="#172642" fontSize="13" fontWeight="700">Cache</text>
			<text x="412" y="282" textAnchor="middle" fill="#526584" fontSize="11">active flows</text>
			<text x="412" y="301" textAnchor="middle" fill="#526584" fontSize="11">+ counters</text>
			<line x1="346" y1="280" x2="360" y2="280" stroke="#16889a" strokeWidth="3" markerEnd="url(#netflow-pipeline-arrow)" />

			<line x1="486" y1="257" x2="524" y2="257" stroke="#16889a" strokeWidth="4" markerEnd="url(#netflow-pipeline-arrow)" />

			<rect x="530" y="163" width="228" height="188" rx="19" fill="#fff8ef" stroke="#f0d4b0" strokeWidth="2" />
			<rect x="552" y="185" width="184" height="39" rx="12" fill="#ffead2" />
			<text x="644" y="210" textAnchor="middle" fill="#8a5318" fontSize="15" fontWeight="700">FLOW EXPORTER</text>
			<path d="M580 261h126m-18-15 18 15-18 15" fill="none" stroke="#df8731" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
			<text x="644" y="301" textAnchor="middle" fill="#526584" fontSize="13">template + flow data</text>
			<text x="644" y="322" textAnchor="middle" fill="#526584" fontSize="13">sent to collector</text>

			<line x1="763" y1="257" x2="801" y2="257" stroke="#e28a33" strokeWidth="4" strokeDasharray="8 7" markerEnd="url(#netflow-export-arrow)" />
			<text x="782" y="231" textAnchor="middle" fill="#9b642a" fontSize="11">UDP export</text>

			<rect x="808" y="163" width="238" height="188" rx="19" fill="#f2faf6" stroke="#bfe1cf" strokeWidth="2" />
			<circle cx="927" cy="215" r="27" fill="#d8f0e2" />
			<ellipse cx="927" cy="207" rx="15" ry="6" fill="none" stroke="#248357" strokeWidth="2.5" />
			<path d="M912 207v17c0 3 7 6 15 6s15-3 15-6v-17m-30 8c0 3 7 6 15 6s15-3 15-6" fill="none" stroke="#248357" strokeWidth="2.5" />
			<text x="927" y="273" textAnchor="middle" fill="#172642" fontSize="17" fontWeight="700">Collector</text>
			<text x="927" y="297" textAnchor="middle" fill="#526584" fontSize="13">receives &amp; decodes</text>
			<text x="927" y="317" textAnchor="middle" fill="#526584" fontSize="13">exported records</text>

			<rect x="86" y="382" width="908" height="73" rx="17" fill="#f5f8fc" stroke="#e1e8f1" />
			<circle cx="125" cy="418" r="18" fill="#e2efff" />
			<path d="M116 423v-11m9 11v-18m9 18v-7" stroke="#2872a7" strokeWidth="4" strokeLinecap="round" />
			<text x="160" y="412" fill="#172642" fontSize="15" fontWeight="700">Reporting / analysis</text>
			<text x="160" y="434" fill="#526584" fontSize="13">Top talkers · applications · interfaces · traffic trends · capacity planning</text>
			<path d="M927 353v17H126v-11" fill="none" stroke="#8ab7c0" strokeWidth="2.5" strokeDasharray="6 6" markerEnd="url(#netflow-pipeline-arrow)" />
			<text x="539" y="377" textAnchor="middle" fill="#477180" fontSize="12">dashboards and reports</text>
			<text x="540" y="475" textAnchor="middle" fill="#71819b" fontSize="12">Flow records describe traffic metadata; they are not copies of the original packet payload.</text>
		</svg>
	);
}

function NetflowRecordDiagram() {
	const keyFields = [
		{ label: "Source IPv4 address", value: "10.10.10.25", color: "#dceeff" },
		{ label: "Destination IPv4 address", value: "198.51.100.40", color: "#e1f6e8" },
		{ label: "Source transport port", value: "51514", color: "#fff1d7" },
		{ label: "Destination transport port", value: "443", color: "#f4e8ff" },
		{ label: "IP protocol", value: "TCP (6)", color: "#ffe8e5" },
	];
	return (
		<svg viewBox="0 0 1000 536" role="img" aria-labelledby="netflow-record-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="netflow-record-title">Flexible NetFlow record keys and collected counters form a unidirectional flow record</title>
			<defs>
				<linearGradient id="netflow-record-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#087e8b" />
					<stop offset="100%" stopColor="#075466" />
				</linearGradient>
			</defs>
			<rect x="8" y="8" width="984" height="520" rx="24" fill="#fff" stroke="#c9dfe2" strokeWidth="3" />
			<path d="M10 32a22 22 0 0 1 22-22h936a22 22 0 0 1 22 22v66H10z" fill="url(#netflow-record-header)" />
			<text x="40" y="55" fill="#fff" fontSize="25" fontWeight="700">A flow record: identity + measurements</text>
			<text x="40" y="80" fill="#d8f1f1" fontSize="14">The configured match fields define which packets belong to the same unidirectional flow.</text>
			<text x="58" y="133" fill="#28536a" fontSize="14" fontWeight="700">MATCH · FLOW KEY</text>
			<text x="944" y="133" textAnchor="end" fill="#28536a" fontSize="14" fontWeight="700">ILLUSTRATIVE VALUES</text>
			{keyFields.map((field, index) => {
				const y = 148 + index * 49;
				return (
					<g key={field.label}>
						<rect x="45" y={y} width="910" height="39" rx="12" fill="#f8fafc" stroke="#e1e8f0" />
						<rect x="47" y={y + 2} width="8" height="35" rx="4" fill={field.color} />
						<text x="73" y={y + 25} fill="#172642" fontSize="15" fontWeight="600">{field.label}</text>
						<text x="927" y={y + 25} textAnchor="end" fill="#285b77" fontSize="14" fontFamily="Consolas, monospace">{field.value}</text>
					</g>
				);
			})}
			<path d="M78 405h844" stroke="#bdd5d9" strokeWidth="2" strokeDasharray="6 6" />
			<text x="58" y="436" fill="#28536a" fontSize="14" fontWeight="700">COLLECT · COUNTERS / METADATA</text>
			{[
				{ x: 48, title: "Bytes", value: "1,284,120" },
				{ x: 277, title: "Packets", value: "842" },
				{ x: 506, title: "First / last seen", value: "timestamps" },
				{ x: 735, title: "TCP flags", value: "where supported" },
			].map((item) => (
				<g key={item.title}>
					<rect x={item.x} y="451" width="215" height="55" rx="13" fill="#edf8f7" stroke="#c4e3df" />
					<text x={item.x + 14} y="474" fill="#176c68" fontSize="12" fontWeight="700">{item.title}</text>
					<text x={item.x + 14} y="493" fill="#3d4d61" fontSize="12">{item.value}</text>
				</g>
			))}
		</svg>
	);
}

function CodeBlock({ children, label = "Cisco IOS XE · example configuration" }) {
	return (
		<div className="my-5 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#0d1728] shadow-[0_12px_28px_rgba(13,23,40,0.12)]">
			<div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#15243a] px-4 py-3">
				<span className="text-sm font-bold text-[#dff4f2]">{label}</span>
				<span className="rounded-full bg-[#1e786e]/30 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#9de6d7]">Illustrative</span>
			</div>
			<pre className="overflow-x-auto p-4 text-xs leading-6 text-[#d5e7f2] sm:p-5 sm:text-sm"><code>{children}</code></pre>
		</div>
	);
}

export default function CCNPEncorNetflowArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">4.3 NetFlow Tutorial</span>
				</nav>
				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#e8f3f4] px-4 py-2 text-sm font-semibold text-[#005b6b]"><Folder size={15} /> CCNP ENCOR · 4.3 Network Assurance</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">NetFlow tutorial</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 10 min read · CCNP ENCOR 4.3 · Network Assurance</p>

						<div className="mt-8 rounded-2xl border border-[#c9e2e8] bg-[#f0f8fa] p-5 leading-7 text-[#3d4d61]">
							<p><strong className="text-[#172642]">NetFlow</strong> summarizes traffic conversations observed by a router or switch. It helps answer who is communicating, with whom, using which protocol and ports, how much traffic was exchanged, and when it occurred. Flexible NetFlow lets you define the fields to match and collect for the visibility you need.</p>
							<p className="mt-3 text-sm leading-6">A flow record is metadata, not a packet capture: NetFlow does not normally retain application payloads or reconstruct every packet.</p>
						</div>

						<section id="netflow-path" className="mt-10 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">From an interface to a traffic report</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">An interface-level monitor observes packets in a selected direction. It groups packets using the configured record keys, updates flow-cache counters, and passes expired or periodically exported records to a collector. The collector decodes the export and presents the data in reports or dashboards.</p>
							<TutorialDiagramFrame caption="The exporter sends flow metadata to a collector; a reporting tool turns the collected records into traffic views.">
								<NetflowPipelineDiagram />
							</TutorialDiagramFrame>
							<div className="grid gap-4 sm:grid-cols-3">
								<div className="rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<h3 className="font-bold text-[#172642]">Flow monitor</h3>
									<p className="mt-2 text-sm leading-6">Applies a flow record to observed traffic and maintains the flow cache. Optional cache settings affect when records are exported.</p>
								</div>
								<div className="rounded-2xl border border-[#f0ddc5] bg-[#fff9f1] p-5">
									<h3 className="font-bold text-[#172642]">Flow exporter</h3>
									<p className="mt-2 text-sm leading-6">Defines the collector destination, source interface, transport, and export format supported by the device.</p>
								</div>
								<div className="rounded-2xl border border-[#cce5d5] bg-[#f3fbf6] p-5">
									<h3 className="font-bold text-[#172642]">Flow collector</h3>
									<p className="mt-2 text-sm leading-6">Receives and decodes exported records. It is often a separate server or network-monitoring platform.</p>
								</div>
							</div>
						</section>

						<section id="flow-record" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">What defines a flow?</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">A flow is a set of packets that share the selected match fields. A common IPv4 five-tuple uses source and destination IP addresses, source and destination transport ports, and the IP protocol. Add or remove keys to change how traffic is grouped. Since each direction is generally a separate flow, the return path can have its own record.</p>
							<TutorialDiagramFrame caption="Example only: a record matches the five-tuple, then collects counters and other metadata. Actual fields depend on the configured record and platform.">
								<NetflowRecordDiagram />
							</TutorialDiagramFrame>
							<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-[#3d4d61]">
								<li><strong>Match fields</strong> form the flow key, such as addresses, protocol, transport ports, or an input interface.</li>
								<li><strong>Collect fields</strong> add measurements or context, such as byte and packet counters, timestamps, or TCP flags where available.</li>
								<li>Sampling can reduce the processing and export load, but measurements become estimates and may miss short or low-volume conversations.</li>
							</ul>
						</section>

						<section id="netflow-formats" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">NetFlow versions at a glance</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The export format determines how records are encoded for the collector. Keep the device configuration, export version, and collector support aligned.</p>
							<div className="mt-5 grid gap-4 md:grid-cols-3">
								<div className="rounded-2xl border border-[#dbe5f5] bg-white p-5 shadow-sm">
									<span className="rounded-full bg-[#e8f3f4] px-3 py-1 text-xs font-bold text-[#005b6b]">VERSION 5</span>
									<h3 className="mt-3 font-bold text-[#172642]">Fixed format</h3>
									<p className="mt-2 text-sm leading-6">Classic fixed-layout export, primarily for IPv4 flows. It is common in older examples and does not provide v9-style templates.</p>
								</div>
								<div className="rounded-2xl border border-[#bfdde2] bg-[#f4fafb] p-5 shadow-sm">
									<span className="rounded-full bg-[#d9eef2] px-3 py-1 text-xs font-bold text-[#075b68]">VERSION 9</span>
									<h3 className="mt-3 font-bold text-[#172642]">Template-based</h3>
									<p className="mt-2 text-sm leading-6">Flexible template-based export supports extensible record layouts. Available fields depend on the exporter, record, and collector.</p>
								</div>
								<div className="rounded-2xl border border-[#dbe5f5] bg-white p-5 shadow-sm">
									<span className="rounded-full bg-[#f0eaff] px-3 py-1 text-xs font-bold text-[#67469b]">IPFIX / 10</span>
									<h3 className="mt-3 font-bold text-[#172642]">IETF standard</h3>
									<p className="mt-2 text-sm leading-6">IPFIX is the IETF-standardized flow information export protocol, based on the NetFlow v9 template approach.</p>
								</div>
							</div>
							<p className="mt-4 rounded-xl border border-[#e5dcae] bg-[#fffbe8] p-4 text-sm leading-6 text-[#665728]"><strong>Important:</strong> NetFlow v5, v9, and IPFIX are export formats; Flexible NetFlow is Cisco's configurable flow-monitoring framework. Features and valid commands vary by IOS/IOS XE release, hardware, and collector.</p>
						</section>

						<section id="configure-flexible-netflow" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Configure Flexible NetFlow</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The usual configuration sequence is <strong>record → exporter → monitor → interface</strong>. This example defines an IPv4 five-tuple, exports NetFlow v9 to a documentation-only collector address, and applies the monitor to inbound traffic on one interface.</p>
							<CodeBlock>{`flow record ENCOR-IPV4-RECORD
 match ipv4 source address
 match ipv4 destination address
 match ip protocol
 match transport source-port
 match transport destination-port
 collect counter bytes long
 collect counter packets long
!
flow exporter ENCOR-COLLECTOR
 destination 192.0.2.50
 source Loopback0
 transport udp 2055
 export-protocol netflow-v9
!
flow monitor ENCOR-IPV4-MONITOR
 record ENCOR-IPV4-RECORD
 exporter ENCOR-COLLECTOR
 cache timeout active 60
!
interface GigabitEthernet1
 ip flow monitor ENCOR-IPV4-MONITOR input`}</CodeBlock>
							<div className="grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#cce5d5] bg-[#f3fbf6] p-5">
									<h3 className="font-bold text-[#17623d]">Before applying</h3>
									<ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#526584]">
										<li>Confirm that the target platform and software support the chosen record fields and export protocol.</li>
										<li>Replace the example collector address and interface with values from your lab design.</li>
										<li>Ensure the collector is reachable and that routing, ACLs, and firewalls permit the configured export traffic.</li>
									</ul>
								</div>
								<div className="rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<h3 className="font-bold text-[#172642]">Direction matters</h3>
									<p className="mt-3 text-sm leading-6 text-[#526584]"><code>input</code> observes packets as they enter the interface; <code>output</code> observes packets as they leave. Apply both only when the monitoring requirement calls for both directions and the platform supports it—otherwise the same traffic may be counted twice in your analysis.</p>
								</div>
							</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">The active timeout periodically exports long-lived flow updates; it is not a guarantee that every flow will be sent at exactly that interval. Idle-flow expiration and other cache behaviors depend on platform defaults and configuration. Configure a sampler only when the expected reduction in load is worth the loss of measurement precision.</p>
						</section>

						<section id="verify-netflow" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Verify and troubleshoot</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Check the local monitor and exporter first, then confirm that packets can reach the collector and that it recognizes the selected export format.</p>
							<CodeBlock label="Useful IOS / IOS XE checks">{`show running-config | section flow
show flow interface
show flow monitor ENCOR-IPV4-MONITOR cache
show flow exporter ENCOR-COLLECTOR
show flow monitor ENCOR-IPV4-MONITOR statistics

! Classic NetFlow commands (availability varies by platform)
show ip cache flow
show ip flow export`}</CodeBlock>
							<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d8e0e8]">
								<table className="w-full min-w-[560px] border-collapse text-left text-sm">
									<thead className="bg-[#eef5f6] text-[#172642]"><tr><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Symptom</th><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">What to check</th></tr></thead>
									<tbody>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3 font-semibold">No cache entries</td><td className="border-b border-[#e5ebf0] px-4 py-3">Traffic on the monitored interface/direction, monitor attachment, record fields, and feature support.</td></tr>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3 font-semibold">Records not arriving</td><td className="border-b border-[#e5ebf0] px-4 py-3">Exporter destination, source-interface address, routing, UDP reachability, and collector listener.</td></tr>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3 font-semibold">Collector shows unknown data</td><td className="border-b border-[#e5ebf0] px-4 py-3">Export protocol/version, template reception, record definition, and collector compatibility.</td></tr>
									</tbody>
								</table>
							</div>
							<p className="mt-4 rounded-xl border border-[#e5dcae] bg-[#fffbe8] p-4 text-sm leading-6 text-[#665728]"><strong>Remember:</strong> NetFlow records are commonly exported over UDP, so export datagrams can be lost. NetFlow is excellent for traffic visibility and trends, but it does not replace packet capture when packet-level detail is required.</p>
						</section>

						<div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1e8f3] pt-6">
							<Link to="/modules/programs/ccnp/enterprise/knowledge-hub/restconf-tutorial" className="inline-flex items-center gap-2 rounded-xl border border-[#c9dfe2] px-4 py-3 text-sm font-bold text-[#005b6b] transition hover:bg-[#f0f8f8]"><BookOpen size={16} /> Previous: RESTCONF</Link>
							<Link to={hubPath} className="inline-flex items-center gap-2 rounded-xl bg-[#005b6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#004653]">Back to Knowledge Hub <ArrowRight size={16} /></Link>
						</div>
					</article>
					<CCNPEncorTutorialSidebar activeNumber="4.3" />
				</div>
			</div>
		</main>
	);
}
