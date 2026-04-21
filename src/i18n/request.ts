import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
	const cookieStore = await cookies();
	const VALID_LOCALES = ["vi", "en"] as const;
	const raw = cookieStore.get("locale")?.value;
	const locale = VALID_LOCALES.includes(raw as "vi" | "en") ? raw! : "vi";

	const common = (await import(`../locales/${locale}/common.json`)).default;
	const login = (await import(`../locales/${locale}/login.json`)).default;
	const homepage = (await import(`../locales/${locale}/homepage.json`)).default;

	return {
		locale,
		messages: { common, login, homepage },
	};
});
