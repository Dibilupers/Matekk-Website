import { ArrowLeft, BookOpen, Check, Network, Settings2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-etherchannel";

function ReferenceFigure({ fileName, alt, caption }) {
	return (
		<figure className="overflow-hidden rounded-2xl border border-[#d6e5e7] bg-white">
			<img src={`${imageDirectory}/${fileName}`} alt={alt} loading="lazy" className="h-auto w-full bg-white object-contain" />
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

export default function CCNPEncorEtherChannelArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">EtherChannel Tutorial</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 3.8 Infrastructure
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">EtherChannel Tutorial</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Understand how switches bundle physical links into one logical port-channel for additional aggregate capacity and link resiliency, and how LACP negotiates a bundle.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="etherchannel-overview-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Link aggregation</p>
								<h2 id="etherchannel-overview-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Several links, one logical interface</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							EtherChannel groups compatible physical Ethernet links between two devices and presents them as one logical port-channel. The logical interface can operate as a Layer 2 trunk or access link, or as a Layer 3 routed interface, depending on the design and platform.
						</p>
						<ReferenceFigure
							fileName="figure-1.jpeg"
							alt="Two switches connected by two physical Fast Ethernet links bundled into an LACP port-channel trunk"
							caption="Two physical links form one logical port-channel. Per-flow hashing distributes traffic across available member links."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Aggregate capacity">Multiple links can carry different flows at the same time. A single flow is generally kept on one member link by the load-balancing hash, so one flow does not usually receive the sum of all member-link bandwidth.</InfoCard>
							<InfoCard title="Resiliency">If a member link fails, the port-channel can continue over remaining active members, subject to minimum-link settings and remaining capacity.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="etherchannel-protocols-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Settings2 size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Negotiation modes</p>
								<h2 id="etherchannel-protocols-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">LACP, PAgP, and static mode</h2>
							</div>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[680px] border-collapse text-left text-sm">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Protocol</th><th className="px-4 py-3">Mode on one side</th><th className="px-4 py-3">Compatible peer mode</th><th className="px-4 py-3">Key behavior</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">LACP (IEEE 802.1AX)</td><td className="px-4 py-3">active</td><td className="px-4 py-3">active or passive</td><td className="px-4 py-3">Active initiates; passive responds. Passive/passive does not negotiate a channel.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">PAgP (Cisco)</td><td className="px-4 py-3">desirable</td><td className="px-4 py-3">desirable or auto</td><td className="px-4 py-3">Desirable initiates; auto responds. Auto/auto does not negotiate a channel.</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Static</td><td className="px-4 py-3">on</td><td className="px-4 py-3">on</td><td className="px-4 py-3">No negotiation protocol; both ends must be configured consistently.</td></tr>
								</tbody>
							</table>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5 text-sm leading-6">
							<ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p><strong className="text-[#071126]">Match the protocol:</strong> LACP, PAgP, and static <code>on</code> are not interchangeable. Configure compatible modes on both ends; a mismatch can leave links unbundled or create a forwarding loop.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="etherchannel-config-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Cisco IOS configuration</p>
							<h2 id="etherchannel-config-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Configure an LACP trunk</h2>
						</div>
						<p className="mb-5 text-base leading-7">Both switches use LACP active mode in this example. The port-channel group number is locally significant; matching link settings and compatible trunk parameters are what matter between neighbors.</p>
						<div className="grid gap-5 lg:grid-cols-2">
							<div>
								<h3 className="mb-2 font-bold text-[#071126]">Switch A</h3>
								<pre className="overflow-x-auto rounded-2xl bg-[#111a2d] p-5 text-sm leading-6 text-white"><code>{`interface range FastEthernet0/0 - 1
 channel-group 1 mode active
!
interface Port-channel1
 switchport mode trunk
 switchport trunk allowed vlan 10,20`}</code></pre>
							</div>
							<div>
								<h3 className="mb-2 font-bold text-[#071126]">Switch B</h3>
								<pre className="overflow-x-auto rounded-2xl bg-[#111a2d] p-5 text-sm leading-6 text-white"><code>{`interface range FastEthernet0/5 - 6
 channel-group 1 mode active
!
interface Port-channel1
 switchport mode trunk
 switchport trunk allowed vlan 10,20`}</code></pre>
							</div>
						</div>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Member-link consistency">Use compatible speed, duplex, Layer 2/Layer 3 mode, VLAN, and trunk settings across all members and both ends. Configure the logical port-channel and verify the platform’s member-port requirements.</InfoCard>
							<InfoCard title="Load balancing">A platform-specific hash based on source/destination MAC, IP, or transport fields selects a member for each flow. A more even distribution depends on the traffic patterns and supported hashing options.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="etherchannel-verify-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Verification and troubleshooting</p>
							<h2 id="etherchannel-verify-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Confirm the bundle is in use</h2>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[640px] border-collapse text-left text-sm">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Command</th><th className="px-4 py-3">What to inspect</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3"><code>show etherchannel summary</code></td><td className="px-4 py-3">Protocol, port-channel state, and member flags. Bundled members are commonly marked <code>P</code>; check platform output for details.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3"><code>show etherchannel 1 port-channel</code></td><td className="px-4 py-3">Detailed state and membership for channel group 1.</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3"><code>show lacp neighbor</code></td><td className="px-4 py-3">LACP partner information and whether the expected peer is detected.</td></tr>
								</tbody>
							</table>
						</div>
						<p className="mt-5 text-sm leading-6">If a member is not bundled, compare channel protocol and mode, speed/duplex, trunk or access configuration, VLAN settings, and port-channel compatibility on both devices. Command availability and output vary by platform and software version.</p>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8">
						<h2 className="text-2xl font-bold text-[#071126]">EtherChannel review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />EtherChannel presents compatible member links as one logical port-channel.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />LACP active/passive and PAgP desirable/auto require at least one initiating side.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Static <code>on</code> mode must be configured at both ends and does not negotiate.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Traffic is distributed per flow; verify member state and hashing on the target platform.</li>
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
