import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ccnpEncorCurriculum as curriculum } from "./ccnpEncorTutorialCurriculum";

function tutorialSearchUrl(tutorial) {
	const searchTerm = `${tutorial.title}${tutorial.source ? ` site:${tutorial.source}` : " CCNP ENCOR tutorial"}`;
	return `https://www.google.com/search?q=${encodeURIComponent(searchTerm)}`;
}

function TutorialSidebar() {
	const { pathname } = useLocation();
	const [searchQuery, setSearchQuery] = useState("");
	const [openSections, setOpenSections] = useState(() => new Set(curriculum.map((section) => section.number)));

	function toggleSection(sectionNumber) {
		setOpenSections((currentSections) => {
			const nextSections = new Set(currentSections);
			if (nextSections.has(sectionNumber)) {
				nextSections.delete(sectionNumber);
			} else {
				nextSections.add(sectionNumber);
			}
			return nextSections;
		});
	}

	const normalizedQuery = searchQuery.trim().toLowerCase();
	const visibleSections = curriculum.map((section) => {
		const sectionMatches = `${section.number} ${section.title} ${section.description}`.toLowerCase().includes(normalizedQuery);
		return {
			...section,
			visibleTutorials: section.tutorials.filter((tutorial) =>
				sectionMatches || `${tutorial.number} ${tutorial.title} ${tutorial.source ?? ""}`.toLowerCase().includes(normalizedQuery),
			),
		};
	}).filter((section) => section.visibleTutorials.length > 0);

	return (
		<aside className="min-w-0 pt-8 lg:sticky lg:top-6 lg:ml-auto lg:w-full lg:max-w-[300px] lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:overscroll-contain lg:self-start">
			<label className="relative block w-full">
				<Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71819b]" />
				<input
					type="search"
					value={searchQuery}
					onChange={(event) => setSearchQuery(event.target.value)}
					placeholder="Filter tutorials..."
					aria-label="Filter CCNP ENCOR tutorials"
					className="h-11 w-full rounded-xl border border-[#dbe5f5] bg-[#f4f7fd] pl-10 pr-3 text-sm text-[#172642] outline-none focus:border-[#005b6b]"
				/>
			</label>
			<nav aria-label="CCNP ENCOR tutorials" className="mt-7 space-y-8">
				{visibleSections.map((section) => {
					const isOpen = openSections.has(section.number) || Boolean(normalizedQuery);
					const sectionId = `ccnp-tutorials-${section.number.replace(".", "-")}`;

					return (
						<section key={section.number} aria-labelledby={`${sectionId}-heading`}>
							<button
								type="button"
								id={`${sectionId}-heading`}
								onClick={() => toggleSection(section.number)}
								aria-expanded={isOpen}
								aria-controls={`${sectionId}-lessons`}
								className="group flex w-full items-center justify-between border-b border-[#dbe5f5] px-1 pb-4 text-left"
							>
								<strong className="inline-block origin-left text-base text-[#111a2d] transition duration-200 group-hover:scale-[1.03] group-hover:text-[#005b6b]">{section.number} {section.title}</strong>
								<span className="flex items-center gap-3 text-sm text-[#71819b]">
									<span>{section.visibleTutorials.length}</span>
									<ChevronDown
										size={16}
										className={`text-[#005b6b] transition-transform duration-200 group-hover:scale-110 ${isOpen ? "" : "-rotate-90"}`}
									/>
								</span>
							</button>
							<div id={`${sectionId}-lessons`} aria-labelledby={`${sectionId}-heading`} className={isOpen ? "space-y-1 pt-2" : "hidden"}>
								{section.visibleTutorials.map((tutorial) => {
									const isActive = tutorial.route === pathname;
									const className = `block rounded-lg px-2 py-2 text-sm leading-snug transition ${
										isActive ? "bg-[#e8f3f4] font-semibold text-[#005b6b]" : "text-[#526584] hover:bg-[#f0f7f7] hover:text-[#005b6b]"
									}`;

									return tutorial.route ? (
										<Link key={tutorial.number} to={tutorial.route} aria-current={isActive ? "page" : undefined} className={className}>{tutorial.title}</Link>
									) : (
										<a key={tutorial.number} href={tutorialSearchUrl(tutorial)} target="_blank" rel="noopener noreferrer" className={className}>{tutorial.title}</a>
									);
								})}
							</div>
						</section>
					);
				})}
				{visibleSections.length === 0 && <p className="rounded-lg border border-dashed border-[#dbe5f5] p-4 text-sm text-[#71819b]">No tutorials match “{searchQuery}”.</p>}
			</nav>
		</aside>
	);
}

export default function CCNPEncorTutorialLayout({ children }) {
	return (
		<div className="min-h-screen bg-white">
			<div className="mx-auto grid max-w-[1600px] gap-6 px-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
				<div className="min-w-0">{children}</div>
				<TutorialSidebar />
			</div>
		</div>
	);
}
