import { ArrowLeft, BookOpen, Check, Network, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-gre";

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

function Note({ children }) {
	return <aside className="rounded-2xl border-l-4 border-[#0865c2] bg-[#edf6ff] p-5 text-sm leading-6 text-[#344b66]">{children}</aside>;
}

export default function CCNPEncorGreTunnelArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">GRE Tunnel Tutorial</span>
				</nav>

				<header className="mb-8 overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 2.1 Virtualization
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">GRE Tunnel Tutorial</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						GRE stands for Generic Routing Encapsulation, a simple form of tunneling. It creates a virtual link
						between routers so they can appear directly connected even when they are not physically connected.
					</p>
				</header>

				<article className="space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gre-topology-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Virtual connection</p>
								<h2 id="gre-topology-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">A tunnel between R1 and R2</h2>
							</div>
						</div>
						<ReferenceFigure
							fileName="01_GRE_Tunnel_Virtual_Connection.png"
							alt="GRE virtual point-to-point tunnel between routers R1 and R2 across a WAN or ISP"
							caption="The tunnel interfaces form a virtual point-to-point link across the physical WAN."
						/>
						<p className="mt-5 text-base leading-7">
							In the example, R1 and R2 connect to separate LANs. GRE makes them appear directly connected
							through tunnel interfaces even though traffic crosses the WAN or ISP between their physical
							interfaces. Their tunnel addresses are 10.0.0.1 and 10.0.0.2.
						</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gre-encapsulation-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Packet handling</p>
							<h2 id="gre-encapsulation-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">How GRE encapsulates a packet</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							When a sending router places a packet into the GRE tunnel, it wraps the original packet with a
							GRE header and a delivery IP header. In this example, the GRE header is 4 bytes and the new
							IPv4 delivery header is 20 bytes. The original IP packet remains inside.
						</p>
						<ReferenceFigure
							fileName="02_GRE_Encapsulation.png"
							alt="GRE encapsulation diagram showing a delivery header and GRE header wrapped around the original IP packet"
							caption="GRE adds a delivery header and GRE header around the original IP packet."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<div className="rounded-2xl bg-[#f5f9f9] p-5">
								<h3 className="font-bold text-[#071126]">Outer delivery header</h3>
								<p className="mt-2 text-sm leading-6">Uses the physical tunnel endpoints: source 63.1.27.2 and destination 85.5.24.10 for R1-to-R2 traffic in this example.</p>
							</div>
							<div className="rounded-2xl bg-[#f5f9f9] p-5">
								<h3 className="font-bold text-[#071126]">Original packet</h3>
								<p className="mt-2 text-sm leading-6">The original IP header and payload are carried inside the GRE packet and restored by decapsulation at the receiving router.</p>
							</div>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5">
							<Shield size={20} className="mt-0.5 shrink-0 text-[#005b6b]" />
							<p className="text-sm leading-6"><strong className="text-[#071126]">GRE does not encrypt traffic.</strong> It encapsulates packets. Use IPsec when encryption is required. GRE supports multicast, allowing routing protocols such as OSPF and EIGRP to operate across the tunnel.</p>
						</div>
						<Note>
							The two routers must have underlay routes to each other’s tunnel endpoint addresses. Those endpoint addresses may be in the same or different subnets.
						</Note>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gre-config-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Example configuration</p>
							<h2 id="gre-config-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Configure the tunnel endpoints</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							The example uses different tunnel interface numbers on R1 and R2. The tunnel numbers do not have
							to match, but the tunnel interface addresses must be in the same subnet.
						</p>
						<div className="grid gap-4 lg:grid-cols-2">
							<div className="overflow-hidden rounded-2xl border border-[#d6e5e7]">
								<h3 className="bg-[#0865c2] px-5 py-3 font-bold text-white">R1 · GRE configuration</h3>
								<pre className="overflow-x-auto bg-[#f5f9fc] p-5 text-sm leading-6 text-[#20354d]"><code>{`interface s0/0/0
 ip address 63.1.27.2 255.255.255.0
interface tunnel0
 ip address 10.0.0.1 255.255.255.0
 tunnel mode gre ip
 tunnel source s0/0
 tunnel destination 85.5.24.10
router ospf 1
 network 192.168.1.0 0.0.0.255 area 0`}</code></pre>
							</div>
							<div className="overflow-hidden rounded-2xl border border-[#d6e5e7]">
								<h3 className="bg-[#0865c2] px-5 py-3 font-bold text-white">R2 · GRE configuration</h3>
								<pre className="overflow-x-auto bg-[#f5f9fc] p-5 text-sm leading-6 text-[#20354d]"><code>{`interface s0/0/0
 ip address 85.5.24.10 255.255.255.0
interface tunnel1
 ip address 10.0.0.2 255.255.255.0
 tunnel source 85.5.24.10
 tunnel destination 63.1.27.2
router ospf 1
 network 192.168.1.0 0.0.0.255 area 0`}</code></pre>
							</div>
						</div>
						<Note>
							The supplied PDF uses <code>s0/0/0</code> as R1’s interface but <code>s0/0</code> as the tunnel source, and shows 192.168.1.0 in both OSPF network statements while its topology labels PC2 as 192.168.2.10. As written, no OSPF statement matches the 10.0.0.0/24 tunnel subnet. Verify the interface name, LAN network, and OSPF statements before using this example in a lab.
						</Note>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-[#f5f9f9] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The <code>tunnel mode gre ip</code> command is optional because it is the default for this point-to-point GRE example.</li>
							<li className="flex gap-3 rounded-xl bg-[#f5f9f9] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The tunnel source can be an interface or its IP address. A loopback can also be used as a tunnel source or destination.</li>
						</ul>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gre-endpoints-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Tunnel endpoints</p>
							<h2 id="gre-endpoints-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Source and destination addressing</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							The source configured on one router is the destination configured on the other. The router adds
							these endpoint addresses to the outer delivery header. At the receiving end, the router matches
							the tunnel destination, removes the GRE and delivery headers, and forwards the original packet
							to the tunnel interface.
						</p>
						<ReferenceFigure
							fileName="03_GRE_Tunnel_Source_Destination.png"
							alt="GRE tunnel source and destination diagram showing the outer header addresses on R1 and R2"
							caption="Outer-header source and destination addresses are reversed at the opposite tunnel endpoint."
						/>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="gre-keepalive-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Operation and troubleshooting</p>
							<h2 id="gre-keepalive-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Keepalives and recursive routing</h2>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<div className="rounded-2xl border border-[#d6e5e7] bg-white p-5">
								<h3 className="font-bold text-[#071126]">Stateless tunnel behavior</h3>
								<p className="mt-2 text-sm leading-6">GRE endpoints do not track the remote endpoint’s state by default. If the remote tunnel becomes unreachable, the local GRE tunnel interface may remain up and traffic can be black-holed.</p>
							</div>
							<div className="rounded-2xl border border-[#d6e5e7] bg-white p-5">
								<h3 className="font-bold text-[#071126]">GRE keepalives</h3>
								<p className="mt-2 text-sm leading-6">Keepalives can dynamically shut the tunnel interface down when responses fail. They can be enabled on one or both ends; if configured on only one side, each endpoint may observe a different link state.</p>
							</div>
						</div>
						<div className="mt-5 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5">
							<h3 className="font-bold text-[#7b4812]">Recursive routing error</h3>
							<pre className="mt-3 overflow-x-auto rounded-xl bg-white p-4 text-sm text-[#67431b]"><code>%TUN-5-RECURDOWN: Tunnel0 temporarily disabled due to recursive routing</code></pre>
							<p className="mt-3 text-sm leading-6">
								This can occur when the route to a tunnel destination points back through the tunnel itself.
								Keep the endpoint reachable through the underlay path rather than recursively through the GRE tunnel.
							</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8" aria-labelledby="gre-summary-title">
						<h2 id="gre-summary-title" className="text-2xl font-bold text-[#071126]">GRE summary</h2>
						<ul className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-3">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />GRE encapsulates an original packet with new delivery and GRE headers.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />GRE supports multicast and routing protocols such as OSPF and EIGRP.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />GRE is stateless by default; keepalives can help detect unreachable endpoints. Use IPsec for encryption.</li>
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
