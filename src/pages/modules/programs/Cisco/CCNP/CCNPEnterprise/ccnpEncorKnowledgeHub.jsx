import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, Clock, ExternalLink, Search, X } from "lucide-react";
import { Link } from "react-router-dom";

const curriculum = [
	{
		number: "1.0",
		title: "Architecture",
		description: "Explore enterprise design principles, SD-WAN architecture, and the role of control and data planes.",
		tutorials: [
			{ number: "1.1", title: "SD-WAN Architecture Overview", source: "certprepare.com", summary: "Review the components and architecture of Cisco SD-WAN." },
		],
	},
	{
		number: "2.0",
		title: "Virtualization",
		description: "Understand overlay networks, tunneling, and virtualization technologies used in enterprise networks.",
		tutorials: [
			{ number: "2.1", title: "GRE Tunnel Tutorial", summary: "Learn how Generic Routing Encapsulation carries network traffic through an IP network." },
			{ number: "2.2", title: "LISP Tutorial", summary: "Explore the Locator/ID Separation Protocol and its mapping system." },
			{ number: "2.3", title: "VXLAN Tutorial", summary: "Understand VXLAN overlays and Layer 2 extension across a Layer 3 fabric." },
			{ number: "2.4", title: "Hypervisor Type 1 and 2 Tutorial", summary: "Compare bare-metal and hosted hypervisors and their networking roles." },
		],
	},
	{
		number: "3.0",
		title: "Infrastructure",
		description: "Build and troubleshoot enterprise infrastructure across routing, switching, and network services.",
		tutorials: [
			{ number: "3.1", title: "Point-to-Point Protocol (PPP) Tutorial", summary: "Review PPP operation, link establishment, and authentication." },
			{ number: "3.2", title: "Gateway Load Balancing Protocol (GLBP) Tutorial", summary: "Learn how GLBP combines gateway redundancy with load balancing." },
			{ number: "3.3", title: "Border Gateway Protocol (BGP) Tutorial", summary: "Explore BGP neighbors, attributes, and path selection." },
			{ number: "3.4", title: "OSPF LSA Types Tutorial", summary: "Identify OSPF link-state advertisements and the information each carries." },
			{ number: "3.5", title: "Network Address Translation (NAT) Tutorial", source: "9tut.com", summary: "Review address translation and common NAT configurations." },
			{ number: "3.6", title: "Network Time Protocol (NTP) Tutorial", source: "9tut.com", summary: "Learn how NTP synchronizes clocks across network devices." },
			{ number: "3.7", title: "Hot Standby Router Protocol (HSRP) Tutorial", source: "9tut.com", summary: "Understand active and standby gateway operation with HSRP." },
			{ number: "3.8", title: "EtherChannel Tutorial", source: "9tut.com", summary: "Bundle physical links for increased bandwidth and link resiliency." },
		],
	},
	{
		number: "4.0",
		title: "Network Assurance",
		description: "Monitor, measure, and troubleshoot enterprise networks using telemetry, automation interfaces, and diagnostic tools.",
		tutorials: [
			{ number: "4.1", title: "NETCONF Tutorial", summary: "Explore NETCONF operations and structured network-device management.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/netconf-tutorial" },
			{ number: "4.2", title: "Configure a CSR1000v with Postman and RESTCONF", summary: "Use Postman and Cisco Sandbox to send RESTCONF requests to a virtual router." },
			{ number: "4.3", title: "NetFlow Tutorial", summary: "Learn how flow records help analyze network traffic and utilization." },
			{ number: "4.4", title: "Simple Network Management Protocol (SNMP) Tutorial", source: "9tut.com", summary: "Review SNMP managers, agents, polling, and notifications." },
			{ number: "4.5", title: "Syslog Tutorial", source: "9tut.com", summary: "Interpret syslog severity and facility values and centralize device logs." },
		],
	},
	{
		number: "5.0",
		title: "Security",
		description: "Apply access controls and infrastructure protections to secure enterprise devices and traffic.",
		tutorials: [
			{ number: "5.1", title: "Access List Tutorial", source: "9tut.com", summary: "Review ACL matching, ordering, and traffic filtering." },
			{ number: "5.2", title: "Control Plane Policing (CoPP) Tutorial", source: "networktut.com", summary: "Learn how CoPP protects the control plane by filtering and rate-limiting traffic." },
			{ number: "5.3", title: "AAA, TACACS+ and RADIUS Tutorial", source: "9tut.com", summary: "Compare centralized authentication, authorization, and accounting methods." },
			{ number: "5.4", title: "Media Access Control Security (MACsec) Tutorial", summary: "Understand Layer 2 link encryption and MACsec key agreement." },
		],
	},
	{
		number: "6.0",
		title: "Automation",
		description: "Use Python, APIs, data formats, and event-driven tools to automate enterprise network operations.",
		tutorials: [
			{ number: "6.1", title: "Connect Python to GNS3 for Automation in Windows 10", summary: "Set up a Python workflow to interact with a GNS3 lab." },
			{ number: "6.2", title: "Python for ENCOR", summary: "Practice Python fundamentals relevant to enterprise network automation." },
			{ number: "6.3", title: "Embedded Event Manager (EEM) Tutorial", summary: "Use event-driven policies to automate Cisco IOS actions." },
			{ number: "6.4", title: "REST API Tutorial", source: "9tut.com", summary: "Review HTTP methods, API requests, responses, and network use cases." },
			{ number: "6.5", title: "Puppet Tutorial", source: "9tut.com", summary: "Explore declarative configuration management with Puppet." },
			{ number: "6.6", title: "Chef Tutorial", source: "9tut.com", summary: "Learn how Chef recipes and cookbooks manage infrastructure configuration." },
			{ number: "6.7", title: "Ansible Tutorial", source: "9tut.com", summary: "Automate network tasks with inventories, modules, and playbooks." },
			{ number: "6.8", title: "JSON Tutorial", source: "9tut.com", summary: "Read JSON objects, arrays, and the data structures used by APIs." },
		],
	},
];

const sectionId = (number) => `encor-curriculum-${number.replace(".", "-")}`;
const recentKey = "matekk-ccnp-encor-recent-tutorial";

function tutorialSearchUrl(tutorial) {
	const searchTerm = `${tutorial.title}${tutorial.source ? ` site:${tutorial.source}` : " CCNP ENCOR tutorial"}`;
	return `https://www.google.com/search?q=${encodeURIComponent(searchTerm)}`;
}

function sectionMatchesSearch(section, query) {
	return `${section.number} ${section.title} ${section.description} ${section.tutorials
		.map((tutorial) => `${tutorial.number} ${tutorial.title} ${tutorial.source ?? ""}`)
		.join(" ")}`
		.toLowerCase()
		.includes(query.toLowerCase());
}

function TutorialCard({ tutorial, section, onOpen, isScrollable }) {
	const CardLink = tutorial.path ? Link : "a";
	const CardIcon = tutorial.path ? BookOpen : ExternalLink;
	const destinationProps = tutorial.path
		? { to: tutorial.path }
		: { href: tutorialSearchUrl(tutorial), target: "_blank", rel: "noopener noreferrer" };

	return (
		<CardLink
			{...destinationProps}
			onClick={() => onOpen(tutorial, section)}
			className={`group flex min-h-[190px] flex-col justify-between overflow-hidden rounded-xl border border-[#d7d7d7] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#167789] hover:shadow-[0_10px_24px_rgba(0,91,107,0.12)] ${
				isScrollable ? "w-[min(82vw,300px)] shrink-0 snap-start sm:w-[290px]" : "w-full"
			}`}
		>
			<div className="transition-transform duration-200 group-hover:scale-[1.02]">
				<div className="flex items-start justify-between gap-3">
					<span className="inline-flex rounded-full bg-[#e8f3f4] px-3 py-1 text-xs font-bold text-[#005b6b]">{tutorial.number}</span>
					<span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#116d57] text-[#e0f5ee]">
						<CardIcon size={23} strokeWidth={2} />
					</span>
				</div>
				<strong className="mt-3 block text-base leading-snug text-[#111a2d] transition group-hover:text-[#005b6b] sm:text-lg">{tutorial.title}</strong>
				<p className="mt-3 text-sm leading-5 text-[#71819b]">{tutorial.summary}</p>
			</div>
			<span className="mt-5 flex items-center gap-1.5 text-sm text-[#71819b]">
				<Clock size={15} /> {tutorial.source ? `Resource: ${tutorial.source}` : "Explore tutorial"}
				<ArrowRight size={15} className="ml-auto transition group-hover:translate-x-1 group-hover:text-[#005b6b]" />
			</span>
		</CardLink>
	);
}

function CurriculumSection({ section, searchQuery, onOpen }) {
	const trackRef = useRef(null);
	const visibleTutorials = section.tutorials.filter((tutorial) =>
		`${tutorial.number} ${tutorial.title} ${tutorial.source ?? ""} ${section.title}`
			.toLowerCase()
			.includes(searchQuery.toLowerCase()),
	);
	const isScrollable = visibleTutorials.length > 3;

	if (!visibleTutorials.length) return null;

	function scrollTrack(direction) {
		const track = trackRef.current;
		if (track) track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
	}

	return (
		<section id={sectionId(section.number)} className="mt-12 scroll-mt-28 first:mt-10" aria-labelledby={`encor-curriculum-${section.number}`}>
			<div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-[#e0e7f1] pb-4">
				<div>
					<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">{section.number}</p>
					<h2 id={`encor-curriculum-${section.number}`} className="mt-1 text-2xl font-bold text-[#111a2d] sm:text-3xl">{section.title}</h2>
					<p className="mt-2 max-w-2xl text-sm leading-6 text-[#71819b] sm:text-base">{section.description}</p>
				</div>
				<div className="flex items-center gap-2">
					<span className="mr-2 text-sm text-[#71819b]">{visibleTutorials.length} subjects</span>
					{isScrollable && (
						<>
							<button type="button" onClick={() => scrollTrack(-1)} aria-label={`Scroll ${section.title} subjects left`} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9dfe2] bg-white text-[#005b6b] transition hover:border-[#005b6b] hover:bg-[#e8f3f4]"><ChevronLeft size={20} /></button>
							<button type="button" onClick={() => scrollTrack(1)} aria-label={`Scroll ${section.title} subjects right`} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9dfe2] bg-white text-[#005b6b] transition hover:border-[#005b6b] hover:bg-[#e8f3f4]"><ChevronRight size={20} /></button>
						</>
					)}
				</div>
			</div>
			<div ref={trackRef} className={isScrollable ? "flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-1 pb-5 pt-2 [scrollbar-color:#b9c9e8_transparent] [scrollbar-width:thin] touch-pan-x" : "mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"} {...(isScrollable ? { tabIndex: 0, "aria-label": `${section.title} subjects; swipe or scroll horizontally` } : {})}>
				{visibleTutorials.map((tutorial) => <TutorialCard key={tutorial.number} tutorial={tutorial} section={section} onOpen={onOpen} isScrollable={isScrollable} />)}
			</div>
		</section>
	);
}

export default function CCNPEncorKnowledgeHub() {
	const [searchQuery, setSearchQuery] = useState("");
	const [activeSectionNumber, setActiveSectionNumber] = useState(curriculum[0].number);
	const [showFloatingSearch, setShowFloatingSearch] = useState(false);
	const [showFloatingBack, setShowFloatingBack] = useState(false);
	const [isFloatingSearchOpen, setIsFloatingSearchOpen] = useState(false);
	const [recentTutorial, setRecentTutorial] = useState(() => {
		try {
			return JSON.parse(window.localStorage.getItem(recentKey) || "null");
		} catch (error) {
			console.warn("Unable to read recent CCNP ENCOR tutorial from local storage.", error);
			return null;
		}
	});
	const searchFieldRef = useRef(null);
	const floatingSearchInputRef = useRef(null);
	const dashboardLinkRef = useRef(null);
	const featuredSection = curriculum.find((section) => section.number === recentTutorial?.sectionNumber) ?? curriculum[0];
	const featuredTutorial = featuredSection.tutorials.find((tutorial) => tutorial.number === recentTutorial?.number) ?? featuredSection.tutorials[0];
	const FeaturedLink = featuredTutorial.path ? Link : "a";
	const FeaturedIcon = featuredTutorial.path ? BookOpen : ExternalLink;
	const featuredDestinationProps = featuredTutorial.path
		? { to: featuredTutorial.path }
		: { href: tutorialSearchUrl(featuredTutorial), target: "_blank", rel: "noopener noreferrer" };

	function handleTutorialOpen(tutorial, section) {
		const recent = { number: tutorial.number, title: tutorial.title, sectionNumber: section.number, sectionTitle: section.title };
		try {
			window.localStorage.setItem(recentKey, JSON.stringify(recent));
		} catch (error) {
			console.warn("Unable to save recent CCNP ENCOR tutorial to local storage.", error);
		}
		setRecentTutorial(recent);
	}

	useEffect(() => {
		let frameId = 0;
		function updateActiveSection() {
			cancelAnimationFrame(frameId);
			frameId = requestAnimationFrame(() => {
				const marker = window.innerHeight * 0.35;
				const active = curriculum.find((section) => {
					const element = document.getElementById(sectionId(section.number));
					if (!element) return false;
					const bounds = element.getBoundingClientRect();
					return bounds.top <= marker && bounds.bottom > marker;
				}) ?? curriculum.find((section) => {
					const element = document.getElementById(sectionId(section.number));
					return element && element.getBoundingClientRect().top > marker;
				});
				if (active) setActiveSectionNumber(active.number);
			});
		}
		updateActiveSection();
		window.addEventListener("scroll", updateActiveSection, { passive: true });
		window.addEventListener("resize", updateActiveSection);
		return () => {
			cancelAnimationFrame(frameId);
			window.removeEventListener("scroll", updateActiveSection);
			window.removeEventListener("resize", updateActiveSection);
		};
	}, []);

	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) => setShowFloatingSearch(!entry.isIntersecting && entry.boundingClientRect.top < 0), { threshold: 0.05 });
		if (searchFieldRef.current) observer.observe(searchFieldRef.current);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) => setShowFloatingBack(!entry.isIntersecting && entry.boundingClientRect.top < 0), { threshold: 0.05 });
		if (dashboardLinkRef.current) observer.observe(dashboardLinkRef.current);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!isFloatingSearchOpen) return undefined;
		floatingSearchInputRef.current?.focus();
		function closeOnEscape(event) {
			if (event.key === "Escape") setIsFloatingSearchOpen(false);
		}
		window.addEventListener("keydown", closeOnEscape);
		return () => window.removeEventListener("keydown", closeOnEscape);
	}, [isFloatingSearchOpen]);

	return (
		<main className="ccna-page-enter min-h-screen bg-white text-[#111a2d]">
			<header className="border-y border-[#dddddd] bg-[#fafafa] px-5 py-10 text-center sm:py-14">
				<h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Explore the <span className="text-[#005b6b]">CCNP ENCOR Knowledge</span> hub.</h1>
				<p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#555555] sm:text-base">Explore enterprise architecture, virtualization, infrastructure, assurance, security, and automation for the 350-401 ENCOR exam.</p>
				<label ref={searchFieldRef} className="relative mx-auto mt-6 block max-w-[360px]">
					<Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" />
					<input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search ENCOR subjects" aria-label="Search CCNP ENCOR subjects" className="h-10 w-full rounded-full border border-[#cfcfcf] bg-white pl-10 pr-4 text-center text-sm outline-none focus:border-[#005b6b] focus:ring-2 focus:ring-[#005b6b]/15" />
				</label>
			</header>

			<div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-10 sm:py-10 lg:px-6 xl:px-8">
				<Link ref={dashboardLinkRef} to="/modules/programs/ccnp/enterprise" className="mb-2 inline-flex items-center gap-1 text-sm font-semibold text-[#005b6b] hover:underline"><ArrowLeft size={16} /> Back to dashboard</Link>
				<div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_180px]">
					<aside className="hidden rounded-2xl border border-[#d6e5e7] bg-[#f5f9f9] p-4 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:block">
						<h2 className="mb-3 text-sm font-bold uppercase tracking-[0.1em] text-[#526584]">Jump to module</h2>
						<nav aria-label="CCNP ENCOR module navigation" className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-1">
							{curriculum.map((section) => {
								const isVisible = sectionMatchesSearch(section, searchQuery);
								return <a key={section.number} href={`#${sectionId(section.number)}`} aria-label={`Go to ${section.number} ${section.title}`} aria-disabled={!isVisible} onClick={(event) => {
									if (!isVisible) { event.preventDefault(); return; }
									event.preventDefault();
									document.getElementById(sectionId(section.number))?.scrollIntoView({ behavior: "smooth", block: "start" });
								}} className={`rounded-lg border px-3 py-2 text-center text-sm font-semibold transition lg:text-left ${isVisible ? "border-[#c9dfe2] bg-white text-[#005b6b] hover:border-[#005b6b] hover:bg-[#e8f3f4]" : "cursor-not-allowed border-[#e8edf5] bg-[#f3f5f9] text-[#a3adbd]"}`}>
									<span className="block">{section.number}</span><span className="hidden text-xs font-medium leading-tight text-[#71819b] lg:mt-0.5 lg:block">{section.title}</span>
								</a>;
							})}
						</nav>
					</aside>

					{createPortal(
						<nav aria-label="CCNP ENCOR module shortcuts" className="fixed right-0 top-1/2 z-[100] flex -translate-y-1/2 flex-col gap-1 rounded-l-2xl border border-r-0 border-[#c9dfe2] bg-white/95 p-1.5 shadow-[0_8px_24px_rgba(7,17,38,0.16)] backdrop-blur-sm lg:hidden">
							{curriculum.map((section) => {
								const isVisible = sectionMatchesSearch(section, searchQuery);
								const isActive = section.number === activeSectionNumber;
								return <a key={section.number} href={`#${sectionId(section.number)}`} aria-label={`Go to module ${section.number} ${section.title}`} aria-current={isActive ? "location" : undefined} aria-disabled={!isVisible} onClick={(event) => {
									if (!isVisible) { event.preventDefault(); return; }
									event.preventDefault();
									setActiveSectionNumber(section.number);
									document.getElementById(sectionId(section.number))?.scrollIntoView({ behavior: "smooth", block: "start" });
								}} className={`flex h-10 w-11 items-center justify-center rounded-xl border text-xs font-bold transition ${!isVisible ? "cursor-not-allowed border-[#e8edf5] bg-[#f3f5f9] text-[#a3adbd]" : isActive ? "border-[#005b6b] bg-[#005b6b] text-white shadow-sm" : "border-[#c9dfe2] bg-[#f5f9f9] text-[#005b6b] active:bg-[#e8f3f4]"}`}>{section.number}</a>;
							})}
						</nav>,
						document.body,
					)}

					{showFloatingSearch && createPortal(
						<div className="fixed bottom-5 left-4 z-[100] flex items-center gap-2">
							<button type="button" onClick={() => setIsFloatingSearchOpen((open) => !open)} aria-label={isFloatingSearchOpen ? "Close search" : "Open search"} aria-expanded={isFloatingSearchOpen} title="Search tutorials" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#9fc8ce] bg-[#005b6b] text-white shadow-[0_8px_24px_rgba(7,17,38,0.2)] transition hover:bg-[#004653] active:scale-95"><Search size={20} /></button>
							{isFloatingSearchOpen && <div className="flex w-[min(17rem,calc(100vw-6rem))] items-center gap-2 rounded-full border border-[#c9dfe2] bg-white p-1.5 pl-4 shadow-[0_8px_24px_rgba(7,17,38,0.2)]"><input ref={floatingSearchInputRef} type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search tutorials" aria-label="Search CCNP ENCOR tutorials" className="min-w-0 flex-1 bg-transparent text-sm text-[#172642] outline-none placeholder:text-[#8492a9]" /><button type="button" onClick={() => setIsFloatingSearchOpen(false)} aria-label="Close search" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#71819b] transition hover:bg-[#f0f7f7] hover:text-[#005b6b]"><X size={17} /></button></div>}
						</div>,
						document.body,
					)}

					{showFloatingBack && createPortal(<Link to="/modules/programs/ccnp/enterprise" aria-label="Back to dashboard" title="Back to dashboard" className="fixed left-4 top-24 z-[100] flex h-12 w-12 items-center justify-center rounded-full border border-[#9fc8ce] bg-white text-[#005b6b] shadow-[0_8px_24px_rgba(7,17,38,0.2)] transition hover:bg-[#e8f3f4] active:scale-95"><ArrowLeft size={21} /></Link>, document.body)}

					<div className="min-w-0 lg:col-start-1 lg:row-start-1">
						<FeaturedLink {...featuredDestinationProps} onClick={() => handleTutorialOpen(featuredTutorial, featuredSection)} className="group grid overflow-hidden rounded-2xl border border-[#d6e5e7] bg-[#f5f9f9] transition hover:border-[#9dc4ca] hover:shadow-[0_12px_28px_rgba(0,91,107,0.12)] sm:grid-cols-[0.8fr_1.2fr]">
							<div className="flex min-h-40 items-center justify-center bg-[#e8f3f4] p-6 sm:min-h-48"><div className="flex flex-col items-center text-center"><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#397c86]">CCNP ENCOR module</span><span className="mt-2 text-5xl font-bold tracking-tight text-[#005b6b]">{featuredTutorial.number}</span><span className="mt-4 flex items-center gap-3" aria-hidden="true"><span className="h-3 w-3 rounded-full bg-white ring-2 ring-[#8bb8bf]" /><span className="h-1 w-12 rounded bg-[#8bb8bf]" /><span className="h-4 w-4 rounded-full bg-[#005b6b] ring-4 ring-[#cce2e5]" /><span className="h-1 w-12 rounded bg-[#8bb8bf]" /><span className="h-3 w-3 rounded-full bg-white ring-2 ring-[#8bb8bf]" /></span></div></div>
							<div className="flex flex-col justify-center p-6 sm:p-8"><span className="text-sm font-semibold text-[#005b6b]">{recentTutorial ? "Recently opened" : "Featured tutorial"} · {featuredSection.number} {featuredSection.title}</span><strong className="mt-2 text-xl leading-tight text-[#111a2d] transition group-hover:text-[#005b6b] sm:text-2xl">{featuredTutorial.title}</strong><span className="mt-3 flex items-center gap-1.5 text-sm text-[#71819b]"><FeaturedIcon size={15} /> {featuredTutorial.path ? "Open lesson" : "Open tutorial resources"}<ArrowRight size={16} className="ml-auto transition group-hover:translate-x-1" /></span></div>
						</FeaturedLink>
						{curriculum.map((section) => <CurriculumSection key={section.number} section={section} searchQuery={searchQuery} onOpen={handleTutorialOpen} />)}
						{!curriculum.some((section) => sectionMatchesSearch(section, searchQuery)) && <p className="mt-10 rounded-xl border border-dashed border-[#cfd9e8] p-6 text-center text-sm text-[#71819b]">No subjects match “{searchQuery}”.</p>}
					</div>
				</div>
			</div>
		</main>
	);
}
