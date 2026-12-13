import { ArrowLeft, BookOpen, Check, Network, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const imageDirectory = "/images/ccnp-ppp";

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

export default function CCNPEncorPppArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Point-to-Point Protocol (PPP) Tutorial</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 3.1 Infrastructure
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
						Point-to-Point Protocol (PPP) Tutorial
					</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Review how PPP transports Network layer packets over point-to-point serial links and how LCP, NCP, PAP, and CHAP establish and secure a connection.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ppp-overview-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Protocol architecture</p>
								<h2 id="ppp-overview-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">PPP architecture: LCP and NCP</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							Point-to-Point Protocol (PPP) is an open-standard Data Link layer protocol used to carry
							Layer 3 packets across a direct point-to-point serial link. It supports asynchronous
							connections such as POTS dial-up and synchronous links such as ISDN or leased serial lines.
						</p>
						<ReferenceFigure
							fileName="figure-1-architecture.png"
							alt="PPP architecture showing Layer 3 protocols over PPP, LCP, NCP, and the physical serial link"
							caption="Figure 1: PPP transports Network layer packets while LCP manages the link and NCP configures Layer 3 protocols."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Link Control Protocol (LCP)">
								Establishes, configures, tests, and negotiates the Data Link. LCP can exchange authentication
								options and link-quality or compression parameters before Network layer protocol setup.
							</InfoCard>
							<InfoCard title="Network Control Protocol (NCP)">
								Configures one or more Network layer protocols over the established PPP link. Separate
								NCP instances can negotiate parameters for IP, IPv6, or older protocols.
							</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ppp-phases-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · Session establishment</p>
							<h2 id="ppp-phases-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Establish a PPP session</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Before PPP carries user traffic, both peers complete link establishment, an optional
							authentication phase, and Network layer protocol configuration.
						</p>
						<ReferenceFigure
							fileName="figure-2-phases.png"
							alt="Three ordered PPP session phases: link establishment with LCP, optional authentication, and NCP"
							caption="Figure 2: PPP session establishment progresses through LCP, optional authentication, and NCP."
						/>
						<div className="mt-5 grid gap-4 sm:grid-cols-3">
							<InfoCard title="1. Link establishment">Each PPP device exchanges LCP packets to configure and test the data link and agree on link options.</InfoCard>
							<InfoCard title="2. Authentication">If enabled, PAP or CHAP verifies the remote peer after LCP completes. This phase is optional.</InfoCard>
							<InfoCard title="3. Network layer">NCP negotiates the Network layer protocol and address or parameter configuration before traffic starts.</InfoCard>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5">
							<ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p className="text-sm leading-6"><strong className="text-[#071126]">Cisco serial encapsulation:</strong> Cisco routers default to HDLC on serial links. Configure <code>encapsulation ppp</code> when PPP is required. PPP is open standard and is appropriate when connecting a Cisco router to a non-Cisco router.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="pap-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · PAP authentication</p>
							<h2 id="pap-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Password Authentication Protocol (PAP)</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							PAP is a simple two-way handshake. The client sends its username and password to the server;
							the server validates the credentials and replies with an accept or reject message.
						</p>
						<ReferenceFigure
							fileName="figure-3-pap.png"
							alt="PAP two-way handshake with the client sending username and password in clear text to the server"
							caption="Figure 3: PAP sends the username and password in clear text, so it provides limited security."
						/>
						<div className="mt-5 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5 text-sm leading-6">
							PAP authenticates only during initial link establishment. A third party that can capture the
							link can read the credentials, making CHAP the preferred PPP authentication method in this
							example for systems requiring stronger security.
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="chap-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · CHAP authentication</p>
							<h2 id="chap-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Challenge Handshake Authentication Protocol (CHAP)</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							CHAP uses a three-way handshake. After LCP completes, the server sends a random challenge.
							The client combines the challenge and shared password using MD5, sends the resulting hash,
							and the server computes the same result locally for comparison.
						</p>
						<ReferenceFigure
							fileName="figure-4-chap.png"
							alt="CHAP three-way handshake showing challenge, MD5 response, and verification"
							caption="Figure 4: CHAP never sends the password across the link; the peer exchanges a challenge and hashed result."
						/>
						<ol className="mt-5 grid gap-3">
							<li className="flex gap-4 rounded-2xl border border-[#d6e5e7] p-5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0865c2] text-sm font-bold text-white">1</span><div><h3 className="font-bold text-[#071126]">Challenge</h3><p className="mt-1 text-sm leading-6">The server sends random text to the client and asks it to authenticate.</p></div></li>
							<li className="flex gap-4 rounded-2xl border border-[#d6e5e7] p-5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0865c2] text-sm font-bold text-white">2</span><div><h3 className="font-bold text-[#071126]">Response</h3><p className="mt-1 text-sm leading-6">The client uses MD5 to hash the challenge and password, then returns the result.</p></div></li>
							<li className="flex gap-4 rounded-2xl border border-[#d6e5e7] p-5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0865c2] text-sm font-bold text-white">3</span><div><h3 className="font-bold text-[#071126]">Verification</h3><p className="mt-1 text-sm leading-6">The server performs the same calculation. A match authenticates the peer; a mismatch rejects it.</p></div></li>
						</ol>
						<p className="mt-5 text-base leading-7">
							CHAP authenticates at initial establishment and may authenticate periodically afterward.
							The random challenge changes each time, which helps prevent replay of an earlier response.
						</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="ppp-comparison-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Authentication comparison</p>
							<h2 id="ppp-comparison-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">PAP versus CHAP</h2>
						</div>
						<ReferenceFigure
							fileName="pap-chap-comparison.png"
							alt="PAP and CHAP comparison table from the PPP tutorial"
							caption="Figure 5: Key differences between PAP and CHAP authentication."
						/>
						<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[620px] border-collapse text-left">
								<thead className="bg-[#0865c2] text-white"><tr><th className="px-4 py-3">Feature</th><th className="px-4 py-3">PAP</th><th className="px-4 py-3">CHAP</th></tr></thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Handshake</td><td className="px-4 py-3">Two-way</td><td className="px-4 py-3">Three-way</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Password transmission</td><td className="px-4 py-3">Sent in clear text</td><td className="px-4 py-3">Never sent; MD5 hash is used</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-bold">Authentication timing</td><td className="px-4 py-3">Initial link establishment only</td><td className="px-4 py-3">Initial and periodically afterward</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-bold">Security</td><td className="px-4 py-3">Low; vulnerable to eavesdropping and replay</td><td className="px-4 py-3">High; random challenge reduces replay risk</td></tr>
								</tbody>
							</table>
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8">
						<h2 className="text-2xl font-bold text-[#071126]">PPP review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />PPP is an open standard for point-to-point serial links and transports Layer 3 packets over Layer 2.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />LCP establishes the link; NCP negotiates and configures Network layer protocols.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />PAP uses a two-way handshake and sends credentials in clear text.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />CHAP uses a random challenge and MD5 hash and can authenticate periodically.</li>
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
