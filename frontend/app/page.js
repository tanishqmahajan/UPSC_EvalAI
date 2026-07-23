// Public landing page (server component) — owns SEO metadata + structured data and
// renders the interactive <Landing> client component.

import Landing from "./components/Landing";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dias.uchhal.in";

export const metadata = {
  // Absolute so the homepage title leads with the brand (helps Google show "Dias"
  // as the site name instead of the bare domain).
  title: { absolute: "Dias — All-in-one UPSC preparation workspace" },
  description:
    "Prepare for UPSC in one place: get Mains answers evaluated in red ink, ask " +
    "questions grounded in your own notes, and search everything you've written.",
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // WebSite.name is Google's primary signal for the site name shown in results.
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Dias",
      alternateName: "Dias — UPSC preparation workspace",
      url: SITE_URL,
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Dias",
      url: SITE_URL,
      logo: `${SITE_URL}/dias-icon.png`,
    },
    {
      "@type": "WebApplication",
      name: "Dias",
      url: SITE_URL,
      applicationCategory: "EducationApplication",
      operatingSystem: "Web",
      description:
        "An all-in-one UPSC preparation workspace: AI Mains answer evaluation with " +
        "red-ink marking, content storage and semantic search, and content-grounded QnA.",
      featureList: [
        "UPSC Mains answer evaluation",
        "Store and search study content",
        "Semantic PDF search",
        "Content-grounded QnA",
      ],
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Landing />
    </>
  );
}
