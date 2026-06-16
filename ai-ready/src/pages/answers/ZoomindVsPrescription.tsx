import { Link } from "react-router-dom";
import { PageSEO } from "@/components/seo/PageSEO";
import { StructuredData } from "@/components/seo/StructuredData";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Zoomind vs. Prescription ADHD Medication: What's the Difference?",
  description:
    "An honest, non-promotional comparison. Zoomind is a supplement, not a stimulant. Here's exactly what that means and who each option is for.",
  url: "https://www.zoomind.co/answers/zoomind-vs-prescription-adhd",
  author: { "@type": "Organization", name: "Zoomind" },
  publisher: { "@type": "Organization", name: "Zoomind", url: "https://www.zoomind.co" },
  datePublished: "2026-04-24",
  dateModified: "2026-04-24",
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
      name: "Zoomind vs. Prescription ADHD",
      item: "https://www.zoomind.co/answers/zoomind-vs-prescription-adhd",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Zoomind a replacement for ADHD medication?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Zoomind is a dietary supplement and is not a replacement for prescription ADHD medication. It provides nutritional support for brain function but does not treat or cure ADHD. Always consult a healthcare provider for medical decisions.",
      },
    },
    {
      "@type": "Question",
      name: "Can Zoomind be taken alongside ADHD medication?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We recommend consulting your healthcare provider before combining Zoomind with any prescription medications. Many families use Zoomind as part of a broader approach to cognitive wellness alongside medical treatment.",
      },
    },
  ],
};

const comparisonRows = [
  { aspect: "Type", zoomind: "Dietary supplement", prescription: "Regulated medication" },
  { aspect: "Mechanism", zoomind: "Nutritional support for brain function", prescription: "Directly alters neurotransmitter activity" },
  { aspect: "Stimulants", zoomind: "None — 100% stimulant-free", prescription: "Most are stimulants (e.g., amphetamines, methylphenidate)" },
  { aspect: "Prescription needed", zoomind: "No", prescription: "Yes" },
  { aspect: "Side effects", zoomind: "Generally well-tolerated; natural ingredients", prescription: "Can include appetite loss, sleep issues, cardiovascular effects" },
  { aspect: "For children", zoomind: "Formulated for children and adults", prescription: "Prescribed by doctors for diagnosed ADHD" },
  { aspect: "Onset", zoomind: "Gradual — 2–4 weeks for full effect", prescription: "Often noticeable within hours or days" },
  { aspect: "Treats ADHD", zoomind: "No — not a medical treatment", prescription: "Yes — FDA-approved for ADHD treatment" },
  { aspect: "Guarantee", zoomind: "60-day money-back", prescription: "Covered by insurance or standard pharmacy return policies" },
];

export default function ZoomindVsPrescription() {
  return (
    <>
      <PageSEO
        title="Zoomind vs. Prescription ADHD Medication — Honest Comparison"
        description="Zoomind is a supplement, not a stimulant medication. Here's an honest breakdown of the differences, who each is for, and how families use both."
        canonicalPath="/answers/zoomind-vs-prescription-adhd"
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
          <span className="text-gray-900">Zoomind vs. Prescription ADHD</span>
        </nav>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Zoomind vs. Prescription ADHD Medication
        </h1>

        {/* Direct answer */}
        <div className="bg-teal-50 border-l-4 border-teal-500 px-6 py-5 rounded-r-xl mb-10">
          <p className="text-base font-semibold text-teal-900 mb-1">The short answer:</p>
          <p className="text-gray-800">
            Zoomind is a <strong>dietary supplement</strong> — not a medication. It provides
            nutritional support for brain function. Prescription ADHD medications are regulated
            medical treatments that work differently, work faster, and require a doctor's prescription.{" "}
            <strong>Zoomind is not a replacement for medical care.</strong> Many families use both as
            part of a broader approach.
          </p>
        </div>

        {/* Comparison table */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Side-by-Side Comparison</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-1/3">Aspect</th>
                  <th className="text-left px-4 py-3 font-semibold text-teal-700">Zoomind</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Prescription ADHD Medication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparisonRows.map((row) => (
                  <tr key={row.aspect}>
                    <td className="px-4 py-3 font-medium text-gray-700">{row.aspect}</td>
                    <td className="px-4 py-3 text-gray-800">{row.zoomind}</td>
                    <td className="px-4 py-3 text-gray-600">{row.prescription}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Who is Zoomind for */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Who Is Zoomind For?</h2>
          <p className="text-gray-700 mb-4">
            Zoomind may be worth exploring for:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="text-teal-500 mt-0.5">✓</span> Families looking for a non-stimulant option to support attention and focus</li>
            <li className="flex items-start gap-2"><span className="text-teal-500 mt-0.5">✓</span> Adults seeking natural cognitive support without medication side effects</li>
            <li className="flex items-start gap-2"><span className="text-teal-500 mt-0.5">✓</span> People who want to support brain nutrition alongside (not instead of) medical treatment</li>
            <li className="flex items-start gap-2"><span className="text-teal-500 mt-0.5">✓</span> Parents wanting a safe, research-backed option they can try risk-free</li>
          </ul>
        </section>

        {/* Important note */}
        <section className="mb-12 p-5 bg-amber-50 border border-amber-200 rounded-xl text-gray-700 text-sm">
          <p className="font-semibold text-amber-800 mb-2">Important note:</p>
          <p>
            ADHD is a medical condition. If you or your child has been diagnosed with ADHD, please
            work with a qualified healthcare provider on a treatment plan. Zoomind is not a
            substitute for professional medical evaluation or prescription medication. These
            statements have not been evaluated by the FDA.
          </p>
        </section>

        {/* Internal links + CTA */}
        <section className="border-t border-gray-100 pt-8">
          <p className="text-gray-600 mb-4">Related reading:</p>
          <div className="flex flex-col gap-2 mb-8">
            <Link to="/answers/does-zoomind-work" className="text-teal-600 hover:underline">
              → Does Zoomind actually work?
            </Link>
            <Link to="/answers/zoomind-ingredients" className="text-teal-600 hover:underline">
              → What's in Zoomind and why?
            </Link>
            <Link to="/learn/adhd-brain-nutrition" className="text-teal-600 hover:underline">
              → How brain nutrition supports ADHD
            </Link>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Try Zoomind risk-free with a 60-day money-back guarantee.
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
