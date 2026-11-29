import type { Metadata } from "next";

export const SITE_URL = "https://wdd430-portfolio-orpin.vercel.app";
export const SITE_NAME = "Emiliano Rivero | Software Developer";
export const SITE_DESCRIPTION =
  "Explore the software development portfolio of Emiliano Rivero: web applications, backend systems, APIs, and academic projects.";

export function createPageMetadata(
  title: string,
  description: string,
  pathname: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: "website",
      url: pathname,
      siteName: SITE_NAME,
      title: `${title} | Emiliano Rivero`,
      description,
      images: [
        { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Emiliano Rivero — Software Development Portfolio" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Emiliano Rivero`,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}
