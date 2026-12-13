import { ArrowLeft, ArrowRight, BookOpen, Check, MapPin, Network } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-lisp";

function ReferenceFigure({ fileName, alt, caption }) {
	return (
		<figure className="overflow-hidden rounded-2xl border border-[#d6e5e7] bg-white">
			<img
				src={`${imageDirectory}/${fileName}`}
				alt={alt}
				loading="lazy"
				className="h-auto w-full bg-white object-contain"
			/>
			<figcaption className="border-t border-[#e4ecec] px-4 py-3 text-sm leading-6 text-[#66738d] sm:px-5">
				{caption}
			</figcaption>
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

function StepCard({ number, title, children }) {
	return (
		<li className="flex gap-4 rounded-2xl border border-[#d6e5e7] bg-white p-5">
			<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0865c2] text-sm font-bold text-white">{number}</span>
			<div>
				<h3 className="font-bold text-[#071126]">{title}</h3>
				<p className="mt-1 text-sm leading-6">{children}</p>
			</div>
		</li>
	);
}

export default function CCNPEncorLispArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">LISP Tutorial</span>
				</nav>

				<header className="mb-8 overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 2.2 Virtualization
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">LISP Tutorial</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						The Locator/ID Separation Protocol (LISP) separates endpoint identity from network location.
						Its EID-to-RLOC mapping system helps hosts keep their identity as their point of attachment changes.
					</p>
				</header>

				<article className="space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="lisp-addressing-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><MapPin size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Separate identity and location</p>
								<h2 id="lisp-addressing-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">EID and RLOC</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							In traditional IP routing, an address represents both a device’s identity and its location.
							When a host moves, its address may need to change. LISP separates these roles: Endpoint
							Identifiers (EIDs) are assigned to end hosts, while Routing Locators (RLOCs) identify
							devices—primarily routers—in the global routing system.
						</p>
						<ReferenceFigure
							fileName="Figure_1_EID_vs_RLOC_Separation.png"
							alt="Comparison of traditional IP addressing with LISP EID identity and RLOC location separation"
							caption="Figure 1: LISP separates endpoint identity (EID) from routing location (RLOC)."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Endpoint Identifier (EID)">The end-host address that identifies a device. With LISP, the EID can stay the same when the host changes location.</InfoCard>
							<InfoCard title="Routing Locator (RLOC)">The address of a router that provides the host’s current network location. The RLOC mapping can be updated when the host moves.</InfoCard>
						</div>
						<div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<Network size={20} className="shrink-0 text-[#005b6b]" />
							<p>LISP uses a distributed EID-to-RLOC mapping architecture. The separation can improve routing scalability, multihoming efficiency, and ingress traffic engineering.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="lisp-flow-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Packet lookup and forwarding</p>
							<h2 id="lisp-flow-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">How PC1 reaches PC2</h2>
						</div>
						<ReferenceFigure
							fileName="Figure_2_Packet_Lookup_and_Forwarding_Flow.png"
							alt="Five-step LISP packet flow from PC1 through an ITR and LISP mapping lookup to an ETR and PC2"
							caption="Figure 2: The ITR resolves the destination EID, encapsulates the packet, and forwards it to the destination RLOC."
						/>
						<ol className="mt-5 grid gap-3">
							<StepCard number="1" title="PC1 sends to its default gateway">PC1 sends traffic for PC2 to R1. The end host does not need to know that LISP is in use.</StepCard>
							<StepCard number="2" title="R1 looks up the destination EID">If R1 has no mapping for EID 5.5.5.5 in its map cache, its ITR function queries the mapping system.</StepCard>
							<StepCard number="3" title="The mapping system returns the RLOC">R3 provides the mapping for EID 5.5.5.5: RLOC 20.20.20.1. R1 stores the mapping in its map cache.</StepCard>
							<StepCard number="4" title="R1 encapsulates and forwards">The ITR encapsulates the original packet and forwards it across the LISP core toward the destination RLOC.</StepCard>
							<StepCard number="5" title="R2 delivers to PC2">R2’s ETR function decapsulates the packet and forwards it to PC2. PC2 does not need to know that LISP is in use.</StepCard>
						</ol>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Ingress Tunnel Router (ITR)">Finds EID-to-RLOC mappings for outbound traffic and encapsulates packets toward the mapped RLOC.</InfoCard>
							<InfoCard title="Egress Tunnel Router (ETR)">Publishes mappings for its site, responds to mapping requests, and decapsulates incoming LISP traffic for local delivery.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="lisp-registration-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Publish and resolve mappings</p>
							<h2 id="lisp-registration-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Map-Register, Map-Notify, and Map-Request</h2>
						</div>
						<div className="grid gap-8">
							<div>
								<h3 className="mb-4 text-xl font-bold text-[#071126]">ETR registration</h3>
								<ReferenceFigure
									fileName="Figure_3_ETR_Map_Register_and_Map_Notify.png"
									alt="ETR R2 registering EID 5.5.5.5 and RLOC 20.20.20.1 with a Map Server and receiving Map-Notify"
									caption="Figure 3: An ETR registers its EID-to-RLOC mapping with the Map Server."
								/>
								<p className="mt-4 text-sm leading-6">
									R2 sends a periodic Map-Register message to R3, the Map Server (MS), to advertise
									EID 5.5.5.5 at RLOC 20.20.20.1. The Map Server stores the mapping and confirms
									registration with a Map-Notify message.
								</p>
							</div>
							<div>
								<h3 className="mb-4 text-xl font-bold text-[#071126]">ITR mapping lookup</h3>
								<ReferenceFigure
									fileName="Figure_4_ITR_Map_Request_and_Map_Reply.png"
									alt="ITR R1 querying a Map Resolver for EID 5.5.5.5 and receiving RLOC 20.20.20.1"
									caption="Figure 4: The ITR asks the Map Resolver to find the destination RLOC."
								/>
								<p className="mt-4 text-sm leading-6">
									When R1 needs a mapping, it sends a Map-Request for EID 5.5.5.5 to a Map Resolver
									(MR). The resolver processes the lookup and returns a Map-Reply with RLOC 20.20.20.1.
								</p>
							</div>
						</div>
						<div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<span className="font-semibold text-[#071126]">Mapping lifecycle</span>
							<span>Map-Register</span><ArrowRight size={16} aria-hidden="true" />
							<span>Map-Notify</span><span className="px-1 text-[#95a2b3]" aria-hidden="true">·</span>
							<span>Map-Request</span><ArrowRight size={16} aria-hidden="true" />
							<span>Map-Reply</span>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="lisp-roles-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · LISP device roles</p>
							<h2 id="lisp-roles-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">xTR, Map Server, and Map Resolver</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							ITR and ETR functions are commonly combined in one device called an xTR, often deployed on a
							LISP site’s customer-premises router. Map Server and Map Resolver functions are also often
							combined. If they are separate, the Map Resolver forwards Map-Request messages to the
							appropriate Map Server.
						</p>
						<ReferenceFigure
							fileName="Figure_5_xTR_Deployment_with_MS_MR.png"
							alt="LISP deployment with combined ITR and ETR xTR routers at both sites and an MS/MR device"
							caption="Figure 5: Combined xTR routers connect LISP sites through an MS/MR mapping service."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-3">
							<InfoCard title="xTR">Combines ITR and ETR functions at a LISP site, handling both outbound and inbound LISP traffic.</InfoCard>
							<InfoCard title="Map Server (MS)">Receives ETR registrations and maintains EID-to-RLOC mapping information.</InfoCard>
							<InfoCard title="Map Resolver (MR)">Receives mapping queries from ITRs and resolves them through the mapping system.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="lisp-proxy-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Interoperability</p>
							<h2 id="lisp-proxy-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Connecting LISP and non-LISP sites</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Proxy Tunnel Routers help LISP sites communicate with legacy sites that do not run LISP.
							PITR and PETR functions are commonly combined in one device called a PxTR.
						</p>
						<div className="grid gap-4 sm:grid-cols-2">
							<div className="rounded-2xl border border-[#d6e5e7] bg-[#f7fafa] p-5">
								<div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f3f4] text-[#005b6b]"><ArrowRight size={18} /></span><h3 className="font-bold text-[#071126]">Proxy ITR (PITR)</h3></div>
								<p className="mt-3 text-sm leading-6">Receives traffic from non-LISP sites, advertises aggregated EID prefixes on behalf of LISP sites, and encapsulates legacy Internet traffic toward destination RLOCs.</p>
							</div>
							<div className="rounded-2xl border border-[#d6e5e7] bg-[#f7fafa] p-5">
								<div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f3f4] text-[#005b6b]"><ArrowLeft size={18} /></span><h3 className="font-bold text-[#071126]">Proxy ETR (PETR)</h3></div>
								<p className="mt-3 text-sm leading-6">Decapsulates traffic from LISP sites for delivery to non-LISP sites. It can help with strict unicast Reverse Path Forwarding (uRPF) checks and mixed IPv4/IPv6 transit paths.</p>
							</div>
						</div>
						<div className="mt-5 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<strong className="text-[#071126]">PxTR:</strong> A device combining PITR and PETR functions to bridge traffic between non-LISP and LISP domains. This section follows the PDF text; only the supplied Figures 1–5 are used.
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8" aria-labelledby="lisp-summary-title">
						<h2 id="lisp-summary-title" className="text-2xl font-bold text-[#071126]">LISP summary</h2>
						<ul className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />EIDs identify endpoints; RLOCs identify their network locations.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The mapping system lets an ITR resolve a destination EID to an RLOC.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />ETRs register mappings; ITRs look them up and encapsulate traffic.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />PITR/PETR proxy functions help interconnect LISP and non-LISP sites.</li>
						</ul>
					</section>
				</article>

				<div className="mt-8 border-t border-[#d6e5e7] pt-5">
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="inline-flex items-center gap-2 rounded-full border border-[#c9dfe2] bg-white px-5 py-2.5 text-sm font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]">
						<ArrowLeft size={16} /> Back to all lessons
					</Link>
				</div>
			</div>
		</main>
	);
}
