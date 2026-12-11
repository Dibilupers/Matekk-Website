import { ArrowLeft, BookOpen, Check, Network, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

function InfoCard({ title, children }) {
	return (
		<div className="rounded-2xl border border-[#d6e5e7] bg-[#f7fafa] p-5">
			<h3 className="font-bold text-[#071126]">{title}</h3>
			<p className="mt-2 text-sm leading-6">{children}</p>
		</div>
	);
}

export default function CCNPEncorBgpArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Border Gateway Protocol (BGP) Tutorial</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 3.3 Infrastructure
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
						Border Gateway Protocol (BGP) Tutorial
					</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Understand autonomous systems, iBGP and eBGP, route attributes, path selection, and common ISP connection designs.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="bgp-architecture-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Protocol architecture</p>
								<h2 id="bgp-architecture-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">BGP connects autonomous systems</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							An Autonomous System (AS) is a network or group of networks administered under a common routing policy. Interior Gateway Protocols (IGPs), such as OSPF or EIGRP, exchange routes within an organization; Border Gateway Protocol (BGP) exchanges routes between autonomous systems. BGP is the Internet’s inter-domain routing protocol.
						</p>
						<figure className="overflow-hidden rounded-2xl border border-[#d6e5e7] bg-white">
							<img src="/images/ccnp-bgp/bgp-architecture.jpeg" alt="BGP architecture diagram showing IGP and iBGP within autonomous systems and eBGP between three autonomous systems" loading="lazy" className="h-auto w-full bg-white object-contain" />
							<figcaption className="border-t border-[#e4ecec] px-4 py-3 text-sm leading-6 text-[#66738d] sm:px-5">
								BGP architecture: IGP handles internal reachability, iBGP distributes BGP routes inside an AS, and eBGP exchanges routes across AS boundaries.
							</figcaption>
						</figure>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="BGP speaker and peer">A BGP speaker runs the protocol. Two speakers become peers (neighbors) after establishing a TCP session, normally on port 179, to exchange routing information.</InfoCard>
							<InfoCard title="iBGP and eBGP">iBGP peers belong to the same AS; eBGP peers belong to different ASes. iBGP peers need IP reachability but not necessarily a direct link. eBGP is commonly directly connected, though multihop eBGP is also possible.</InfoCard>
							<InfoCard title="Prefixes">A prefix is a network route expressed in CIDR notation, such as <code>203.0.113.0/24</code>. BGP advertises reachable prefixes and the path information associated with them.</InfoCard>
							<InfoCard title="AS numbers">ASNs identify routing domains. Four-byte ASNs are supported; private-use ranges include <code>64512–65534</code> and <code>4200000000–4294967294</code>. Check current IANA allocation guidance when working with public ASNs.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="bgp-path-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Path control</p>
							<h2 id="bgp-path-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">How BGP chooses and controls routes</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							BGP is a path-vector protocol. It carries reachability and path attributes rather than selecting routes solely by bandwidth or hop count. The <code>AS_PATH</code> records the autonomous systems a route has crossed and helps detect routing loops. BGP applies a best-path process and configured policy; the shortest AS path is only one possible factor, not a universal rule that always wins.
						</p>
						<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[680px] border-collapse text-left">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Attribute</th><th className="px-4 py-3">Purpose</th><th className="px-4 py-3">Typical use</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">LOCAL_PREF</td><td className="px-4 py-3">Communicates a preferred exit path within an AS.</td><td className="px-4 py-3">Higher value is preferred; commonly used to influence outbound traffic.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">AS_PATH</td><td className="px-4 py-3">Lists ASNs traversed by an advertised route.</td><td className="px-4 py-3">Loop detection and path policy; a shorter path may be preferred after earlier decision criteria.</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">MED</td><td className="px-4 py-3">Suggests an entry point into an AS to a neighboring AS.</td><td className="px-4 py-3">Lower is preferred when the comparison is applicable; it is not a universal cross-provider preference.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">NEXT_HOP</td><td className="px-4 py-3">Identifies the next router toward the destination prefix.</td><td className="px-4 py-3">Must be reachable for the route to be usable.</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Weight (Cisco)</td><td className="px-4 py-3">Cisco-local attribute used in the best-path decision.</td><td className="px-4 py-3">Higher is preferred; it is not advertised to BGP peers.</td></tr>
								</tbody>
							</table>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#005b6b]" />
							<p><strong className="text-[#071126]">Policy reminder:</strong> BGP can influence outbound and inbound traffic through route attributes and filtering, but inbound path choice is ultimately made by the remote AS. Advertise only authorized prefixes and apply appropriate route filters.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="bgp-isp-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · ISP connectivity</p>
							<h2 id="bgp-isp-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Common enterprise connection designs</h2>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[720px] border-collapse text-left">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Design</th><th className="px-4 py-3">Topology</th><th className="px-4 py-3">Routing consideration</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Single-homed</td><td className="px-4 py-3">One company-to-ISP connection.</td><td className="px-4 py-3">A default route and static return routing are often sufficient; BGP may still be used when operational requirements call for it.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Dual-homed</td><td className="px-4 py-3">Two links to the same ISP.</td><td className="px-4 py-3">BGP can support path selection or failover; actual redundancy depends on the provider and physical design.</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Single multihomed</td><td className="px-4 py-3">One company router connects to multiple ISPs.</td><td className="px-4 py-3">BGP supports exchanging routes and applying policy across providers; the single company router remains a failure point.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Dual multihomed</td><td className="px-4 py-3">Multiple company routers connect to multiple ISPs.</td><td className="px-4 py-3">BGP enables route exchange and policy across redundant paths, while reducing—but not eliminating—single-device failure risks.</td></tr>
								</tbody>
							</table>
						</div>
						<p className="mt-5 text-sm leading-6">
							BGP is also used in service-provider and data-center designs, including MPLS VPN route distribution. The number of routes and operational complexity depend on the deployment; a full Internet routing table is large and changes over time.
						</p>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8">
						<h2 className="text-2xl font-bold text-[#071126]">BGP review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />IGPs exchange routes within an AS; BGP exchanges routes between ASes.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />iBGP peers share an AS; eBGP peers have different ASNs.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />BGP uses TCP port 179 and path attributes to apply routing policy.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The shortest AS_PATH does not always determine the selected route.</li>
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
