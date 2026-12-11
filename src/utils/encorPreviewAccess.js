const ENCOR_PREVIEW_OWNER_USERNAME = "noah";

function normalizeProfileValue(value) {
	return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function canAccessEncorLatestAdditionPreview(profile) {
	return normalizeProfileValue(profile?.username) === ENCOR_PREVIEW_OWNER_USERNAME &&
		normalizeProfileValue(profile?.role) === "admin";
}
