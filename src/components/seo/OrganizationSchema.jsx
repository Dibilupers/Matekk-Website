import { useEffect } from "react";

const ORGANIZATION_SCHEMA_ID = "matekk-organization-schema";

export default function OrganizationSchema() {
	useEffect(() => {
		const script = document.createElement("script");
		script.id = ORGANIZATION_SCHEMA_ID;
		script.type = "application/ld+json";
		script.textContent = JSON.stringify({
			"@context": "https://schema.org",
			"@type": "Organization",
			name: "MATEKK Cybercore Academy",
			url: "https://www.matekkcybercore.com/",
			email: "matekkcybercore@gmail.com",
			telephone: "+639771968226",
			address: {
				"@type": "PostalAddress",
				streetAddress: "10B Kalantiao Street, Barangay Calumpang",
				addressLocality: "Marikina City",
				addressRegion: "Metro Manila",
				addressCountry: "PH",
			},
		});
		document.head.append(script);
		return () => script.remove();
	}, []);

	return null;
}
