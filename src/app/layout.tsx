import "./globals.css";

import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inconsolata, Inter } from "next/font/google";
import Script from "next/script";
import Providers from "./providers";

const sansSerifFont = Inter({
	display: "swap",
	weight: ["300", "400", "500", "600"],
	variable: "--font-inter",
	subsets: ["latin", "vietnamese"],
});

const monoFont = Inconsolata({
	variable: "--font-mono",
	display: "swap",
	weight: ["300", "400", "500"],
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: "fuongz",
		template: "%s | fuongz",
	},
	description:
		"Personal website of Phuong Phung, a software engineer who found his true passion in programming, topics: technology, slice of life.",
	metadataBase: new URL("https://phuongphung.com"),
	alternates: {
		canonical: "/",
		languages: {
			en: "https://phuongphung.com",
		},
	},
	openGraph: {
		title: "fuongz",
		description:
			"Personal website of Phuong Phung, a software engineer who found his true passion in programming, topics: technology, slice of life.",
		url: "https://phuongphung.com",
		siteName: "fuongz",
		locale: "en_US",
		type: "website",
		images: [
			{
				url: "/og-default.png",
				width: 1200,
				height: 630,
				alt: "fuongz",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "fuongz",
		description:
			"Personal website of Phuong Phung, a software engineer who found his true passion in programming, topics: technology, slice of life.",
		images: ["/og-default.png"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
	const gaId = process.env.NEXT_PUBLIC_GA_ID;

	return (
		<html
			lang="en"
			className={`${sansSerifFont.className} ${sansSerifFont.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script
					type="application/ld+json"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: no need
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "Person",
							name: "Phuong Phung",
							url: "https://phuongphung.com",
							jobTitle: "Software Engineer",
							sameAs: [
								"https://github.com/fuongz",
								"https://twitter.com/fuongz",
							],
						}),
					}}
				/>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: in-house analytics queue stub
					dangerouslySetInnerHTML={{
						__html:
							"window.traks=window.traks||function(){(window.traks.q=window.traks.q||[]).push(arguments)}",
					}}
				/>
				<script
					defer
					data-site="pb_live_iontw7fsbza0ovnzpys60rz2"
					src="https://analytics-collect.phake.app/t.js"
				/>
				{gtmId && (
					<Script id="gtm" strategy="afterInteractive">
						{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
					</Script>
				)}
				{gaId && (
					<>
						<Script
							async
							src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
						/>
						<Script id="ga" strategy="afterInteractive">
							{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');
`}
						</Script>
					</>
				)}
			</head>
			<body
				suppressHydrationWarning={true}
				className={`${monoFont.variable} antialiased relative selection:bg-neutral-300 dark:selection:bg-neutral-700`}
			>
				<Providers>{children}</Providers>
				<SpeedInsights />
			</body>
		</html>
	);
}
