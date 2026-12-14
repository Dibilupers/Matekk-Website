import { ArrowLeft, BookOpen, Clock, Folder } from "lucide-react";
import { Link } from "react-router-dom";
import packetPlanesImage from "../../../../../../../assets/ccnp-encor-copp-packet-planes.jpg";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";
const accessListPath = `${hubPath}/access-list-tutorial`;

function CodeBlock({ children, label = "Cisco IOS / IOS XE · illustrative configuration" }) {
	return (
		<div className="my-5 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#0d1728] shadow-[0_12px_28px_rgba(13,23,40,0.12)]">
			<div className="border-b border-white/10 bg-[#15243a] px-4 py-3">
				<span className="text-sm font-bold text-[#dceaff]">{label}</span>
			</div>
			<pre className="overflow-x-auto p-4 text-xs leading-6 text-[#d5e7f2] sm:p-5 sm:text-sm"><code>{children}</code></pre>
		</div>
	);
}

function PlaneCard({ title, badge, tone, children }) {
	const tones = {
		blue: "border-[#cfe0f2] bg-[#f3f8ff] text-[#315d8c]",
		cyan: "border-[#cde7e8] bg-[#f1fafa] text-[#236c75]",
		violet: "border-[#dfd4ef] bg-[#f8f5fc] text-[#674a91]",
		amber: "border-[#f0dfc4] bg-[#fff9ed] text-[#805c2b]",
	};

	return (
		<div className={`rounded-2xl border p-5 ${tones[tone]}`}>
			<div className="flex items-center gap-3">
				<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-sm font-extrabold">{badge}</span>
				<h3 className="font-bold">{title}</h3>
			</div>
			<p className="mt-3 text-sm leading-6 text-[#526584]">{children}</p>
		</div>
	);
}

function ParameterTable() {
	const rows = [
		["rate-bps", "Average rate in bits per second.", "64,000–10,000,000,000 b/s"],
		["cir cir-bps", "Committed information rate in bits per second.", "32,000–10,000,000,000 b/s"],
		["burst-bytes", "Optional normal burst size; allows a short burst above the CIR.", "8,000–16,000,000 bytes"],
		["bc burst-bytes", "Optional conformed burst (Bc), in bytes.", "8,000–16,000,000 bytes"],
		["burst-ms", "Optional conform burst interval in milliseconds.", "1–2,000 ms; source lists 250 ms as default"],
		["bc burst-ms", "Optional conformed burst interval, in milliseconds.", "1–2,000 ms"],
	];

	return (
		<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d8e0e8]">
			<table className="w-full min-w-[690px] border-collapse text-left text-sm">
				<thead className="bg-[#eef4fb] text-[#243d5c]">
					<tr>
						<th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Parameter</th>
						<th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Meaning</th>
						<th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Range in supplied tutorial</th>
					</tr>
				</thead>
				<tbody>
					{rows.map(([parameter, meaning, range]) => (
						<tr key={parameter} className="odd:bg-white even:bg-[#fafcfd]">
							<td className="border-b border-[#e5ebf0] px-4 py-3 font-mono font-semibold text-[#315d8c]">{parameter}</td>
							<td className="border-b border-[#e5ebf0] px-4 py-3 text-[#526584]">{meaning}</td>
							<td className="border-b border-[#e5ebf0] px-4 py-3 text-[#526584]">{range}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export default function CCNPEncorCoppArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">5.2 Control Plane Policing</span>
				</nav>

				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#eaf1fa] px-4 py-2 text-sm font-semibold text-[#315d8c]"><Folder size={15} /> CCNP ENCOR · 5.2 Security</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">Control Plane Policing (CoPP)</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 18 min read · CCNP ENCOR 5.2 · Security</p>

						<div className="mt-8 rounded-2xl border border-[#cbdced] bg-gradient-to-br from-[#f3f8ff] to-[#f1fafa] p-5 leading-7 text-[#3d4d61]">
							<p><strong className="text-[#172642]">Control Plane Policing (CoPP)</strong> protects a router or switch route processor by classifying, filtering, and rate-limiting traffic destined for the device CPU. It uses Modular QoS CLI (MQC): identify traffic with a class map, define actions in a policy map, and attach that policy to the control plane.</p>
							<p className="mt-3 text-sm leading-6">CoPP is not a replacement for interface ACLs or an application-aware firewall. Build a deliberate policy for control and management traffic, preserve the protocols the network needs, and verify behavior on the target platform before deployment.</p>
						</div>

						<section id="packet-planes" className="mt-10 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">The four logical packet planes</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Traffic handled by a network device can be grouped by its purpose and how the device processes it. Most transit traffic stays in the forwarding fast path; some services traffic needs extra processing, while control and management traffic can require route-processor resources.</p>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<PlaneCard title="Data plane" badge="01" tone="blue">User-generated packets forwarded toward other end stations, usually through the device's optimized forwarding path, such as Cisco Express Forwarding (CEF). Examples include web (HTTP/HTTPS), email, and video streaming.</PlaneCard>
								<PlaneCard title="Services plane" badge="02" tone="cyan">User traffic that needs additional handling beyond ordinary destination-based forwarding, such as GRE encapsulation, QoS deep inspection, MPLS VPN, NAT/PAT, or SSL/IPsec encryption and decryption. Depending on the feature and platform, a packet may remain in CEF or be punted to the CPU.</PlaneCard>
								<PlaneCard title="Control plane" badge="03" tone="violet">Packets generated or received to create and operate the network. Examples include OSPF, EIGRP, BGP, CDP, BPDUs/STP, and ICMP. Control-plane packets are handled by the device route processor.</PlaneCard>
								<PlaneCard title="Management plane" badge="04" tone="amber">Traffic used to manage the device or network, such as SSH, Telnet, SNMP, syslog, AAA (including TACACS+/RADIUS), and NTP. Management traffic can also consume route-processor resources.</PlaneCard>
							</div>
							<figure className="mt-6 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#f7faff]">
								<img src={packetPlanesImage} alt="Diagram from the supplied PDF showing data, services, control, and management packet planes, CEF forwarding, CPU punts, and CoPP protection." className="block h-auto w-full" loading="lazy" decoding="async" />
								<figcaption className="border-t border-[#d8e2ed] px-4 py-3 text-sm leading-6 text-[#71819b]">Packet-plane and forwarding-path diagram included in the supplied tutorial PDF.</figcaption>
							</figure>
							<div className="mt-5 rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
								<h3 className="font-bold text-[#294968]">What may reach the main CPU?</h3>
								<ul className="mt-3 grid gap-x-8 gap-y-2 pl-5 text-sm leading-6 text-[#526584] sm:grid-cols-2">
									<li className="list-disc">Routing protocols and packets addressed to the router's own IP address.</li>
									<li className="list-disc">SNMP and interactive access such as SSH or Telnet.</li>
									<li className="list-disc">ICMP and certain IP-option packets.</li>
									<li className="list-disc">Layer 2 traffic such as BPDUs, CDP, and 802.1X.</li>
									<li className="list-disc">Layer 3 services such as AAA, syslog, NTP, ISAKMP, and RSVP.</li>
									<li className="list-disc">Some GRE, IPsec, or MPLS-related packets that require software processing.</li>
								</ul>
							</div>
						</section>

						<section id="why-copp" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Why protect the route processor?</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The route processor is essential to device and network operation. A flood of control- or management-plane traffic can consume CPU resources and affect routing, management access, and overall availability. Attacks can cause this load, but software defects or configuration mistakes can also overwhelm the processor.</p>
							<div className="mt-4 rounded-2xl border border-[#f0dfc4] bg-[#fff9ed] p-5">
								<h3 className="font-bold text-[#805c2b]">Limits of a traditional interface ACL</h3>
								<ul className="mt-3 space-y-2 pl-5 text-sm leading-6 text-[#715c36]">
									<li className="list-disc">It must be applied to every interface where the policy is needed, which can be laborious on devices with many interfaces.</li>
									<li className="list-disc">An interface ACL inspects traffic crossing that interface, not only packets destined for the CPU; classifying transit data traffic can consume resources unnecessarily.</li>
									<li className="list-disc">A basic permit/deny ACL does not provide the traffic rate-limiting action needed to protect the processor from excessive packet rates.</li>
								</ul>
							</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">CoPP applies a QoS policy specifically to control-plane traffic. Its classifier and policy can select the traffic of interest and transmit, drop, or police that traffic without applying the same control-plane policy to ordinary transit packets.</p>
						</section>

						<section id="mqp-configuration" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Configure CoPP with MQC</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The example below classifies ICMP packets and applies a policer under the control plane. It follows the three MQC stages: define the class, define the policy actions, then attach the policy.</p>
							<CodeBlock label="ICMP CoPP example from the supplied tutorial">{`Router(config)# access-list 100 permit icmp any any
!
Router(config)# class-map CoPP_ICMP
Router(config-cmap)# match access-group 100
!
Router(config)# policy-map CHECK_ICMP
Router(config-pmap)# class CoPP_ICMP
Router(config-pmap-c)# police 8000
Router(config-pmap-c-police)# conform-action transmit
Router(config-pmap-c-police)# exceed-action drop
!
Router(config)# control-plane
Router(config-cp)# service-policy input CHECK_ICMP`}</CodeBlock>
							<div className="mt-4 rounded-xl border border-[#f0caca] bg-[#fff5f5] p-4 text-sm leading-6 text-[#754548]">
								<strong>Check the rate before using this example:</strong> the supplied tutorial uses <code>police 8000</code> (8,000 b/s), but its own parameter table lists 64,000 b/s as the minimum for <code>rate-bps</code>. The advanced example also uses <code>cir 8000</code>, below the listed 32,000 b/s CIR minimum. Treat both as source examples, not ready-to-paste settings; use the range supported by the exact IOS release and hardware.
							</div>
							<div className="mt-5 grid gap-4 sm:grid-cols-3">
								<div className="rounded-2xl border border-[#d6e3f0] bg-[#f7fbff] p-5">
									<h3 className="font-bold text-[#294968]">1 · Class map</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">Identify packets with one or more <code>match</code> statements, commonly matching a permitted ACL entry. Class-map names are case-sensitive, so match the name exactly.</p>
								</div>
								<div className="rounded-2xl border border-[#cde7e8] bg-[#f1fafa] p-5">
									<h3 className="font-bold text-[#236c75]">2 · Policy map</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">Choose what happens to a matched class: transmit, drop, or police it with conform and exceed actions.</p>
								</div>
								<div className="rounded-2xl border border-[#dfd4ef] bg-[#f8f5fc] p-5">
									<h3 className="font-bold text-[#674a91]">3 · Attach policy</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">Enter <code>control-plane</code> and apply the policy with <code>service-policy input</code> so it governs traffic directed to the route processor.</p>
								</div>
							</div>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">MQC is also used to build traffic policies and attach them to interfaces. CoPP applies its service policy at the control-plane configuration context instead.</p>
						</section>

						<section id="mqc-syntax" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">MQC command syntax</h2>
							<CodeBlock label="Common class-map, policy-map, and police forms">{`Router(config)# class-map [match-any | match-all] class-map-name
Router(config-cmap)# match [access-group | protocol | ip prec | ip dscp]
!
Router(config)# policy-map policy-map-name
Router(config-pmap)# class class-map-name
Router(config-pmap-c)# police {rate-bps | cir cir-bps [burst-bytes] [bc burst-bytes] | percent percent [burst-ms] [bc burst-ms]}
Router(config-pmap-c)# conform-action {drop | transmit}
Router(config-pmap-c)# exceed-action {drop | transmit}`}</CodeBlock>
							<p className="mt-3 leading-7 text-[#3d4d61]">The supplied tutorial lists these policer parameters and ranges:</p>
							<ParameterTable />
							<div className="mt-5 rounded-xl border border-[#dbe5f5] bg-[#f7fbff] p-4 text-sm leading-6 text-[#526584]">
								<strong className="text-[#294968]">Platform note:</strong> command forms and supported minimums vary across IOS/IOS XE releases and hardware. Use the device's CLI help and platform documentation to confirm accepted values. Explicitly configure conform/exceed behavior rather than relying on an assumed default. The source describes drop as the default exceed action, but defaults may differ by implementation.
							</div>
							<p className="mt-4 leading-7 text-[#3d4d61]"><code>conform-action</code> selects what to do with traffic within the configured rate; <code>exceed-action</code> selects what to do with traffic above it. For readability, the actions can be shown as separate lines in the configuration, or supplied on the policer command where the platform supports that form.</p>
						</section>

						<section id="verification" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Testing and verification</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Test from a separate host by sending ICMP traffic to an address on the router. Then inspect policy counters to confirm that the intended class matched and that conforming or exceeding packets received the configured action.</p>
							<CodeBlock label="CoPP verification commands">{`Router# show policy-map control-plane

! Clear control-plane statistics when a fresh counter baseline is needed:
Router# clear control-plane *`}</CodeBlock>
							<div className="mt-4 rounded-xl border border-[#f0dfc4] bg-[#fff9ed] p-4 text-sm leading-6 text-[#715c36]"><strong>Before clearing counters:</strong> confirm the exact command and its scope on the device. Clearing statistics affects operational troubleshooting evidence; capture the current counters first if they are needed.</div>
						</section>

						<section id="advanced-classification" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Advanced classification: ACLs and class order</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">For an ACL used by <code>match access-group</code>, a permit entry selects traffic for that class. A deny entry does not itself drop a packet in CoPP: that packet is excluded from that class and can be evaluated against a later class, or ultimately match <code>class-default</code>.</p>
							<CodeBlock label="Telnet exception and rate-limit example from the supplied tutorial">{`Router(config)# ip access-list extended CoPP_Telnet
Router(config-ext-nacl)# deny tcp host 192.168.1.1 any eq telnet
Router(config-ext-nacl)# permit tcp any any eq telnet
!
Router(config)# class-map Telnet_class
Router(config-cmap)# match access-group name CoPP_Telnet
!
Router(config)# policy-map CoPP_Telnet_policy
Router(config-pmap)# class Telnet_class
Router(config-pmap-c)# police cir 8000
Router(config-pmap-c)# conform-action transmit
Router(config-pmap-c)# exceed-action drop
!
Router(config)# control-plane
Router(config-cp)# service-policy input CoPP_Telnet_policy`}</CodeBlock>
							<p className="mt-3 leading-7 text-[#3d4d61]">In this example, source <code>192.168.1.1</code> is denied from the ACL match and therefore bypasses <code>Telnet_class</code>; other Telnet packets are permitted by the ACL and classified into the policed class. The exempt traffic may then be handled by another policy class or by <code>class-default</code>.</p>
							<div className="mt-5 rounded-2xl border border-[#e1d8ec] bg-[#faf7fd] p-5">
								<h3 className="font-bold text-[#60467f]">Policy-map evaluation is top-down</h3>
								<p className="mt-2 text-sm leading-6 text-[#526584]">When a policy has multiple classes, packets are compared against classes in order. The first matching class handles the packet; later classes are not checked. If no configured class matches, traffic falls into the implicitly present <code>class-default</code>, which is at the end of the policy map. It has no configurable match criteria and represents the remaining traffic.</p>
								<p className="mt-2 text-sm leading-6 text-[#526584]">The supplied tutorial describes its example's default class as allowing unmatched traffic. Do not rely on an implicit disposition for a security policy—verify the platform behavior and configure the intended default treatment.</p>
							</div>
						</section>

						<section id="match-any-all" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]"><code>match-any</code> versus <code>match-all</code></h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">When a class map has multiple match statements, <code>match-any</code> means at least one condition must match (logical OR). <code>match-all</code> means every condition must match (logical AND). The supplied tutorial lists <code>match-all</code> as the default if neither option is specified.</p>
							<CodeBlock label="Example: both ACL conditions must match">{`Router(config)# class-map match-all BGP
Router(config-cmap)# match access-group 10
Router(config-cmap)# match access-group 20`}</CodeBlock>
							<p className="mt-3 leading-7 text-[#3d4d61]">With <code>match-all</code>, the packet must satisfy both ACL match conditions to enter the <code>BGP</code> class. Use <code>match-any</code> when either condition should be sufficient. Confirm the exact supported syntax on the target platform.</p>
						</section>

						<section id="direction-and-caveats" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Direction, defaults, and deployment notes</h2>
							<div className="mt-4 grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#cde7e8] bg-[#f1fafa] p-5">
									<h3 className="font-bold text-[#236c75]">Input policy</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">The supplied configuration attaches an input policy under <code>control-plane</code> to police traffic directed to the local route processor.</p>
								</div>
								<div className="rounded-2xl border border-[#dfd4ef] bg-[#f8f5fc] p-5">
									<h3 className="font-bold text-[#674a91]">Output policy</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">The source also mentions <code>service-policy output</code> for locally generated or control-plane-related traffic and describes a silent-mode effect. Output support and behavior vary by platform; verify the exact IOS/IOS XE documentation instead of assuming this applies universally.</p>
								</div>
							</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">Permit only the traffic required for network operation and management. Validate routing adjacencies, management access, and policy counters after deployment, and keep recovery access available before changing control-plane protection.</p>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">Reference cited in the supplied tutorial: Cisco Systems, “Control Plane Policing Implementation Best Practices,” <a className="break-all font-semibold text-[#005b6b] underline" href="https://tools.cisco.com/security/center/resources/copp_best_practices" target="_blank" rel="noreferrer">tools.cisco.com/security/center/resources/copp_best_practices</a>.</p>
						</section>

						<div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1e8f3] pt-6">
							<Link to={hubPath} className="inline-flex items-center gap-2 rounded-xl border border-[#c9dfe2] px-4 py-3 text-sm font-bold text-[#005b6b] transition hover:bg-[#f0f8f8]"><BookOpen size={16} /> Back to Knowledge Hub</Link>
							<Link to={accessListPath} className="inline-flex items-center gap-2 rounded-xl bg-[#005b6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#004653]"><ArrowLeft size={16} /> Previous: 5.1 ACLs</Link>
						</div>
					</article>
					<CCNPEncorTutorialSidebar activeNumber="5.2" />
				</div>
			</div>
		</main>
	);
}
