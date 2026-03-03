import type { Metadata } from "next";
import { Montserrat, Montserrat_Alternates } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
	variable: "--font-montserrat",
	subsets: ["latin", "vietnamese"],
	weight: ["400", "500", "600", "700"],
});

const montserratAlternates = Montserrat_Alternates({
	variable: "--font-montserrat-alternates",
	subsets: ["latin", "vietnamese"],
	weight: ["700"],
});

export const metadata: Metadata = {
	title: "SAA 2025",
	description: "Sun* Annual Awards 2025 — ROOT FURTHER",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="vi">
			<head>
				<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
			</head>
			<body className={`${montserrat.variable} ${montserratAlternates.variable} antialiased`}>{children}</body>
		</html>
	);
}
