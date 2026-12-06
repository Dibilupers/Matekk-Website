export function tokenizeExhibitBlankMarkers(text) {
	return String(text ?? "").split(/(\[?Blank \d+\]?)/gi).filter(Boolean).map((part) => ({
		text: part,
		isBlankMarker: /^\[?Blank \d+\]?$/i.test(part),
	}));
}
