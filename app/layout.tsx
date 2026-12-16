import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import "./design-system.css";
import { SITE } from "@/lib/site";
import { LIGHT, PALETTE, tokensCss } from "@/lib/tokens";
import { ThemeScript } from "@/components/theme/ThemeScript";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";

/**
 * Inter, not Poppins.
 *
 * The app bundles Inter now. Poppins is a geometric display face and Inter a
 * neo-grotesque UI face; at body sizes on a dense marketplace listing they are
 * not interchangeable, and "one product" is the whole argument for this work.
 *
 * `next/font/google` downloads at BUILD time and self-hosts the result, so
 * there is no runtime request to Google and nothing about the hosting approach
 * changes — only the face. The four weights match what ships inside the APK.
 */
const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/**
 * The display face: Bricolage Grotesque, for headlines only.
 *
 * Inter stays the text face because the app ships it, and the site has to read
 * as the same product. Inter at poster size, though, is just a bigger UI label.
 * Bricolage at its large optical size has the heavy, slightly condensed
 * character of a painted duka signboard, which is the street Help24 lives on.
 *
 * Variable, one file, latin only. The `opsz` axis is what makes it change
 * character as it grows; `wdth` is left out because nothing uses it and it
 * would nearly double the download.
 */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}: ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.siteName,
    locale: "en_KE",
    url: SITE.url,
    title: `${SITE.name}: ${SITE.tagline}`,
    description: SITE.description,
    // The OPAQUE rendition. Social clients composite a transparent PNG onto
    // a background of their own choosing — white in one client, near-black in
    // the next — so an unfurl of the tile would sometimes show four bright
    // notches where its corners are. The JSON-LD logo below stays transparent,
    // which is what schema.org consumers want.
    images: [{ url: "/help24-icon-bleed.png", width: 1024, height: 1024, alt: SITE.name }],
  },
  twitter: {
    card: "summary",
    title: `${SITE.name}: ${SITE.tagline}`,
    description: SITE.description,
    images: ["/help24-icon-bleed.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "D9h8qRAfBDA-dhJpE62MgpcCPE4_zqwb3daEgi5VQB0",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  /**
   * The browser chrome follows the theme too.
   *
   * A single themeColor would paint the Android address bar near-black behind
   * a warm-paper page, which reads as a rendering fault rather than a choice.
   * Two entries let the OS pick; an explicit override is handled by the fact
   * that the bar recolours on scroll from the page background anyway.
   */
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: LIGHT.page },
    { media: "(prefers-color-scheme: dark)", color: PALETTE.page },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        {/*
          The design tokens, as CSS custom properties, generated from
          lib/tokens.ts. Rendered on the server into <head> so the first paint
          already has them — a stylesheet cannot import a TypeScript module,
          and duplicating the palette into CSS is exactly the drift this
          project is trying to remove.
        */}
        <style dangerouslySetInnerHTML={{ __html: tokensCss() }} />
        {/*
          ORDER MATTERS: the tokens must already be in the cascade when this
          runs, so that stamping `data-theme` resolves against blocks that
          exist. See components/theme/ThemeScript.tsx for why it is inline and
          synchronous rather than an effect.
        */}
        <ThemeScript />
      </head>
      <body className="bg-page font-sans text-text-primary">
        {/*
          The entity, once, on every page. Nested pages add their own
          BreadcrumbList and Service blocks; those reference this one by @id
          rather than restating it, so a consumer reading several Help24
          pages assembles one organisation instead of ninety.
        */}
        <JsonLd data={[organizationLd(), websiteLd()]} />
        {children}
      </body>
    </html>
  );
}
