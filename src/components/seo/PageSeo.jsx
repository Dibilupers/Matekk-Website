import { useEffect } from "react";

const SITE_ORIGIN = "https://matekkcybercore.com";
const DEFAULT_TITLE = "MATEKK Cybercore Academy | CCNA & CCNP Training in Marikina";
const DEFAULT_DESCRIPTION = "Explore CCNA and CCNP training, cybersecurity, networking, and ICT solutions from MATEKK Cybercore Academy in Marikina, Metro Manila.";

function getOrCreateMeta(selector, attributes) {
	let element = document.head.querySelector(selector);
	if (!element) {
		element = document.createElement("meta");
		Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
		document.head.append(element);
	}
	return element;
}

export default function PageSeo({ title, description, path }) {
	useEffect(() => {
		const canonicalUrl = `${SITE_ORIGIN}${path}`;
		document.title = title;

		const descriptionMeta = getOrCreateMeta('meta[name="description"]', { name: "description" });
		descriptionMeta.setAttribute("content", description);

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
			ogTitle.setAttribute("content", DEFAULT_TITLE);
			ogDescription.setAttribute("content", DEFAULT_DESCRIPTION);
			ogUrl.setAttribute("content", SITE_ORIGIN);
			canonical.href = SITE_ORIGIN;
		};
	}, [description, path, title]);

	return null;
}
