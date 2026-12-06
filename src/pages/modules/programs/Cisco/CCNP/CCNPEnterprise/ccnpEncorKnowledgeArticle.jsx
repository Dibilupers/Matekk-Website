import { ArrowLeft, ArrowRight, BookOpen, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";

function DiagramFrame({ title, children }) {
	return (
		<figure className="my-7 overflow-hidden rounded-2xl border border-[#d6e5e7] bg-white p-3 shadow-sm sm:p-5">
			<figcaption className="mb-3 text-center text-sm font-semibold text-[#526584]">{title}</figcaption>
			{children}
		</figure>
	);
}

function NetconfLayersDiagram() {
	const layers = [
		{ name: "Content", fill: "#d8f1eb", examples: ["Configuration Data", "Notification Data"] },
		{ name: "Operations", fill: "#e5e3fb", examples: ["<edit-config>, ..."] },
		{ name: "Messages", fill: "#e0f0fb", examples: ["<rpc>, <rpc-reply>", "<notification>"] },
		{ name: "Secure Transport", fill: "#f1f3f5", examples: ["SSH, TLS, (BEEP/TLS), (SOAP/HTTP/TLS), ..."] },
	];

	return (
		<svg viewBox="0 0 920 420" role="img" aria-labelledby="netconf-layers-title" className="h-auto w-full">
			<title id="netconf-layers-title">NETCONF layers and examples</title>
			<text x="220" y="40" textAnchor="middle" fill="#334155" fontSize="22" fontWeight="700">Layer</text>
			<text x="640" y="40" textAnchor="middle" fill="#334155" fontSize="22" fontWeight="700">Example</text>
			{layers.map((layer, index) => {
				const y = 62 + index * 84;
				return (
					<g key={layer.name}>
						<rect x="55" y={y} width="330" height="66" rx="12" fill={layer.fill} stroke="#98a9ba" strokeWidth="2" />
						<text x="220" y={y + 41} textAnchor="middle" fill="#172642" fontSize="20" fontWeight="600">{layer.name}</text>
						<rect x="410" y={y} width="455" height="66" rx="12" fill="#fff" stroke="#98a9ba" strokeWidth="2" />
						{layer.examples.map((example, lineIndex) => (
							<text key={example} x="637" y={y + 28 + lineIndex * 25} textAnchor="middle" fill="#172642" fontSize="18">{example}</text>
						))}
					</g>
				);
			})}
		</svg>
	);
}

function NetconfSessionDiagram() {
	return (
		<svg viewBox="0 0 900 390" role="img" aria-labelledby="netconf-session-title" className="h-auto w-full">
			<title id="netconf-session-title">NETCONF manager and server message exchange</title>
			<defs>
				<marker id="netconf-session-arrow" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
					<path d="M0,0 L10,4 L0,8 Z" fill="#0b7181" />
				</marker>
			</defs>
			<rect x="74" y="45" width="270" height="92" rx="18" fill="#e8f3f4" stroke="#78aeb6" strokeWidth="2" />
			<rect x="556" y="45" width="270" height="92" rx="18" fill="#e8f3f4" stroke="#78aeb6" strokeWidth="2" />
			<text x="209" y="82" textAnchor="middle" fill="#005b6b" fontSize="20" fontWeight="700">NETCONF Manager</text>
			<text x="209" y="111" textAnchor="middle" fill="#526584" fontSize="16">SSH client</text>
			<text x="691" y="82" textAnchor="middle" fill="#005b6b" fontSize="20" fontWeight="700">NETCONF Server</text>
			<text x="691" y="111" textAnchor="middle" fill="#526584" fontSize="16">Network device / agent</text>
			<line x1="344" y1="170" x2="556" y2="170" stroke="#0b7181" strokeWidth="3" markerEnd="url(#netconf-session-arrow)" />
			<text x="450" y="160" textAnchor="middle" fill="#172642" fontSize="17">&lt;hello&gt; capabilities</text>
			<line x1="556" y1="202" x2="344" y2="202" stroke="#c2414b" strokeWidth="3" markerEnd="url(#netconf-session-arrow)" />
			<text x="450" y="230" textAnchor="middle" fill="#526584" fontSize="15">server capabilities + session-id</text>
			<line x1="344" y1="272" x2="556" y2="272" stroke="#0b7181" strokeWidth="3" markerEnd="url(#netconf-session-arrow)" />
			<text x="450" y="262" textAnchor="middle" fill="#172642" fontSize="17">&lt;rpc&gt; request</text>
			<line x1="556" y1="304" x2="344" y2="304" stroke="#c2414b" strokeWidth="3" markerEnd="url(#netconf-session-arrow)" />
			<text x="450" y="332" textAnchor="middle" fill="#526584" fontSize="15">&lt;rpc-reply&gt; response</text>
			<text x="450" y="370" textAnchor="middle" fill="#71819b" fontSize="14">The session is carried over a secure transport such as SSH.</text>
		</svg>
	);
}

function NetconfDatastoreDiagram() {
	return (
		<svg viewBox="0 0 960 260" role="img" aria-labelledby="netconf-datastore-title" className="h-auto w-full">
			<title id="netconf-datastore-title">NETCONF candidate, running, and startup datastores</title>
			<defs>
				<marker id="netconf-store-arrow" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
					<path d="M0,0 L10,4 L0,8 Z" fill="#0b7181" />
				</marker>
			</defs>
			{[
				{ name: "Candidate", x: 45, fill: "#f8d8ef" },
				{ name: "Running", x: 365, fill: "#ddf7dc" },
				{ name: "Startup", x: 685, fill: "#dcecff" },
			].map((store) => (
				<g key={store.name}>
					<rect x={store.x} y="68" width="230" height="96" rx="24" fill={store.fill} stroke="#8293a8" strokeWidth="2" />
					<text x={store.x + 115} y="126" textAnchor="middle" fill="#172642" fontSize="22" fontWeight="700">{store.name}</text>
				</g>
			))}
			<line x1="275" y1="116" x2="355" y2="116" stroke="#0b7181" strokeWidth="3" markerEnd="url(#netconf-store-arrow)" />
			<text x="315" y="94" textAnchor="middle" fill="#526584" fontSize="15">commit</text>
			<line x1="595" y1="116" x2="675" y2="116" stroke="#0b7181" strokeWidth="3" markerEnd="url(#netconf-store-arrow)" />
			<text x="635" y="94" textAnchor="middle" fill="#526584" fontSize="15">copy-config</text>
			<text x="480" y="214" textAnchor="middle" fill="#71819b" fontSize="15">The running datastore is mandatory; candidate and startup support depends on the device.</text>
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
		<svg viewBox="0 0 1080 250" role="img" aria-labelledby="netconf-workflow-title" className="h-auto w-full">
			<title id="netconf-workflow-title">Six-step NETCONF configuration workflow</title>
			<defs>
				<marker id="netconf-workflow-arrow" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
					<path d="M0,0 L10,4 L0,8 Z" fill="#0b7181" />
				</marker>
			</defs>
			{steps.map((step, index) => {
				const x = 12 + index * 178;
				const lines = step.split("\n");
				return (
					<g key={step}>
						<rect x={x} y="62" width="150" height="110" rx="16" fill={index === 4 ? "#e5f4ed" : "#f4f8fa"} stroke={index === 4 ? "#4c9a75" : "#9aabba"} strokeWidth="2" />
						<circle cx={x + 24} cy="48" r="20" fill="#005b6b" />
						<text x={x + 24} y="54" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">{index + 1}</text>
						{lines.map((line, lineIndex) => (
							<text key={line} x={x + 75} y={111 + lineIndex * 24} textAnchor="middle" fill="#172642" fontSize="15" fontWeight={lineIndex === 0 ? "700" : "500"}>{line}</text>
						))}
						{index < steps.length - 1 && <line x1={x + 151} y1="117" x2={x + 173} y2="117" stroke="#0b7181" strokeWidth="3" markerEnd="url(#netconf-workflow-arrow)" />}
					</g>
				);
			})}
			<text x="540" y="220" textAnchor="middle" fill="#71819b" fontSize="14">Example transaction using a candidate datastore</text>
		</svg>
	);
}

function CodeBlock({ children, label }) {
	return (
		<div className="my-4 overflow-hidden rounded-xl border border-[#d9e3eb] bg-[#101c2d]">
			{label && <div className="border-b border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#9fb5cb]">{label}</div>}
			<pre className="overflow-x-auto p-4 text-xs leading-6 text-[#d7e8f5] sm:text-sm"><code>{children}</code></pre>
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

export default function CCNPEncorKnowledgeArticle() {
	return (
		<main className="ccna-page-enter min-h-screen bg-[#f7f9fa] text-[#172642]">
			<header className="border-b border-[#d9e3eb] bg-white">
				<div className="mx-auto max-w-[1180px] px-5 py-5 sm:px-8">
					<Link to={hubPath} className="inline-flex items-center gap-2 text-sm font-semibold text-[#005b6b] hover:underline">
						<ArrowLeft size={17} /> Back to CCNP ENCOR Knowledge Hub
					</Link>
					<div className="mt-7 max-w-3xl">
						<p className="text-sm font-bold uppercase tracking-[0.14em] text-[#397c86]">4.0 Network Assurance · 4.1</p>
						<h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111a2d] sm:text-5xl">NETCONF tutorial</h1>
						<p className="mt-4 flex items-center gap-2 text-sm text-[#71819b]"><Clock size={16} /> CCNP ENCOR · Network Assurance</p>
					</div>
				</div>
			</header>

			<div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:py-12">
				<article className="min-w-0 rounded-2xl border border-[#e0e7ed] bg-white px-5 py-7 shadow-sm sm:px-9 sm:py-10">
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
						<DiagramFrame title="Layer / Example">
							<NetconfLayersDiagram />
						</DiagramFrame>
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
						<DiagramFrame title="NETCONF manager and server exchange capabilities and RPC messages">
							<NetconfSessionDiagram />
						</DiagramFrame>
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
						<DiagramFrame title="NETCONF datastores and common copy operations">
							<NetconfDatastoreDiagram />
						</DiagramFrame>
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
						<DiagramFrame title="Candidate configuration transaction">
							<NetconfWorkflowDiagram />
						</DiagramFrame>
						<div className="space-y-8">
							<div>
								<h3 className="font-bold text-[#172642]">Step 1: Establish a NETCONF session and advertise capabilities through &lt;hello&gt; messages.</h3>
								<CodeBlock label="Client hello">{`<hello xmlns="urn:ietf:params:xml:ns:netconf:base:1.1">
  <capabilities>
    <capability>urn:ietf:params:netconf:base:1.1</capability>
  </capabilities>
</hello>`}</CodeBlock>
								<CodeBlock label="Server hello">{`<hello xmlns="urn:ietf:params:xml:ns:netconf:base:1.1">
  <capabilities>
    <capability>urn:ietf:params:netconf:base:1.1</capability>
  </capabilities>
  <session-id>1</session-id>
</hello>`}</CodeBlock>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 2: Lock the &lt;running/&gt; configuration data store to avoid conflicts with others to change the configuration while I am editing it.</h3>
								<CodeBlock label="Lock request">{`<rpc message-id="2">
  <lock>
    <target><running/></target>
  </lock>
</rpc>`}</CodeBlock>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 3: Copy the data in the &lt;running/&gt; configuration datastore to the &lt;candidate/&gt; configuration datastore to ensure that the configurations are the latest.</h3>
								<CodeBlock label="Copy running to candidate">{`<rpc message-id="3">
  <copy-config>
    <target><candidate/></target>
    <source><running/></source>
  </copy-config>
</rpc>`}</CodeBlock>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 4: Edit configurations in the &lt;candidate/&gt; configuration datastore.</h3>
								<p className="mt-2 text-sm leading-6 text-[#526584]">The reference example shows <code>&lt;running/&gt;</code> as the edit target, while this step describes editing <code>&lt;candidate/&gt;</code>. The example below uses <code>&lt;candidate/&gt;</code> so the edit and commit workflow is consistent.</p>
								<CodeBlock label="Edit candidate configuration">{`<rpc message-id="4">
  <edit-config>
    <target><candidate/></target>
    <config>
      <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
        <interface>
          <name>ge1/0/1</name>
          <ipv4-address>1.1.1.1</ipv4-address>
        </interface>
      </interfaces>
    </config>
  </edit-config>
</rpc>`}</CodeBlock>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 5: Commit configurations in the &lt;candidate/&gt; configuration datastore to the &lt;running/&gt; configuration datastore.</h3>
								<CodeBlock label="Commit candidate">{`<rpc message-id="5">
  <commit/>
</rpc>`}</CodeBlock>
							</div>
							<div>
								<h3 className="font-bold text-[#172642]">Step 6: Unlock the &lt;running/&gt; configuration datastore.</h3>
								<CodeBlock label="Unlock request">{`<rpc message-id="6">
  <unlock>
    <target><running/></target>
  </unlock>
</rpc>`}</CodeBlock>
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
				</article>

				<aside className="hidden lg:block">
					<nav aria-label="NETCONF lesson contents" className="sticky top-24 rounded-2xl border border-[#d6e5e7] bg-white p-5 shadow-sm">
						<h2 className="mb-4 text-sm font-bold uppercase tracking-[0.1em] text-[#526584]">In this lesson</h2>
						<div className="space-y-3 text-sm">
							<a href="#data-models" className="block text-[#526584] hover:text-[#005b6b]">Data models</a>
							<a href="#netconf-layers" className="block text-[#526584] hover:text-[#005b6b]">NETCONF layers</a>
							<a href="#how-netconf-works" className="block text-[#526584] hover:text-[#005b6b]">How NETCONF works</a>
							<a href="#transport" className="block text-[#526584] hover:text-[#005b6b]">NETCONF transport</a>
							<a href="#datastores" className="block text-[#526584] hover:text-[#005b6b]">Data stores</a>
							<a href="#operations" className="block text-[#526584] hover:text-[#005b6b]">Operations</a>
							<a href="#session-process" className="block text-[#526584] hover:text-[#005b6b]">Session process</a>
							<a href="#message-examples" className="block text-[#526584] hover:text-[#005b6b]">Message examples</a>
						</div>
					</nav>
				</aside>
			</div>
		</main>
	);
}
