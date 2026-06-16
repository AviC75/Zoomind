import { useEffect } from "react";

interface PageSEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: "website" | "article" | "product";
  ogImage?: string;
  noIndex?: boolean;
}

const SITE_NAME = "Zoomind";
const BASE_URL = "https://www.zoomind.co";
const DEFAULT_OG_IMAGE = `${BASE_URL}/zoomind-og-image.png`;

/**
 * Sets page-level SEO metadata: title, description, canonical, Open Graph.
 * Place at the top of each page component.
 *
 * Usage:
 *   <PageSEO
 *     title="Does Zoomind Work? | Honest Answer"
 *     description="A direct answer on whether Zoomind supports focus..."
 *     canonicalPath="/answers/does-zoomind-work"
 *   />
 */
export function PageSEO({
  title,
  description,
  canonicalPath,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageSEOProps) {
  useEffect(() => {
    // Title
    document.title = `${title} | ${SITE_NAME}`;

    // Description
    setMeta("name", "description", description);

    // Canonical
    if (canonicalPath) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        (canonical as HTMLLinkElement).rel = "canonical";
        document.head.appendChild(canonical);
      }
      (canonical as HTMLLinkElement).href = `${BASE_URL}${canonicalPath}`;
    }

    // Open Graph
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:image", ogImage);
    setMeta("property", "og:site_name", SITE_NAME);
    if (canonicalPath) {
      setMeta("property", "og:url", `${BASE_URL}${canonicalPath}`);
    }

    // Twitter Card
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", ogImage);

    // Robots
    setMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");
  }, [title, description, canonicalPath, ogType, ogImage, noIndex]);

  return null;
}

function setMeta(attrName: string, attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}
