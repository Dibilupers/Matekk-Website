import { ArrowLeft, BookOpen, Check, Network, ShieldAlert, Terminal } from "lucide-react";
import { Link } from "react-router-dom";

function Figure({ children, caption }) {
	return (
		<figure className="overflow-hidden rounded-2xl border border-[#d6e5e7] bg-white">
			{children}
			<figcaption className="border-t border-[#e4ecec] px-4 py-3 text-sm leading-6 text-[#66738d] sm:px-5">{caption}</figcaption>
		</figure>
	);
}

function InfoCard({ title, children }) {
	return (
		<div className="rounded-2xl border border-[#d6e5e7] bg-[#f7fafa] p-5">
			<h3 className="font-bold text-[#071126]">{title}</h3>
			<p className="mt-2 text-sm leading-6">{children}</p>
		</div>
	);
}

function CodeBlock({ label, children }) {
	return (
		<div className="overflow-hidden rounded-2xl border border-[#1e3555] bg-[#071126]">
			<p className="border-b border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#a9c5e8]">{label}</p>
			<pre className="overflow-x-auto p-5 text-xs leading-6 text-[#e5efff] sm:text-sm"><code>{children}</code></pre>
		</div>
	);
}

function LabTopologyDiagram() {
	return (
		<svg viewBox="0 0 1000 390" role="img" aria-labelledby="gns3-topology-title" className="h-auto w-full">
			<title id="gns3-topology-title">Windows host connected through a GNS3 cloud to router R1</title>
			<defs>
				<marker id="gns3-topology-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
					<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
				</marker>
			</defs>
			<rect x="12" y="12" width="976" height="366" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
			<text x="500" y="54" textAnchor="middle" fill="#172642" fontSize="22" fontWeight="700">Python Telnet Automation · GNS3 Lab</text>

			<rect x="60" y="116" width="270" height="180" rx="20" fill="#eaf4ff" stroke="#79a9dc" strokeWidth="2" />
			<rect x="145" y="145" width="100" height="63" rx="6" fill="#fff" stroke="#2872a3" strokeWidth="3" />
			<path d="M130 218h130l-15 12h-100z" fill="#d2e7fb" stroke="#2872a3" strokeWidth="2" />
			<text x="195" y="253" textAnchor="middle" fill="#164b88" fontSize="18" fontWeight="700">Windows 10 Host</text>
			<text x="195" y="278" textAnchor="middle" fill="#526584" fontSize="14">Python · Loopback 10.1.1.2/24</text>

			<path d="M377 193c0-23 19-42 42-42 13-27 56-30 73 0 27-4 48 15 48 41 0 23-19 41-42 41H420c-24 0-43-18-43-40z" fill="#fff" stroke="#2872dc" strokeWidth="3" />
			<text x="460" y="199" textAnchor="middle" fill="#164b88" fontSize="17" fontWeight="700">GNS3 Cloud</text>
			<text x="460" y="222" textAnchor="middle" fill="#526584" fontSize="13">Loopback adapter</text>

			<rect x="670" y="116" width="270" height="180" rx="20" fill="#e9f8f0" stroke="#83c8a4" strokeWidth="2" />
			<ellipse cx="805" cy="158" rx="55" ry="17" fill="#17835e" />
			<path d="M750 158v42c0 11 25 20 55 20s55-9 55-20v-42" fill="#15916a" stroke="#126d4e" strokeWidth="2" />
			<ellipse cx="805" cy="200" rx="55" ry="17" fill="#15916a" stroke="#126d4e" strokeWidth="2" />
			<text x="805" y="248" textAnchor="middle" fill="#17623d" fontSize="18" fontWeight="700">GNS3 Router R1</text>
			<text x="805" y="273" textAnchor="middle" fill="#526584" fontSize="14">Fa0/0 · 10.1.1.1/24</text>

			<line x1="331" y1="205" x2="370" y2="205" stroke="#2872dc" strokeWidth="4" markerEnd="url(#gns3-topology-arrow)" />
			<line x1="549" y1="205" x2="660" y2="205" stroke="#2872dc" strokeWidth="4" markerEnd="url(#gns3-topology-arrow)" />
			<rect x="380" y="313" width="240" height="38" rx="12" fill="#e8f3f4" />
			<text x="500" y="338" textAnchor="middle" fill="#005b6b" fontSize="14" fontWeight="700">Same subnet · 10.1.1.0/24</text>
		</svg>
	);
}

function AddressPlanDiagram() {
	return (
		<svg viewBox="0 0 1000 270" role="img" aria-labelledby="gns3-address-plan-title" className="h-auto w-full">
			<title id="gns3-address-plan-title">Matching IPv4 addresses for the host loopback adapter and R1</title>
			<rect x="12" y="12" width="976" height="246" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
			<text x="500" y="54" textAnchor="middle" fill="#172642" fontSize="20" fontWeight="700">Host and Router IPv4 Address Plan</text>
			<rect x="70" y="85" width="350" height="112" rx="18" fill="#eaf4ff" stroke="#79a9dc" strokeWidth="2" />
			<text x="245" y="119" textAnchor="middle" fill="#164b88" fontSize="16" fontWeight="700">Windows KM-TEST Loopback</text>
			<text x="245" y="157" textAnchor="middle" fill="#172642" fontSize="24" fontWeight="700">10.1.1.2 /24</text>
			<text x="245" y="181" textAnchor="middle" fill="#526584" fontSize="13">Mask: 255.255.255.0 · No gateway needed</text>
			<rect x="580" y="85" width="350" height="112" rx="18" fill="#e9f8f0" stroke="#83c8a4" strokeWidth="2" />
			<text x="755" y="119" textAnchor="middle" fill="#17623d" fontSize="16" fontWeight="700">R1 FastEthernet0/0</text>
			<text x="755" y="157" textAnchor="middle" fill="#172642" fontSize="24" fontWeight="700">10.1.1.1 /24</text>
			<text x="755" y="181" textAnchor="middle" fill="#526584" fontSize="13">Mask: 255.255.255.0</text>
			<line x1="435" y1="141" x2="565" y2="141" stroke="#2872dc" strokeWidth="4" />
			<circle cx="500" cy="141" r="13" fill="#2872dc" />
			<text x="500" y="230" textAnchor="middle" fill="#005b6b" fontSize="15" fontWeight="700">Both addresses belong to 10.1.1.0/24</text>
		</svg>
	);
}

function VerificationDiagram() {
	return (
		<svg viewBox="0 0 1000 360" role="img" aria-labelledby="gns3-verification-title" className="h-auto w-full">
			<title id="gns3-verification-title">Python script adds Loopback1 and the router reports it up</title>
			<rect x="12" y="12" width="976" height="336" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
			<text x="500" y="54" textAnchor="middle" fill="#172642" fontSize="20" fontWeight="700">Run the Script, Then Verify on R1</text>
			<rect x="50" y="85" width="425" height="224" rx="16" fill="#071126" />
			<text x="75" y="119" fill="#a9c5e8" fontSize="14" fontWeight="700">Windows Command Prompt</text>
			<text x="75" y="158" fill="#e5efff" fontSize="15" fontFamily="monospace">C:\Lab&gt; py -3.12 telnet.py</text>
			<text x="75" y="192" fill="#9ad7b4" fontSize="14" fontFamily="monospace">Username: R1</text>
			<text x="75" y="222" fill="#9ad7b4" fontSize="14" fontFamily="monospace">Password: ********</text>
			<text x="75" y="270" fill="#e5efff" fontSize="14" fontFamily="monospace">Configuration sent to R1.</text>
			<path d="M487 196h60" stroke="#2872dc" strokeWidth="4" />
			<path d="M547 186l18 10-18 10" fill="none" stroke="#2872dc" strokeWidth="4" strokeLinejoin="round" />
			<rect x="582" y="85" width="368" height="224" rx="16" fill="#e9f8f0" stroke="#83c8a4" strokeWidth="2" />
			<text x="612" y="119" fill="#17623d" fontSize="15" fontWeight="700">R1# show ip interface brief</text>
			<line x1="612" y1="136" x2="920" y2="136" stroke="#b8dfcb" strokeWidth="2" />
			<text x="612" y="169" fill="#526584" fontSize="12" fontFamily="monospace">Interface       IP-Address</text>
			<text x="612" y="196" fill="#172642" fontSize="13" fontFamily="monospace">Loopback1       1.1.1.1</text>
			<text x="612" y="224" fill="#526584" fontSize="12" fontFamily="monospace">Status          Protocol</text>
			<text x="612" y="254" fill="#17623d" fontSize="14" fontWeight="700" fontFamily="monospace">up              up</text>
			<text x="612" y="284" fill="#526584" fontSize="12">Expected: Loopback1 is present and operational.</text>
		</svg>
	);
}

function TroubleshootingDiagram() {
	const checks = [
		{ number: "01", title: "Layer 3 reachability", detail: "Check both IPs, mask, cabling, and ping in both directions." },
		{ number: "02", title: "Router access", detail: "Confirm R1 is running and VTY uses login local." },
		{ number: "03", title: "Host security", detail: "Keep firewall enabled; allow only the lab traffic you need." },
		{ number: "04", title: "Prompt handling", detail: "Run getpass in a real terminal, not an IDE output pane." },
	];
	return (
		<svg viewBox="0 0 1000 390" role="img" aria-labelledby="gns3-troubleshooting-title" className="h-auto w-full">
			<title id="gns3-troubleshooting-title">Troubleshooting checks for a Python-to-GNS3 Telnet timeout</title>
			<rect x="12" y="12" width="976" height="366" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
			<text x="500" y="53" textAnchor="middle" fill="#172642" fontSize="20" fontWeight="700">Telnet Timeout · Work Through These Checks</text>
			{checks.map((item, index) => {
				const x = 35 + (index % 2) * 485;
				const y = 82 + Math.floor(index / 2) * 132;
				return (
					<g key={item.number}>
						<rect x={x} y={y} width="450" height="108" rx="18" fill={index === 2 ? "#fff7e8" : "#fff"} stroke={index === 2 ? "#ead89e" : "#cbd9ed"} strokeWidth="2" />
						<circle cx={x + 42} cy={y + 40} r="21" fill={index === 2 ? "#bd7900" : "#176fce"} />
						<text x={x + 42} y={y + 45} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">{item.number}</text>
						<text x={x + 76} y={y + 39} fill="#172642" fontSize="16" fontWeight="700">{item.title}</text>
						<text x={x + 76} y={y + 67} fill="#526584" fontSize="13">{item.detail}</text>
					</g>
				);
			})}
		</svg>
	);
}

export default function CCNPEncorGns3Article() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Connect Python to GNS3</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 6.1 Automation
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Connect Python to GNS3 for Automation in Windows 10</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Build a small GNS3 topology, connect a Windows host to a router through a loopback adapter,
						and use Python to configure a Loopback interface.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gns3-lab-overview-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Lab topology</p>
								<h2 id="gns3-lab-overview-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Connect the Windows host to R1</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							The host runs Python and reaches a virtual router through a GNS3 Cloud node attached to a
							Microsoft loopback adapter. The router and host adapter need addresses in the same subnet.
						</p>
						<Figure caption="Figure 1: The Windows host reaches the GNS3 router through the host's loopback adapter and a Cloud node.">
							<LabTopologyDiagram />
						</Figure>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Host loopback">The Microsoft KM-TEST adapter is a software network interface on the Windows host. It gives the GNS3 Cloud a stable connection to the host.</InfoCard>
							<InfoCard title="Router interface">R1 uses FastEthernet0/0 at 10.1.1.1/24 in this example. The script connects to that address over Telnet.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gns3-loopback-adapter-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Windows 10 setup</p>
							<h2 id="gns3-loopback-adapter-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Install the Microsoft KM-TEST Loopback Adapter</h2>
						</div>
						<ol className="grid gap-3 sm:grid-cols-2">
							<li className="rounded-2xl border border-[#d6e5e7] p-5"><strong className="text-[#071126]">1. Open Device Manager.</strong><p className="mt-2 text-sm leading-6">Right-click This PC, choose Properties, then open Device Manager.</p></li>
							<li className="rounded-2xl border border-[#d6e5e7] p-5"><strong className="text-[#071126]">2. Add legacy hardware.</strong><p className="mt-2 text-sm leading-6">Expand Network Adapters, open the Action menu, and choose Add legacy hardware.</p></li>
							<li className="rounded-2xl border border-[#d6e5e7] p-5"><strong className="text-[#071126]">3. Select the adapter manually.</strong><p className="mt-2 text-sm leading-6">Choose to install hardware manually from a list, then wait for Windows to load the driver list.</p></li>
							<li className="rounded-2xl border border-[#d6e5e7] p-5"><strong className="text-[#071126]">4. Choose the Microsoft model.</strong><p className="mt-2 text-sm leading-6">Select Microsoft as the manufacturer and Microsoft KM-TEST Loopback Adapter as the model. Finish installation.</p></li>
						</ol>
						<p className="mt-5 text-sm leading-6">Confirm the adapter appears in Control Panel → Network and Sharing Center → Change adapter settings before configuring its IPv4 properties.</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gns3-router-config-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Router configuration</p>
							<h2 id="gns3-router-config-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Configure the R1 interface and local VTY login</h2>
						</div>
						<p className="mb-5 text-base leading-7">Start R1 in GNS3, open its console, and configure the connected interface and local user. Use your own lab passwords; do not reuse sample credentials.</p>
						<CodeBlock label="R1 console">{`R1# configure terminal
R1(config)# username R1 secret <LAB_LOGIN_PASSWORD>
R1(config)# enable secret <LAB_ENABLE_SECRET>
R1(config)# interface FastEthernet0/0
R1(config-if)# ip address 10.1.1.1 255.255.255.0
R1(config-if)# no shutdown
R1(config-if)# exit
R1(config)# line vty 0 4
R1(config-line)# login local
R1(config-line)# end`}</CodeBlock>
						<p className="mt-4 text-sm leading-6">The <code>login local</code> command tells the VTY lines to authenticate with the local username and password. The enable secret is used to enter privileged EXEC mode.</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gns3-ip-address-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Host and Cloud setup</p>
							<h2 id="gns3-ip-address-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Assign the host IPv4 address and attach it to GNS3</h2>
						</div>
						<ol className="list-inside list-decimal space-y-2 text-base leading-7">
							<li>Open the loopback adapter's Properties and edit Internet Protocol Version 4 (TCP/IPv4).</li>
							<li>Assign <code>10.1.1.2</code> with subnet mask <code>255.255.255.0</code>. A default gateway is not required for this directly connected lab.</li>
							<li>In GNS3, add a Cloud node, open its Configure dialog, select the Microsoft loopback interface, and add it to the Cloud.</li>
							<li>Connect the Cloud to R1's FastEthernet0/0 and start the nodes.</li>
						</ol>
						<Figure caption="Figure 2: Assign 10.1.1.2/24 to the Windows loopback adapter and 10.1.1.1/24 to R1's connected interface.">
							<AddressPlanDiagram />
						</Figure>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gns3-verify-connectivity-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Connectivity check</p>
							<h2 id="gns3-verify-connectivity-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Verify the host and router can reach each other</h2>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<InfoCard title="From Windows">Open Command Prompt and run <code>ping 10.1.1.1</code>. Replies confirm the host can reach R1.</InfoCard>
							<InfoCard title="From R1">In the router console, run <code>ping 10.1.1.2</code>. Replies confirm the router can reach the host adapter.</InfoCard>
						</div>
						<p className="mt-5 text-base leading-7">If needed, use <code>debug ip icmp</code> on R1 while testing in the lab, then turn debugging off with <code>undebug all</code>. Do not disable Windows Firewall or antivirus; check the network profile and create a narrowly scoped allow rule only if required.</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gns3-python-automation-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Terminal size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">06 · Python automation</p>
								<h2 id="gns3-python-automation-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Create Loopback1 on R1</h2>
							</div>
						</div>
						<div className="mb-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5">
							<ShieldAlert size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p className="text-sm leading-6"><strong className="text-[#071126]">Legacy lab example:</strong> Telnet sends credentials without encryption. Use this only in an isolated GNS3 lab. Python removed the standard-library <code>telnetlib</code> module in version 3.13, so this example requires Python 3.12 or earlier. Prefer SSH-based automation or NETCONF/RESTCONF for current workflows.</p>
						</div>
						<CodeBlock label="telnet.py">{`import getpass
import telnetlib

host = "10.1.1.1"
user = input("Enter Username: ")
password = getpass.getpass("Password: ")
enable_secret = getpass.getpass("Enable secret: ")

tn = telnetlib.Telnet(host, timeout=5)
tn.read_until(b"Username:")
tn.write(user.encode("ascii") + b"\\n")
tn.read_until(b"Password:")
tn.write(password.encode("ascii") + b"\\n")
tn.read_until(b">")
tn.write(b"enable\\n")
tn.read_until(b"Password:")
tn.write(enable_secret.encode("ascii") + b"\\n")
tn.read_until(b"#")
tn.write(b"configure terminal\\n")
tn.write(b"interface loopback 1\\n")
tn.write(b"ip address 1.1.1.1 255.255.255.255\\n")
tn.write(b"end\\n")
tn.write(b"show ip interface brief\\n")
tn.write(b"exit\\n")
print(tn.read_all().decode("ascii", errors="replace"))`}</CodeBlock>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Why the b prefix?">A bytes literal such as <code>b"Username:"</code> is a Python <code>bytes</code> value. Telnet reads and writes bytes, so text entered by the user is encoded before sending.</InfoCard>
							<InfoCard title="Run it from a terminal">Save the script as <code>telnet.py</code> and run it from Command Prompt, for example <code>py -3.12 C:\Lab\telnet.py</code>. IDE output panes may not support the hidden input used by <code>getpass</code>.</InfoCard>
						</div>
						<Figure caption="Figure 3: Python sends the interface configuration; verify Loopback1 and its status in the R1 command output.">
							<VerificationDiagram />
						</Figure>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gns3-troubleshooting-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">07 · Common errors</p>
							<h2 id="gns3-troubleshooting-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Troubleshoot a Telnet timeout or stalled prompt</h2>
						</div>
						<p className="mb-5 text-base leading-7">A connection timeout such as Windows error 10060 means the host did not receive a response from the router. Check the lab in order rather than turning off host protections.</p>
						<Figure caption="Figure 4: Check the addressing, GNS3 path, router VTY configuration, and terminal prompt handling.">
							<TroubleshootingDiagram />
						</Figure>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Confirm R1 is running, the Cloud is attached to the loopback adapter, and the cable reaches the intended router interface.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Check the script's host address is 10.1.1.1 and verify 10.1.1.1/24 and 10.1.1.2/24 are configured correctly.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Make sure the local username, VTY <code>login local</code>, and enable secret match the router configuration.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Run the program in Command Prompt or another real terminal if the password prompt appears to hang in an IDE.</li>
						</ul>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8" aria-labelledby="gns3-summary-title">
						<h2 id="gns3-summary-title" className="text-2xl font-bold text-[#071126]">Lab review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Connect the Windows KM-TEST adapter to the GNS3 Cloud and place the host and R1 in the same subnet.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Verify ping in both directions before troubleshooting Python or Telnet.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Use Python to configure Loopback1 at 1.1.1.1/32, then verify it with <code>show ip interface brief</code>.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Keep Telnet confined to an isolated lab and use secure management protocols for real devices.</li>
						</ul>
					</section>
				</article>

				<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#c9dfe2] px-5 py-2.5 text-sm font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]">
					<ArrowLeft size={16} /> Back to CCNP ENCOR Knowledge Hub
				</Link>
			</div>
		</main>
	);
}
