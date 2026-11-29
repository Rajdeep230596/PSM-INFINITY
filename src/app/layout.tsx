import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { AmbientAudio } from "@/components/layout/ambient-audio";
import { RoutePrefetch } from "@/components/layout/route-prefetch";
import { RouteProgress } from "@/components/layout/route-progress";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppCta } from "@/components/layout/whatsapp-cta";
import { AiConcierge } from "@/components/catalogue/ai-concierge";
import { SiteSearch } from "@/components/catalogue/site-search";
import { BootLoader } from "@/components/motion/boot-loader";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { siteImageSrc } from "@/components/media/site-image";
import { site } from "@/content/site";

import "./globals.css";
import "./whatsapp.css";
import "./catalogue-tools.css";
import "./first-ascent/first-ascent.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#08080A",
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Premium Visual Experiences`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable} is-booting`} data-scroll-behavior="smooth">
      <body>
        <link rel="preload" href={siteImageSrc("/brand/psm-infinity-logo.png")!} as="image" type="image/webp" fetchPriority="high" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function reveal(){if(document.documentElement.classList.contains("is-revealed"))return;if(document.getElementById("psm-boot-failopen"))return;var s=document.createElement("style");s.id="psm-boot-failopen";s.textContent=".boot-loader{display:none!important}html.is-booting,html.is-booting body{overflow:auto!important}";document.head.appendChild(s);}window.setTimeout(reveal,55000);})();`,
          }}
        />
        <noscript>
          <style>{`.boot-loader{display:none!important}html.is-booting{overflow:auto!important}`}</style>
        </noscript>
        <BootLoader />
        <RouteProgress />
        <RoutePrefetch />
        <SmoothScroll>
          <a className="skip-link" href="#content">
            Skip to content
          </a>
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
          <AmbientAudio />
          <SiteSearch />
          <AiConcierge />
          <WhatsAppCta />
        </SmoothScroll>
      </body>
    </html>
  );
}
