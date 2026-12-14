import { ArrowLeft, BookOpen, Check, Cpu, Network } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-hypervisor";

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

function CompareCell({ children, heading = false }) {
	const className = heading
		? "bg-[#0865c2] px-4 py-3 text-left font-bold text-white"
		: "border-t border-[#d6e5e7] px-4 py-3 align-top text-sm leading-6";
	return heading
		? <th scope="col" className={className}>{children}</th>
		: <td className={className}>{children}</td>;
}

export default function CCNPEncorHypervisorArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Hypervisor Type 1 and 2 Tutorial</span>
				</nav>

				<header className="mb-8 overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 2.4 Virtualization
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Hypervisor Type 1 and 2</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Learn how hypervisors share a physical server among virtual machines, compare bare-metal
						and hosted architectures, and follow VM network traffic through a virtual switch.
					</p>
				</header>

				<article className="space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hypervisor-basics-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Cpu size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Server virtualization</p>
								<h2 id="hypervisor-basics-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Virtual machines and hypervisors</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							A virtual machine (VM) is a software-defined computer with virtual CPU, memory, storage,
							and network interfaces. Its guest operating system and applications use those virtual
							resources much like they would use hardware in a physical server.
						</p>
						<div className="grid gap-4 sm:grid-cols-2">
							<InfoCard title="Virtual machine">An isolated guest environment that runs its own operating system and applications using assigned virtual resources.</InfoCard>
							<InfoCard title="Hypervisor">Also called a virtual machine monitor; it creates and manages VMs and coordinates their access to the host’s hardware resources.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hypervisor-types-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Two deployment models</p>
							<h2 id="hypervisor-types-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Type 1 and Type 2 architecture</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							A Type 1 hypervisor runs directly on the physical host hardware. A Type 2 hypervisor
							runs as software on a conventional host operating system. This difference affects the
							deployment stack and the environments each model commonly serves.
						</p>
						<ReferenceFigure
							fileName="Figure_1_Type1_vs_Type2_Hypervisor_Architecture.png"
							alt="Layer diagrams comparing a bare-metal Type 1 hypervisor directly on server hardware with a hosted Type 2 hypervisor above a host operating system"
							caption="Figure 1: Type 1 hypervisors sit directly on host hardware; Type 2 hypervisors run above a host operating system."
						/>
						<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[640px] border-collapse">
								<thead>
									<tr>
										<CompareCell heading>Feature</CompareCell>
										<CompareCell heading>Type 1 (bare-metal)</CompareCell>
										<CompareCell heading>Type 2 (hosted)</CompareCell>
									</tr>
								</thead>
								<tbody>
									<tr><CompareCell>Runs on</CompareCell><CompareCell>Physical host hardware</CompareCell><CompareCell>Host operating system</CompareCell></tr>
									<tr><CompareCell>Common use</CompareCell><CompareCell>Server, data-center, and dedicated workloads</CompareCell><CompareCell>Desktop, lab, and development environments</CompareCell></tr>
									<tr><CompareCell>Examples</CompareCell><CompareCell>VMware ESXi, Microsoft Hyper-V, KVM</CompareCell><CompareCell>Oracle VM VirtualBox, VMware Workstation</CompareCell></tr>
									<tr><CompareCell>Resource path</CompareCell><CompareCell>Hypervisor manages VM access to hardware</CompareCell><CompareCell>VM requests pass through the host OS and hypervisor</CompareCell></tr>
								</tbody>
							</table>
						</div>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Type 1">Often selected for server workloads where performance, availability, and direct management of host resources are priorities.</InfoCard>
							<InfoCard title="Type 2">Convenient for running test or development VMs on a computer that is also used for everyday desktop tasks.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hypervisor-networking-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · VM network connectivity</p>
							<h2 id="hypervisor-networking-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">vNICs, virtual switches, and physical NICs</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Each VM connects through a virtual network interface card (vNIC). A hypervisor virtual
							switch (vSwitch) connects VM vNICs to each other and, when configured, to a physical
							network interface card (pNIC) on the host. Traffic between VMs on the same host can be
							switched locally without traversing the external physical switch.
						</p>
						<ReferenceFigure
							fileName="Figure_2_VMs_vNIC_vSwitch_pNIC.png"
							alt="Three guest VMs connect through their vNICs to a hypervisor vSwitch, which connects through a pNIC to a physical switch"
							caption="Figure 2: VM traffic reaches the virtual switch through vNICs; an uplink pNIC connects the host to the physical network."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-3">
							<InfoCard title="vNIC">The network adapter presented to a VM and connected to a virtual network or port group.</InfoCard>
							<InfoCard title="vSwitch">A software switch that forwards frames between connected VM interfaces and configured uplinks.</InfoCard>
							<InfoCard title="pNIC">The host’s physical network adapter; it provides an uplink from the vSwitch to the external network.</InfoCard>
						</div>
						<div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<Network size={20} className="shrink-0 text-[#005b6b]" />
							<p>A vSwitch may not use spanning tree in the same way as a physical Ethernet switch. Hypervisor platforms provide their own forwarding and loop-protection behavior; the exact mechanisms depend on the implementation and configuration.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hypervisor-benefits-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Why virtualize?</p>
							<h2 id="hypervisor-benefits-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Consolidation and operational benefits</h2>
						</div>
						<p className="text-base leading-7">
							By hosting multiple isolated VM environments on fewer physical servers, organizations
							can improve hardware utilization and simplify capacity management. Virtual machines can
							also be provisioned more quickly than acquiring and installing new physical servers.
						</p>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Retire or redeploy underutilized physical servers.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Reduce rack-space, power, and cooling requirements.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Deploy new virtual servers more rapidly.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Potentially reduce hardware and maintenance costs through consolidation.</li>
						</ul>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="hypervisor-virtualization-modes-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Guest and hypervisor interaction</p>
							<h2 id="hypervisor-virtualization-modes-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Full virtualization and para-virtualization</h2>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<InfoCard title="Full virtualization">The guest OS runs without modification. The hypervisor and processor virtualization features provide the virtual hardware environment for the guest.</InfoCard>
							<InfoCard title="Para-virtualization">The guest OS is virtualization-aware and can use hypercalls—explicit calls to the hypervisor—for supported operations. This changes how guest and hypervisor coordinate.</InfoCard>
						</div>
						<div className="mt-5 rounded-2xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 text-sm leading-6">
							<strong className="text-[#071126]">Figure note:</strong> The supplied PDF includes a Figure 3 comparing these approaches, but only Figures 1 and 2 were attached. The concepts are summarized here without creating a replacement diagram.
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8" aria-labelledby="hypervisor-summary-title">
						<h2 id="hypervisor-summary-title" className="text-2xl font-bold text-[#071126]">Hypervisor summary</h2>
						<ul className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Type 1 hypervisors run on physical host hardware; Type 2 hypervisors run on a host OS.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />A hypervisor allocates host resources among VMs while keeping guest environments isolated.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />VM network traffic uses vNICs and a vSwitch, with pNIC uplinks for external connectivity.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Consolidation can improve resource use and reduce infrastructure overhead.</li>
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
