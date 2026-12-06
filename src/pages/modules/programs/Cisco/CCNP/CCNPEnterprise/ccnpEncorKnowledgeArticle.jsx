import { useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, Clock, Folder, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { TutorialDiagramFrame } from "../../CCNA/ccnaTutorialDiagramFrame";
import { CCNP_ENCOR_CURRICULUM } from "./ccnpEncorCurriculum";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";

function NetconfLayersDiagram() {
	const layers = [
		{ name: "Content", fill: "#e8f4ff", detail: "YANG data models", examples: ["Configuration data", "Notification data"] },
		{ name: "Operations", fill: "#eaf8f0", detail: "What the client asks the device to do", examples: ["<get-config>", "<edit-config>", "<commit>"] },
		{ name: "Messages", fill: "#fff5df", detail: "XML-encoded RPC exchange", examples: ["<rpc>", "<rpc-reply>", "<notification>"] },
		{ name: "Secure Transport", fill: "#f4efff", detail: "Reliable, authenticated connection", examples: ["SSH · TCP port 830", "TLS and other transports"] },
	];

	return (
		<svg viewBox="0 0 1000 570" role="img" aria-labelledby="netconf-layers-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="netconf-layers-title">NETCONF layers and examples</title>
			<defs>
				<linearGradient id="netconf-layers-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#176fce" />
					<stop offset="100%" stopColor="#1549a6" />
				</linearGradient>
				<marker id="netconf-layer-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
				</marker>
			</defs>
			<rect x="8" y="8" width="984" height="554" rx="24" fill="#fff" stroke="#cfe0f5" strokeWidth="3" />
			<path d="M10 32a22 22 0 0 1 22-22h936a22 22 0 0 1 22 22v66H10z" fill="url(#netconf-layers-header)" />
			<text x="42" y="55" fill="#fff" fontSize="26" fontWeight="700">NETCONF Protocol Stack</text>
			<text x="42" y="80" fill="#dcecff" fontSize="14">Each layer has a distinct role in managing network configuration.</text>
			<text x="200" y="131" textAnchor="middle" fill="#2853a0" fontSize="15" fontWeight="700">LAYER</text>
			<text x="665" y="131" textAnchor="middle" fill="#2853a0" fontSize="15" fontWeight="700">EXAMPLES AND PURPOSE</text>
			{layers.map((layer, index) => {
				const y = 150 + index * 93;
				return (
					<g key={layer.name}>
						<rect x="48" y={y} width="305" height="76" rx="16" fill={layer.fill} stroke="#b9d2f3" strokeWidth="2" />
						<circle cx="85" cy={y + 38} r="22" fill="#0878d1" />
						<text x="85" y={y + 44} textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700">{4 - index}</text>
						<text x="122" y={y + 34} fill="#104c87" fontSize="19" fontWeight="700">{layer.name}</text>
						<text x="122" y={y + 56} fill="#526584" fontSize="12">{layer.detail}</text>
						<path d={`M353 ${y + 38}h40`} fill="none" stroke="#2872dc" strokeWidth="3" markerEnd="url(#netconf-layer-arrow)" />
						<rect x="410" y={y} width="542" height="76" rx="16" fill="#fff" stroke="#cbd9ed" strokeWidth="2" />
						{layer.examples.map((example, lineIndex) => {
							const column = layer.examples.length === 1 ? 0 : lineIndex;
							const exampleX = layer.examples.length === 1 ? 681 : 444 + column * 166;
							return (
								<g key={example}>
									<rect x={exampleX} y={y + 18} width={layer.examples.length === 1 ? 310 : 152} height="40" rx="12" fill={layer.fill} />
									<text x={exampleX + (layer.examples.length === 1 ? 155 : 76)} y={y + 43} textAnchor="middle" fill="#25496d" fontSize={layer.examples.length === 1 ? "15" : "13"} fontWeight="600">{example}</text>
								</g>
							);
						})}
					</g>
				);
			})}
			<text x="500" y="541" textAnchor="middle" fill="#526584" fontSize="13">YANG models describe the data; NETCONF defines how clients exchange it with the device.</text>
		</svg>
	);
}

function NetconfRpcExchangeDiagram({ step, requestTitle, replyTitle, requestLines, replyLines, requestLabel, replyLabel }) {
	const diagramId = `netconf-exchange-${step.replaceAll(" ", "-").toLowerCase()}`;

	return (
		<svg viewBox="0 0 1000 650" role="img" aria-labelledby={`${diagramId}-title`} className="mx-auto h-auto w-full max-w-5xl">
			<title id={`${diagramId}-title`}>{`NETCONF ${step} message exchange`}</title>
			<defs>
				<linearGradient id={`${diagramId}-header`} x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#176fce" />
					<stop offset="100%" stopColor="#1549a6" />
				</linearGradient>
				<marker id={`${diagramId}-arrow`} markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#e53935" />
				</marker>
			</defs>
			<rect x="8" y="8" width="984" height="634" rx="24" fill="#fff" stroke="#cfe0f5" strokeWidth="3" />
			<path d="M10 32a22 22 0 0 1 22-22h936a22 22 0 0 1 22 22v58H10z" fill={`url(#${diagramId}-header)`} />
			<text x="40" y="58" fill="#fff" fontSize="24" fontWeight="700">{`NETCONF SESSION · ${step.toUpperCase()}`}</text>
			<text x="230" y="118" textAnchor="middle" fill="#172642" fontSize="19" fontWeight="700">NETCONF Manager</text>
			<text x="770" y="118" textAnchor="middle" fill="#172642" fontSize="19" fontWeight="700">NETCONF Agent</text>
			<text x="230" y="140" textAnchor="middle" fill="#71819b" fontSize="13">SSH client</text>
			<text x="770" y="140" textAnchor="middle" fill="#71819b" fontSize="13">Network device</text>
			<rect x="190" y="157" width="80" height="54" rx="5" fill="#edf4ff" stroke="#2b67ab" strokeWidth="3" />
			<path d="M178 219h104l-11 9h-82z" fill="#d9e8fb" stroke="#2b67ab" strokeWidth="2" />
			<path d="M204 171h52v30h-52z" fill="#d7eaff" />
			<path d="M213 191h34m-25 5h16" stroke="#70a3db" strokeWidth="2" strokeLinecap="round" />
			<ellipse cx="770" cy="174" rx="55" ry="17" fill="#1976bd" stroke="#155b92" strokeWidth="2" />
			<path d="M715 174v35c0 10 25 18 55 18s55-8 55-18v-35" fill="#1682c5" stroke="#155b92" strokeWidth="2" />
			<ellipse cx="770" cy="209" rx="55" ry="17" fill="#1682c5" stroke="#155b92" strokeWidth="2" />
			<path d="M741 175h58m-49-7 9 7-9 7m40-7-9-7m9 7-9 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
			<line x1="310" y1="172" x2="690" y2="172" stroke="#e53935" strokeWidth="3" markerEnd={`url(#${diagramId}-arrow)`} />
			<text x="500" y="162" textAnchor="middle" fill="#c62828" fontSize="15" fontWeight="700">{requestLabel}</text>
			<line x1="690" y1="202" x2="310" y2="202" stroke="#e53935" strokeWidth="3" markerEnd={`url(#${diagramId}-arrow)`} />
			<text x="500" y="225" textAnchor="middle" fill="#c62828" fontSize="15" fontWeight="700">{replyLabel}</text>
			<path d="M230 229l-34 40h68z" fill="#fff9dc" stroke="#172642" strokeWidth="2" />
			<path d="M770 229l-34 40h68z" fill="#fff9dc" stroke="#172642" strokeWidth="2" />
			<rect x="40" y="255" width="440" height="354" rx="26" fill="#fffdf3" stroke="#172642" strokeWidth="3" />
			<path d="M42 281a24 24 0 0 1 24-24h388a24 24 0 0 1 24 24v45H42z" fill="#ffb400" />
			<text x="65" y="286" fill="#172642" fontSize="16" fontWeight="700">{requestTitle}</text>
			{requestLines.map((line, index) => (
				<text key={`${line}-${index}`} x="65" y={354 + index * 18} fill="#172642" fontSize="12" fontFamily="Consolas, monospace">{line}</text>
			))}
			<rect x="520" y="255" width="440" height="354" rx="26" fill="#fffdf3" stroke="#172642" strokeWidth="3" />
			<path d="M522 281a24 24 0 0 1 24-24h388a24 24 0 0 1 24 24v45H522z" fill="#ffb400" />
			<text x="545" y="286" fill="#172642" fontSize="16" fontWeight="700">{replyTitle}</text>
			{replyLines.map((line, index) => (
				<text key={`${line}-${index}`} x="545" y={354 + index * 18} fill="#172642" fontSize="12" fontFamily="Consolas, monospace">{line}</text>
			))}
			<text x="500" y="627" textAnchor="middle" fill="#71819b" fontSize="13">XML RPC request and reply travel between the NETCONF manager and agent.</text>
		</svg>
	);
}

function NetconfDatastoreDiagram() {
	return (
		<svg viewBox="0 0 1000 440" role="img" aria-labelledby="netconf-datastore-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="netconf-datastore-title">NETCONF candidate, running, and startup datastores</title>
			<defs>
				<linearGradient id="netconf-store-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#176fce" />
					<stop offset="100%" stopColor="#1549a6" />
				</linearGradient>
				<marker id="netconf-store-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
				</marker>
			</defs>
			<rect x="8" y="8" width="984" height="424" rx="24" fill="#fff" stroke="#cfe0f5" strokeWidth="3" />
			<path d="M10 32a22 22 0 0 1 22-22h936a22 22 0 0 1 22 22v62H10z" fill="url(#netconf-store-header)" />
			<text x="42" y="56" fill="#fff" fontSize="25" fontWeight="700">NETCONF Configuration Data Stores</text>
			<text x="42" y="79" fill="#dcecff" fontSize="14">Configuration can be staged, applied, and saved between data stores.</text>
			{[
				{ name: "Candidate", x: 52, fill: "#f8d8ef", stroke: "#d98abf", detail: "Proposed changes" },
				{ name: "Running", x: 382, fill: "#ddf7dc", stroke: "#70b37c", detail: "Active configuration" },
				{ name: "Startup", x: 712, fill: "#dcecff", stroke: "#76a6db", detail: "Saved for restart" },
			].map((store) => (
				<g key={store.name}>
					<ellipse cx={store.x + 112} cy="172" rx="104" ry="25" fill={store.fill} stroke={store.stroke} strokeWidth="3" />
					<path d={`M${store.x + 8} 172v102c0 14 47 25 104 25s104-11 104-25V172`} fill={store.fill} stroke={store.stroke} strokeWidth="3" />
					<ellipse cx={store.x + 112} cy="274" rx="104" ry="25" fill={store.fill} stroke={store.stroke} strokeWidth="3" />
					<text x={store.x + 112} y="220" textAnchor="middle" fill="#172642" fontSize="21" fontWeight="700">{store.name}</text>
					<text x={store.x + 112} y="246" textAnchor="middle" fill="#526584" fontSize="13">{store.detail}</text>
				</g>
			))}
			<line x1="265" y1="225" x2="365" y2="225" stroke="#2872dc" strokeWidth="4" markerEnd="url(#netconf-store-arrow)" />
			<rect x="274" y="180" width="86" height="29" rx="14" fill="#eaf2ff" />
			<text x="317" y="200" textAnchor="middle" fill="#2853a0" fontSize="14" fontWeight="700">commit</text>
			<line x1="595" y1="225" x2="695" y2="225" stroke="#2872dc" strokeWidth="4" markerEnd="url(#netconf-store-arrow)" />
			<rect x="600" y="180" width="96" height="29" rx="14" fill="#eaf2ff" />
			<text x="648" y="200" textAnchor="middle" fill="#2853a0" fontSize="13" fontWeight="700">copy-config</text>
			<rect x="90" y="340" width="820" height="53" rx="16" fill="#f3f8ff" />
			<text x="500" y="362" textAnchor="middle" fill="#25496d" fontSize="14" fontWeight="700">The running datastore is mandatory.</text>
			<text x="500" y="382" textAnchor="middle" fill="#526584" fontSize="13">Candidate and startup support depends on the device.</text>
		</svg>
	);
}

function NetconfWorkflowDiagram() {
	const steps = [
		"Establish session\n& exchange hello",
		"Lock the\nconfiguration store",
		"Copy running\nto candidate",
		"Edit candidate\nconfiguration",
		"Validate, then\ncommit candidate",
		"Unlock and close\nthe session",
	];

	return (
		<svg viewBox="0 0 1080 300" role="img" aria-labelledby="netconf-workflow-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="netconf-workflow-title">Six-step NETCONF configuration workflow</title>
			<defs>
				<linearGradient id="netconf-workflow-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#176fce" />
					<stop offset="100%" stopColor="#1549a6" />
				</linearGradient>
				<marker id="netconf-workflow-arrow" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
					<path d="M0 0L10 4L0 8Z" fill="#2872dc" />
				</marker>
			</defs>
			<rect x="8" y="8" width="1064" height="284" rx="22" fill="#fff" stroke="#cfe0f5" strokeWidth="3" />
			<path d="M10 31a21 21 0 0 1 21-21h1018a21 21 0 0 1 21 21v53H10z" fill="url(#netconf-workflow-header)" />
			<text x="40" y="54" fill="#fff" fontSize="23" fontWeight="700">A NETCONF Configuration Transaction</text>
			<text x="40" y="73" fill="#dcecff" fontSize="13">Review the sequence before reading each XML request and reply.</text>
			{steps.map((step, index) => {
				const x = 24 + index * 174;
				const lines = step.split("\n");
				return (
					<g key={step}>
						<rect x={x} y="116" width="145" height="114" rx="18" fill={index === 4 ? "#e8f8ef" : "#f3f8ff"} stroke={index === 4 ? "#71bf91" : "#bad2ee"} strokeWidth="2" />
						<circle cx={x + 25} cy="111" r="20" fill="#0878d1" stroke="#fff" strokeWidth="4" />
						<text x={x + 25} y="117" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">{index + 1}</text>
						<text x={x + 72} y="162" textAnchor="middle" fill="#104c87" fontSize="13" fontWeight="700">{lines[0]}</text>
						<text x={x + 72} y="185" textAnchor="middle" fill="#526584" fontSize="12">{lines[1]}</text>
						{index < steps.length - 1 && <line x1={x + 146} y1="173" x2={x + 168} y2="173" stroke="#2872dc" strokeWidth="3" markerEnd="url(#netconf-workflow-arrow)" />}
					</g>
				);
			})}
			<text x="540" y="266" textAnchor="middle" fill="#526584" fontSize="13">Candidate configuration is checked, then committed to the running datastore.</text>
		</svg>
	);
}

function CodeBlock({ children, label }) {
	const isReply = label?.toLowerCase().includes("reply");

	return (
		<div className={`my-4 overflow-hidden rounded-2xl border shadow-sm ${isReply ? "border-[#d7b4e3] bg-[#fbf2ff]" : "border-[#e8d98d] bg-[#fffbe1]"}`}>
			{label && (
				<div className={`flex items-center gap-2 border-b px-4 py-3 text-sm font-bold ${isReply ? "border-[#ead8f1] bg-[#f2e4fa] text-[#693c85]" : "border-[#f0e5ae] bg-[#fff3b7] text-[#775500]"}`}>
					<span className={`h-2.5 w-2.5 rounded-full ${isReply ? "bg-[#a66cc1]" : "bg-[#e2a900]"}`} />
					{label}
				</div>
			)}
			<pre className="overflow-x-auto p-4 text-xs leading-6 text-[#263b5b] sm:text-sm"><code>{children}</code></pre>
		</div>
	);
}

const operations = [
	["<get>", "Retrieve running configuration and device state information"],
	["<get-config>", "Retrieve all or part of specified configuration datastore"],
	["<edit-config>", "Loads all or part of a configuration to the specified configuration data store"],
	["<copy-config>", "Replace an entire configuration data store with another"],
	["<delete-config>", "Delete a configuration data store"],
	["<commit>", "Copy candidate data store to running data store"],
	["<lock> / <unlock>", "Lock or unlock the entire configuration data store system"],
	["<close-session>", "Graceful termination of NETCONF session"],
	["<kill-session>", "Forced termination of NETCONF session"],
];

function resourceSearchUrl(tutorial) {
	const searchTerm = `${tutorial.title}${tutorial.source ? ` site:${tutorial.source}` : " CCNP ENCOR tutorial"}`;
	return `https://www.google.com/search?q=${encodeURIComponent(searchTerm)}`;
}

function TutorialSidebar({ activeNumber }) {
	const [openSections, setOpenSections] = useState(() => new Set(["4.0"]));
	const [searchQuery, setSearchQuery] = useState("");
	const normalizedQuery = searchQuery.trim().toLowerCase();
	const visibleSections = CCNP_ENCOR_CURRICULUM
		.map((section) => {
			const sectionMatches = `${section.number} ${section.title}`.toLowerCase().includes(normalizedQuery);
			const tutorials = sectionMatches || !normalizedQuery
				? section.tutorials
				: section.tutorials.filter((tutorial) => `${tutorial.number} ${tutorial.title}`.toLowerCase().includes(normalizedQuery));
			return { ...section, visibleTutorials: tutorials };
		})
		.filter((section) => section.visibleTutorials.length > 0);

	function toggleSection(sectionNumber) {
		setOpenSections((currentSections) => {
			const nextSections = new Set(currentSections);
			if (nextSections.has(sectionNumber)) nextSections.delete(sectionNumber);
			else nextSections.add(sectionNumber);
			return nextSections;
		});
	}

	return (
		<aside className="border-l border-[#e1e8f3] pl-6 lg:sticky lg:top-24 lg:ml-auto lg:w-full lg:max-w-[300px] lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:overscroll-contain lg:self-start">
			<label className="relative block w-full">
				<Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#005b6b]" />
				<input
					type="search"
					value={searchQuery}
					onChange={(event) => setSearchQuery(event.target.value)}
					placeholder="Filter tutorials..."
					aria-label="Filter CCNP ENCOR tutorials by title or module"
					className="h-[54px] w-full rounded-2xl border border-[#dbe5f5] bg-[#f4f7fd] pl-12 pr-4 text-base text-[#172642] outline-none transition focus:border-[#005b6b] focus:ring-2 focus:ring-[#005b6b]/15"
				/>
			</label>
			<div className="mt-6 space-y-2">
				{visibleSections.map((section) => {
					const isOpen = openSections.has(section.number) || Boolean(normalizedQuery);
					const sectionId = `encor-tutorials-${section.number.replace(".", "-")}`;
					return (
						<div key={section.number}>
							<button
								type="button"
								onClick={() => toggleSection(section.number)}
								aria-expanded={isOpen}
								aria-controls={sectionId}
								className="group flex min-h-[72px] w-full items-center justify-between gap-3 border-b border-[#dbe5f5] px-1 py-4 text-left"
							>
								<strong className="text-lg leading-tight text-[#111a2d] transition-colors group-hover:text-[#005b6b]">{section.number} {section.title}</strong>
								<span className="flex shrink-0 items-center gap-3 text-base text-[#71819b]">
									<span className="group-hover:text-[#005b6b]">{section.tutorials.length}</span>
									<ChevronDown size={18} className={`text-[#005b6b] transition-transform duration-200 group-hover:text-[#004653] ${isOpen ? "" : "-rotate-90"}`} />
								</span>
							</button>
							{isOpen && (
								<div id={sectionId} className="space-y-1 py-2 pl-2">
									{section.visibleTutorials.map((tutorial) => {
										const isActive = tutorial.number === activeNumber;
										const TutorialLink = tutorial.path ? Link : "a";
										const destinationProps = tutorial.path
											? { to: tutorial.path }
											: { href: resourceSearchUrl(tutorial), target: "_blank", rel: "noopener noreferrer" };
										return (
											<TutorialLink
												key={tutorial.number}
												{...destinationProps}
												aria-current={isActive ? "page" : undefined}
												className={`block rounded-lg px-3 py-2 text-sm leading-snug transition ${isActive ? "bg-[#e8f3f4] font-semibold text-[#005b6b]" : "text-[#526584] hover:bg-[#f0f7f7] hover:text-[#005b6b]"}`}
											>
												{tutorial.number} {tutorial.title}
											</TutorialLink>
										);
									})}
								</div>
							)}
						</div>
					);
				})}
				{normalizedQuery && visibleSections.length === 0 && (
					<p className="px-1 py-4 text-sm text-[#71819b]">No tutorials match “{searchQuery.trim()}”.</p>
				)}
			</div>
		</aside>
	);
}

export default function CCNPEncorKnowledgeArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">4.1 NETCONF Tutorial</span>
				</nav>
				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#e8f3f4] px-4 py-2 text-sm font-semibold text-[#005b6b]"><Folder size={15} /> CCNP ENCOR Knowledge</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">NETCONF tutorial</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 8 min read · CCNP ENCOR 4.1 · Network Assurance</p>
						<div className="mt-8">
					<p className="leading-7 text-[#3d4d61]">
						Network Configuration Protocol (NETCONF), like the traditional CLI mode and SNMP, is a network device management protocol. It provides a mechanism for configuring devices and querying the network configuration and status. So why should we use NETCONF instead of CLI? The main reason is: NETCONF is ideal for network automation and cloud-based networks.
					</p>
					<p className="mt-4 leading-7 text-[#3d4d61]">
						The traditional CLI mode is designed to be used by humans and based on man-machine interfaces. The CLI provides humans with a very user-friendly means for interacting with a device. Commands are very readable, easy to remember and have no painful syntactic requirements. But the configuration varies with vendors. The same command is implemented in different ways on different devices and on different vendors. Therefore, the manual learning and maintaining cost is high.
					</p>
					<p className="mt-4 leading-7 text-[#3d4d61]">
						Fortunately, the industry finally realized standardized data models and configuration protocols were needed. So, the IETF developed NETCONF and Yet Another Next Generation (YANG) data modeling language to add structure, interoperability, and control to the chaotic configuration environment.
					</p>

					<section id="data-models" className="mt-10 scroll-mt-24">
						<div className="rounded-xl border border-[#dfd8a6] bg-[#fffde6] p-5 text-[#3d4d61]">
							<h2 className="font-bold text-[#172642]">What are Data Models?</h2>
							<p className="mt-3">– Data models described constrained set of data</p>
							<p>– Use well-defined parameters to standardize the representation of data</p>
							<h3 className="mt-5 font-bold text-[#172642]">Data Model Example</h3>
							<p className="mt-3">How do you describe a VLAN? Maybe you think about VLAN ID, VLAN name or VLAN state. With data model, VLAN is defined like this:</p>
							<p className="mt-3">+ VLAN ID – integer between 1 and 4096</p>
							<p>+ VLAN name – string between 1 and N characters</p>
							<p>+ VLAN state – enumeration of “up/down” or “shutdown/ no shutdown”</p>
							<p className="mt-3">This is defining the constraints of the data – the Data Model for a VLAN.</p>
						</div>
						<p className="mt-5 leading-7 text-[#3d4d61]">
							NETCONF, on the other hand, was designed for automation applications. It uses a clearly defined XML API that computer programs can understand easily. Similar to SNMP that uses MIB files to model data, NETCONF uses YANG to describe the interaction models between the NETCONF client and server.
						</p>
						<p className="mt-4 rounded-lg border border-[#e1dba8] bg-[#fffde6] p-4 text-sm leading-6 text-[#3d4d61]">
							<strong>Note:</strong> Even though SNMP supports operations to configure devices, it is limited to collecting statistics and status information from network devices. It is hardly used for configuration purposes.
						</p>
						<p className="mt-4 leading-7 text-[#3d4d61]">
							By following YANG models, configuration engineers can use a graphical application to generate configurations for different devices of different vendors with ease. Engineers do not need to pay attention to the differences between YANG models as well. The graphical application automatically parses the YANG model data, shifting the focus of engineers from device and function differences to user requirements.
						</p>
						<p className="mt-4 leading-7 text-[#3d4d61]">
							Another advantage of NETCONF is that it allows configuration to occur in a transactional manner (backup and restore capability). NETCONF takes into account when some of the network devices successfully upload the configuration, but others fail to upload the configuration. In this case, NETCONF allows a managed device to rollback to a known-state configuration. This is because NETCONF defines transactional models that synchronize, validate, and commit device configuration within an entire network deployment.
						</p>
					</section>

					<section id="netconf-layers" className="mt-12 scroll-mt-24">
						<h2 className="text-2xl font-bold text-[#111a2d]">NETCONF can be conceptually partitioned into four layers:</h2>
						<TutorialDiagramFrame caption="The four NETCONF protocol layers separate data content, operations, messages, and transport.">
							<NetconfLayersDiagram />
						</TutorialDiagramFrame>
						<div className="space-y-4 leading-7 text-[#3d4d61]">
							<p>– Layer 1: The transport protocol layer provides a communication path between the client and server. NETCONF can be layered over any transport protocol that provides a set of basic requirements.</p>
							<p>– Layer 2: The Remote Procedure Calls (RPC) layer provides a simple, transport-independent framing mechanism for encoding RPCs. RPC is a kind of request-response protocol. An RPC is initiated by the client, which sends a request message to a known remote server to execute a specified procedure with supplied parameters. The remote server sends a response to the client, and the application continues its process. ALL NETCONF messages are encoded in XML.</p>
							<p>– Layer 3: The operations layer defines a set of base operations invoked as RPC methods with XML-encoded parameters.</p>
							<p>– Layer 4: The content layer did not provide a standard for content layout in the RFC. In 2008 an IETF working group came up with YANG. YANG at the Content layer is used to provide the “human readable” format. YANG is a data modeling language used to model configuration and state data manipulated by NETCONF, NETCONF remote procedure calls, and NETCONF notifications.</p>
						</div>
					</section>

					<section id="how-netconf-works" className="mt-12 scroll-mt-24">
						<h2 className="text-2xl font-bold text-[#111a2d]">How NETCONF works?</h2>
						<p className="mt-4 leading-7 text-[#3d4d61]">
							In below graphic, you can see that a NETCONF manager (usually our SSH client) communicates with a NETCONF server (usually the network device at hand). They exchange capabilities to understand what features are supported. Using Remote Procedure Call (RPC) calls, the SSH client can then retrieve information from the SSH server. The support of SSH is considered mandatory for NETCONF implementations.
						</p>
						<TutorialDiagramFrame caption="The client and server exchange capabilities before the manager sends RPC requests.">
							<NetconfRpcExchangeDiagram
								step="Capability Exchange"
								requestTitle="Hello! I support following capabilities:"
								replyTitle="Hello! I support following capabilities:"
								requestLabel="Hello message"
								replyLabel="Hello + session-id"
								requestLines={["<hello xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.1\">", "  <capabilities>", "    <capability>urn:ietf:params:netconf:base:1.1</capability>", "  </capabilities>", "</hello>"]}
								replyLines={["<hello xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.1\">", "  <capabilities>", "    <capability>urn:ietf:params:netconf:base:1.1</capability>", "  </capabilities>", "  <session-id>1</session-id>", "</hello>"]}
							/>
						</TutorialDiagramFrame>
					</section>

					<section id="transport" className="mt-12 scroll-mt-24">
						<h2 className="text-2xl font-bold text-[#111a2d]">NETCONF Transport</h2>
						<p className="mt-4 leading-7 text-[#3d4d61]">NETCONF messages are encoded in XML. Each message is framed by:</p>
						<ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-[#3d4d61]">
							<li>NETCONF 1.0: a character sequence <code>]]&gt;]]&gt;</code></li>
							<li>NETCONF 1.1: a line with the number of characters to read in ASCII</li>
							<li>NETCONF messages are encrypted by SSH.</li>
							<li>NETCONF over SOAP, BEEP (both now deprecated) and TLS are also defined, but not used SSH provides authentication, integrity and confidentiality.</li>
							<li>NETCONF is connection oriented using TCP.</li>
							<li>No need for manager to request resends</li>
							<li>Efficient use of the medium</li>
						</ul>
					</section>

					<section id="datastores" className="mt-12 scroll-mt-24">
						<h2 className="text-2xl font-bold text-[#111a2d]">NETCONF Data stores</h2>
						<TutorialDiagramFrame caption="Candidate can be committed to running; running can be copied to startup when supported.">
							<NetconfDatastoreDiagram />
						</TutorialDiagramFrame>
						<p className="leading-7 text-[#3d4d61]">
							NETCONF utilizes multiple configuration data stores (candidate, running, startup) but “running” is the only mandatory data store. Each data store may hold an entire copy of the configuration. Not all data stores are supported by all devices. Not all device’s are writable -&gt; May have to copy from another one.
						</p>
						<p className="mt-4 rounded-lg border border-[#e1dba8] bg-[#fffde6] p-4 text-sm leading-6 text-[#3d4d61]">
							<strong>Note:</strong> Every NETCONF message must target a data store.
						</p>
						<p className="mt-3 text-sm leading-6 text-[#526584]">
							Clarification: datastore targets apply to configuration operations; session messages such as <code>&lt;hello&gt;</code> and <code>&lt;close-session&gt;</code> do not target a datastore.
						</p>
					</section>

					<section id="operations" className="mt-12 scroll-mt-24">
						<h2 className="text-2xl font-bold text-[#111a2d]">NETCONF Operations</h2>
						<p className="mt-4 leading-7 text-[#3d4d61]">
							NETCONF protocol is based on XML messages exchanged via SSH protocol using TCP port 830 (default). Network devices running a NETCONF agent can be managed through these operations:
						</p>
						<div className="mt-5 overflow-x-auto rounded-xl border border-[#d8e0e8]">
							<table className="w-full min-w-[560px] border-collapse text-left text-sm">
								<thead className="bg-[#eef5f6] text-[#172642]"><tr><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Operation</th><th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Description</th></tr></thead>
								<tbody>{operations.map(([operation, description]) => <tr key={operation} className="odd:bg-white even:bg-[#fafcfd]"><td className="border-b border-[#e5ebf0] px-4 py-3 font-mono text-[#005b6b]">{operation}</td><td className="border-b border-[#e5ebf0] px-4 py-3 text-[#3d4d61]">{description}</td></tr>)}</tbody>
							</table>
						</div>
						<p className="mt-4 text-sm text-[#71819b]">In the next page we will learn some examples of NETCONF operations.</p>
					</section>

					<section id="session-process" className="mt-12 scroll-mt-24">
						<h2 className="text-2xl font-bold text-[#111a2d]">Example for the Basic NETCONF Session Process</h2>
						<p className="mt-4 leading-7 text-[#3d4d61]">
							Scenario: Use a NETCONF client to change the IP address of a device in two-phase validation mode. Prerequisites: The SSH connection, authentication, and authorization are complete.
						</p>
						<TutorialDiagramFrame caption="Candidate configuration transaction from session setup through unlock.">
							<NetconfWorkflowDiagram />
						</TutorialDiagramFrame>
						<div className="space-y-8">
							<div>
								<h3 className="font-bold text-[#172642]">Step 1: Establish a NETCONF session and advertise capabilities through &lt;hello&gt; messages.</h3>
								<TutorialDiagramFrame caption="Both peers announce their supported NETCONF capabilities when the session starts.">
									<NetconfRpcExchangeDiagram
										step="Hello Messages"
										requestTitle="Hello! I support following capabilities:"
										replyTitle="Hello! I support following capabilities:"
										requestLabel="Hello message"
										replyLabel="Hello + session-id"
										requestLines={["<hello xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.1\">", "  <capabilities>", "    <capability>urn:ietf:params:netconf:base:1.1</capability>", "  </capabilities>", "</hello>"]}
										replyLines={["<hello xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.1\">", "  <capabilities>", "    <capability>urn:ietf:params:netconf:base:1.1</capability>", "  </capabilities>", "  <session-id>1</session-id>", "</hello>"]}
									/>
								</TutorialDiagramFrame>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 2: Lock the &lt;running/&gt; configuration data store to avoid conflicts with others to change the configuration while I am editing it.</h3>
								<TutorialDiagramFrame caption="Locking protects the running datastore from conflicting edits during the session.">
									<NetconfRpcExchangeDiagram
										step="Lock Running"
										requestTitle="I request to lock the running config"
										replyTitle="Locking request accepted!"
										requestLabel="Locking request"
										replyLabel="Accepted!"
										requestLines={["<rpc message-id=\"2\">", "  <lock>", "    <target>", "      <running/>", "    </target>", "  </lock>", "</rpc>"]}
										replyLines={["<rpc-reply message-id=\"2\">", "  <ok/>", "</rpc-reply>"]}
									/>
								</TutorialDiagramFrame>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 3: Copy the data in the &lt;running/&gt; configuration datastore to the &lt;candidate/&gt; configuration datastore to ensure that the configurations are the latest.</h3>
								<TutorialDiagramFrame caption="Copy the current configuration into candidate before editing the proposed changes.">
									<NetconfRpcExchangeDiagram
										step="Copy Config"
										requestTitle="I request to copy the running config"
										replyTitle="Copying request accepted!"
										requestLabel="Copying request"
										replyLabel="Accepted!"
										requestLines={["<rpc message-id=\"3\">", "  <copy-config>", "    <target><candidate/></target>", "    <source><running/></source>", "  </copy-config>", "</rpc>"]}
										replyLines={["<rpc-reply message-id=\"3\">", "  <ok/>", "</rpc-reply>"]}
									/>
								</TutorialDiagramFrame>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 4: Edit configurations in the &lt;candidate/&gt; configuration datastore.</h3>
								<p className="mt-2 text-sm leading-6 text-[#526584]">The reference example shows <code>&lt;running/&gt;</code> as the edit target, while this step describes editing <code>&lt;candidate/&gt;</code>. The example below uses <code>&lt;candidate/&gt;</code> so the edit and commit workflow is consistent.</p>
								<TutorialDiagramFrame caption="The manager edits the candidate datastore, then checks and commits the proposed configuration.">
									<NetconfRpcExchangeDiagram
										step="Edit Candidate"
										requestTitle="I request to edit the candidate config"
										replyTitle="Configuration request accepted!"
										requestLabel="Config request"
										replyLabel="Accepted!"
										requestLines={["<rpc message-id=\"4\">", "  <edit-config>", "    <target><candidate/></target>", "    <config>", "      <interfaces>", "        <interface>", "          <name>ge1/0/1</name>", "          <ipv4-address>1.1.1.1</ipv4-address>", "        </interface>", "      </interfaces>", "    </config>", "  </edit-config>", "</rpc>"]}
										replyLines={["<rpc-reply message-id=\"4\">", "  <ok/>", "</rpc-reply>"]}
									/>
								</TutorialDiagramFrame>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 5: Commit configurations in the &lt;candidate/&gt; configuration datastore to the &lt;running/&gt; configuration datastore.</h3>
								<TutorialDiagramFrame caption="A successful commit applies candidate configuration to running.">
									<NetconfRpcExchangeDiagram
										step="Commit Candidate"
										requestTitle="I request to commit the configuration"
										replyTitle="Accept! The configuration has been committed"
										requestLabel="Commit message"
										replyLabel="Accept!"
										requestLines={["<rpc message-id=\"5\">", "  <commit/>", "</rpc>"]}
										replyLines={["<rpc-reply message-id=\"5\">", "  <ok/>", "</rpc-reply>"]}
									/>
								</TutorialDiagramFrame>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 6: Unlock the &lt;running/&gt; configuration datastore.</h3>
								<TutorialDiagramFrame caption="Release the datastore lock and finish the transaction.">
									<NetconfRpcExchangeDiagram
										step="Unlock Running"
										requestTitle="I request to unlock the running config"
										replyTitle="Unlocking request accepted!"
										requestLabel="Unlocking request"
										replyLabel="Accepted!"
										requestLines={["<rpc message-id=\"6\">", "  <unlock>", "    <target>", "      <running/>", "    </target>", "  </unlock>", "</rpc>"]}
										replyLines={["<rpc-reply message-id=\"6\">", "  <ok/>", "</rpc-reply>"]}
									/>
								</TutorialDiagramFrame>
							</div>
						</div>
						<p className="mt-5 leading-7 text-[#3d4d61]">Follow-up procedure: Terminate the NETCONF session and tear down the SSH connection.</p>
					</section>

					<section id="message-examples" className="mt-12 scroll-mt-24">
						<h2 className="text-2xl font-bold text-[#111a2d]">Some other examples of NETCONF messages</h2>
						<h3 className="mt-6 font-bold text-[#172642]">NETCONF &lt;get&gt; Operation</h3>
						<p className="mt-3 leading-7 text-[#3d4d61]">The &lt;get&gt; operation gets the configuration and operational data in a datastore.</p>
						<CodeBlock label="Request">{`<rpc message-id="19" xmlns="urn:ietf:params:xml:ns:netconf:base:1.1">
  <get>
    <filter type="subtree">
      <top xmlns="https://digitaltut.com/ns/dhc">
        <interfaces>
          <interface><ifName>eth0</ifName></interface>
        </interfaces>
      </top>
    </filter>
  </get>
</rpc>`}</CodeBlock>
						<CodeBlock label="Reply">{`<rpc-reply message-id="19">
  <data>
    <top>
      <interfaces>
        <interface>
          <ifName>eth0</ifName>
          <ifInOctets>45621</ifInOctets>
          <ifOutOctets>774344</ifOutOctets>
        </interface>
      </interfaces>
    </top>
  </data>
</rpc-reply>`}</CodeBlock>
						<p className="mt-4 leading-7 text-[#3d4d61]">Note:</p>
						<ul className="list-disc space-y-2 pl-6 leading-7 text-[#3d4d61]">
							<li>&lt;filter&gt; here is a parameter of the &lt;get&gt; operation to select a particular subtree in the reply and “type” is the attribute of the parameter.</li>
							<li>The &lt;get-config&gt; operation gets only the configuration data in a datastore.</li>
						</ul>

						<h3 className="mt-8 font-bold text-[#172642]">NETCONF &lt;edit-config&gt; Operation</h3>
						<p className="mt-3 font-semibold text-[#005b6b]">+ Enable the interface</p>
						<CodeBlock label="Enable interface">{`<rpc xmlns="urn:ietf:params:xml:ns:netconf:base:1.0" message-id="1">
  <edit-config>
    <target><running/></target>
    <config>
      <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
        <interface>
          <name>eth0</name>
          <type xmlns:ianaift="urn:ietf:params:xml:ns:yang:iana-if-type">ianaift:ethernetCsmacd</type>
          <enabled>true</enabled>
        </interface>
      </interfaces>
    </config>
  </edit-config>
</rpc>`}</CodeBlock>
						<p className="mt-5 font-semibold text-[#005b6b]">+ Adding IPv6 address</p>
						<CodeBlock label="Add IPv6 address">{`<rpc xmlns="urn:ietf:params:xml:ns:netconf:base:1.0" message-id="7">
  <edit-config>
    <target><candidate/></target>
    <config>
      <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
        <interface>
          <name>eth0</name>
          <ipv6 xmlns="urn:ietf:params:xml:ns:yang:ietf-ip">
            <address>
              <ip>2001:db8:c1a:1::2</ip>
              <prefix-length>128</prefix-length>
            </address>
          </ipv6>
        </interface>
      </interfaces>
    </config>
  </edit-config>
</rpc>`}</CodeBlock>

						<h3 className="mt-8 font-bold text-[#172642]">NETCONF &lt;close-session&gt; Operation</h3>
						<p className="mt-2 text-[#3d4d61]">– Polite way of disconnecting</p>
						<CodeBlock label="Close session">{`<rpc message-id="20" xmlns="urn:ietf:params:xml:ns:netconf:base:1.1">
  <close-session/>
</rpc>
<rpc-reply message-id="20">
  <ok/>
</rpc-reply>`}</CodeBlock>

						<h3 className="mt-8 font-bold text-[#172642]">NETCONF &lt;kill-session&gt; Operation</h3>
						<p className="mt-2 leading-7 text-[#3d4d61]">– Not so polite way of disconnecting another session.<br />– Releases any locks, aborts any confirmed commit related to session</p>
						<CodeBlock label="Kill session">{`<rpc message-id="21" xmlns="urn:ietf:params:xml:ns:netconf:base:1.1">
  <kill-session>
    <session-id>3</session-id>
  </kill-session>
</rpc>
<rpc-reply message-id="21">
  <ok/>
</rpc-reply>`}</CodeBlock>

						<h3 className="mt-8 font-bold text-[#172642]">NETCONF &lt;validate&gt; Operation</h3>
						<p className="mt-2 leading-7 text-[#3d4d61]">– To validate (check for syntactical and semantic errors) the content of a datastore.</p>
						<CodeBlock label="Validate candidate">{`<rpc message-id="5" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <validate>
    <source><candidate/></source>
  </validate>
</rpc>`}</CodeBlock>
						<p className="mt-3 leading-7 text-[#3d4d61]">If &lt;ok/&gt; is received then proceed to Commit.</p>

						<h3 className="mt-8 font-bold text-[#172642]">NETCONF &lt;delete-config&gt; Operation</h3>
						<p className="mt-2 leading-7 text-[#3d4d61]">– Delete a complete data store (not running)</p>
						<CodeBlock label="Delete startup datastore">{`<rpc message-id="17" xmlns="urn:ietf:params:xml:ns:netconf:base:1.1">
  <delete-config>
    <target><startup/></target>
  </delete-config>
</rpc>
<rpc-reply message-id="17">
  <ok/>
</rpc-reply>`}</CodeBlock>
					</section>

					<div className="mt-12 border-t border-[#e5ebf0] pt-6">
						<Link to={hubPath} className="inline-flex items-center gap-2 text-sm font-bold text-[#005b6b] hover:underline">
							<BookOpen size={17} /> Back to all CCNP ENCOR modules <ArrowRight size={16} />
						</Link>
					</div>
						</div>
					</article>
					<TutorialSidebar activeNumber="4.1" />
				</div>
			</div>
		</main>
	);
}
