import { NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";
import { validateRedirect } from "@/utils/validate-redirect";

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);
	const code = searchParams.get("code");
	const next = searchParams.get("next");

	const forwardedHost = request.headers.get("x-forwarded-host");
	const origin = forwardedHost
		? `https://${forwardedHost}`
		: new URL(request.url).origin;

	if (!code) {
		const errorUrl = new URL("/login", origin);
		errorUrl.searchParams.set("error", "auth_error");
		errorUrl.searchParams.set("error_description", "No authorization code provided");
		return NextResponse.redirect(errorUrl);
	}

	const supabase = await createClient();
	const { error } = await supabase.auth.exchangeCodeForSession(code);

	if (error) {
		const errorUrl = new URL("/login", origin);
		errorUrl.searchParams.set("error", "auth_error");
		errorUrl.searchParams.set("error_description", error.message);
		return NextResponse.redirect(errorUrl);
	}

	const redirectTo = validateRedirect(next);
	return NextResponse.redirect(new URL(redirectTo, origin));
}
