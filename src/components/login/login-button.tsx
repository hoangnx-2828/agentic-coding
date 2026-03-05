"use client";

import Image from "next/image";
import { useState } from "react";
import { createClient } from "@/libs/supabase/client";

interface LoginButtonProps {
	redirectTo: string;
	error?: string;
	errorDescription?: string;
}

export function LoginButton({ redirectTo, error, errorDescription }: LoginButtonProps) {
	const [isLoading, setIsLoading] = useState(false);
	const [showError, setShowError] = useState(!!error);

	async function handleLogin() {
		setShowError(false);
		setIsLoading(true);

		const supabase = createClient();
		const { error: oauthError } = await supabase.auth.signInWithOAuth({
			provider: "google",
			options: {
				redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
			},
		});

		if (oauthError) {
			setIsLoading(false);
		}
	}

	return (
		<div>
			<button
				type="button"
				onClick={handleLogin}
				disabled={isLoading}
				aria-label="Google アカウントでログイン"
				aria-busy={isLoading}
				aria-disabled={isLoading}
				className="flex items-center gap-2 px-6 py-4 bg-[#FFEA9E] rounded-lg font-montserrat text-[22px] font-bold leading-7 text-[#00101A] transition-colors duration-150 ease-in-out hover:bg-[#FFE070] active:bg-[#FFD740] active:scale-[0.98] focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity duration-200 w-full sm:w-auto sm:min-w-[280px] lg:min-w-[305px] text-lg sm:text-[22px] justify-center"
			>
				{isLoading ? (
					<svg className="animate-spin w-6 h-6" viewBox="0 0 24 24" fill="none">
						<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
						<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
					</svg>
				) : (
					<Image src="/icons/google.svg" alt="" width={24} height={24} className="w-6 h-6" />
				)}
				LOGIN With Google
			</button>
			{showError && errorDescription && (
				<p role="alert" className="mt-3 font-montserrat text-sm font-medium leading-5 text-[#EF4444] max-w-[480px]">
					{errorDescription}
				</p>
			)}
		</div>
	);
}
