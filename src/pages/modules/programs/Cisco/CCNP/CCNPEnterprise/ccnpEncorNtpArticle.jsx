import { ArrowLeft, BookOpen, Check, Clock3, Network, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-ntp";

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

export default function CCNPEncorNtpArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Network Time Protocol (NTP) Tutorial</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 3.6 Infrastructure
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Network Time Protocol (NTP) Tutorial</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Learn how network devices synchronize time, interpret NTP stratum, configure Cisco IOS time sources, and verify synchronization.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ntp-overview-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Time synchronization</p>
								<h2 id="ntp-overview-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Clients synchronize with time sources</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							Network Time Protocol (NTP) lets routers, servers, and other systems synchronize their clocks with selected time sources. Accurate time supports useful event ordering in logs, monitoring, authentication, and troubleshooting. NTP normally uses UDP port 123; unicast client/server is common, while multicast or peer modes require deliberate configuration and support.
						</p>
						<ReferenceFigure
							fileName="client-server-model.jpeg"
							alt="NTP client exchanging request and response packets over UDP port 123 with a server synchronized to a reference clock"
							caption="An NTP client exchanges timing messages with a server; the server’s own selected source may be farther up the synchronization hierarchy."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Clock synchronization">NTP estimates clock offset and network delay from timestamp exchanges. It adjusts the local clock over time rather than simply copying one timestamp.</InfoCard>
							<InfoCard title="Why accurate time matters">Consistent timestamps help correlate logs and events across devices; inaccurate clocks can make incident timelines and monitoring harder to interpret.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ntp-stratum-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Stratum hierarchy</p>
							<h2 id="ntp-stratum-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Understand NTP stratum levels</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Stratum indicates a source’s distance in the NTP synchronization hierarchy. A reference clock is stratum 0; a server directly synchronized to it is stratum 1, and downstream servers generally have higher numbers. Stratum is not a quality score by itself: NTP source selection also considers synchronization state and timing measurements.
						</p>
						<ReferenceFigure
							fileName="stratum-hierarchy.jpeg"
							alt="NTP hierarchy showing stratum 0 reference clocks, stratum 1 servers, stratum 2 servers and peers, and stratum 3 clients"
							caption="Stratum numbers increase farther from the reference clock. A stratum 16 system is unsynchronized and is not a usable synchronized source."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-3">
							<InfoCard title="Stratum 0">High-precision reference clocks such as GPS or atomic-clock sources; these are reference devices, not ordinary network NTP servers.</InfoCard>
							<InfoCard title="Stratum 1–15">Synchronized NTP servers and downstream clients. A stratum 1 system is directly connected to a reference clock; each downstream layer is generally one level farther away.</InfoCard>
							<InfoCard title="Stratum 16">Indicates that a device is unsynchronized. Check reachability, source configuration, and association state rather than treating this as a normal hierarchy level.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ntp-config-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Cisco IOS configuration</p>
							<h2 id="ntp-config-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Configure a client and a local time source</h2>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<InfoCard title="ntp server">Configures this device to use the specified remote NTP server as a time source. It creates a client association; it does not mean the remote device is automatically a trusted or reachable source.</InfoCard>
							<InfoCard title="ntp master">Makes the local device serve time using its own clock at a configured stratum when no better source is available. Use this only when the design intentionally needs an isolated local reference; it does not make the clock authoritative or accurate.</InfoCard>
						</div>
						<div className="mt-5 space-y-5">
							<pre className="overflow-x-auto rounded-2xl bg-[#111a2d] p-5 text-sm leading-6 text-white"><code>{`! Configure a client to use a reachable upstream NTP server
ntp server 192.0.2.10 prefer

! Optional: advertise a local clock in an isolated lab/design
! Do not use this as a substitute for a reliable upstream source
ntp master 8`}</code></pre>
							<InfoCard title="ntp peer">Configures a symmetric association between peers. Peering is not an automatic primary/backup guarantee; select and design associations intentionally, and verify which source is actually selected.</InfoCard>
							<ReferenceFigure
								fileName="symmetric-peer-association.jpeg"
								alt="Two Cisco routers configured with NTP peer associations and separate upstream time servers"
								caption="The figure illustrates symmetric peer associations. A peer can exchange time with another peer, but source preference and failover behavior depend on the complete NTP configuration and selection process."
							/>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5 text-sm leading-6">
							<ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p><strong className="text-[#071126]">Operational note:</strong> Avoid creating an untrusted local time source with <code>ntp master</code> in a production network. If NTP authentication is required, configure matching keys and trusted-key policy on all participating devices, following the platform’s supported algorithms.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ntp-verify-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Clock3 size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Verification and troubleshooting</p>
								<h2 id="ntp-verify-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Check status, associations, and clock</h2>
							</div>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[640px] border-collapse text-left text-sm">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Command</th><th className="px-4 py-3">What to inspect</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3"><code>show ntp status</code></td><td className="px-4 py-3">Synchronization state, stratum, and reference information.</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3"><code>show ntp associations</code></td><td className="px-4 py-3">Configured sources, reachability, polling, and selected association markers.</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3"><code>show clock detail</code></td><td className="px-4 py-3">Local time and the source or synchronization details available on the platform.</td></tr>
								</tbody>
							</table>
						</div>
						<p className="mt-5 text-sm leading-6">
							When a device is not synchronized, confirm the configured server address, IP reachability, UDP/123 filtering, and the association’s reach and selection state. CLI output and available options can differ by Cisco IOS/IOS XE release.
						</p>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8">
						<h2 className="text-2xl font-bold text-[#071126]">NTP review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />NTP synchronizes device clocks and normally uses UDP port 123.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Stratum describes hierarchy distance; 16 indicates an unsynchronized source.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" /><code>ntp server</code> configures a remote time source; <code>ntp peer</code> configures a symmetric association.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Verify synchronization with status, association, and clock commands.</li>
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
