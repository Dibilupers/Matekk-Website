import { AlertTriangle, ArrowRight, BookOpen, Clock, Folder, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { TutorialDiagramFrame } from "../../../CCNA/ccnaTutorialDiagramFrame";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";
const sandboxPath = "https://devnetsandbox.cisco.com/";

function RestconfPreparationDiagram() {
	return (
		<svg viewBox="0 0 1080 540" role="img" aria-labelledby="restconf-preparation-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="restconf-preparation-title">Prepare a Cisco IOS XE RESTCONF lab in Postman</title>
			<defs>
				<linearGradient id="restconf-prep-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#176fce" />
					<stop offset="100%" stopColor="#1549a6" />
				</linearGradient>
				<marker id="restconf-prep-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
				</marker>
			</defs>
			<rect x="8" y="8" width="1064" height="524" rx="26" fill="#fff" stroke="#cfe0f5" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h1012a24 24 0 0 1 24 24v64H10z" fill="url(#restconf-prep-header)" />
			<text x="42" y="57" fill="#fff" fontSize="25" fontWeight="700">Prepare the RESTCONF Lab</text>
			<text x="42" y="81" fill="#dcecff" fontSize="14">Import the Cisco IOS-XE collection, then use an authorized sandbox connection.</text>

			<rect x="35" y="128" width="302" height="300" rx="22" fill="#f3f8ff" stroke="#bad2ee" strokeWidth="2" />
			<rect x="57" y="151" width="258" height="45" rx="12" fill="#e1edfc" />
			<circle cx="80" cy="174" r="13" fill="#176fce" />
			<path d="M75 174h10m-5-5v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
			<text x="102" y="180" fill="#164b88" fontSize="17" fontWeight="700">Cisco DevNet</text>
			<rect x="57" y="212" width="258" height="193" rx="14" fill="#fff" stroke="#cbd9ed" strokeWidth="2" />
			<path d="M77 245h18l8 9h43v23H77z" fill="#d7e7fa" stroke="#6d9cd1" strokeWidth="2" />
			<text x="158" y="257" fill="#172642" fontSize="14" fontWeight="700">Cisco IOS-XE</text>
			<path d="M95 278v90m0 0h19m-19-30h19m-19-30h19" fill="none" stroke="#8ba8ca" strokeWidth="2" />
			{[
				{ y: 294, method: "GET", label: "Operational State Interfaces", color: "#138a56" },
				{ y: 324, method: "PUT", label: "Configure ietf-interfaces", color: "#3577ca" },
				{ y: 354, method: "POST", label: "Add new loopback interface", color: "#bd7900" },
				{ y: 384, method: "DEL", label: "Delete loopback interface", color: "#c33c3c" },
			].map((item) => (
				<g key={item.label}>
					<rect x="118" y={item.y - 17} width="181" height="25" rx="6" fill="#f8fbff" />
					<text x="127" y={item.y} fill={item.color} fontSize="11" fontWeight="700">{item.method}</text>
					<text x="157" y={item.y} fill="#526584" fontSize="11">{item.label}</text>
				</g>
			))}

			<line x1="347" y1="278" x2="382" y2="278" stroke="#2872dc" strokeWidth="4" markerEnd="url(#restconf-prep-arrow)" />
			<text x="364" y="260" textAnchor="middle" fill="#2853a0" fontSize="11" fontWeight="700">JSON</text>

			<rect x="394" y="128" width="302" height="300" rx="22" fill="#fffaf0" stroke="#ead89e" strokeWidth="2" />
			<rect x="416" y="151" width="258" height="45" rx="12" fill="#fff0bd" />
			<circle cx="440" cy="174" r="13" fill="#ef6c35" />
			<path d="M435 169h10v10h-10z" fill="none" stroke="#fff" strokeWidth="2" />
			<text x="462" y="180" fill="#704a00" fontSize="17" fontWeight="700">Postman</text>
			<rect x="416" y="212" width="258" height="193" rx="14" fill="#fff" stroke="#e5d7aa" strokeWidth="2" />
			<rect x="435" y="231" width="220" height="37" rx="8" fill="#f4f7fb" stroke="#d3dce8" />
			<text x="449" y="255" fill="#263b5b" fontSize="12" fontWeight="700">Import collection JSON</text>
			<rect x="435" y="282" width="220" height="42" rx="8" fill="#fff8d8" stroke="#eedb91" />
			<text x="449" y="299" fill="#775500" fontSize="11" fontWeight="700">Collection authorization</text>
			<text x="449" y="315" fill="#526584" fontSize="11">Basic Auth · child requests inherit</text>
			<rect x="435" y="338" width="220" height="48" rx="8" fill="#e9f7ef" stroke="#a8d7b8" />
			<text x="449" y="357" fill="#17623d" fontSize="11" fontWeight="700">Environment variables</text>
			<text x="449" y="375" fill="#526584" fontSize="11">host · port (443) · credentials kept local</text>

			<line x1="706" y1="278" x2="741" y2="278" stroke="#e53935" strokeWidth="4" markerEnd="url(#restconf-prep-arrow)" />
			<text x="724" y="260" textAnchor="middle" fill="#c62828" fontSize="11" fontWeight="700">HTTPS</text>

			<rect x="753" y="128" width="292" height="300" rx="22" fill="#f1fbf7" stroke="#b8dfcb" strokeWidth="2" />
			<rect x="775" y="151" width="248" height="45" rx="12" fill="#dbf2e5" />
			<circle cx="799" cy="174" r="13" fill="#16835d" />
			<path d="M793 174h12m-6-6v12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
			<text x="821" y="180" fill="#17623d" fontSize="17" fontWeight="700">IOS XE Sandbox</text>
			<ellipse cx="898" cy="250" rx="74" ry="22" fill="#d8efff" stroke="#2978ad" strokeWidth="2" />
			<path d="M824 250v72c0 12 33 22 74 22s74-10 74-22v-72" fill="#c6e8fa" stroke="#2978ad" strokeWidth="2" />
			<ellipse cx="898" cy="322" rx="74" ry="22" fill="#c6e8fa" stroke="#2978ad" strokeWidth="2" />
			<path d="M871 252h54m-46-8 9 8-9 8m38-8-9-8m9 8-9 8" fill="none" stroke="#2872a3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
			<text x="898" y="377" textAnchor="middle" fill="#164b88" fontSize="13" fontWeight="700">RESTCONF Agent</text>
			<text x="898" y="398" textAnchor="middle" fill="#526584" fontSize="12">YANG resources over HTTPS :443</text>

			<rect x="72" y="454" width="936" height="48" rx="16" fill="#fff5da" />
			<path d="M96 477l10-17 10 17z" fill="#e6a700" />
			<text x="96" y="474" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">!</text>
			<text x="130" y="483" fill="#705400" fontSize="13" fontWeight="700">Use the current reservation's host and credentials. Do not copy secrets into source code or screenshots.</text>
		</svg>
	);
}

function RestconfAuthSetupDiagram() {
	return (
		<svg viewBox="0 0 1000 440" role="img" aria-labelledby="restconf-auth-setup-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="restconf-auth-setup-title">Postman collection authentication and environment setup</title>
			<defs>
				<linearGradient id="restconf-auth-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#176fce" />
					<stop offset="100%" stopColor="#1549a6" />
				</linearGradient>
				<marker id="restconf-auth-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
				</marker>
			</defs>
			<rect x="8" y="8" width="984" height="424" rx="25" fill="#fff" stroke="#cfe0f5" strokeWidth="3" />
			<path d="M10 33a23 23 0 0 1 23-23h934a23 23 0 0 1 23 23v58H10z" fill="url(#restconf-auth-header)" />
			<text x="40" y="54" fill="#fff" fontSize="23" fontWeight="700">Postman · Authorization & Environment</text>
			<text x="40" y="75" fill="#dcecff" fontSize="13">Enter current sandbox details in Postman only; keep secrets out of shared artifacts.</text>

			<rect x="34" y="117" width="420" height="245" rx="20" fill="#fffaf0" stroke="#ead89e" strokeWidth="2" />
			<rect x="52" y="135" width="384" height="42" rx="10" fill="#fff0bd" />
			<text x="72" y="162" fill="#704a00" fontSize="16" fontWeight="700">Collection · Authorization</text>
			<rect x="57" y="193" width="374" height="43" rx="9" fill="#fff" stroke="#e5d7aa" />
			<text x="75" y="220" fill="#526584" fontSize="13">Type</text>
			<rect x="190" y="201" width="218" height="28" rx="7" fill="#f3f6fa" stroke="#d7e0eb" />
			<text x="205" y="220" fill="#172642" fontSize="13" fontWeight="700">Basic Auth</text>
			<text x="73" y="261" fill="#526584" fontSize="12">Username</text>
			<rect x="190" y="243" width="218" height="28" rx="7" fill="#fff" stroke="#d7e0eb" />
			<text x="205" y="262" fill="#71819b" fontSize="12" fontFamily="Consolas, monospace">[sandbox user]</text>
			<text x="73" y="297" fill="#526584" fontSize="12">Password</text>
			<rect x="190" y="279" width="218" height="28" rx="7" fill="#fff" stroke="#d7e0eb" />
			<text x="205" y="298" fill="#71819b" fontSize="12" fontFamily="Consolas, monospace">••••••••••</text>
			<rect x="72" y="322" width="16" height="16" rx="3" fill="#16835d" />
			<path d="M76 330l3 3 6-7" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
			<text x="98" y="335" fill="#17623d" fontSize="12" fontWeight="700">Child requests: Inherit auth from parent</text>

			<line x1="466" y1="238" x2="518" y2="238" stroke="#2872dc" strokeWidth="4" markerEnd="url(#restconf-auth-arrow)" />

			<rect x="532" y="117" width="434" height="245" rx="20" fill="#f0faf5" stroke="#abd8bd" strokeWidth="2" />
			<rect x="550" y="135" width="398" height="42" rx="10" fill="#dbf2e5" />
			<text x="570" y="162" fill="#17623d" fontSize="16" fontWeight="700">Environment · current sandbox</text>
			<rect x="551" y="193" width="396" height="36" rx="8" fill="#fff" stroke="#d4e5da" />
			<text x="571" y="216" fill="#526584" fontSize="12" fontWeight="700">VARIABLE</text>
			<text x="700" y="216" fill="#526584" fontSize="12" fontWeight="700">INITIAL VALUE</text>
			<line x1="565" y1="232" x2="933" y2="232" stroke="#d4e5da" strokeWidth="2" />
			<text x="576" y="258" fill="#005b6b" fontSize="13" fontWeight="700">host</text>
			<text x="700" y="258" fill="#71819b" fontSize="12" fontFamily="Consolas, monospace">your-reserved-sandbox-host</text>
			<line x1="565" y1="273" x2="933" y2="273" stroke="#e3eee6" />
			<text x="576" y="300" fill="#005b6b" fontSize="13" fontWeight="700">port</text>
			<text x="700" y="300" fill="#263b5b" fontSize="13" fontFamily="Consolas, monospace">443</text>
			<rect x="568" y="320" width="183" height="25" rx="12" fill="#e1f3e8" />
			<circle cx="584" cy="332" r="5" fill="#16835d" />
			<text x="598" y="336" fill="#17623d" fontSize="11" fontWeight="700">Environment selected</text>
			<text x="770" y="336" fill="#526584" fontSize="11">Save before sending requests</text>

			<rect x="80" y="382" width="840" height="32" rx="14" fill="#f3f8ff" />
			<text x="500" y="403" textAnchor="middle" fill="#2853a0" fontSize="13" fontFamily="Consolas, monospace">https://{"{{host}}"}:{"{{port}}"}/restconf/data/…</text>
		</svg>
	);
}

function RestconfRequestDiagram({ title, method, path, bodyLines, status, responseLines }) {
	const id = `restconf-${method.toLowerCase()}`;
	const methodColor = { GET: "#138a56", POST: "#bd7900", DELETE: "#c33c3c" }[method];

	return (
		<svg viewBox="0 0 1080 720" role="img" aria-labelledby={`${id}-title`} className="mx-auto h-auto w-full max-w-5xl">
			<title id={`${id}-title`}>{`RESTCONF ${method} ${title}`}</title>
			<defs>
				<linearGradient id={`${id}-header`} x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#176fce" />
					<stop offset="100%" stopColor="#1549a6" />
				</linearGradient>
				<marker id={`${id}-request-arrow`} markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#e53935" />
				</marker>
				<marker id={`${id}-response-arrow`} markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#16835d" />
				</marker>
			</defs>
			<rect x="8" y="8" width="1064" height="704" rx="26" fill="#fff" stroke="#cfe0f5" strokeWidth="3" />
			<path d="M10 34a24 24 0 0 1 24-24h1012a24 24 0 0 1 24 24v62H10z" fill={`url(#${id}-header)`} />
			<text x="42" y="56" fill="#fff" fontSize="25" fontWeight="700">{`RESTCONF · ${title}`}</text>
			<text x="42" y="79" fill="#dcecff" fontSize="14">Postman sends an authenticated HTTPS request to a YANG resource on the IOS XE router.</text>

			<rect x="32" y="120" width="666" height="370" rx="20" fill="#fff" stroke="#cbd9ed" strokeWidth="2" />
			<path d="M34 140a18 18 0 0 1 18-18h626a18 18 0 0 1 18 18v43H34z" fill="#f1f5fb" />
			<circle cx="59" cy="146" r="6" fill="#e57373" />
			<circle cx="79" cy="146" r="6" fill="#f0c05a" />
			<circle cx="99" cy="146" r="6" fill="#6fc596" />
			<text x="124" y="151" fill="#526584" fontSize="13" fontWeight="700">POSTMAN · Cisco IOS-XE / RESTCONF</text>
			<rect x="55" y="196" width="92" height="40" rx="9" fill={methodColor} />
			<text x="101" y="222" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">{method}</text>
			<rect x="157" y="196" width="516" height="40" rx="9" fill="#f7f9fc" stroke="#cbd9ed" />
			<text x="171" y="221" fill="#263b5b" fontSize="12" fontFamily="Consolas, monospace">{`https://{{host}}:{{port}}${path}`}</text>
			<text x="59" y="262" fill="#526584" fontSize="12">Params</text>
			<text x="133" y="262" fill="#526584" fontSize="12">Authorization</text>
			<text x="249" y="262" fill="#526584" fontSize="12">Headers</text>
			<text x="327" y="262" fill={method === "GET" || method === "DELETE" ? "#526584" : "#c56a00"} fontSize="12" fontWeight="700">Body</text>
			<path d="M324 269h38" stroke={method === "GET" || method === "DELETE" ? "#dbe5f5" : "#ef9b34"} strokeWidth="3" />
			<rect x="53" y="281" width="624" height="185" rx="12" fill={method === "POST" ? "#fffbe8" : "#f7fbff"} stroke={method === "POST" ? "#ead98d" : "#d9e5f3"} strokeWidth="2" />
			{bodyLines.length ? bodyLines.map((line, index) => (
				<text key={`${line}-${index}`} x="72" y={302 + index * 14} fill="#263b5b" fontSize="11" fontFamily="Consolas, monospace">{line}</text>
			)) : (
				<text x="365" y="370" textAnchor="middle" fill="#71819b" fontSize="14">No request body for this operation</text>
			)}

			<line x1="699" y1="304" x2="754" y2="304" stroke="#e53935" strokeWidth="4" markerEnd={`url(#${id}-request-arrow)`} />
			<text x="726" y="290" textAnchor="middle" fill="#c62828" fontSize="11" fontWeight="700">REQUEST</text>
			<line x1="754" y1="338" x2="699" y2="338" stroke="#16835d" strokeWidth="4" markerEnd={`url(#${id}-response-arrow)`} />
			<text x="726" y="361" textAnchor="middle" fill="#17623d" fontSize="11" fontWeight="700">REPLY</text>

			<rect x="770" y="158" width="278" height="264" rx="20" fill="#f0faf5" stroke="#abd8bd" strokeWidth="2" />
			<text x="909" y="190" textAnchor="middle" fill="#17623d" fontSize="17" fontWeight="700">IOS XE Router</text>
			<ellipse cx="909" cy="236" rx="64" ry="19" fill="#d7efff" stroke="#2978ad" strokeWidth="2" />
			<path d="M845 236v65c0 11 29 19 64 19s64-8 64-19v-65" fill="#c5e8fa" stroke="#2978ad" strokeWidth="2" />
			<ellipse cx="909" cy="301" rx="64" ry="19" fill="#c5e8fa" stroke="#2978ad" strokeWidth="2" />
			<path d="M880 238h58m-49-8 9 8-9 8m40-8-9-8m9 8-9 8" fill="none" stroke="#2872a3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
			<rect x="800" y="343" width="218" height="48" rx="12" fill="#fff" stroke="#b8dfcb" />
			<text x="909" y="363" textAnchor="middle" fill="#17623d" fontSize="12" fontWeight="700">RESTCONF Agent</text>
			<text x="909" y="381" textAnchor="middle" fill="#526584" fontSize="11">YANG data · HTTPS :443</text>

			<rect x="32" y="514" width="1016" height="174" rx="20" fill="#f4fbf7" stroke="#abd8bd" strokeWidth="2" />
			<path d="M34 534a18 18 0 0 1 18-18h976a18 18 0 0 1 18 18v42H34z" fill="#e0f3e8" />
			<text x="58" y="546" fill="#17623d" fontSize="16" fontWeight="700">Postman response</text>
			<rect x="58" y="588" width="158" height="48" rx="12" fill="#16835d" />
			<text x="137" y="618" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">{status}</text>
			{responseLines.map((line, index) => (
				<text key={`${line}-${index}`} x="245" y={594 + index * 15} fill="#263b5b" fontSize="11" fontFamily="Consolas, monospace">{line}</text>
			))}
			<text x="909" y="662" textAnchor="middle" fill="#71819b" fontSize="11">Exact response fields may vary by IOS XE release.</text>
		</svg>
	);
}

function RestconfSequenceDiagram() {
	const actions = [
		{ method: "GET", label: "Read interface state", status: "200 OK", color: "#138a56" },
		{ method: "POST", label: "Create Loopback101", status: "201 Created", color: "#bd7900" },
		{ method: "DELETE", label: "Remove Loopback101", status: "204 No Content", color: "#c33c3c" },
	];

	return (
		<svg viewBox="0 0 1080 350" role="img" aria-labelledby="restconf-sequence-title" className="mx-auto h-auto w-full max-w-5xl">
			<title id="restconf-sequence-title">RESTCONF read, create, and delete request flow</title>
			<defs>
				<linearGradient id="restconf-sequence-header" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#176fce" />
					<stop offset="100%" stopColor="#1549a6" />
				</linearGradient>
				<marker id="restconf-sequence-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
				</marker>
			</defs>
			<rect x="8" y="8" width="1064" height="334" rx="24" fill="#fff" stroke="#cfe0f5" strokeWidth="3" />
			<path d="M10 32a22 22 0 0 1 22-22h1036a22 22 0 0 1 22 22v59H10z" fill="url(#restconf-sequence-header)" />
			<text x="40" y="55" fill="#fff" fontSize="24" fontWeight="700">One Safe RESTCONF Practice Cycle</text>
			<text x="40" y="76" fill="#dcecff" fontSize="13">Inspect first, make one scoped change, then remove the lab resource.</text>
			{actions.map((action, index) => {
				const x = 48 + index * 350;
				return (
					<g key={action.method}>
						<rect x={x} y="128" width="292" height="146" rx="20" fill="#f7faff" stroke="#cbd9ed" strokeWidth="2" />
						<rect x={x + 20} y="150" width="78" height="35" rx="10" fill={action.color} />
						<text x={x + 59} y="173" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">{action.method}</text>
						<text x={x + 20} y="218" fill="#172642" fontSize="16" fontWeight="700">{action.label}</text>
						<rect x={x + 20} y="235" width="168" height="25" rx="12" fill="#e6f4eb" />
						<text x={x + 104} y="252" textAnchor="middle" fill="#17623d" fontSize="12" fontWeight="700">{action.status}</text>
						{index < actions.length - 1 && <line x1={x + 298} y1="202" x2={x + 338} y2="202" stroke="#2872dc" strokeWidth="3" markerEnd="url(#restconf-sequence-arrow)" />}
					</g>
				);
			})}
			<text x="540" y="316" textAnchor="middle" fill="#526584" fontSize="13">Use only a sandbox you are authorized to manage; verify the URL before sending POST or DELETE.</text>
		</svg>
	);
}

const loopbackRequest = [
	"{",
	'  "ietf-interfaces:interface": {',
	'    "name": "Loopback101",',
	'    "description": "Configured by RESTCONF",',
	'    "type": "iana-if-type:softwareLoopback",',
	'    "enabled": true,',
	'    "ietf-ip:ipv4": {',
	'      "address": [{ "ip": "143.1.1.1",',
	'        "netmask": "255.255.255.0" }]',
	"    }",
	"  }",
	"}",
];

export default function CCNPEncorRestconfArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">4.2 Postman and RESTCONF</span>
				</nav>
				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#e8f3f4] px-4 py-2 text-sm font-semibold text-[#005b6b]"><Folder size={15} /> CCNP ENCOR · 4.2 Network Assurance</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">Configure a CSR1000v with Postman and RESTCONF</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 12 min read · CCNP ENCOR 4.2 · Network Assurance</p>

						<div className="mt-8 rounded-2xl border border-[#c9e2e8] bg-[#f0f8fa] p-5 leading-7 text-[#3d4d61]">
							<p><strong className="text-[#172642]">RESTCONF</strong> exposes YANG-modeled configuration and operational data through HTTP-based resources. In this lesson, Postman sends HTTPS requests to an authorized Cisco IOS XE sandbox to read interface state, create a lab loopback, and delete it again.</p>
							<p className="mt-3 flex items-start gap-2 text-sm leading-6"><ShieldCheck size={18} className="mt-1 shrink-0 text-[#16835d]" /><span>Use the host and credentials assigned to your current sandbox reservation. Values are intentionally shown as placeholders; never put credentials in lesson source, screenshots, or shared collections.</span></p>
						</div>

						<section id="restconf-overview" className="mt-10 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">How the lab fits together</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The Cisco IOS-XE Postman collection provides ready-made RESTCONF requests. Postman supplies the authentication and environment variables, while the router exposes data through its RESTCONF agent over HTTPS (normally port 443 in this sandbox workflow).</p>
							<TutorialDiagramFrame caption="The collection supplies request templates; your authorized sandbox supplies its own host and authentication values.">
								<RestconfPreparationDiagram />
							</TutorialDiagramFrame>
							<TutorialDiagramFrame caption="The exercise follows a read → create → remove sequence, with the expected HTTP status at each step.">
								<RestconfSequenceDiagram />
							</TutorialDiagramFrame>
						</section>

						<section id="import-collection" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">1. Import the Cisco IOS-XE collection</h2>
							<ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-[#3d4d61]">
								<li>In the Cisco DevNet public workspace, locate the <strong>Cisco IOS-XE</strong> collection and export it as a JSON collection. Choose v2.1 as shown in the reference, or the latest version compatible with your Postman installation.</li>
								<li>Open Postman, choose <strong>Import</strong>, select the downloaded JSON file, and confirm the import.</li>
								<li>Expand <strong>Cisco IOS-XE → RESTCONF</strong> to find the GET, POST, and DELETE requests used below. Postman menus may look different across versions.</li>
							</ol>
							<div className="mt-5 flex flex-wrap items-center gap-3">
								<a href="https://developer.cisco.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#e8f3f4] px-4 py-3 text-sm font-bold text-[#005b6b] transition hover:bg-[#d9eeee]">Open Cisco DevNet <ArrowRight size={16} /></a>
								<a href={sandboxPath} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[#dbe5f5] px-4 py-3 text-sm font-bold text-[#526584] transition hover:border-[#005b6b] hover:text-[#005b6b]">Open DevNet Sandbox <ArrowRight size={16} /></a>
							</div>
						</section>

						<section id="sandbox-auth" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">2. Reserve a sandbox and set authentication</h2>
							<p className="mt-4 leading-7 text-[#3d4d61]">Choose an available IOS XE CSR sandbox and read its current access details from the reservation instructions. For this RESTCONF workflow, use the HTTPS endpoint and the credentials provided by that reservation; do not reuse credentials from an old screenshot or a different lab.</p>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<h3 className="font-bold text-[#172642]">Collection-level authorization</h3>
									<ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-[#526584]">
										<li>Open the collection's <strong>Authorization</strong> tab.</li>
										<li>Select <strong>Basic Auth</strong>, then enter the username and password from the active sandbox reservation locally in Postman.</li>
										<li>For each child RESTCONF request, choose <strong>Inherit auth from parent</strong>.</li>
									</ol>
								</div>
								<div className="rounded-2xl border border-[#b8dfcb] bg-[#f0faf5] p-5">
									<h3 className="font-bold text-[#17623d]">Keep access details private</h3>
									<p className="mt-3 text-sm leading-6 text-[#526584]">Use variables or Postman's local/secret-value controls for credentials. Do not export or share a collection containing a real password, and never place credentials in the request URL.</p>
								</div>
							</div>
							<TutorialDiagramFrame caption="Illustration of the collection-level Basic Auth and child-request inheritance settings; credential values are deliberately masked.">
								<RestconfAuthSetupDiagram />
							</TutorialDiagramFrame>
						</section>

						<section id="environment-variables" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">3. Define and select the Postman environment</h2>
							<p className="mt-4 leading-7 text-[#3d4d61]">The imported URLs use variables so the same collection can target the current sandbox without editing every request. Open the environment editor, add the host and port shown by your reservation, save it, and select it as the active environment.</p>
							<div className="my-5 overflow-x-auto rounded-2xl border border-[#dbe5f5]">
								<table className="w-full min-w-[480px] border-collapse text-left text-sm">
									<thead className="bg-[#eef5ff] text-[#172642]"><tr><th className="border-b border-[#d8e0ec] px-4 py-3 font-bold">Variable</th><th className="border-b border-[#d8e0ec] px-4 py-3 font-bold">Initial value</th><th className="border-b border-[#d8e0ec] px-4 py-3 font-bold">Purpose</th></tr></thead>
									<tbody>
										<tr><td className="border-b border-[#e5ebf0] px-4 py-3 font-mono text-[#005b6b]">host</td><td className="border-b border-[#e5ebf0] px-4 py-3">Host supplied by this sandbox reservation</td><td className="border-b border-[#e5ebf0] px-4 py-3">Router DNS name</td></tr>
										<tr className="bg-[#fafcfd]"><td className="px-4 py-3 font-mono text-[#005b6b]">port</td><td className="px-4 py-3 font-mono">443</td><td className="px-4 py-3">RESTCONF over HTTPS</td></tr>
									</tbody>
								</table>
							</div>
							<p className="leading-7 text-[#3d4d61]">The request URL resolves as <code className="rounded bg-[#f1f5fb] px-1.5 py-0.5 text-[#005b6b]">https://{"{{host}}"}:{"{{port}}"}/restconf/data/…</code>. Keep only the hostname in <code>host</code> (not the scheme or path), and check that the green resolved-variable indicator appears before sending.</p>
							<div className="mt-4 rounded-xl border border-[#e4d797] bg-[#fffbe3] p-4 text-sm leading-6 text-[#705400]"><strong>Auth check:</strong> If a request displays a different auth method, change it to <em>Inherit auth from parent</em> and save that request.</div>
						</section>

						<section id="get-interface-state" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">4. Read interface operational state with GET</h2>
							<p className="mt-4 leading-7 text-[#3d4d61]">Select <strong>Operational State Interfaces</strong> in the RESTCONF folder and send the GET request. The endpoint reads operational state from the <code>ietf-interfaces</code> YANG model; it does not change the router configuration.</p>
							<ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-[#3d4d61]">
								<li>Use the active sandbox environment and inherited collection authorization.</li>
								<li>Request JSON with <code>Accept: application/yang-data+json</code> when the collection does not already set it.</li>
								<li>A successful request normally returns <strong>200 OK</strong>. Interface names and returned state fields depend on the device and IOS XE release.</li>
							</ul>
							<TutorialDiagramFrame caption="Example GET against the interface-state resource; the displayed interface data is illustrative and will vary by sandbox.">
								<RestconfRequestDiagram
									title="Read Operational Interface State"
									method="GET"
									path="/restconf/data/ietf-interfaces:interfaces-state/interface"
									bodyLines={[]}
									status="200 OK"
									responseLines={["{", '  "ietf-interfaces:interfaces-state": {', '    "interface": [{ "name": "GigabitEthernet1",', '      "admin-status": "up", "oper-status": "up" }]', "  }", "}"]}
								/>
							</TutorialDiagramFrame>
						</section>

						<section id="create-loopback" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">5. Create a loopback interface with POST</h2>
							<p className="mt-4 leading-7 text-[#3d4d61]">After confirming the GET request reaches the intended lab router, select <strong>Add new loopback interface</strong>. Keep the request method as POST, use the configuration collection resource, select <strong>Body → raw → JSON</strong>, and submit this example payload.</p>
							<div className="mt-4 rounded-xl border border-[#f0c8b7] bg-[#fff5ef] p-4 text-sm leading-6 text-[#83402a]"><strong>Write operation:</strong> POST changes device configuration. Confirm the active environment and router hostname before sending; do not run this against a production or third-party device.</div>
							<TutorialDiagramFrame caption="POST creates Loopback101 in the authorized lab. The sample address and payload follow the supplied tutorial screenshots.">
								<RestconfRequestDiagram
									title="Create Loopback101"
									method="POST"
									path="/restconf/data/ietf-interfaces:interfaces"
									bodyLines={loopbackRequest}
									status="201 Created"
									responseLines={["The interface resource was created.", "Response fields can differ across IOS XE versions."]}
								/>
							</TutorialDiagramFrame>
							<p className="mt-4 leading-7 text-[#3d4d61]">Set <code>Content-Type: application/yang-data+json</code> if the collection has not already set it. A successful creation normally returns <strong>201 Created</strong>. If the request reports that the resource already exists, inspect the current configuration first rather than repeatedly sending POST.</p>
						</section>

						<section id="delete-loopback" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">6. Delete the lab loopback with DELETE</h2>
							<p className="mt-4 leading-7 text-[#3d4d61]">To remove only the interface created in the previous step, select <strong>Delete Loopback Interface</strong> and append the list key <code>interface=Loopback101</code> to the resource URL. Verify the hostname and interface name before sending.</p>
							<TutorialDiagramFrame caption="DELETE targets only the Loopback101 list entry; a successful request normally returns 204 No Content.">
								<RestconfRequestDiagram
									title="Delete Loopback101"
									method="DELETE"
									path="/restconf/data/ietf-interfaces:interfaces/interface=Loopback101"
									bodyLines={[]}
									status="204 No Content"
									responseLines={["No response body is expected.", "Verify the target resource before sending DELETE."]}
								/>
							</TutorialDiagramFrame>
							<p className="mt-4 leading-7 text-[#3d4d61]">HTTP status codes in the 2xx range indicate success: <strong>200 OK</strong> for the state query, <strong>201 Created</strong> for the new resource, and <strong>204 No Content</strong> for a successful deletion.</p>
						</section>

						<section id="troubleshooting" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Troubleshooting and safe lab practice</h2>
							<div className="mt-5 space-y-3">
								<div className="rounded-xl border border-[#dbe5f5] bg-[#f7fbff] p-4"><strong className="text-[#172642]">401 Unauthorized:</strong> Re-check the active reservation credentials, collection-level Basic Auth, and child-request inheritance. Never paste credentials into the URL.</div>
								<div className="rounded-xl border border-[#dbe5f5] bg-[#f7fbff] p-4"><strong className="text-[#172642]">Unresolved variable or DNS error:</strong> Select the intended environment, save it, and confirm that <code>{"{{host}}"}</code> and <code>{"{{port}}"}</code> resolve to values from the current reservation.</div>
								<div className="rounded-xl border border-[#dbe5f5] bg-[#f7fbff] p-4"><strong className="text-[#172642]">404 or 400 response:</strong> Confirm the RESTCONF resource path, model support on the IOS XE image, JSON body shape, and <code>application/yang-data+json</code> content type.</div>
								<div className="rounded-xl border border-[#efd8a7] bg-[#fff9e8] p-4"><strong className="text-[#705400]">TLS certificate warning:</strong> Prefer validating/trusting the sandbox certificate. Never disable certificate verification in production; if a temporary override is required for an isolated authorized lab, re-enable verification immediately afterward.</div>
							</div>
							<div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#b8dfcb] bg-[#f0faf5] p-5 text-sm leading-6 text-[#3d4d61]">
								<AlertTriangle size={19} className="mt-0.5 shrink-0 text-[#16835d]" />
								<p>POST and DELETE are configuration-changing operations. Keep this exercise within a sandbox you are authorized to manage, check the selected environment before every write, and clean up only the resource created for this lesson.</p>
							</div>
						</section>

						<div className="mt-12 border-t border-[#e5ebf0] pt-6">
							<Link to={hubPath} className="inline-flex items-center gap-2 text-sm font-bold text-[#005b6b] hover:underline">
								<BookOpen size={17} /> Back to all CCNP ENCOR modules <ArrowRight size={16} />
							</Link>
						</div>
					</article>
					<CCNPEncorTutorialSidebar activeNumber="4.2" />
				</div>
			</div>
		</main>
	);
}
