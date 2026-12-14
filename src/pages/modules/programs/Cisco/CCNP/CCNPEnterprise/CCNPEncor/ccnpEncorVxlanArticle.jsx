import { ArrowLeft, BookOpen, Check, Layers3, Network } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-vxlan";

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

export default function CCNPEncorVxlanArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">VXLAN Tutorial</span>
				</nav>

				<header className="mb-8 overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 2.3 Virtualization
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">VXLAN Tutorial</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Virtual Extensible LAN (VXLAN) carries Layer 2 Ethernet frames across a Layer 3 network.
						Explore the VNI, packet encapsulation, VTEPs, and how endpoints communicate across an overlay.
					</p>
				</header>

				<article className="space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="vxlan-vlan-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Layers3 size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Why overlay networks?</p>
								<h2 id="vxlan-vlan-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Traditional VLAN limits</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							Traditional VLANs use a 12-bit identifier, allowing 4,096 VLAN IDs. Large virtualized
							data centers can also face MAC-table scale challenges, spanning-tree blocked links, and
							a requirement to keep a moving virtual machine within its native subnet to preserve its
							Layer 2 connectivity.
						</p>
						<ReferenceFigure
							fileName="Figure_1_Traditional_VLAN_Boundary_VM_Migration.png"
							alt="Two VLAN subnets connected through a Layer 3 core, showing VM movement within one subnet and a blocked move across subnets"
							caption="Figure 1: A traditional VLAN boundary can prevent transparent live migration between different subnets."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="VLAN scale">A 12-bit VLAN ID provides up to 4,096 identifiers, which may be limiting when many isolated segments are needed.</InfoCard>
							<InfoCard title="VM mobility">Moving a VM to a different subnet can require an IP change or network redesign, disrupting transparent mobility.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="vxlan-overlay-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Virtual Layer 2 over routed transport</p>
							<h2 id="vxlan-overlay-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">VXLAN overlay and VNI</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							VXLAN creates logical Layer 2 segments over a Layer 3 underlay. Its 24-bit VXLAN Network
							Identifier (VNI) allows roughly 16 million segment IDs, far more than traditional VLANs.
							The underlay routes outer IP packets between tunnel endpoints and can use protocols such
							as OSPF, IS-IS, or BGP, along with ECMP where supported.
						</p>
						<div className="grid gap-8">
							<ReferenceFigure
								fileName="Figure_2_VXLAN_Overlay_over_L3_Underlay.png"
								alt="A virtual VXLAN Layer 2 overlay with VNI over a physical Layer 3 routed underlay"
								caption="Figure 2: VTEPs create logical Layer 2 connectivity across a routed Layer 3 underlay."
							/>
							<ReferenceFigure
								fileName="Figure_3_Unified_VXLAN_Overlay_VM_Mobility.png"
								alt="Four virtual machines attached to one VXLAN overlay segment, retaining their IP and MAC addresses as they move"
								caption="Figure 3: A shared VXLAN segment can preserve Layer 2 adjacency as VMs move between servers."
							/>
						</div>
						<div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<Network size={20} className="shrink-0 text-[#005b6b]" />
							<p>The overlay and underlay have different jobs: the overlay identifies the tenant or segment with a VNI, while the underlay provides routed IP reachability between VTEPs. VXLAN itself does not encrypt traffic.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="vxlan-packet-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · MAC-in-UDP encapsulation</p>
							<h2 id="vxlan-packet-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">VXLAN packet structure</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							The ingress VTEP wraps the original Ethernet frame with a VXLAN header, UDP header, and
							outer IP header. The outer IP addresses identify the source and destination VTEPs; the
							VXLAN header carries the VNI. The underlay forwards the encapsulated packet as ordinary
							IP traffic.
						</p>
						<ReferenceFigure
							fileName="Figure_4_VXLAN_Packet_Format_MAC_in_UDP.png"
							alt="VXLAN packet fields showing outer Ethernet, IP, UDP, VXLAN header with 24-bit VNI, and the original Layer 2 frame"
							caption="Figure 4: VXLAN encapsulates the original Ethernet frame in UDP/IP, using destination UDP port 4789."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="UDP destination port">IANA-assigned VXLAN destination port 4789 identifies VXLAN packets. The source UDP port is commonly derived from a hash of inner packet fields to support load distribution.</InfoCard>
							<InfoCard title="Encapsulation overhead">For the IPv4 example shown, the added headers total about 50 bytes, or 54 bytes with an outer 802.1Q tag. Plan MTU across the path to accommodate encapsulation and avoid fragmentation.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="vxlan-vtep-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · VXLAN tunnel endpoints</p>
							<h2 id="vxlan-vtep-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">VTEP roles and interfaces</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							A VXLAN Tunnel Endpoint (VTEP) bridges local endpoints to the routed underlay. It maps
							local Layer 2 traffic to a VNI, encapsulates frames for remote VTEPs, and decapsulates
							incoming VXLAN packets. VTEPs can be software-based in a hypervisor or implemented in
							hardware on a switch.
						</p>
						<div className="grid gap-8">
							<ReferenceFigure
								fileName="Figure_5_VTEP_Bridging_LAN_to_L3_Underlay.png"
								alt="VTEP connecting local VMs or servers on a LAN to the Layer 3 underlay through an IP interface"
								caption="Figure 5: The VTEP connects a local LAN to the Layer 3 transport network."
							/>
							<ReferenceFigure
								fileName="Figure_6_Software_and_Hardware_VTEP_Tunnel.png"
								alt="A software VTEP in an ESXi virtual switch establishing a VXLAN tunnel over an L3 network to a hardware VTEP on a Nexus switch"
								caption="Figure 6: VXLAN tunnels can connect software VTEPs and hardware VTEPs across an IP network."
							/>
						</div>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Local LAN interface">Connects the VTEP to local VMs, servers, or other Layer 2 endpoints.</InfoCard>
							<InfoCard title="Underlay IP interface">Provides the VTEP IP address used as the source or destination of encapsulated packets.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="vxlan-learning-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Classic multicast flood-and-learn</p>
							<h2 id="vxlan-learning-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Discover remote VTEPs and MAC addresses</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							In the flood-and-learn example from the tutorial, VTEPs for a VNI join an associated
							multicast group. An unknown-destination broadcast, such as an ARP request, is carried to
							that group. Receiving VTEPs can learn the source MAC and originating VTEP from the
							encapsulated traffic.
						</p>
						<ReferenceFigure
							fileName="Figure_7_VTEP_Discovery_and_MAC_Learning.png"
							alt="VM1 sends ARP through VTEP 1 to multicast group 239.1.1.100; VTEP 2 learns the source and returns an ARP reply"
							caption="Figure 7: Multicast flood-and-learn illustrates VTEP discovery and MAC-to-VTEP learning."
						/>
						<ol className="mt-5 grid gap-3">
							<StepCard number="1" title="The host broadcasts an ARP request">VM1 does not yet know HostA’s MAC address, so it sends an ARP request into its local Layer 2 segment.</StepCard>
							<StepCard number="2" title="The ingress VTEP encapsulates the broadcast">VTEP 1 adds the VNI and sends the VXLAN packet toward the multicast group associated with that segment.</StepCard>
							<StepCard number="3" title="Remote VTEPs receive and learn">VTEPs joined to the group decapsulate the matching VNI traffic, deliver it locally, and can learn the source MAC-to-VTEP mapping.</StepCard>
							<StepCard number="4" title="The destination replies">HostA returns an ARP reply. The learned information lets the VTEPs forward subsequent traffic as unicast between the VTEP IP addresses.</StepCard>
						</ol>
						<div className="mt-5 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<strong className="text-[#071126]">Scope note:</strong> Multicast flood-and-learn is the model described in this tutorial. VXLAN deployments can use different control-plane approaches, including EVPN, and do not all require multicast for endpoint learning.
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="vxlan-traffic-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">06 · Forward known unicast traffic</p>
							<h2 id="vxlan-traffic-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">From source host to destination host</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Once the source VTEP has a destination MAC-to-VTEP mapping, it can send traffic directly
							to the remote VTEP. The supplied PDF includes a Figure 8 for this example, but no
							corresponding image was provided, so the traffic flow is summarized below without
							creating a replacement diagram.
						</p>
						<ol className="grid gap-3">
							<StepCard number="1" title="The host sends its original Ethernet frame">HostA addresses the frame to HostB’s destination MAC and sends it to the local VTEP.</StepCard>
							<StepCard number="2" title="The ingress VTEP encapsulates">VTEP 1 looks up the destination MAC in the VNI forwarding table, then adds VXLAN, UDP, and outer IP headers. The outer source and destination IPs are VTEP 1 and VTEP 4.</StepCard>
							<StepCard number="3" title="The underlay routes the outer packet">Layer 3 devices forward the packet toward VTEP 4 using the outer destination IP. The original Ethernet frame remains encapsulated in transit.</StepCard>
							<StepCard number="4" title="The egress VTEP decapsulates and delivers">VTEP 4 removes the outer headers and forwards the original Layer 2 frame to HostB.</StepCard>
						</ol>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8" aria-labelledby="vxlan-summary-title">
						<h2 id="vxlan-summary-title" className="text-2xl font-bold text-[#071126]">VXLAN summary</h2>
						<ul className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The 24-bit VNI identifies a VXLAN segment carried across a Layer 3 underlay.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />VTEPs encapsulate and decapsulate Ethernet frames at the overlay edge.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />VXLAN uses UDP destination port 4789 and adds packet overhead that should be considered in MTU planning.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The underlay routes between VTEPs; endpoint learning depends on the deployment’s control-plane model.</li>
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
