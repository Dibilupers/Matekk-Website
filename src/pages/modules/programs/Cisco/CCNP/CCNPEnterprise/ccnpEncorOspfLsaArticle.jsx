import { ArrowLeft, BookOpen, Check, Network, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-ospf-lsa";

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

export default function CCNPEncorOspfLsaArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">OSPF LSA Types Tutorial</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 3.4 Infrastructure
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
						OSPF LSA Types Tutorial
					</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Learn how OSPF link-state advertisements describe routes, cross area boundaries, and carry external routing information.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ospf-areas-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Areas and router roles</p>
								<h2 id="ospf-areas-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">LSAs build and synchronize the LSDB</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							OSPF routers exchange Link-State Advertisements (LSAs) and use them to maintain a Link-State Database (LSDB). LSA flooding scope determines which routers receive an advertisement; it is not the same thing as a route being installed in every router’s routing table.
						</p>
						<ReferenceFigure
							fileName="multi-area-topology.jpg"
							alt="OSPF multi-area topology with Area 0, Area 1, Area 2, ABRs, internal routers, and an ASBR"
							caption="Multi-area topology: Area 0 is the backbone; ABRs connect areas, and an ASBR injects external routes. In an NSSA, Type 7 LSAs are used before translation at an ABR."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Internal router">All OSPF interfaces belong to the same area. Its Type 1 Router-LSA describes that router’s links in the area.</InfoCard>
							<InfoCard title="Area Border Router (ABR)">Has interfaces in multiple areas and connects non-backbone areas to Area 0. ABRs originate inter-area Type 3 LSAs and may originate Type 4 LSAs to describe an ASBR.</InfoCard>
							<InfoCard title="Backbone router">Has at least one interface in Area 0. In a normal multi-area design, non-backbone areas connect to Area 0; a virtual link is a special exception.</InfoCard>
							<InfoCard title="Autonomous System Boundary Router (ASBR)">Redistributes routes from another source into OSPF, subject to routing policy. External information is represented by Type 5 LSAs or, inside an NSSA, Type 7 LSAs.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ospf-intra-area-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Intra-area LSAs</p>
							<h2 id="ospf-intra-area-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Types 1 and 2 describe the area topology</h2>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<InfoCard title="Type 1 · Router-LSA">Every OSPF router originates a Router-LSA for each area it belongs to. It describes the router’s links and costs. Type 1 LSAs are flooded only within that area and are not passed through ABRs.</InfoCard>
							<InfoCard title="Type 2 · Network-LSA">On a multi-access network segment that elects a Designated Router (DR), the DR originates a Network-LSA listing the routers attached to that segment. It is flooded within the area; point-to-point links do not elect a DR.</InfoCard>
						</div>
						<p className="mt-5 text-sm leading-6">
							Type 1 and Type 2 LSAs provide the topology information routers use to run the Shortest Path First (SPF) calculation for their own area. Inter-area routes are advertised separately by ABRs.
						</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ospf-inter-area-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Inter-area LSAs</p>
							<h2 id="ospf-inter-area-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Types 3 and 4 cross area boundaries</h2>
						</div>
						<div className="space-y-5">
							<ReferenceFigure
								fileName="type-3-propagation.jpg"
								alt="Type 3 Summary LSA propagation between OSPF Area 1, Area 0, and Area 2 through ABRs"
								caption="Type 3 Summary LSAs: ABRs advertise inter-area network prefixes. The receiving routers calculate O IA routes."
							/>
							<InfoCard title="Type 3 · Summary LSA">An ABR originates Type 3 LSAs to advertise reachable network prefixes from one area into another. These LSAs carry prefix and cost information—not the detailed intra-area topology. The route is typically shown as O IA.</InfoCard>
							<ReferenceFigure
								fileName="type-4-asbr-summary.jpg"
								alt="Type 4 Summary ASBR LSA showing an ABR informing other areas how to reach ASBR R3"
								caption="Type 4 Summary ASBR LSAs identify an ASBR to routers in other areas. The figure labels Area 2 “Stub / Standard”; read it as a standard area here, because stub areas do not receive Type 4 LSAs."
							/>
							<InfoCard title="Type 4 · ASBR Summary LSA">An ABR originates a Type 4 LSA to tell routers in other areas how to reach an ASBR. Routers in the ASBR’s own area already learn its location from the Type 1 LSA, so they do not need a Type 4 for that ASBR.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ospf-external-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · External LSAs</p>
							<h2 id="ospf-external-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Types 5 and 7 carry redistributed routes</h2>
						</div>
						<div className="space-y-5">
							<ReferenceFigure
								fileName="type-5-external-propagation.jpg"
								alt="Type 5 external LSA propagation from ASBR R3 through OSPF Area 1, Area 0, and a standard Area 2"
								caption="Type 5 External LSAs: an ASBR advertises redistributed external prefixes across the OSPF domain, except into areas that block Type 5 LSAs."
							/>
							<div className="grid gap-4 sm:grid-cols-2">
								<InfoCard title="Type 5 · AS-External LSA">An ASBR originates Type 5 LSAs for external prefixes. They are flooded throughout the OSPF domain except into stub areas; an NSSA uses Type 7 LSAs instead. Routes are shown as O E1 or O E2.</InfoCard>
								<InfoCard title="Type 7 · NSSA External LSA">An ASBR inside a Not-So-Stubby Area (NSSA) originates Type 7 LSAs, which remain within the NSSA. An ABR can translate eligible Type 7 LSAs into Type 5 LSAs when advertising them outside the NSSA. Routes are shown as O N1 or O N2.</InfoCard>
							</div>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5 text-sm leading-6">
							<ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p><strong className="text-[#071126]">Diagram note:</strong> The Type 5 propagation figure shows Area 2 as a standard area. Type 5 LSAs do not enter a stub area; NSSAs use Type 7 LSAs and an ABR may translate them to Type 5.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ospf-summary-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Quick reference</p>
							<h2 id="ospf-summary-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">LSA type, origin, scope, and route code</h2>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[760px] border-collapse text-left text-sm">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Type</th><th className="px-4 py-3">Name</th><th className="px-4 py-3">Originated by</th><th className="px-4 py-3">Scope / route code</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">1</td><td className="px-4 py-3">Router-LSA</td><td className="px-4 py-3">Every router</td><td className="px-4 py-3">Area-local topology; O</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">2</td><td className="px-4 py-3">Network-LSA</td><td className="px-4 py-3">DR on multi-access segment</td><td className="px-4 py-3">Area-local topology; O</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">3</td><td className="px-4 py-3">Summary / Network-Summary</td><td className="px-4 py-3">ABR</td><td className="px-4 py-3">Inter-area prefix; O IA</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">4</td><td className="px-4 py-3">ASBR-Summary</td><td className="px-4 py-3">ABR</td><td className="px-4 py-3">ASBR reachability in other areas</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">5</td><td className="px-4 py-3">AS-External</td><td className="px-4 py-3">ASBR</td><td className="px-4 py-3">OSPF domain except stub areas; O E1 / O E2</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">7</td><td className="px-4 py-3">NSSA External</td><td className="px-4 py-3">ASBR in an NSSA</td><td className="px-4 py-3">NSSA-local, may translate to Type 5; O N1 / O N2</td></tr>
								</tbody>
							</table>
						</div>
						<div className="mt-5 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<strong className="text-[#071126]">Other type numbers:</strong> Type 6 is associated with MOSPF and is rarely used. Do not treat Type 8 as a BGP LSA: Type 8 is the Link-LSA in OSPFv3. OSPFv2 Types 9–11 are Opaque LSAs; less common types and their support depend on the OSPF version and platform.
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8">
						<h2 className="text-2xl font-bold text-[#071126]">OSPF LSA review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Types 1 and 2 describe intra-area topology and do not cross ABRs.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Type 3 advertises inter-area prefixes; Type 4 describes how to reach an ASBR.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Type 5 carries external routes; Type 7 is used inside an NSSA.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />LSA flooding scope and route-table installation are related but distinct.</li>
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
