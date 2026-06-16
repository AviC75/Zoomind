import { Link } from "react-router-dom";
import { PageSEO } from "@/components/seo/PageSEO";
import { StructuredData } from "@/components/seo/StructuredData";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Zoomind Ingredients: What's in It and Why",
  description:
    "A plain-English breakdown of Zoomind's four ingredients — Phosphatidylserine, L-Tyrosine, EPA, and DHA — with the science behind each.",
  url: "https://www.zoomind.co/answers/zoomind-ingredients",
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
      name: "Zoomind Ingredients",
      item: "https://www.zoomind.co/answers/zoomind-ingredients",
    },
  ],
};

const ingredients = [
  {
    name: "Phosphatidylserine",
    dose: "100mg",
    type: "Phospholipid",
    summary:
      "A natural phospholipid that is a key structural component of brain cell membranes. Plays a role in cell signaling and neurotransmitter release.",
    benefits: [
      "Supports memory formation and recall",
      "May help maintain healthy cortisol levels during stress",
      "Studied for attention support in children and adults",
      "Helps maintain cognitive performance under load",
    ],
    evidenceLine: "One of the most clinically studied nutrients for brain health and attention.",
  },
  {
    name: "L-Tyrosine",
    dose: "250mg",
    type: "Amino Acid",
    summary:
      "A naturally occurring amino acid your body uses to make dopamine, norepinephrine, and epinephrine — the neurotransmitters behind focus, motivation, and alertness.",
    benefits: [
      "Precursor to dopamine for motivation and reward signaling",
      "May support cognitive performance under stress and fatigue",
      "Helps maintain mental clarity during demanding tasks",
      "Studied for working memory and executive function support",
    ],
    evidenceLine: "Well-studied in cognitive performance and stress-related cognitive decline contexts.",
  },
  {
    name: "EPA (Omega-3)",
    dose: "Part of Omega-3 complex",
    type: "Omega-3 Fatty Acid",
    summary:
      "Eicosapentaenoic acid — an omega-3 fatty acid best known for its anti-inflammatory properties and role in supporting healthy neurotransmitter function.",
    benefits: [
      "May reduce neuroinflammation for clearer cognitive function",
      "Supports healthy mood regulation and emotional balance",
      "Works synergistically with DHA for comprehensive brain support",
      "Studied for focus support in both children and adults",
    ],
    evidenceLine: "Extensively researched for brain health and mood regulation.",
  },
  {
    name: "DHA (Omega-3)",
    dose: "Part of Omega-3 complex",
    type: "Omega-3 Fatty Acid",
    summary:
      "Docosahexaenoic acid — the most abundant omega-3 in the brain, making up approximately 30% of the brain's gray matter. Essential for brain structure and function.",
    benefits: [
      "Primary structural fatty acid in brain cell membranes",
      "Critical for brain development in children and adolescents",
      "Supports learning, memory, and information processing speed",
      "Helps adults maintain mental sharpness and agility",
    ],
    evidenceLine: "Among the most well-supported nutrients for brain structure and cognitive function.",
  },
];

export default function ZoomindIngredients() {
  return (
    <>
      <PageSEO
        title="Zoomind Ingredients: What's in It and Why"
        description="Plain-English breakdown of Zoomind's four ingredients — Phosphatidylserine (100mg), L-Tyrosine (250mg), EPA, and DHA — with the science behind each."
        canonicalPath="/answers/zoomind-ingredients"
        ogType="article"
      />
      <StructuredData data={articleSchema} id="article" />
      <StructuredData data={breadcrumbSchema} id="breadcrumb" />

      <main className="max-w-2xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/answers" className="hover:text-gray-700">Answers</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Zoomind Ingredients</span>
        </nav>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          What's in Zoomind — and Why
        </h1>

        {/* Direct answer */}
        <div className="bg-teal-50 border-l-4 border-teal-500 px-6 py-5 rounded-r-xl mb-10">
          <p className="text-base font-semibold text-teal-900 mb-1">The short answer:</p>
          <p className="text-gray-800">
            Zoomind contains four ingredients: <strong>Phosphatidylserine (100mg)</strong>,{" "}
            <strong>L-Tyrosine (250mg)</strong>, <strong>EPA (Omega-3)</strong>, and{" "}
            <strong>DHA (Omega-3)</strong>. Each is selected based on peer-reviewed research. No
            proprietary blends, no fillers, no stimulants.
          </p>
        </div>

        {/* Ingredient breakdown */}
        <section className="space-y-10 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900">The Four Ingredients</h2>

          {ingredients.map((ing) => (
            <div key={ing.name} className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{ing.name}</h3>
                  <span className="text-sm text-teal-700 font-medium">{ing.type}</span>
                </div>
                <span className="bg-teal-100 text-teal-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {ing.dose}
                </span>
              </div>
              <p className="text-gray-700 mb-4">{ing.summary}</p>
              <ul className="space-y-1 mb-4">
                {ing.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-teal-500 mt-0.5">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500 italic">{ing.evidenceLine}</p>
            </div>
          ))}
        </section>

        {/* What's NOT in it */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What's NOT in Zoomind</h2>
          <p className="text-gray-700 mb-4">
            No stimulants, no artificial ingredients, no hidden fillers. Zoomind is:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              "Stimulant-Free",
              "Gluten-Free",
              "Soy-Free",
              "Dairy-Free",
              "Peanut-Free",
              "Non-GMO",
              "Vegan Friendly",
              "No Artificial Colors",
              "No Artificial Flavors",
            ].map((attr) => (
              <div
                key={attr}
                className="text-center text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2"
              >
                {attr}
              </div>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <section className="mb-12 p-5 bg-gray-50 rounded-xl text-gray-600 text-sm">
          <p>
            <strong>Note:</strong> These statements have not been evaluated by the Food and Drug
            Administration. Zoomind is not intended to diagnose, treat, cure, or prevent any disease.
            Consult your healthcare provider before starting any supplement.
          </p>
        </section>

        {/* Internal links + CTA */}
        <section className="border-t border-gray-100 pt-8">
          <p className="text-gray-600 mb-4">Related reading:</p>
          <div className="flex flex-col gap-2 mb-8">
            <Link to="/answers/does-zoomind-work" className="text-teal-600 hover:underline">
              → Does Zoomind actually work?
            </Link>
            <Link to="/learn/phosphatidylserine-adhd" className="text-teal-600 hover:underline">
              → Phosphatidylserine and ADHD: what the research shows
            </Link>
            <Link to="/learn/adhd-brain-nutrition" className="text-teal-600 hover:underline">
              → How brain nutrition supports ADHD
            </Link>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Ready to try it? All orders include free shipping and a 60-day guarantee.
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
