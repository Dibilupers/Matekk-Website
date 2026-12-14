import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_KEYWORDS, PAGE_KEYWORDS, PAGE_SEO_OVERRIDES, SITE_ORIGIN } from "./pageSeoMetadata";

const DEFAULT_TITLE = "MATEKK Cybercore Academy | CCNA and ICT Training in Marikina";
const DEFAULT_DESCRIPTION = "CCNA, CCNP, CompTIA and ICT training in Marikina, Metro Manila. Join face-to-face classes near Cainta or study online. Explore courses and schedules.";

const COURSE_NAMES = {
	"/training/cisco/ccna/ccna": "CCNA Certification Training Philippines",
	"/training/cisco/ccna/automation": "Cisco CCNA Automation",
	"/training/cisco/ccna/cybersecurity": "Cisco CCNA Cybersecurity",
	"/training/cisco/ccnp/enterprise": "Cisco CCNP Enterprise",
	"/training/cisco/ccnp/datacenter": "Cisco CCNP Data Center",
	"/training/cisco/ccnp/security": "Cisco CCNP Security",
	"/training/cisco/ccnp/collaboration": "Cisco CCNP Collaboration",
	"/training/comptia/aplus": "CompTIA A+ (Core 1 & 2)",
	"/training/comptia/network": "CompTIA Network+",
	"/training/comptia/security+": "CompTIA Security+",
	"/training/comptia/cysa": "CompTIA CySA+",
	"/training/comptia/pentest": "CompTIA PenTest+",
	"/training/comptia/linux": "CompTIA Linux+",
	"/training/fortinet/fortios": "Fortinet FortiOS",
	"/training/fortinet/secure-networking": "Fortinet Secure Networking",
	"/training/fortinet/sase": "Fortinet SASE",
	"/training/fortinet/cloud-security": "Fortinet Cloud Security",
	"/training/fortinet/security-operations": "Fortinet Security Operations",
	"/training/fortinet/cybersecurity-expert": "Fortinet Cybersecurity Expert",
	"/training/datacenter/dcfc": "Data Centre Foundation Certificate (DCFC)",
	"/training/datacenter/cdcp": "Certified Data Centre Professional (CDCP)",
	"/training/datacenter/cdcs": "Certified Data Centre Specialist (CDCS)",
	"/training/paloalto/networksecurity/apprentice": "Palo Alto Networks Cybersecurity Apprentice",
	"/training/paloalto/networksecurity/practitioner": "Palo Alto Networks Cybersecurity Practitioner",
	"/training/paloalto/networksecurity/professional": "Palo Alto Networks Network Security Professional",
	"/training/paloalto/networksecurity/nextgenerationfirewallengineer": "Palo Alto Networks Next-Generation Firewall Engineer",
	"/training/paloalto/networksecurity/sdwanengineer": "Palo Alto Networks SD-WAN Engineer",
	"/training/paloalto/networksecurity/securityserviceedgeengineer": "Palo Alto Networks Security Service Edge Engineer",
	"/training/paloalto/networksecurity/analyst": "Palo Alto Networks Network Security Analyst",
	"/training/paloalto/networksecurity/architect": "Palo Alto Networks Network Security Architect",
	"/training/paloalto/securityoperations/professional": "Palo Alto Networks Security Operations Professional",
	"/training/paloalto/securityoperations/xsiamanalyst": "Palo Alto Networks XSIAM Analyst",
	"/training/paloalto/securityoperations/xdranalyst": "Palo Alto Networks XDR Analyst",
	"/training/paloalto/securityoperations/xsiamengineer": "Palo Alto Networks XSIAM Engineer",
	"/training/paloalto/securityoperations/xdrengineer": "Palo Alto Networks XDR Engineer",
	"/training/paloalto/securityoperations/xsoarengineer": "Palo Alto Networks XSOAR Engineer",
	"/training/paloalto/cloudsecurity/professional": "Palo Alto Networks Cloud Security Professional",
	"/training/cybersecurity/cdth": "Cyber Defense & Threat Hunting (SOC)",
	"/training/cybersecurity/peh": "Practical Ethical Hacking (VAPT)",
	"/training/cloud/microsoft/azurefundamentals": "Microsoft Azure Fundamentals",
	"/training/cloud/aws/practitioner": "AWS Certified Cloud Practitioner",
	"/training/cloud/aws/essentials": "AWS Technical Essentials",
	"/training/itil5/foundation": "ITIL 5 Foundation",
	"/training/projectmanagement/pmp": "Project Management Professional (PMP)",
};

function getOrCreateMeta(selector, attributes) {
	let element = document.head.querySelector(selector);
	if (!element) {
		element = document.createElement("meta");
		Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
		document.head.append(element);
	}
	return element;
}

export default function PageSeo() {
	const { pathname } = useLocation();
	const courseName = COURSE_NAMES[pathname];
	const seoOverride = PAGE_SEO_OVERRIDES[pathname];
	const title = seoOverride?.title
		?? (courseName ? `${courseName} | MATEKK Cybercore Academy` : DEFAULT_TITLE);
	const description = seoOverride?.description
		?? (courseName
			? `Learn ${courseName} with MATEKK Cybercore Academy in Marikina, Philippines. Face-to-face near Cainta or online. Ask about schedules and enrollment.`
			: DEFAULT_DESCRIPTION);
	const keywords = PAGE_KEYWORDS[pathname] ?? DEFAULT_KEYWORDS;
	const path = pathname;

	useEffect(() => {
		const canonicalUrl = `${SITE_ORIGIN}${path}`;
		document.title = title;

		const descriptionMeta = getOrCreateMeta('meta[name="description"]', { name: "description" });
		descriptionMeta.setAttribute("content", description);

		const keywordsMeta = getOrCreateMeta('meta[name="keywords"]', { name: "keywords" });
		keywordsMeta.setAttribute("content", keywords);

		const ogTitle = getOrCreateMeta('meta[property="og:title"]', { property: "og:title" });
		ogTitle.setAttribute("content", title);
		const ogDescription = getOrCreateMeta('meta[property="og:description"]', { property: "og:description" });
		ogDescription.setAttribute("content", description);
		const ogUrl = getOrCreateMeta('meta[property="og:url"]', { property: "og:url" });
		ogUrl.setAttribute("content", canonicalUrl);

		let canonical = document.head.querySelector('link[rel="canonical"]');
		if (!canonical) {
			canonical = document.createElement("link");
			canonical.rel = "canonical";
			document.head.append(canonical);
		}
		canonical.href = canonicalUrl;

		return () => {
			document.title = DEFAULT_TITLE;
			descriptionMeta.setAttribute("content", DEFAULT_DESCRIPTION);
			keywordsMeta.setAttribute("content", DEFAULT_KEYWORDS);
			ogTitle.setAttribute("content", DEFAULT_TITLE);
			ogDescription.setAttribute("content", DEFAULT_DESCRIPTION);
			ogUrl.setAttribute("content", SITE_ORIGIN);
			canonical.href = SITE_ORIGIN;
		};
	}, [description, keywords, path, title]);

	return null;
}
