import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/middleware";
import { validateRedirect } from "@/utils/validate-redirect";

export async function middleware(request: NextRequest) {
	const { supabase, supabaseResponse } = createClient(request);

	const {
		data: { user },
	} = await supabase.auth.getUser();

	const { pathname } = request.nextUrl;

	// 認証済みユーザーが /login にアクセスした場合 → / にリダイレクト
	if (user && pathname === "/login") {
		const url = request.nextUrl.clone();
		url.pathname = "/";
		return NextResponse.redirect(url);
	}

	// 未認証ユーザーが保護ルートにアクセスした場合 → /login にリダイレクト
	if (!user && pathname !== "/login") {
		const url = request.nextUrl.clone();
		url.pathname = "/login";
		url.searchParams.set("redirectTo", validateRedirect(pathname));
		return NextResponse.redirect(url);
	}

	return supabaseResponse;
}

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon\\.ico|auth/callback|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
	],
};
