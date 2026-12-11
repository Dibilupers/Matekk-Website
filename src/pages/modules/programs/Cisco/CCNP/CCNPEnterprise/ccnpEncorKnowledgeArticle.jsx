import { ArrowLeft, BookOpen, Check, Network, Shield, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-sdwan";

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

function PlaneCard({ icon, title, children }) {
	return (
		<section className="rounded-2xl border border-[#d6e5e7] bg-white p-5">
			<div className="flex items-center gap-3">
				<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]">
					{icon}
				</span>
				<h3 className="text-lg font-bold text-[#071126]">{title}</h3>
			</div>
			<div className="mt-4 text-sm leading-6 text-[#526584]">{children}</div>
		</section>
	);
}

export default function CCNPEncorKnowledgeArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">SD-WAN Architecture Overview</span>
				</nav>

				<header className="mb-8 overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 1.2 Architecture
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
						SD-WAN Architecture Overview
					</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						SD-WAN represents the shift from an older, hardware-based model of legacy WAN to a secure,
						software-based, virtual IP fabric overlay that runs over standard network transport services.
						The Cisco SD-WAN solution separates orchestration, management, control, and data planes.
					</p>
				</header>

				<article className="space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="sdwan-architecture-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Architecture</p>
								<h2 id="sdwan-architecture-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Four planes in the SD-WAN fabric</h2>
							</div>
						</div>
						<ReferenceFigure
							fileName="01_SD_WAN_Physical_Architecture.png"
							alt="Cisco SD-WAN physical architecture showing vBond, vManage, vSmart, and WAN Edge devices across the architecture planes"
							caption="Cisco SD-WAN architecture planes: orchestration, management, control, and data."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<PlaneCard icon={<Workflow size={19} />} title="Orchestration plane · vBond">
								The vBond controller, or orchestrator, securely onboards WAN Edge routers into the SD-WAN overlay. It authenticates and authorizes SD-WAN components, facilitates NAT traversal, authorizes control connections using a whitelist model, and distributes vSmart and vManage controller information. vBond is the first point of contact; in this reference architecture it requires a public IP address, and other components need its IP address or DNS information.
							</PlaneCard>
							<PlaneCard icon={<BookOpen size={19} />} title="Management plane · vManage">
								vManage provides centralized configuration and monitoring through a single-pane-of-glass interface to deploy, configure, monitor, and troubleshoot Cisco SD-WAN components.
							</PlaneCard>
							<PlaneCard icon={<Workflow size={19} />} title="Control plane · vSmart">
								vSmart builds and maintains network topology, makes decisions about traffic flows, and disseminates control-plane information between WAN Edge devices. It implements control-plane policies and distributes data-plane policies for enforcement.
							</PlaneCard>
							<PlaneCard icon={<Network size={19} />} title="Data plane · WAN Edge (vEdge)">
								Physical or virtual WAN Edge devices forward packets based on control-plane decisions and provide secure data-plane connectivity between sites. They establish secure connections for traffic forwarding, encryption, QoS, and security.
							</PlaneCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="sdwan-management-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><BookOpen size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Management plane</p>
								<h2 id="sdwan-management-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Centralized management with vManage</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							The vManage controller is the centralized network management system. It provides an intuitive GUI,
							real-time alerting, centralized provisioning, configuration standardization, and simpler deployment
							and change operations.
						</p>
						<div className="grid gap-5 lg:grid-cols-2">
							<ReferenceFigure
								fileName="03_vManage_single_pane_of_glass.png"
								alt="Original Cisco vManage single-pane-of-glass dashboard image"
								caption="vManage provides a single-pane-of-glass GUI for network operations."
							/>
							<ReferenceFigure
								fileName="04_vManage_dashboard.png"
								alt="Original vManage topology and performance dashboard image"
								caption="The vManage dashboard combines topology and performance information."
							/>
						</div>
						<p className="mt-5 text-sm leading-6">
							Management interfaces and protocols shown in the reference include REST API, CLI, syslog, SNMP, and NETCONF.
						</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="sdwan-data-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Data plane</p>
								<h2 id="sdwan-data-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Secure site-to-site connectivity</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							Data-plane connections are formed between WAN Edge devices. By default, devices attempt to form
							an IPsec tunnel with every other WAN Edge across every available link. A full mesh can add
							management overhead, so policy can limit connectivity to a hub-and-spoke, partial-mesh, or other
							topology suited to business requirements.
						</p>
						<ReferenceFigure
							fileName="02_SD_WAN_Data_Plane.png"
							alt="Original SD-WAN data-plane diagram showing branch and data-center WAN Edge devices connected over MPLS and Internet"
							caption="IPsec data-plane connectivity between WAN Edge devices over available transports."
						/>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-[#f5f9f9] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />WAN Edge forwards traffic and enforces data-plane and application-aware routing policies.</li>
							<li className="flex gap-3 rounded-xl bg-[#f5f9f9] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />WAN Edge supports QoS, security, performance statistics, zero-touch deployment, traditional routing protocols such as OSPF, BGP, and VRRP, and physical or virtual form factors.</li>
						</ul>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="sdwan-control-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Workflow size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Control plane</p>
								<h2 id="sdwan-control-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">vSmart distributes control information</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							vSmart establishes OMP peering with WAN Edge devices, facilitates fabric discovery, and distributes
							connectivity information. It implements control-plane policies such as service chaining, traffic
							engineering, and per-VPN topology, and coordinates secure data-plane connectivity between WAN Edge devices.
						</p>
						<ReferenceFigure
							fileName="06_SD_WAN_Control_Plane.png"
							alt="Original SD-WAN control-plane diagram showing vSmart exchanging OMP and routing updates with WAN Edge devices"
							caption="Control-plane channels and OMP exchange between vSmart and WAN Edge devices."
						/>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="sdwan-underlay-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Transport and overlay</p>
							<h2 id="sdwan-underlay-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Underlay transports and virtual overlay</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							The underlay is the physical network infrastructure, typically built from routers and switches with
							a Layer 3 routing protocol. It can include multiple WAN transport technologies such as MPLS,
							broadband, 4G/LTE, and Internet connections.
						</p>
						<ReferenceFigure
							fileName="05_SD_WAN_Underlay_Network.png"
							alt="Original SD-WAN underlay diagram showing MPLS, Internet broadband, and a 4G/LTE tower"
							caption="An underlay can combine MPLS, Internet broadband, and 4G/LTE transport."
						/>
						<div className="my-6 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5">
							<h3 className="font-bold text-[#071126]">Overlay network</h3>
							<p className="mt-2 text-sm leading-6">
								The overlay is a virtual IP fabric built on top of the underlay using IPsec tunnels. It includes
								secure channels between WAN Edge devices and controllers (vBond, vManage, and vSmart), as well
								as secure channels between WAN Edge sites. The fabric can use full-mesh, partial-mesh, or hub-and-spoke topologies.
							</p>
						</div>
						<div className="grid gap-5 lg:grid-cols-2">
							<ReferenceFigure
								fileName="07_vEdges_overlay_1.png"
								alt="Original SD-WAN virtual IPsec overlay diagram connecting sites across a cloud transport"
								caption="Virtual IPsec tunnels form the overlay between WAN Edge sites."
							/>
							<ReferenceFigure
								fileName="08_vEdges_overlay_2.png"
								alt="Original SD-WAN virtual fabric diagram showing overlay connectivity between sites"
								caption="Overlay topology controls which sites establish secure connectivity."
							/>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="sdwan-policy-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Shield size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">06 · Policies</p>
								<h2 id="sdwan-policy-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Centralized and localized policy</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							Traditional network policies are often applied manually on each device using CLI. Cisco SD-WAN
							centralizes policy creation in vManage; when activated, policies are pushed to vSmart or directly
							to WAN Edge devices through NETCONF transactions.
						</p>
						<ReferenceFigure
							fileName="09_SDWAN_Policies_1.png"
							alt="Original SD-WAN policy diagram comparing centralized policy through vManage and vSmart with localized policy on WAN Edge devices"
							caption="Centralized policies are distributed across the fabric; localized policies affect a local device."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<PlaneCard icon={<Workflow size={19} />} title="Control policy">
								Affects the flow of routing information in the control plane; it is equivalent to routing-protocol policy.
							</PlaneCard>
							<PlaneCard icon={<Network size={19} />} title="Data policy">
								Affects the flow of data traffic in the data plane; it is equivalent to access-list and firewall filtering.
							</PlaneCard>
							<PlaneCard icon={<BookOpen size={19} />} title="Centralized and localized">
								Centralized policy is built in vManage, stored on vSmart, and advertised to WAN Edge devices to affect the overlay fabric. Localized policy is provisioned through local CLI or a vManage device template and affects only the local device.
							</PlaneCard>
							<PlaneCard icon={<Shield size={19} />} title="Application-aware policy">
								Can prevent application traffic from using tunnels that do not meet administrator-defined loss, latency, or jitter SLA thresholds. The reference notes that no policy is configured on vEdge or vSmart by default.
							</PlaneCard>
						</div>
						<div className="mt-5 rounded-2xl bg-[#f5f9f9] p-5">
							<h3 className="font-bold text-[#071126]">Policy building blocks</h3>
							<p className="mt-2 text-sm leading-6">
								Lists group related applications, colors, data prefixes, policers, prefixes, sites, SLA classes, TLOCs, and
								VPNs. Policy definitions specify ordered match-action rules; examples include app-route,
								cflowd-template, control, data, and VPN-membership policies. Policies are applied to a site list.
								For centralized data policy, evaluation stops when a packet matches a condition and the associated action is taken.
							</p>
							<p className="mt-3 text-sm leading-6">
								Data-prefix lists are used by data policies; prefix lists are used by control policies to match route prefixes.
							</p>
							<ul className="mt-4 grid gap-2 text-sm leading-6 sm:grid-cols-2">
								<li><strong className="text-[#071126]">App-route:</strong> tracks loss, latency, and jitter to direct traffic over links that meet the SLA.</li>
								<li><strong className="text-[#071126]">Cflowd:</strong> sends sampled network flow data to collectors for analysis.</li>
								<li><strong className="text-[#071126]">Control:</strong> influences control-plane traffic and routing paths.</li>
								<li><strong className="text-[#071126]">Data:</strong> influences traffic based on IP packet-header fields.</li>
								<li><strong className="text-[#071126]">VPN membership:</strong> can restrict VPN participation and WAN Edge route-table membership.</li>
							</ul>
						</div>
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
