import { useEffect } from "react";

interface StructuredDataProps {
  data: Record<string, unknown> | Record<string, unknown>[];
  id?: string;
}

/**
 * Injects JSON-LD structured data into <head> for SEO and AI crawlers.
 * Usage: <StructuredData data={mySchema} id="product-schema" />
 */
export function StructuredData({ data, id = "structured-data" }: StructuredDataProps) {
  useEffect(() => {
    const scriptId = `jsonld-${id}`;
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [data, id]);

  return null;
}

// ─── Pre-built schemas ────────────────────────────────────────────────────────

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Zoomind",
  url: "https://www.zoomind.co",
  logo: "https://www.zoomind.co/zoomind-logo.png",
  description:
    "Zoomind is a natural, non-stimulant brain nutrition brand providing focus and cognitive support for children and adults.",
  email: "cs@zoomind.co",
  sameAs: [
    "https://www.instagram.com/zoomind",
    "https://www.facebook.com/zoomind",
    "https://www.amazon.com/dp/B0CJJNLKXT",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "cs@zoomind.co",
    contactType: "customer support",
    availableLanguage: "English",
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Zoomind",
  url: "https://www.zoomind.co",
  description:
    "Natural, non-stimulant brain nutrition supplement for focus and ADHD support — for kids and adults.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.zoomind.co/?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Zoomind — Clarity and Focus",
  description:
    "Natural, non-stimulant brain nutrition supplement with Phosphatidylserine, L-Tyrosine, EPA, and DHA. Supports focus, attention, and cognitive clarity for children and adults.",
  image: "https://www.zoomind.co/zoomind-bottle.png",
  brand: {
    "@type": "Brand",
    name: "Zoomind",
  },
  url: "https://www.zoomind.co",
  sku: "ZM-001",
  category: "Dietary Supplement",
  additionalProperty: [
    { "@type": "PropertyValue", name: "Stimulant Free", value: "Yes" },
    { "@type": "PropertyValue", name: "Certifications", value: "cGMP, 3rd Party Tested, FDA Registered Facility" },
    { "@type": "PropertyValue", name: "Dietary", value: "Gluten-Free, Soy-Free, Dairy-Free, Vegan, Non-GMO" },
    { "@type": "PropertyValue", name: "For", value: "Children and Adults" },
  ],
  offers: [
    {
      "@type": "Offer",
      name: "1 Month Supply",
      price: "69.00",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: "https://www.zoomind.co/#pricing",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "USD" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 3, maxValue: 5, unitCode: "DAY" },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 60,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    },
    {
      "@type": "Offer",
      name: "2 Month Supply",
      price: "124.20",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: "https://www.zoomind.co/#pricing",
    },
    {
      "@type": "Offer",
      name: "3 Month Supply (Best Value)",
      price: "165.60",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: "https://www.zoomind.co/#pricing",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "2500",
    bestRating: "5",
    worstRating: "1",
  },
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Sarah M." },
      reviewBody:
        "My son struggled with focus for years. After 3 weeks on Zoomind, his teachers noticed a real difference.",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Jennifer L." },
      reviewBody:
        "I take Zoomind myself for focus at work. After the first two weeks I noticed I was actually finishing tasks instead of jumping between tabs constantly.",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    },
  ],
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Zoomind?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Zoomind is a natural, non-stimulant brain nutrition supplement designed to support focus, attention, and cognitive clarity in children and adults. It contains Phosphatidylserine (100mg), L-Tyrosine (250mg), EPA, and DHA (Omega-3).",
      },
    },
    {
      "@type": "Question",
      name: "Is Zoomind safe for children?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Zoomind is formulated for both children and adults. It contains no stimulants, artificial additives, or synthetic fillers. It is made in an FDA-registered, cGMP-certified facility. Consult your child's healthcare provider before starting any new supplement.",
      },
    },
    {
      "@type": "Question",
      name: "Does Zoomind contain stimulants?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Zoomind is 100% stimulant-free. It is also Gluten-Free, Soy-Free, Dairy-Free, Peanut-Free, Non-GMO, and Vegan Friendly.",
      },
    },
    {
      "@type": "Question",
      name: "How long until we see results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most users notice subtle improvements within 1–2 weeks. More significant changes in attention and cognitive clarity are typically reported by weeks 3–4. Consistent daily use for at least 30 days is recommended.",
      },
    },
    {
      "@type": "Question",
      name: "What is the money-back guarantee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Zoomind offers a 60-day money-back guarantee. If you are not completely satisfied, contact cs@zoomind.co for a full refund with no questions asked. Both opened and unopened bottles are eligible.",
      },
    },
    {
      "@type": "Question",
      name: "How is Zoomind different from prescription ADHD medication?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Prescription ADHD medications are regulated medical treatments. Zoomind is a dietary supplement — a non-stimulant option providing nutritional support for brain function. It is not a treatment for ADHD and cannot replace medical advice or prescription medication.",
      },
    },
    {
      "@type": "Question",
      name: "How much does Zoomind cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Zoomind is available in three options: 1-month supply for $69, 2-month supply for $124.20 (save 10%), and 3-month supply for $165.60 (save 20%). Free shipping is included on all orders.",
      },
    },
  ],
};
