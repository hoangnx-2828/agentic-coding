const MAX_LENGTH = 255;
const DEFAULT_PATH = "/";

export function validateRedirect(url: string | undefined | null): string {
	if (!url || typeof url !== "string") {
		return DEFAULT_PATH;
	}

	if (!url.startsWith("/") || url.startsWith("//")) {
		return DEFAULT_PATH;
	}

	if (url.length > MAX_LENGTH) {
		return DEFAULT_PATH;
	}

	return url;
}
