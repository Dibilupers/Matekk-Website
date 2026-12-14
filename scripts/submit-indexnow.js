import process from "node:process";
import { SITE_ORIGIN } from "../src/components/seo/pageSeoMetadata.js";

const INDEXNOW_KEY = "1e75d2c226234a9fb48bc008a5a14f8d";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;
const urls = process.argv.slice(2);

function normalizeUrls(inputUrls) {
	if (!inputUrls.length) {
		throw new Error("Provide one or more changed canonical page URLs.");
	}
	if (inputUrls.length > 10_000) {
		throw new Error("IndexNow accepts at most 10,000 URLs per request.");
	}

	return [...new Set(inputUrls.map((value) => {
		let url;
		try {
			url = new URL(value);
		} catch {
			throw new Error(`Invalid URL: ${value}`);
		}

		if (url.origin !== SITE_ORIGIN || url.search || url.hash) {
			throw new Error(`Use a canonical HTTPS URL on ${SITE_ORIGIN} without query or fragment: ${value}`);
		}
		return url.href;
	}))];
}

async function submitChangedUrls() {
	const urlList = normalizeUrls(urls);
	const response = await fetch(INDEXNOW_ENDPOINT, {
		method: "POST",
		headers: { "Content-Type": "application/json; charset=utf-8" },
		body: JSON.stringify({
			host: new URL(SITE_ORIGIN).host,
			key: INDEXNOW_KEY,
			keyLocation: KEY_LOCATION,
			urlList,
		}),
	});

	if (!response.ok) {
		const detail = await response.text();
		throw new Error(`IndexNow request failed (${response.status})${detail ? `: ${detail}` : ""}`);
	}

	console.log(
		`IndexNow accepted ${urlList.length} URL(s) (HTTP ${response.status}). Acceptance does not guarantee indexing.`,
	);
}

submitChangedUrls().catch((error) => {
	console.error(`IndexNow submission failed: ${error.message}`);
	process.exitCode = 1;
});
