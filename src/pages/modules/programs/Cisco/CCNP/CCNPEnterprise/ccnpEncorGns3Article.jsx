import { ArrowLeft, BookOpen, Download, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const documentPath = "/downloads/ccnp-encor-connect-python-to-gns3-win10.pdf";

export default function CCNPEncorGns3Article() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Connect Python to GNS3</span>
				</nav>

				<header className="mb-8 overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 6.1 Automation
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Connect Python to GNS3 for Automation in Windows 10</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Open the complete 11-page guide, including its original diagrams, screenshots, and examples.
					</p>
				</header>

				<section className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950" aria-label="Important lab safety and compatibility note">
					<strong>Lab safety and compatibility:</strong> The guide uses Telnet, which sends credentials without encryption, and contains legacy Windows 10 and Python examples. Keep this exercise in an isolated GNS3 lab; do not disable Windows Firewall or antivirus protection. Python removed the standard-library <code>telnetlib</code> module in version 3.13.
				</section>

				<section className="overflow-hidden rounded-3xl border border-[#d6e5e7] bg-white shadow-sm" aria-label="Complete Python and GNS3 guide">
					<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4ecec] px-5 py-4">
						<p className="font-semibold text-[#071126]">Complete guide · 11 pages</p>
						<div className="flex flex-wrap gap-3">
							<a href={documentPath} download className="inline-flex items-center gap-2 rounded-full bg-[#005b6b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#004653]">
								<Download size={16} /> Download PDF
							</a>
							<a href={documentPath} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#c9dfe2] px-4 py-2 text-sm font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]">
								<ExternalLink size={16} /> Open in new tab
							</a>
						</div>
					</div>
					<iframe
						title="Connect Python to GNS3 for Automation in Windows 10, complete PDF"
						src={documentPath}
						className="h-[78vh] min-h-[620px] w-full bg-[#f5f7fa]"
					/>
				</section>

				<div className="mt-8 border-t border-[#d6e5e7] pt-5">
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="inline-flex items-center gap-2 rounded-full border border-[#c9dfe2] bg-white px-5 py-2.5 text-sm font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]">
						<ArrowLeft size={16} /> Back to all lessons
					</Link>
				</div>
			</div>
		</main>
	);
}
