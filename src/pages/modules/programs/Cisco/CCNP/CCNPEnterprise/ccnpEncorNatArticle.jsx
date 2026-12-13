import { ArrowLeft, BookOpen, Check, Network, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-nat";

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

export default function CCNPEncorNatArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Network Address Translation (NAT) Tutorial</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 3.5 Infrastructure
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Network Address Translation (NAT) Tutorial</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Understand how routers translate IP addresses, distinguish static and dynamic NAT from PAT, and read Cisco’s inside/outside address terminology.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="nat-overview-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Translation fundamentals</p>
								<h2 id="nat-overview-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">How NAT changes packet addresses</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							Network Address Translation (NAT) changes IP address information as a packet crosses a router configured with inside and outside interfaces. For outbound traffic, a common use is translating a private inside source address to an address that can be routed externally; return traffic is matched to the translation state and forwarded back to the inside host.
						</p>
						<ReferenceFigure
							fileName="basic-translation.jpeg"
							alt="NAT router translating an inside host address to an inside global address as traffic travels to a public server"
							caption="Basic source NAT: the router translates the inside host’s source address for outbound traffic and uses its translation entry for matching return traffic."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Private addresses">RFC 1918 IPv4 addresses are not globally routed on the public Internet. NAT is commonly used at an edge to let such hosts communicate through an externally reachable address.</InfoCard>
							<InfoCard title="Translation state">Depending on the NAT type, the router records address and possibly transport-port mappings so replies can be associated with the originating flow.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="nat-types-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · NAT types</p>
							<h2 id="nat-types-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Static NAT, dynamic NAT, and PAT</h2>
						</div>
						<div className="grid gap-4 sm:grid-cols-3">
							<InfoCard title="Static NAT · one-to-one">A fixed mapping associates one inside local address with one inside global address. It is useful when an inside service needs a predictable external address, subject to routing and access policy.</InfoCard>
							<InfoCard title="Dynamic NAT · pool">The router allocates an address from a configured public-address pool when an inside host needs a translation. If the pool is exhausted, additional hosts cannot obtain a mapping until an address is released.</InfoCard>
							<InfoCard title="PAT · many-to-one">Port Address Translation (also called NAT overload) maps multiple inside hosts to one or more global addresses by distinguishing flows with transport-layer identifiers such as TCP or UDP ports.</InfoCard>
						</div>
						<div className="mt-5 space-y-5">
							<ReferenceFigure
								fileName="pat-overload.jpeg"
								alt="Several private hosts sharing one public IP address through PAT using distinct translated source ports"
								caption="PAT overload permits multiple concurrent flows to share a public IPv4 address by maintaining distinct translation entries."
							/>
							<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
								<table className="w-full min-w-[620px] border-collapse text-left text-sm">
									<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Method</th><th className="px-4 py-3">Mapping</th><th className="px-4 py-3">Typical constraint</th></tr></thead>
									<tbody>
										<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Static NAT</td><td className="px-4 py-3">Fixed one-to-one</td><td className="px-4 py-3">Requires an address per static mapping</td></tr>
										<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Dynamic NAT</td><td className="px-4 py-3">Temporary one-to-one from a pool</td><td className="px-4 py-3">Concurrent translations are limited by the available pool</td></tr>
										<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">PAT overload</td><td className="px-4 py-3">Many-to-one or many-to-few, using ports</td><td className="px-4 py-3">Limited by available translation identifiers and platform resources</td></tr>
									</tbody>
								</table>
							</div>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="nat-terms-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Cisco NAT terminology</p>
							<h2 id="nat-terms-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Inside and outside; local and global</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							“Inside” and “outside” identify the side of the NAT device. “Local” and “global” describe how an address is represented from the inside or outside network’s perspective; local does not simply mean private, and global does not guarantee that an address is reachable.
						</p>
						<ReferenceFigure
							fileName="address-terminology.jpeg"
							alt="Cisco NAT diagram labeling inside local, inside global, outside local, and outside global addresses"
							caption="Cisco NAT address names describe an address’s relationship to the inside or outside network and the NAT device."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Inside local">The address of an inside host as seen on the inside network, commonly its private IPv4 address.</InfoCard>
							<InfoCard title="Inside global">The address representing that inside host to the outside network, commonly an externally routed address.</InfoCard>
							<InfoCard title="Outside global">The address assigned to the outside host by its owner and used on the outside network.</InfoCard>
							<InfoCard title="Outside local">The address by which the outside host is represented to inside hosts; it can differ if outside-address translation is configured.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="nat-config-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Cisco IOS configuration</p>
							<h2 id="nat-config-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Configure PAT overload</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							This example marks the LAN interface as inside and the ISP-facing interface as outside, matches the inside subnet with an ACL, and overloads the outside interface address. Interface names and addressing vary by platform.
						</p>
						<pre className="overflow-x-auto rounded-2xl bg-[#111a2d] p-5 text-sm leading-6 text-white"><code>{`access-list 10 permit 10.10.0.0 0.0.255.255
interface GigabitEthernet0/0
 ip nat inside
interface GigabitEthernet0/1
 ip nat outside
ip nat inside source list 10 interface GigabitEthernet0/1 overload`}</code></pre>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Verify translations"><code>show ip nat translations</code> displays active or static mappings; <code>show ip nat statistics</code> summarizes configured interfaces and translation counters.</InfoCard>
							<InfoCard title="Check the path too">Confirm interface roles, ACL matches, interface addressing, and upstream routing. NAT does not create Internet connectivity by itself.</InfoCard>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5 text-sm leading-6">
							<ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p><strong className="text-[#071126]">Security note:</strong> NAT is address translation, not a firewall or access-control policy. Use ACLs and other security controls to define which traffic is allowed.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8">
						<h2 className="text-2xl font-bold text-[#071126]">NAT review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Static NAT is a fixed one-to-one mapping; dynamic NAT allocates one-to-one mappings from a pool.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />PAT overload shares global addresses among flows using transport-layer identifiers.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Inside/outside identify network sides; local/global describe address representation.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />NAT does not replace routing, ACLs, or a firewall.</li>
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
