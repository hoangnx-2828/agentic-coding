import Image from "next/image";
import { redirect } from "next/navigation";
import { Footer } from "@/components/login/footer";
import { Header } from "@/components/login/header";
import { LoginButton } from "@/components/login/login-button";
import { createClient } from "@/libs/supabase/server";
import { validateRedirect } from "@/utils/validate-redirect";

export default async function LoginPage({
	searchParams,
}: {
	searchParams: Promise<{
		redirectTo?: string;
		error?: string;
		error_description?: string;
	}>;
}) {
	const { redirectTo, error, error_description } = await searchParams;

	// 認証済みユーザーはホームにリダイレクト（defense-in-depth）
	const supabase = await createClient();
	const { data: { user } } = await supabase.auth.getUser();
	if (user) {
		redirect("/");
	}

	const validatedRedirectTo = validateRedirect(redirectTo);

	return (
		<div className="relative min-h-screen bg-[#00101A] overflow-hidden flex flex-col">
			{/* 背景画像 */}
			<div
				className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
				style={{ backgroundImage: "url('/images/keyvisual.webp')" }}
			/>

			{/* 左グラデーション */}
			<div
				className="absolute inset-0 z-[1]"
				style={{
					background: "linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent 100%)",
				}}
			/>

			{/* 下グラデーション */}
			<div
				className="absolute inset-0 z-[2]"
				style={{
					background: "linear-gradient(0deg, #00101A 22.48%, transparent 51.74%)",
				}}
			/>

			{/* ヘッダー */}
			<Header />

			{/* ヒーローセクション */}
			<main className="relative z-10 flex-1 flex flex-col justify-center px-4 pt-24 pb-12 sm:px-12 sm:pt-28 lg:px-36 lg:pt-44">
				<div className="flex flex-col gap-12 lg:gap-20">
					{/* ROOT FURTHER ロゴ */}
					<Image
						src="/images/root-further-logo.png"
						alt="ROOT FURTHER"
						width={451}
						height={200}
						className="w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[451px] h-auto"
						priority
					/>

					{/* テキスト + ボタン */}
					<div className="flex flex-col gap-6 pl-0 lg:pl-4">
						<p className="font-montserrat text-base sm:text-lg lg:text-xl font-bold leading-7 sm:leading-9 lg:leading-10 tracking-[0.5px] text-white max-w-[480px]">
							Bắt đầu hành trình của bạn cùng SAA 2025.
							<br />
							Đăng nhập để khám phá!
						</p>

						<LoginButton
							redirectTo={validatedRedirectTo}
							error={error}
							errorDescription={error_description}
						/>
					</div>
				</div>
			</main>

			{/* フッター */}
			<Footer />
		</div>
	);
}
