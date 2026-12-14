import { ArrowLeft, BookOpen, Check, Network, ShieldCheck, Timer, Users } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-glbp";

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

export default function CCNPEncorGlbpArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Gateway Load Balancing Protocol (GLBP) Tutorial</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 3.2 Infrastructure
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
						Gateway Load Balancing Protocol (GLBP) Tutorial
					</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Learn how GLBP combines first-hop gateway redundancy with active load balancing while hosts continue to use a single virtual IP address.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="glbp-roles-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Protocol architecture</p>
								<h2 id="glbp-roles-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">GLBP gateway and forwarder roles</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							GLBP is a Cisco-proprietary First Hop Redundancy Protocol. Multiple gateways share one virtual IP address, while GLBP assigns virtual MAC addresses so several gateways can forward host traffic at the same time. This differs from a typical active/standby arrangement, where standby gateways wait for a failure.
						</p>
						<ReferenceFigure
							fileName="glbp-topology.jpeg"
							alt="GLBP topology showing four routers sharing virtual IP 10.10.10.100, with R4 as AVG and all four routers as active virtual forwarders"
							caption="GLBP topology: R4 is the Active Virtual Gateway (AVG); R1–R4 forward traffic using their assigned virtual MAC addresses."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Active Virtual Gateway (AVG)">The elected control gateway. It assigns virtual MAC addresses to forwarders and responds to hosts’ ARP requests for the virtual IP.</InfoCard>
							<InfoCard title="Standby Virtual Gateway (SVG)">The gateway prepared to take over the AVG role if the current AVG becomes unavailable.</InfoCard>
							<InfoCard title="Active Virtual Forwarder (AVF)">A gateway that forwards packets sent to its assigned virtual MAC. A GLBP group supports up to four active virtual forwarders.</InfoCard>
							<InfoCard title="Standby Virtual Forwarder (SVF)">A gateway ready to assume a failed forwarder’s virtual MAC so traffic can continue using the same address.</InfoCard>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<Users size={20} className="mt-0.5 shrink-0 text-[#005b6b]" />
							<p><strong className="text-[#071126]">Virtual MAC format:</strong> GLBP uses <code>0007.b400.xxyy</code>; <code>xx</code> identifies the GLBP group and <code>yy</code> identifies the forwarder (01–04).</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="glbp-forwarding-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Traffic flow and recovery</p>
							<h2 id="glbp-forwarding-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">How GLBP forwards traffic and handles failures</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							In the example, four gateways share virtual IP <code>10.10.10.100</code>. R4 is the AVG and R3 is the SVG; all four routers act as AVFs.
						</p>
						<ol className="grid gap-3">
							<StepCard number="1" title="ARP responses">Hosts ARP for the shared virtual IP. The AVG replies with a forwarder virtual MAC; load-balancing mode determines which MAC is offered to each host.</StepCard>
							<StepCard number="2" title="Distributed forwarding">Each host sends traffic to its assigned virtual MAC, allowing multiple gateways to forward traffic simultaneously.</StepCard>
							<StepCard number="3" title="Hello messages">GLBP peers exchange hello packets every three seconds using multicast address <code>224.0.0.102</code> and UDP port <code>3222</code>.</StepCard>
							<StepCard number="4" title="AVG failure">If the AVG fails, the SVG takes over the AVG role. The new AVG can assume the failed gateway’s forwarder virtual MAC and advertise the change so traffic can recover.</StepCard>
							<StepCard number="5" title="AVF failure">If a forwarder fails, a standby forwarder takes over its virtual MAC, preserving the destination MAC expected by hosts.</StepCard>
						</ol>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="glbp-options-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Timer size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Configuration concepts</p>
								<h2 id="glbp-options-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Load balancing, tracking, and authentication</h2>
							</div>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[680px] border-collapse text-left">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Feature</th><th className="px-4 py-3">Behavior / options</th><th className="px-4 py-3">Key detail</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Round-robin</td><td className="px-4 py-3">Default mode; cycles through AVF virtual MAC addresses in ARP replies.</td><td className="px-4 py-3">Shares assignments across hosts.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Weighted</td><td className="px-4 py-3">Allocates ARP replies according to each gateway’s configured weight.</td><td className="px-4 py-3">Higher-capacity gateways can receive more traffic.</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Host-dependent</td><td className="px-4 py-3">Maps a host MAC address consistently to an AVF virtual MAC.</td><td className="px-4 py-3">Keeps a client mapped to the same gateway.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Interface tracking</td><td className="px-4 py-3">Can decrement an AVF’s weighting when a tracked interface or object fails.</td><td className="px-4 py-3">A lower weight can trigger forwarder takeover.</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Authentication</td><td className="px-4 py-3">Supports no authentication, plain text, or MD5-based authentication.</td><td className="px-4 py-3">Avoid plain-text keys on untrusted links; MD5 is legacy and not considered secure for modern cryptographic use.</td></tr>
								</tbody>
							</table>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5 text-sm leading-6">
							<ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p><strong className="text-[#071126]">Exam and platform note:</strong> GLBP is not part of the current core Cisco ENCOR syllabus, but may appear in practice questions and legacy environments. Platform support varies; verify support on the target device.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8">
						<h2 className="text-2xl font-bold text-[#071126]">GLBP review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />A single virtual IP is shared while multiple AVFs actively forward traffic.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The AVG answers ARP requests and assigns AVF virtual MAC addresses.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Round-robin, weighted, and host-dependent modes control MAC assignment.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The SVG and standby forwarders are ready to take over during failures.</li>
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
