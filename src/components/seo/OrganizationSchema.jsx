import { useEffect } from "react";

const ORGANIZATION_SCHEMA_ID = "matekk-organization-schema";

export default function OrganizationSchema() {
	useEffect(() => {
		const script = document.createElement("script");
		script.id = ORGANIZATION_SCHEMA_ID;
		script.type = "application/ld+json";
		script.textContent = JSON.stringify({
			"@context": "https://schema.org",
			"@type": "EducationalOrganization",
			name: "MATEKK Cybercore Academy",
			url: "https://www.matekkcybercore.com/",
			email: "matekkcybercore@gmail.com",
			telephone: "+639771968226",
			areaServed: [
				{
					"@type": "Country",
					name: "Philippines",
				},
				{
					"@type": "City",
					name: "Marikina",
				},
			],
			knowsAbout: [
				"Fortinet Training",
				"FortiGate",
				"FortiOS",
				"Cisco Training",
				"CompTIA Training",
				"Cybersecurity Training",
			],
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
