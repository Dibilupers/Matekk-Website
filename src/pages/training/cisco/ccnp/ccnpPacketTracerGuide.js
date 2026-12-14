function appendSection(lines, title, entries) {
	lines.push("", title, "-".repeat(title.length), ...entries.map((entry) => `  ${entry}`));
}

export function buildCcnpPacketTracerGuide(lab) {
	const lines = [
		"MATEKK Cybercore Academy — CCNP Practice Lab",
		lab.title,
		"Packet Tracer setup guide (Packet Tracer 8.2 or newer)",
		"=".repeat(70),
	];
	const guide = lab.packetTracerGuide;

	appendSection(lines, "DEVICES", guide.devices);
	appendSection(lines, "CABLING", guide.cabling);
	appendSection(lines, "ADDRESSING PLAN", guide.addressing);
	appendSection(lines, "STARTING CONFIGURATION", guide.startingConfiguration);
	appendSection(lines, "YOUR TASKS", lab.guideTasks.map((instruction, index) => `${index + 1}. ${instruction}`));
	if (guide.notes.length) appendSection(lines, "PACKET TRACER NOTES", guide.notes);

	return lines.join("\n");
}
