import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
	DEFAULT_DESCRIPTION,
	DEFAULT_KEYWORDS,
	DEFAULT_TITLE,
	SITE_ORIGIN,
	getPageSeoMetadata,
} from "./pageSeoMetadata";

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
	const { canonicalUrl, description, keywords, title } = getPageSeoMetadata(pathname);

	useEffect(() => {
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
		const ogSiteName = getOrCreateMeta('meta[property="og:site_name"]', { property: "og:site_name" });
		ogSiteName.setAttribute("content", "MATEKK Cybercore Academy");
		const ogLocale = getOrCreateMeta('meta[property="og:locale"]', { property: "og:locale" });
		ogLocale.setAttribute("content", "en_PH");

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
	}, [canonicalUrl, description, keywords, title]);

	return null;
}
