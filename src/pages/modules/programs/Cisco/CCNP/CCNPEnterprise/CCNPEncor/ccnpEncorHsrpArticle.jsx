import { ArrowLeft, BookOpen, Check, Network, ShieldCheck, Timer } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-hsrp";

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

export default function CCNPEncorHsrpArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Hot Standby Router Protocol (HSRP) Tutorial</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 3.7 Infrastructure
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Hot Standby Router Protocol (HSRP) Tutorial</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Learn how HSRP provides first-hop gateway redundancy with a shared virtual IP and MAC address, and how its active and standby routers handle failover.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hsrp-gateway-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · First-hop redundancy</p>
								<h2 id="hsrp-gateway-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Give hosts one resilient default gateway</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							With one gateway router, its failure can disconnect the LAN from destinations beyond that router. HSRP lets multiple routers in the same LAN act as one logical default gateway, so hosts use a virtual IP instead of changing their configured gateway when router roles change.
						</p>
						<div className="grid gap-5">
							<ReferenceFigure
								fileName="figure-1.jpeg"
								alt="LAN hosts and switch connected to a single gateway router, illustrating a single point of failure"
								caption="A single gateway is a single point of failure; adding a second router provides a path for gateway redundancy."
							/>
							<ReferenceFigure
								fileName="figure-2.jpeg"
								alt="Two HSRP routers connected to the same LAN, sharing virtual default gateway address 192.168.1.254"
								caption="With HSRP, hosts keep using the shared virtual IP address even when the active router changes."
							/>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hsrp-roles-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Virtual router and roles</p>
							<h2 id="hsrp-roles-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Active, standby, and virtual addresses</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Each participating interface joins an HSRP group and shares its virtual IP configuration. The active router forwards packets sent to the virtual MAC, while the standby router monitors the group and is prepared to take over. Other routers in the group can remain in the listen state.
						</p>
						<ReferenceFigure
							fileName="figure-3.jpeg"
							alt="HSRP virtual router represented by a shared virtual IP and virtual MAC in front of active and standby routers"
							caption="Hosts resolve the HSRP virtual IP to a virtual MAC; the active router currently answers and forwards for the group."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-3">
							<InfoCard title="Virtual IP">The default gateway address configured on hosts, usually delivered through DHCP. It must be in the LAN subnet and must not conflict with a real interface address.</InfoCard>
							<InfoCard title="Active router">The elected router that forwards traffic for the HSRP group and sends periodic hello messages.</InfoCard>
							<InfoCard title="Standby router">The router selected to monitor the active router and assume the forwarding role if the active router becomes unavailable.</InfoCard>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#005b6b]" />
							<p><strong className="text-[#071126]">Election behavior:</strong> The highest configured priority wins (default 100); a tie is resolved using the highest interface IP address. Preemption is disabled by default, so configure <code>standby ... preempt</code> when a higher-priority router should reclaim the active role after recovery.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hsrp-failover-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Timer size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Failure detection</p>
								<h2 id="hsrp-failover-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">How HSRP failover works</h2>
							</div>
						</div>
						<ReferenceFigure
							fileName="figure-4.jpeg"
							alt="HSRP active router failure followed by the standby router becoming active and taking over the virtual gateway"
							caption="When the active router is lost, the standby router takes over the virtual gateway; traffic recovery can still take time while the network reconverges."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Hello and hold timers">The common default hello interval is 3 seconds and hold time is 10 seconds. Peers use hello messages to track group state; timers can be tuned consistently across the group.</InfoCard>
							<InfoCard title="Tracked objects">Interface or object tracking can lower a router’s priority when an important upstream path fails, allowing a healthier peer to become active when election and preemption settings permit.</InfoCard>
						</div>
						<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[620px] border-collapse text-left text-sm">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Version</th><th className="px-4 py-3">IPv4 hello multicast</th><th className="px-4 py-3">Virtual MAC pattern</th><th className="px-4 py-3">Group range</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">HSRPv1</td><td className="px-4 py-3">224.0.0.2</td><td className="px-4 py-3"><code>0000.0c07.acXX</code></td><td className="px-4 py-3">0–255</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">HSRPv2</td><td className="px-4 py-3">224.0.0.102</td><td className="px-4 py-3"><code>0000.0c9f.fXXX</code></td><td className="px-4 py-3">0–4095</td></tr>
								</tbody>
							</table>
						</div>
						<p className="mt-4 text-sm leading-6">HSRP hello messages use UDP port 1985, and the group number is represented in hexadecimal in the virtual MAC. HSRPv2 also supports IPv6; the virtual address and multicast behavior depend on the address family and platform.</p>
						<div className="mt-6" aria-labelledby="hsrp-states-title">
							<h3 id="hsrp-states-title" className="mb-3 text-lg font-bold text-[#071126]">HSRP states</h3>
							<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
								<table className="w-full min-w-[620px] border-collapse text-left text-sm">
									<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">State</th><th className="px-4 py-3">Purpose</th></tr></thead>
									<tbody>
										<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Initial</td><td className="px-4 py-3">HSRP is not yet running on the interface or the configuration has changed.</td></tr>
										<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Learn</td><td className="px-4 py-3">The router is learning the virtual IP address and waiting for information from the active router.</td></tr>
										<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Listen</td><td className="px-4 py-3">The router knows the virtual address but is neither active nor standby.</td></tr>
										<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Speak</td><td className="px-4 py-3">The router sends hellos and participates in the active/standby election.</td></tr>
										<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Standby</td><td className="px-4 py-3">The elected backup monitors the active router and can take over if it fails.</td></tr>
										<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Active</td><td className="px-4 py-3">The elected router forwards packets for the virtual gateway and sends hellos.</td></tr>
									</tbody>
								</table>
							</div>
							<p className="mt-3 text-sm leading-6">Routers do not necessarily pass through every state. Typically, one router is active, one is standby, and additional group members remain in listen.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hsrp-config-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Cisco IOS configuration</p>
							<h2 id="hsrp-config-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Configure an HSRP group</h2>
						</div>
						<p className="mb-5 text-base leading-7">This example uses HSRPv2 group 10 on the LAN-facing interface. Router 1 has the higher priority and tracks its upstream interface; use the virtual address as the hosts’ default gateway.</p>
						<pre className="overflow-x-auto rounded-2xl bg-[#111a2d] p-5 text-sm leading-6 text-white"><code>{`! Router 1
interface GigabitEthernet0/0
 ip address 192.0.2.1 255.255.255.0
 standby version 2
 standby 10 ip 192.0.2.254
 standby 10 priority 110
 standby 10 preempt
 standby 10 track GigabitEthernet0/1 20

! Router 2
interface GigabitEthernet0/0
 ip address 192.0.2.2 255.255.255.0
 standby version 2
 standby 10 ip 192.0.2.254
 standby 10 priority 100
 standby 10 preempt`}</code></pre>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Verify group state"><code>show standby brief</code> provides a concise view of group, virtual IP, active router, and standby router. Use <code>show standby</code> for detailed timers and priorities.</InfoCard>
							<InfoCard title="Plan the failover path">HSRP only provides gateway redundancy on the configured LAN. Both routers still need working upstream connectivity, compatible group settings, and appropriate routing to destinations.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8">
						<h2 className="text-2xl font-bold text-[#071126]">HSRP review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Hosts use a shared virtual IP and MAC rather than a router’s physical address.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Only the active router forwards for the group; the standby router is ready to take over.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Priority, preemption, and tracking influence which router becomes active.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />A failover can briefly interrupt traffic; HSRP does not remove all convergence or upstream-path dependencies.</li>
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
