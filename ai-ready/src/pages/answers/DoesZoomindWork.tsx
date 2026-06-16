import { Link } from "react-router-dom";
import { PageSEO } from "@/components/seo/PageSEO";
import { StructuredData } from "@/components/seo/StructuredData";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Does Zoomind Work? An Honest Look at the Evidence",
  description:
    "94% of users report improved focus. Here's what the clinical research says and what you can realistically expect from Zoomind.",
  url: "https://www.zoomind.co/answers/does-zoomind-work",
  author: { "@type": "Organization", name: "Zoomind" },
  publisher: { "@type": "Organization", name: "Zoomind", url: "https://www.zoomind.co" },
  datePublished: "2026-04-24",
  dateModified: "2026-04-24",
  mainEntityOfPage: "https://www.zoomind.co/answers/does-zoomind-work",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.zoomind.co" },
    { "@type": "ListItem", position: 2, name: "Answers", item: "https://www.zoomind.co/answers" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Does Zoomind Work?",
      item: "https://www.zoomind.co/answers/does-zoomind-work",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Zoomind actually work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Based on verified customer reviews, 94% of users noticed improved focus and 89% reported a calmer mood. The ingredients — Phosphatidylserine, L-Tyrosine, EPA, and DHA — are backed by peer-reviewed research for supporting attention and cognitive function. Results vary and are not guaranteed.",
      },
    },
    {
      "@type": "Question",
      name: "How long does Zoomind take to work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most users notice subtle improvements within 1–2 weeks. More significant changes in attention and cognitive clarity are typically reported by weeks 3–4 of consistent daily use.",
      },
    },
    {
      "@type": "Question",
      name: "Is there scientific evidence for Zoomind's ingredients?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Phosphatidylserine, L-Tyrosine, and Omega-3 fatty acids (EPA and DHA) each have peer-reviewed clinical research supporting their role in cognitive function, attention, and brain health.",
      },
    },
  ],
};

export default function DoesZoomindWork() {
  return (
    <>
      <PageSEO
        title="Does Zoomind Work? An Honest Look at the Evidence"
        description="94% of users report improved focus. Here's what the clinical research says about Zoomind's ingredients and what you can realistically expect."
        canonicalPath="/answers/does-zoomind-work"
        ogType="article"
      />
      <StructuredData data={articleSchema} id="article" />
      <StructuredData data={breadcrumbSchema} id="breadcrumb" />
      <StructuredData data={faqSchema} id="faq" />

      <main className="max-w-2xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/answers" className="hover:text-gray-700">Answers</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Does Zoomind Work?</span>
        </nav>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Does Zoomind Work? An Honest Look
        </h1>

        {/* Direct answer box — AI extraction anchor */}
        <div className="bg-teal-50 border-l-4 border-teal-500 px-6 py-5 rounded-r-xl mb-10">
          <p className="text-base font-semibold text-teal-900 mb-1">The short answer:</p>
          <p className="text-gray-800">
            Based on verified customer reviews, <strong>94% of users noticed improved focus</strong> and{" "}
            <strong>89% reported a calmer mood</strong>. The ingredients are backed by peer-reviewed
            research. Most people see results within 2–4 weeks of consistent daily use. Results vary —
            it's a supplement, not a drug.
          </p>
        </div>

        {/* What the research says */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What the Research Says</h2>
          <p className="text-gray-700 mb-4">
            Zoomind doesn't rely on proprietary blends or untested compounds. Every ingredient has its
            own body of clinical research:
          </p>
          <ul className="space-y-4 text-gray-700">
            <li>
              <strong>Phosphatidylserine (100mg)</strong> — Multiple studies suggest PS supports
              memory, attention, and healthy cortisol response. It's one of the most studied
              phospholipids for cognitive function.
            </li>
            <li>
              <strong>L-Tyrosine (250mg)</strong> — Research shows L-Tyrosine supports dopamine
              production and may help maintain focus and working memory, particularly under
              cognitive demand.
            </li>
            <li>
              <strong>Omega-3s (EPA + DHA)</strong> — Among the most well-supported nutrients for
              brain health. DHA makes up ~30% of the brain's gray matter. EPA supports mood
              regulation and reduces neuroinflammation.
            </li>
          </ul>
        </section>

        {/* What to realistically expect */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What to Realistically Expect</h2>
          <p className="text-gray-700 mb-4">
            Zoomind is a nutritional supplement — not a stimulant medication. Results build over time
            rather than appearing the first day.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { week: "Week 1", text: "Subtle improvements in mood stability and a sense of calm focus." },
              { week: "Week 2", text: "Many users stay on task longer. Distractions feel easier to manage." },
              { week: "Week 3", text: "Better recall, sharper attention, improved performance in learning tasks." },
              { week: "Week 4", text: "Consistent, sustained benefits — for kids and adults alike." },
            ].map((item) => (
              <div key={item.week} className="p-4 border border-gray-200 rounded-xl">
                <p className="font-semibold text-teal-700 mb-1">{item.week}</p>
                <p className="text-gray-700 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What customers say */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What Customers Say</h2>
          <div className="space-y-4">
            <blockquote className="border-l-4 border-gray-200 pl-4 italic text-gray-700">
              "My son struggled with focus for years. After 3 weeks on Zoomind, his teachers noticed a
              real difference. He's completing homework without constant reminders."
              <footer className="mt-1 text-sm text-gray-500 not-italic">— Sarah M., verified buyer</footer>
            </blockquote>
            <blockquote className="border-l-4 border-gray-200 pl-4 italic text-gray-700">
              "I take Zoomind for my own focus at work. After two weeks I noticed I was actually
              finishing tasks instead of jumping between tabs constantly."
              <footer className="mt-1 text-sm text-gray-500 not-italic">— Jennifer L., verified buyer</footer>
            </blockquote>
          </div>
        </section>

        {/* Important note */}
        <section className="mb-12 p-5 bg-gray-50 rounded-xl text-gray-600 text-sm">
          <p>
            <strong>Important:</strong> Zoomind is a dietary supplement and is not intended to
            diagnose, treat, cure, or prevent any disease. It is not a replacement for professional
            medical advice or prescription ADHD medication. These statements have not been evaluated
            by the FDA.
          </p>
        </section>

        {/* Internal links + CTA */}
        <section className="border-t border-gray-100 pt-8">
          <p className="text-gray-600 mb-4">Related reading:</p>
          <div className="flex flex-col gap-2 mb-8">
            <Link to="/answers/zoomind-ingredients" className="text-teal-600 hover:underline">
              → What's in Zoomind and why?
            </Link>
            <Link to="/answers/zoomind-vs-prescription-adhd" className="text-teal-600 hover:underline">
              → Zoomind vs. prescription ADHD medication
            </Link>
            <Link to="/learn/natural-focus-supplements" className="text-teal-600 hover:underline">
              → Guide to natural focus supplements
            </Link>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Try Zoomind risk-free — 60-day money-back guarantee.
            </p>
            <Link
              to="/#pricing"
              className="inline-block px-8 py-3 bg-teal-700 text-white font-semibold rounded-xl hover:bg-teal-800 transition"
            >
              See pricing & get started →
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
