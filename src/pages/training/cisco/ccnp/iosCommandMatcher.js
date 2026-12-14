const CASE_SENSITIVE_TOKENS = new Set([
	"digitaltut",
	"matekkcybercore",
	"localuser",
	"localpass",
	"publickey",
	"secret$admin",
]);

function matchesToken(typed, specification, caseSensitive) {
	const abbreviationIndex = specification.indexOf("|");
	if (caseSensitive) return typed === specification;
	const normalizedTyped = typed.toLocaleLowerCase();
	if (abbreviationIndex < 0) return normalizedTyped === specification.toLocaleLowerCase();

	const minimum = specification.slice(0, abbreviationIndex).toLocaleLowerCase();
	const full = specification.slice(0, abbreviationIndex) +
		specification.slice(abbreviationIndex + 1);
	return normalizedTyped.startsWith(minimum) && full.toLocaleLowerCase().startsWith(normalizedTyped);
}

export function matchesIosCommand(value, specification) {
	const typed = value.trim().split(/\s+/);
	const expected = specification.split(/\s+/);
	if (!value.trim() || typed.length !== expected.length) return false;

	const secretKeywordIndex = expected.findIndex((token, index) =>
		index === expected.length - 2 &&
		["password", "secret"].includes(token.replace("|", "").toLocaleLowerCase()),
	);
	return expected.every((token, index) =>
		matchesToken(
			typed[index],
			token,
			(token.startsWith("tut_")
				|| CASE_SENSITIVE_TOKENS.has(token)
				|| (secretKeywordIndex >= 0 && index === secretKeywordIndex + 1)),
		),
	);
}
