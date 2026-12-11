import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { CCNP_ENCOR_CURRICULUM } from "./ccnpEncorCurriculum";

function resourceSearchUrl(tutorial) {
	const searchTerm = `${tutorial.title}${tutorial.source ? ` site:${tutorial.source}` : " CCNP ENCOR tutorial"}`;
	return `https://www.google.com/search?q=${encodeURIComponent(searchTerm)}`;
}

export default function CCNPEncorTutorialSidebar({ activeNumber }) {
	const [openSections, setOpenSections] = useState(() => {
		const activeSection = CCNP_ENCOR_CURRICULUM.find((section) =>
			section.tutorials.some((tutorial) => tutorial.number === activeNumber),
		);
		return new Set([activeSection?.number ?? "4.0"]);
	});
	const [searchQuery, setSearchQuery] = useState("");
	const normalizedQuery = searchQuery.trim().toLowerCase();
	const visibleSections = CCNP_ENCOR_CURRICULUM
		.map((section) => {
			const sectionMatches = `${section.number} ${section.title}`.toLowerCase().includes(normalizedQuery);
			const tutorials = sectionMatches || !normalizedQuery
				? section.tutorials
				: section.tutorials.filter((tutorial) => `${tutorial.number} ${tutorial.title}`.toLowerCase().includes(normalizedQuery));
			return { ...section, visibleTutorials: tutorials };
		})
		.filter((section) => section.visibleTutorials.length > 0);

	function toggleSection(sectionNumber) {
		setOpenSections((currentSections) => {
			const nextSections = new Set(currentSections);
			if (nextSections.has(sectionNumber)) nextSections.delete(sectionNumber);
			else nextSections.add(sectionNumber);
			return nextSections;
		});
	}

	return (
		<aside className="border-l border-[#e1e8f3] pl-6 lg:sticky lg:top-24 lg:ml-auto lg:w-full lg:max-w-[300px] lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:overscroll-contain lg:self-start">
			<label className="relative block w-full">
				<Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#005b6b]" />
				<input
					type="search"
					value={searchQuery}
					onChange={(event) => setSearchQuery(event.target.value)}
					placeholder="Filter tutorials..."
					aria-label="Filter CCNP ENCOR tutorials by title or module"
					className="h-[54px] w-full rounded-2xl border border-[#dbe5f5] bg-[#f4f7fd] pl-12 pr-4 text-base text-[#172642] outline-none transition focus:border-[#005b6b] focus:ring-2 focus:ring-[#005b6b]/15"
				/>
			</label>
			<div className="mt-6 space-y-2">
				{visibleSections.map((section) => {
					const isOpen = openSections.has(section.number) || Boolean(normalizedQuery);
					const sectionId = `encor-tutorials-${section.number.replace(".", "-")}`;
					return (
						<div key={section.number}>
							<button
								type="button"
								onClick={() => toggleSection(section.number)}
								aria-expanded={isOpen}
								aria-controls={sectionId}
								className="group flex min-h-[72px] w-full items-center justify-between gap-3 border-b border-[#dbe5f5] px-1 py-4 text-left"
							>
								<strong className="text-lg leading-tight text-[#111a2d] transition-colors group-hover:text-[#005b6b]">{section.number} {section.title}</strong>
								<span className="flex shrink-0 items-center gap-3 text-base text-[#71819b]">
									<span className="group-hover:text-[#005b6b]">{section.tutorials.length}</span>
									<ChevronDown size={18} className={`text-[#005b6b] transition-transform duration-200 group-hover:text-[#004653] ${isOpen ? "" : "-rotate-90"}`} />
								</span>
							</button>
							{isOpen && (
								<div id={sectionId} className="space-y-1 py-2 pl-2">
									{section.visibleTutorials.map((tutorial) => {
										const isActive = tutorial.number === activeNumber;
										const TutorialLink = tutorial.path ? Link : "a";
										const destinationProps = tutorial.path
											? { to: tutorial.path }
											: { href: resourceSearchUrl(tutorial), target: "_blank", rel: "noopener noreferrer" };
										return (
											<TutorialLink
												key={tutorial.number}
												{...destinationProps}
												aria-current={isActive ? "page" : undefined}
												className={`block rounded-lg px-3 py-2 text-sm leading-snug transition ${isActive ? "bg-[#e8f3f4] font-semibold text-[#005b6b]" : "text-[#526584] hover:bg-[#f0f7f7] hover:text-[#005b6b]"}`}
											>
												{tutorial.number} {tutorial.title}
											</TutorialLink>
										);
									})}
								</div>
							)}
						</div>
					);
				})}
				{normalizedQuery && visibleSections.length === 0 && (
					<p className="px-1 py-4 text-sm text-[#71819b]">No tutorials match “{searchQuery.trim()}”.</p>
				)}
			</div>
		</aside>
	);
}
