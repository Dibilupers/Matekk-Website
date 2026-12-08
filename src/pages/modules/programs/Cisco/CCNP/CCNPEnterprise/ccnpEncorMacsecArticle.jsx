import { ArrowLeft, BookOpen, Clock, Folder } from "lucide-react";
import { Link } from "react-router-dom";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";
const aaaPath = `${hubPath}/aaa-tacacs-radius-tutorial`;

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

function TopicCard({ number, title, tone, children }) {
	const tones = {
		blue: "border-[#cfe0f2] bg-[#f3f8ff] text-[#315d8c]",
		cyan: "border-[#cde7e8] bg-[#f1fafa] text-[#236c75]",
		violet: "border-[#dfd4ef] bg-[#f8f5fc] text-[#674a91]",
		amber: "border-[#f0dfc4] bg-[#fff9ed] text-[#805c2b]",
	};

	return (
		<div className={`rounded-2xl border p-5 ${tones[tone]}`}>
			<div className="flex items-center gap-3">
				<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 text-sm font-extrabold">{number}</span>
				<h3 className="font-bold">{title}</h3>
			</div>
			<p className="mt-3 text-sm leading-6 text-[#526584]">{children}</p>
		</div>
	);
}

function FramePart({ title, detail, tone, className = "" }) {
	const tones = {
		clear: "border-[#cbdced] bg-[#eef5fc] text-[#315d8c]",
		tag: "border-[#eadabd] bg-[#fff8e9] text-[#8a6229]",
		encrypted: "border-[#b8ded5] bg-[#eaf8f5] text-[#236c64]",
		integrity: "border-[#dfd4ef] bg-[#f5effb] text-[#674a91]",
	};

	return (
		<div className={`flex min-h-[106px] min-w-[126px] flex-1 flex-col justify-center border p-4 ${tones[tone]} ${className}`}>
			<strong className="text-sm">{title}</strong>
			<span className="mt-2 text-xs leading-5 text-[#526584]">{detail}</span>
		</div>
	);
}

export default function CCNPEncorMacsecArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">5.4 MACsec</span>
				</nav>

				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#eaf1fa] px-4 py-2 text-sm font-semibold text-[#315d8c]"><Folder size={15} /> CCNP ENCOR · 5.4 Security</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">Media Access Control Security (MACsec)</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 12 min read · CCNP ENCOR 5.4 · Security</p>

						<div className="mt-8 rounded-2xl border border-[#cbdced] bg-gradient-to-br from-[#f3f8ff] to-[#f1fafa] p-5 leading-7 text-[#3d4d61]">
							<p><strong className="text-[#172642]">MACsec</strong> is the IEEE 802.1AE standard for protecting Ethernet traffic on a link between adjacent MACsec peers. It provides Layer 2 confidentiality and integrity, with key agreement managed by MKA. Unlike end-to-end encryption, MACsec protects only the secured hop.</p>
							<p className="mt-3 text-sm leading-6">It is useful where physical access to copper or fiber links is a concern—for example, between switches, routers, servers, or access points—provided the devices and interfaces support the required features.</p>
						</div>

						<section id="macsec-scope" className="mt-10 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">What MACsec protects—and where</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">An Ethernet frame is protected while it crosses a MACsec-enabled link. The receiving peer validates it and processes the payload. If the traffic continues over another link, that next link needs its own protection if it must also be encrypted in transit.</p>
							<div className="mt-5 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#f7faff] p-5">
								<div className="grid items-center gap-3 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
									<div className="rounded-xl border border-[#cbdced] bg-white p-4"><strong className="text-[#294968]">Peer A</strong><p className="mt-1 text-xs text-[#71819b]">Encrypts frame</p></div>
									<div className="rounded-xl border border-[#b8ded5] bg-[#eaf8f5] px-4 py-3 text-xs font-bold text-[#236c64]">MACsec<br />secured hop</div>
									<div className="rounded-xl border border-[#cbdced] bg-white p-4"><strong className="text-[#294968]">Peer B</strong><p className="mt-1 text-xs text-[#71819b]">Verifies, decrypts</p></div>
									<div className="rounded-xl border border-[#eadabd] bg-[#fff8e9] px-4 py-3 text-xs font-bold text-[#8a6229]">New link<br />new protection</div>
									<div className="rounded-xl border border-[#cbdced] bg-white p-4"><strong className="text-[#294968]">Peer C</strong><p className="mt-1 text-xs text-[#71819b]">Next MACsec peer</p></div>
								</div>
								<p className="mt-4 text-center text-xs leading-5 text-[#71819b]">Each encrypted segment is hop-by-hop. Intermediate devices process traffic between secured links.</p>
							</div>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<TopicCard number="LINK" title="Adjacent peers" tone="blue">Both devices on a secured link must support compatible MACsec and MKA settings. MACsec does not require every device across an entire routed path to support it; each individual link is protected only when its peers establish MACsec.</TopicCard>
								<TopicCard number="SCOPE" title="Not end-to-end encryption" tone="amber">MACsec protects frames on the wire between peers. It does not conceal traffic after a receiving device decrypts and processes it, nor does it replace TLS, IPsec, or application-level security.</TopicCard>
							</div>
						</section>

						<section id="benefits" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Security properties</h2>
							<div className="mt-5 grid gap-4 sm:grid-cols-3">
								<TopicCard number="01" title="Confidentiality" tone="blue">GCM-AES encrypts the protected frame data so a passive observer on the secured link cannot read that content. Addressing and required MACsec fields remain visible for delivery and processing.</TopicCard>
								<TopicCard number="02" title="Integrity and origin" tone="violet">The Integrity Check Value (ICV) lets the receiving peer detect changes to authenticated frame data and verify it was produced by a peer holding the required key material.</TopicCard>
								<TopicCard number="03" title="Replay defense" tone="cyan">Packet numbers support replay protection. A receiver can reject stale or repeated protected frames according to its configured policy and platform behavior.</TopicCard>
							</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">Modern network silicon may perform MACsec encryption and decryption at or near line rate, reducing software-CPU impact. Actual throughput, latency, cipher suites, and interface support depend on the platform and license; verify the device specifications.</p>
						</section>

						<section id="frame-format" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">MACsec frame structure</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">MACsec adds a Security Tag (SecTAG) and an Integrity Check Value (ICV) to an Ethernet frame. The destination and source MAC addresses are not encrypted; they remain available for forwarding and are included in integrity protection. The secured data is encrypted when confidentiality is enabled.</p>
							<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d8e2ed] bg-[#f7faff] p-5">
								<div className="flex min-w-[810px] flex-wrap gap-2">
									<FramePart title="Destination MAC" detail="Visible · authenticated" tone="clear" className="rounded-l-xl" />
									<FramePart title="Source MAC" detail="Visible · authenticated" tone="clear" />
									<FramePart title="MACsec EtherType" detail="0x88E5 · visible" tone="tag" />
									<FramePart title="SecTAG" detail="Association and packet-number fields" tone="tag" />
									<FramePart title="Secure data" detail="Original EtherType + payload · encrypted" tone="encrypted" />
									<FramePart title="ICV" detail="Integrity verification" tone="integrity" className="rounded-r-xl" />
								</div>
								<p className="mt-4 text-center text-xs leading-5 text-[#71819b]">Conceptual layout; optional fields and exact byte layout depend on the MACsec frame format.</p>
							</div>
							<ol className="mt-5 grid gap-3 sm:grid-cols-3">
								<li className="rounded-2xl border border-[#dbe5f5] bg-white p-4"><strong className="text-[#294968]">1 · Receive</strong><p className="mt-2 text-sm leading-6 text-[#526584]">The peer reads the MAC addresses and SecTAG needed to identify the secure association and packet number.</p></li>
								<li className="rounded-2xl border border-[#e1d8ec] bg-[#faf7fd] p-4"><strong className="text-[#60467f]">2 · Validate</strong><p className="mt-2 text-sm leading-6 text-[#526584]">It checks the ICV and replay state. Invalid or disallowed frames are discarded rather than forwarded as trusted traffic.</p></li>
								<li className="rounded-2xl border border-[#cde7e8] bg-[#f1fafa] p-4"><strong className="text-[#236c75]">3 · Process</strong><p className="mt-2 text-sm leading-6 text-[#526584]">If validation succeeds, the receiver decrypts the protected data and continues normal Layer 2 processing.</p></li>
							</ol>
						</section>

						<section id="mka-key-agreement" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">MKA and MACsec key agreement</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]"><strong>MACsec Key Agreement (MKA)</strong> discovers compatible participants on the link and establishes the keys used for secure associations. Key material can come from an 802.1X authentication exchange or from a provisioned pre-shared key, depending on the deployment.</p>
							<div className="mt-5 grid gap-3 sm:grid-cols-2">
								<TopicCard number="802.1X" title="Authenticated keying" tone="blue">An 802.1X/EAP method authenticates the endpoint and can provide key material from which the MACsec Connectivity Association Key (CAK) is derived. MKA messages are carried over EAPOL; MKA is not itself an EAP authentication method.</TopicCard>
								<TopicCard number="PSK" title="Pre-shared keying" tone="amber">A key chain can provision matching key material on both peers. The peers still use MKA to establish secure associations and derive or distribute the Secure Association Key (SAK) used for frame protection.</TopicCard>
							</div>
							<ol className="mt-5 space-y-3">
								{[
									["Authenticate peers", "MKA participants confirm they possess the configured or authenticated key material."],
									["Agree on keying", "The peers establish the secure connectivity association and determine the active key server."],
									["Distribute the SAK", "MKA securely provides the session key used by the relevant secure association."],
									["Protect frames", "The sender encrypts and authenticates frames; the receiver verifies, replay-checks, and decrypts them."],
								].map(([title, detail], index) => (
									<li key={title} className="flex gap-4 rounded-2xl border border-[#dbe5f5] bg-white p-4">
										<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f3f4] text-sm font-extrabold text-[#005b6b]">{index + 1}</span>
										<div><h3 className="font-bold text-[#294968]">{title}</h3><p className="mt-1 text-sm leading-6 text-[#526584]">{detail}</p></div>
									</li>
								))}
							</ol>
						</section>

						<section id="requirements" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Deployment requirements and checks</h2>
							<ul className="mt-4 space-y-2 pl-5 text-sm leading-6 text-[#526584]">
								<li className="list-disc">Confirm MACsec and the selected cipher suite are supported on both ends of each protected link.</li>
								<li className="list-disc">Ensure key identifiers and key material match, remain secret, and are rotated according to policy.</li>
								<li className="list-disc">Confirm MKA policy, replay settings, MTU/frame-size impact, and interface mode are supported on the platform.</li>
								<li className="list-disc">Plan for every hop that needs on-wire confidentiality; a non-MACsec segment is not protected by an adjacent link's encryption.</li>
								<li className="list-disc">Keep an alternate management path and test before enabling MACsec on a production uplink.</li>
							</ul>
						</section>

						<section id="configuration" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Example: pre-shared key and MKA</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The following Cisco-style example creates a MACsec key chain, selects an MKA policy, then enables MACsec on an interface. The supplied PDF's sample contained short literal key strings; this version uses placeholders instead. Use valid key material and supported algorithms for the actual platform.</p>
							<CodeBlock label="Illustrative PSK-based MACsec configuration">{`! Configure key material shared only by the two intended peers
key chain MKA-KEYS macsec
 key 1
  cryptographic-algorithm aes-128-cmac
  key-string <secure-shared-key-material>
!
! Select the supported data-protection cipher suite
mka policy MKA-POLICY
 macsec-cipher-suite gcm-aes-128
!
! Enable MACsec on the link
interface GigabitEthernet1/0/1
 macsec network-link
 mka policy MKA-POLICY
 mka pre-shared-key key-chain MKA-KEYS`}</CodeBlock>
							<div className="mt-4 rounded-xl border border-[#f0dfc4] bg-[#fff9ed] p-4 text-sm leading-6 text-[#715c36]"><strong>Platform-specific syntax:</strong> MACsec command support and key requirements vary by IOS/IOS XE release, interface type, ASIC, and peer. Confirm exact syntax, supported cipher suites, key length/format, and MKA options on both devices before applying.</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">The MKA key-chain algorithm and the MACsec data cipher suite serve different purposes. Do not assume that choosing one automatically selects or guarantees the other; check the platform documentation and configure matching policy on both peers.</p>
						</section>

						<section id="verification" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Verification</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Use platform-supported show commands to check the MKA session, peer identity, cipher suite, secure association state, and packet counters. Command output and exact syntax vary by release.</p>
							<CodeBlock label="Common Cisco verification commands">{`Switch# show mka sessions
Switch# show mka sessions interface GigabitEthernet1/0/1
Switch# show macsec interface GigabitEthernet1/0/1`}</CodeBlock>
							<p className="mt-3 leading-7 text-[#3d4d61]">Confirm both ends report an active session and the expected cipher. Check transmit/receive protected-frame counters and authentication or replay drops. If the peers do not establish MKA, compare key-chain identifiers and material, MKA policy, interface mode, and platform compatibility.</p>
						</section>

						<section id="summary" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Key takeaways</h2>
							<div className="mt-4 grid gap-4 sm:grid-cols-2">
								<TopicCard number="L2" title="Hop-by-hop" tone="blue">MACsec encrypts and authenticates Ethernet data on each secured link; it does not provide end-to-end encryption across unprotected hops.</TopicCard>
								<TopicCard number="MKA" title="Keys and peers" tone="violet">MKA uses authenticated or pre-shared key material to establish secure associations and the SAKs used for frame protection.</TopicCard>
								<TopicCard number="FRAME" title="Visible metadata" tone="amber">Source/destination MAC addresses and the SecTAG remain visible; the protected data is encrypted and the ICV detects tampering.</TopicCard>
								<TopicCard number="IEEE" title="Standard" tone="cyan">IEEE 802.1AE defines MACsec; 802.1X and MKA provide common authentication and key-agreement mechanisms.</TopicCard>
							</div>
						</section>

						<div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1e8f3] pt-6">
							<Link to={hubPath} className="inline-flex items-center gap-2 rounded-xl border border-[#c9dfe2] px-4 py-3 text-sm font-bold text-[#005b6b] transition hover:bg-[#f0f8f8]"><BookOpen size={16} /> Back to Knowledge Hub</Link>
							<Link to={aaaPath} className="inline-flex items-center gap-2 rounded-xl bg-[#005b6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#004653]"><ArrowLeft size={16} /> Previous: 5.3 AAA</Link>
						</div>
					</article>
					<CCNPEncorTutorialSidebar activeNumber="5.4" />
				</div>
			</div>
		</main>
	);
}
