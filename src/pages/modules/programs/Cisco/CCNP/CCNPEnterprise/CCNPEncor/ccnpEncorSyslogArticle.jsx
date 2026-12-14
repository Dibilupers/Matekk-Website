import { ArrowRight, BookOpen, Clock, Folder } from "lucide-react";
import { Link } from "react-router-dom";
import { TutorialDiagramFrame } from "../../../CCNA/ccnaTutorialDiagramFrame";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";

const severityLevels = [
	{ level: 0, keyword: "emergencies", description: "System is unusable", color: "#b42331", tint: "#fff0f1" },
	{ level: 1, keyword: "alerts", description: "Immediate action is needed", color: "#d34032", tint: "#fff2ed" },
	{ level: 2, keyword: "critical", description: "Critical conditions exist", color: "#dc652d", tint: "#fff5e9" },
	{ level: 3, keyword: "errors", description: "Error conditions exist", color: "#bd7a20", tint: "#fff8e8" },
	{ level: 4, keyword: "warnings", description: "Warning conditions exist", color: "#a48a1e", tint: "#fffbe8" },
	{ level: 5, keyword: "notification", description: "Normal, but significant, conditions exist", color: "#32835b", tint: "#effaf3" },
	{ level: 6, keyword: "informational", description: "Informational messages", color: "#2777a4", tint: "#eef8ff" },
	{ level: 7, keyword: "debugging", description: "Debugging messages", color: "#6754a0", tint: "#f5f1ff" },
];

const facilities = [
	["Auth", "Authorization system"],
	["Cron", "Cron/at facility"],
	["Daemon", "System daemons"],
	["Kern", "Kernel"],
	["local0 to local7", "Local use"],
	["Lpr", "Line printer system"],
	["Mail", "Mail system"],
	["News", "USENET news"],
	["sys9 to sys14", "System use"],
	["Syslog", "Syslog itself"],
	["User", "User process"],
	["UUCP", "Unix-to-Unix copy system"],
];

function SyslogDestinationsDiagram() {
	return (
		<svg viewBox="0 0 1080 570" role="img" aria-labelledby="syslog-destinations-title" className="mx-auto h-auto w-full min-w-[760px] max-w-5xl">
			<title id="syslog-destinations-title">Router and switch log events sent to local destinations and a remote syslog server</title>
			<defs>
				<linearGradient id="syslog-destinations-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#154b78" />
					<stop offset="100%" stopColor="#11264c" />
				</linearGradient>
				<linearGradient id="syslog-server-card" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#e9f8f6" />
					<stop offset="100%" stopColor="#d7f0ed" />
				</linearGradient>
				<marker id="syslog-destination-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#e08a35" />
				</marker>
				<filter id="syslog-destination-shadow" x="-20%" y="-20%" width="140%" height="150%">
					<feDropShadow dx="0" dy="7" stdDeviation="9" floodColor="#14294c" floodOpacity=".13" />
				</filter>
			</defs>
			<rect x="8" y="8" width="1064" height="554" rx="28" fill="#f7faff" stroke="#d3e0ee" strokeWidth="3" />
			<path d="M10 36a26 26 0 0 1 26-26h1008a26 26 0 0 1 26 26v77H10z" fill="url(#syslog-destinations-header)" />
			<text x="44" y="58" fill="#fff" fontSize="27" fontWeight="700">One device · multiple log destinations</text>
			<text x="44" y="85" fill="#d5e5f7" fontSize="15">Choose local retention for immediate access and a central server for network-wide visibility.</text>

			<rect x="42" y="153" width="266" height="208" rx="22" fill="#fff" stroke="#cddcec" strokeWidth="2" filter="url(#syslog-destination-shadow)" />
			<text x="175" y="181" textAnchor="middle" fill="#304d71" fontSize="13" fontWeight="700">NETWORK DEVICE</text>
			<circle cx="175" cy="247" r="44" fill="#e9f2fd" />
			<ellipse cx="175" cy="231" rx="26" ry="10" fill="#4a8cc7" />
			<path d="M149 231v31c0 8 12 14 26 14s26-6 26-14v-31m-52 15c0 8 12 14 26 14s26-6 26-14" fill="#347bb8" stroke="#286497" strokeWidth="2" />
			<path d="M160 238h30m-25 8h20m-20 8h20" stroke="#e1f3ff" strokeWidth="2.5" strokeLinecap="round" />
			<text x="175" y="318" textAnchor="middle" fill="#203c60" fontSize="16" fontWeight="700">Router / Switch</text>
			<text x="175" y="339" textAnchor="middle" fill="#6a7d96" fontSize="12">generates system messages</text>

			<rect x="357" y="153" width="266" height="208" rx="22" fill="#fff" stroke="#d4ddeb" strokeWidth="2" filter="url(#syslog-destination-shadow)" />
			<rect x="379" y="177" width="222" height="36" rx="12" fill="#edf2f8" />
			<text x="490" y="201" textAnchor="middle" fill="#394f6c" fontSize="13" fontWeight="700">LOGGING PROCESS</text>
			<rect x="385" y="236" width="210" height="37" rx="10" fill="#f2f7fc" stroke="#e0e8f1" />
			<circle cx="405" cy="254" r="7" fill="#3285a0" />
			<text x="422" y="259" fill="#405771" fontSize="12">formats and timestamps events</text>
			<rect x="385" y="282" width="210" height="37" rx="10" fill="#fff6e9" stroke="#f1e0c3" />
			<circle cx="405" cy="300" r="7" fill="#d68c37" />
			<text x="422" y="305" fill="#695536" fontSize="12">applies severity threshold</text>
			<text x="490" y="342" textAnchor="middle" fill="#74849a" fontSize="11">Each destination can have its own settings.</text>

			<path d="M309 255h40" fill="none" stroke="#6884a5" strokeWidth="4" markerEnd="url(#syslog-destination-arrow)" />
			<path d="M624 254h95" fill="none" stroke="#e08a35" strokeWidth="4" markerEnd="url(#syslog-destination-arrow)" />
			<rect x="634" y="220" width="76" height="28" rx="14" fill="#fff6e8" stroke="#efd8b5" />
			<text x="672" y="239" textAnchor="middle" fill="#946126" fontSize="11" fontWeight="700">UDP 514</text>

			<rect x="728" y="153" width="310" height="208" rx="22" fill="url(#syslog-server-card)" stroke="#add8d3" strokeWidth="2" filter="url(#syslog-destination-shadow)" />
			<rect x="752" y="177" width="262" height="36" rx="12" fill="#cdebe7" />
			<text x="883" y="201" textAnchor="middle" fill="#216a67" fontSize="13" fontWeight="700">CENTRAL SYSLOG SERVER</text>
			<rect x="773" y="234" width="84" height="86" rx="10" fill="#fff" stroke="#b9d8d5" strokeWidth="2" />
			<rect x="785" y="247" width="60" height="12" rx="3" fill="#b9d7e8" />
			<rect x="785" y="266" width="60" height="12" rx="3" fill="#d8c8ed" />
			<rect x="785" y="285" width="60" height="12" rx="3" fill="#f1d5a9" />
			<circle cx="793" cy="253" r="2" fill="#fff" /><circle cx="793" cy="272" r="2" fill="#fff" /><circle cx="793" cy="291" r="2" fill="#fff" />
			<text x="887" y="249" fill="#285a5a" fontSize="14" fontWeight="700">Collect · search</text>
			<text x="887" y="272" fill="#567776" fontSize="12">correlate · alert</text>
			<text x="887" y="296" fill="#567776" fontSize="12">retain across devices</text>
			<text x="883" y="340" textAnchor="middle" fill="#62817f" fontSize="11">Legacy IOS syslog commonly uses UDP port 514.</text>

			<text x="540" y="398" textAnchor="middle" fill="#4d6481" fontSize="13" fontWeight="700">LOCAL OUTPUTS · useful for console access and short-term troubleshooting</text>
			{[
				{ x: 42, label: "Internal buffer", cmd: "logging buffered", fill: "#eaf3ff", stroke: "#bfd4ed", color: "#315f90", glyph: "▤" },
				{ x: 251, label: "Console line", cmd: "logging console", fill: "#eef4fb", stroke: "#cbd8e8", color: "#455d7a", glyph: "▣" },
				{ x: 460, label: "VTY terminal", cmd: "terminal monitor", fill: "#f4effb", stroke: "#d9c9eb", color: "#68508a", glyph: "⌁" },
				{ x: 669, label: "Flash / file", cmd: "logging file ...", fill: "#fff5e8", stroke: "#eed8b7", color: "#96662a", glyph: "▥" },
				{ x: 878, label: "Remote server", cmd: "logging host ...", fill: "#e8f7f4", stroke: "#b9ded8", color: "#286b67", glyph: "⇢" },
			].map((item) => (
				<g key={item.label}>
					<rect x={item.x} y="418" width="186" height="104" rx="17" fill={item.fill} stroke={item.stroke} strokeWidth="2" />
					<circle cx={item.x + 30} cy="448" r="16" fill="#fff" />
					<text x={item.x + 30} y="454" textAnchor="middle" fill={item.color} fontSize="16" fontWeight="700">{item.glyph}</text>
					<text x={item.x + 53} y="452" fill="#283f5b" fontSize="12" fontWeight="700">{item.label}</text>
					<text x={item.x + 16} y="490" fill={item.color} fontSize="11" fontFamily="Consolas, monospace">{item.cmd}</text>
				</g>
			))}
			<text x="1020" y="547" textAnchor="end" fill="#75869d" fontSize="11">VTY output requires terminal monitor for the current session.</text>
		</svg>
	);
}

function SyslogAnatomyDiagram() {
	return (
		<svg viewBox="0 0 1040 530" role="img" aria-labelledby="syslog-anatomy-title" className="mx-auto h-auto w-full min-w-[760px] max-w-5xl">
			<title id="syslog-anatomy-title">Syslog message example broken down into sequence number, timestamp, facility, severity, mnemonic, and message</title>
			<defs>
				<linearGradient id="syslog-anatomy-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#5c3b8c" />
					<stop offset="100%" stopColor="#32265c" />
				</linearGradient>
			</defs>
			<rect x="8" y="8" width="1024" height="514" rx="25" fill="#fff" stroke="#ded5eb" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h972a24 24 0 0 1 24 24v68H10z" fill="url(#syslog-anatomy-header)" />
			<text x="42" y="57" fill="#fff" fontSize="25" fontWeight="700">Read the message · identify the event at a glance</text>
			<text x="42" y="81" fill="#e5dafa" fontSize="14">A Cisco IOS-style message combines an optional sequence number and timestamp with event details.</text>

			<rect x="40" y="128" width="960" height="116" rx="17" fill="#111a2b" />
			<circle cx="66" cy="153" r="5" fill="#f07979" /><circle cx="84" cy="153" r="5" fill="#e9bc62" /><circle cx="102" cy="153" r="5" fill="#62c98c" />
			<text x="64" y="184" fontSize="15" fontFamily="Consolas, monospace">
				<tspan fill="#84c9d5">39345: </tspan>
				<tspan fill="#a6c9ff">May 22 13:56:35.811: </tspan>
				<tspan fill="#77d6bd">%LINEPROTO-</tspan>
				<tspan fill="#f2bd66">5</tspan>
				<tspan fill="#d5a6ed">-UPDOWN:</tspan>
			</text>
			<text x="64" y="216" fill="#eef2f8" fontSize="14" fontFamily="Consolas, monospace">Line protocol on Interface Serial0/0/1, changed state to down</text>

			{[
				{ x: 40, y: 272, title: "SEQUENCE", token: "39345", detail: ["Present when service sequence-numbers", "is configured."], tone: "#eaf7fb", accent: "#31829a" },
				{ x: 365, y: 272, title: "TIMESTAMP", token: "May 22 13:56:35.811", detail: ["Date/time appears when service", "timestamps is configured."], tone: "#edf3ff", accent: "#4772b4" },
				{ x: 690, y: 272, title: "FACILITY", token: "LINEPROTO", detail: ["Identifies the system component", "that generated the event."], tone: "#eaf8f3", accent: "#35816b" },
				{ x: 40, y: 382, title: "SEVERITY", token: "5 · notification", detail: ["Numeric priority from 0 (most urgent)", "to 7 (least urgent)."], tone: "#fff6e8", accent: "#b67a23" },
				{ x: 365, y: 382, title: "MNEMONIC", token: "UPDOWN", detail: ["Short event code associated with", "the facility and severity."], tone: "#f6effb", accent: "#79559a" },
				{ x: 690, y: 382, title: "MESSAGE TEXT", token: "Interface state changed", detail: ["Human-readable description", "of what happened."], tone: "#f2f5f9", accent: "#596d86" },
			].map((part) => (
				<g key={part.title}>
					<rect x={part.x} y={part.y} width="310" height="92" rx="16" fill={part.tone} stroke="#e0e5ec" />
					<rect x={part.x + 15} y={part.y + 15} width="6" height="62" rx="3" fill={part.accent} />
					<text x={part.x + 35} y={part.y + 33} fill={part.accent} fontSize="11" fontWeight="700" letterSpacing="1">{part.title}</text>
					<text x={part.x + 35} y={part.y + 55} fill="#213750" fontSize="14" fontWeight="700" fontFamily={part.title === "MESSAGE TEXT" ? "Arial, sans-serif" : "Consolas, monospace"}>{part.token}</text>
					<text x={part.x + 35} y={part.y + 70} fill="#60728a" fontSize="10.5">
						{part.detail.map((line, index) => <tspan key={line} x={part.x + 35} dy={index === 0 ? 0 : 13}>{line}</tspan>)}
					</text>
				</g>
			))}
			<text x="1000" y="505" textAnchor="end" fill="#71819b" fontSize="11">Facility and severity are different fields: LINEPROTO is not severity 5.</text>
		</svg>
	);
}

function SyslogSeverityDiagram() {
	return (
		<svg viewBox="0 0 1000 550" role="img" aria-labelledby="syslog-severity-title" className="mx-auto h-auto w-full min-w-[760px] max-w-5xl">
			<title id="syslog-severity-title">Syslog severity levels zero through seven ordered from most urgent to least urgent</title>
			<defs>
				<linearGradient id="syslog-severity-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#a33b43" />
					<stop offset="100%" stopColor="#54305e" />
				</linearGradient>
				<marker id="syslog-priority-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#765398" />
				</marker>
			</defs>
			<rect x="8" y="8" width="984" height="534" rx="25" fill="#fff" stroke="#e3d8e6" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h932a24 24 0 0 1 24 24v68H10z" fill="url(#syslog-severity-header)" />
			<text x="42" y="57" fill="#fff" fontSize="25" fontWeight="700">Severity scale · lower number means higher urgency</text>
			<text x="42" y="81" fill="#f1dce7" fontSize="14">A configured threshold includes that level and all more urgent levels above it.</text>
			<text x="65" y="132" textAnchor="middle" fill="#8a5260" fontSize="10" fontWeight="700">MOST URGENT</text>
			<text x="65" y="510" textAnchor="middle" fill="#685a86" fontSize="10" fontWeight="700">LEAST URGENT</text>
			<path d="M65 148v341" stroke="#9e7caf" strokeWidth="3" markerEnd="url(#syslog-priority-arrow)" />
			{severityLevels.map((item, index) => {
				const y = 124 + index * 47;
				return (
					<g key={item.level}>
						<rect x="120" y={y} width="820" height="39" rx="12" fill={item.tint} stroke="#e6e5eb" />
						<rect x="122" y={y + 2} width="8" height="35" rx="4" fill={item.color} />
						<circle cx="158" cy={y + 19} r="14" fill={item.color} />
						<text x="158" y={y + 24} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">{item.level}</text>
						<text x="191" y={y + 25} fill="#243853" fontSize="14" fontWeight="700">{item.keyword}</text>
						<text x="442" y={y + 25} fill="#596d86" fontSize="13">{item.description}</text>
						{item.level <= 4 && <text x="916" y={y + 25} textAnchor="end" fill={item.color} fontSize="10" fontWeight="700">FILTER ≤ 4</text>}
					</g>
				);
			})}
			<rect x="612" y="501" width="328" height="25" rx="12" fill="#f5f1fa" />
			<text x="776" y="518" textAnchor="middle" fill="#66537f" fontSize="11">Example: logging trap 4 sends levels 0 through 4.</text>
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

export default function CCNPEncorSyslogArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">4.5 Syslog Tutorial</span>
				</nav>
				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#eaf1fa] px-4 py-2 text-sm font-semibold text-[#315d8c]"><Folder size={15} /> CCNP ENCOR · 4.5 Network Assurance</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">Syslog tutorial</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 9 min read · CCNP ENCOR 4.5 · Network Assurance</p>

						<div className="mt-8 rounded-2xl border border-[#cbdced] bg-gradient-to-br from-[#f3f8ff] to-[#f6f1fb] p-5 leading-7 text-[#3d4d61]">
							<p>Once network configuration is working, administrators still need to know when something changes or fails. <strong className="text-[#172642]">Syslog</strong> collects event messages from routers, switches, servers, and other systems so they can be reviewed and correlated in one place.</p>
							<p className="mt-3 text-sm leading-6">A central server improves visibility across devices. Local console, buffer, terminal, and file destinations remain useful for troubleshooting on the device itself.</p>
						</div>

						<section id="syslog-destinations" className="mt-10 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Places to store and display syslog messages</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Cisco IOS devices can display or store messages locally and forward them to a remote syslog server. The exact options and syntax depend on the platform and software release.</p>
							<TutorialDiagramFrame caption="The device logging process can send messages to local destinations and forward selected severities to a central syslog server.">
								<SyslogDestinationsDiagram />
							</TutorialDiagramFrame>
							<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d8e0e8]">
								<table className="w-full min-w-[590px] border-collapse text-left text-sm">
									<thead className="bg-[#eef4fb] text-[#243d5c]"><tr><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Place to store or display messages</th><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Command shown in this lesson</th></tr></thead>
									<tbody>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3">Internal buffer (inside a switch or router)</td><td className="border-b border-[#e5ebf0] px-4 py-3 font-mono text-[#315d8c]">logging buffered [size]</td></tr>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3">Syslog server</td><td className="border-b border-[#e5ebf0] px-4 py-3 font-mono text-[#315d8c]">logging host &lt;ip-address&gt;</td></tr>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3">Flash memory / persistent file</td><td className="border-b border-[#e5ebf0] px-4 py-3 font-mono text-[#315d8c]">logging file flash:filename</td></tr>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3">Nonconsole terminal (VTY session)</td><td className="border-b border-[#e5ebf0] px-4 py-3 font-mono text-[#315d8c]">terminal monitor</td></tr>
										<tr className="odd:bg-white even:bg-[#fafcfd]"><td className="px-4 py-3">Console line</td><td className="px-4 py-3 font-mono text-[#315d8c]">logging console</td></tr>
									</tbody>
								</table>
							</div>
							<p className="mt-4 rounded-xl border border-[#e4d8b8] bg-[#fff9e9] p-4 text-sm leading-6 text-[#705b31]"><strong>Transport note:</strong> Traditional IOS syslog forwarding commonly uses UDP port 514. Some platforms support other transports and ports. UDP does not acknowledge delivery, so use a reliable, protected management path and a collector that is monitored.</p>
							<p className="mt-4 leading-7 text-[#3d4d61]">Cisco routers and switches commonly display messages on the console. For a VTY session, use <code className="rounded bg-[#f0f4f9] px-1.5 py-0.5 text-[#315d8c]">terminal monitor</code> to display live logging in that terminal. A syslog server is especially useful for retaining and reviewing events from many devices.</p>
						</section>

						<section id="syslog-format" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Syslog message syntax</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">A Cisco IOS message commonly follows this pattern. The sequence number and timestamp appear when the corresponding global services are enabled.</p>
							<div className="mt-4 rounded-xl border border-[#d8e0e8] bg-[#f7f9fc] p-4 text-center font-mono text-sm font-bold text-[#253c5b] sm:text-base">seq no:timestamp%FACILITY-SEVERITY-MNEMONIC: message text</div>
							<TutorialDiagramFrame caption="Example event split into its sequence number, timestamp, facility, severity, mnemonic, and message text.">
								<SyslogAnatomyDiagram />
							</TutorialDiagramFrame>
							<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-[#3d4d61]">
								<li><strong>Sequence number:</strong> identifies message order when <code>service sequence-numbers</code> is configured.</li>
								<li><strong>Timestamp:</strong> date and time of the event; configure with <code>service timestamps log datetime</code>.</li>
								<li><strong>Facility:</strong> identifies the IOS process or component that generated the message, such as <code>LINEPROTO</code>.</li>
								<li><strong>Severity:</strong> numeric priority from 0 (most urgent) through 7 (least urgent).</li>
								<li><strong>Mnemonic:</strong> short event code; <strong>message text</strong> describes the reported event.</li>
							</ul>
							<div className="mt-5 rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
								<h3 className="font-bold text-[#172642]">Example message</h3>
								<pre className="mt-3 overflow-x-auto rounded-xl bg-[#111a2b] p-4 text-xs leading-6 text-[#e2ecf8] sm:text-sm"><code>39345: May 22 13:56:35.811: %LINEPROTO-5-UPDOWN: Line protocol on Interface Serial0/0/1, changed state to down</code></pre>
								<p className="mt-3 text-sm leading-6 text-[#526584]"><code>LINEPROTO</code> is the facility, <code>5</code> is the notification severity, and <code>UPDOWN</code> is the mnemonic. Facility and severity are different parts of the message.</p>
							</div>
						</section>

						<section id="syslog-severity" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Syslog severity levels</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Severity values range from 0 to 7. Level 0 is the most urgent and level 7 is the least urgent. When you select a threshold, that level and every more urgent level (lower number) are included.</p>
							<TutorialDiagramFrame caption="Level 0 is the highest priority; level 7 is the lowest priority. For a threshold of 4, messages at levels 0–4 are selected.">
								<SyslogSeverityDiagram />
							</TutorialDiagramFrame>
							<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d8e0e8]">
								<table className="w-full min-w-[560px] border-collapse text-left text-sm">
									<thead className="bg-[#f5f0f8] text-[#392a56]"><tr><th className="border-b border-[#e1d9e8] px-4 py-3 font-bold">Level</th><th className="border-b border-[#e1d9e8] px-4 py-3 font-bold">Keyword</th><th className="border-b border-[#e1d9e8] px-4 py-3 font-bold">Description</th></tr></thead>
									<tbody>{severityLevels.map((item) => <tr key={item.level} className="odd:bg-white even:bg-[#fbfaff]"><td className="border-b border-[#ece7f2] px-4 py-2.5 font-bold" style={{ color: item.color }}>{item.level}</td><td className="border-b border-[#ece7f2] px-4 py-2.5 font-mono">{item.keyword}</td><td className="border-b border-[#ece7f2] px-4 py-2.5">{item.description}</td></tr>)}</tbody>
								</table>
							</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">Remember the order with the sentence <strong>“Eventually All Critical Errors Will Not Involve Damage”</strong>, from level 0 through level 7. The key is that lower numbers mean higher urgency.</p>
							<div className="mt-4 grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#f0d7c8] bg-[#fff8f4] p-5">
									<h3 className="font-bold text-[#7b4932]">Remote server threshold</h3>
									<p className="mt-2 text-sm leading-6 text-[#66574f]"><code>logging trap 4</code> forwards levels 0, 1, 2, 3, and 4 to the configured syslog server.</p>
								</div>
								<div className="rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<h3 className="font-bold text-[#315d8c]">Console threshold</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]"><code>logging console warnings</code> displays warnings (level 4) and more urgent messages on the console.</p>
								</div>
							</div>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">The commonly cited default remote syslog threshold is informational (level 6), but verify the active setting and platform defaults with <code>show logging</code>.</p>
						</section>

						<section id="syslog-facilities" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Syslog facilities</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">A facility classifies the process or source associated with a message. The facility list below includes common syslog facility names. IOS message facilities such as <code>LINEPROTO</code> identify IOS components in the message header.</p>
							<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d8e0e8]">
								<table className="w-full min-w-[480px] border-collapse text-left text-sm">
									<thead className="bg-[#eef4fb] text-[#243d5c]"><tr><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Facility</th><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Description</th></tr></thead>
									<tbody>{facilities.map(([name, description]) => <tr key={name} className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-2.5 font-semibold text-[#315d8c]">{name}</td><td className="border-b border-[#e5ebf0] px-4 py-2.5">{description}</td></tr>)}</tbody>
								</table>
							</div>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">The default syslog facility commonly used by Cisco IOS is <code>local7</code>; the facility can be changed where supported and configured.</p>
						</section>

						<section id="syslog-configuration" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Configure a syslog server</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">This example sends messages to the syslog server at <code>10.10.10.150</code> and selects severity 4 (warnings) as the remote logging threshold. Levels 0 through 4 are forwarded; less urgent levels 5 through 7 are not.</p>
							<CodeBlock>{`! Optional: add timestamps and sequence numbers to messages.
service timestamps log datetime msec
service sequence-numbers

! Configure the remote syslog server and threshold.
logging host 10.10.10.150
logging trap 4

! Optional: set the syslog facility when supported.
logging facility local7`}</CodeBlock>
							<p className="mt-4 leading-7 text-[#3d4d61]">Some older IOS examples use <code>logging 10.10.10.150</code> for the server command. The preferred spelling and persistent-file logging commands vary across IOS/IOS XE platforms, so confirm supported syntax with the device CLI help.</p>
							<CodeBlock label="Verify logging status">{`show logging
show running-config | include ^logging|^service timestamps|^service sequence-numbers

! To view live messages in the current VTY session:
terminal monitor`}</CodeBlock>
							<p className="mt-4 rounded-xl border border-[#e4d8b8] bg-[#fff9e9] p-4 text-sm leading-6 text-[#705b31]"><strong>Operations tip:</strong> Confirm that the server is reachable, the collector is listening on the configured transport/port, and any ACL permits the device's logging traffic. Avoid enabling broad debugging on a busy production device; debug messages can increase CPU load and log volume.</p>
						</section>

						<div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1e8f3] pt-6">
							<Link to="/modules/programs/ccnp/enterprise/knowledge-hub/snmp-tutorial" className="inline-flex items-center gap-2 rounded-xl border border-[#c9dfe2] px-4 py-3 text-sm font-bold text-[#005b6b] transition hover:bg-[#f0f8f8]"><BookOpen size={16} /> Previous: SNMP</Link>
							<Link to={hubPath} className="inline-flex items-center gap-2 rounded-xl bg-[#005b6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#004653]">Back to Knowledge Hub <ArrowRight size={16} /></Link>
						</div>
					</article>
					<CCNPEncorTutorialSidebar activeNumber="4.5" />
				</div>
			</div>
		</main>
	);
}
