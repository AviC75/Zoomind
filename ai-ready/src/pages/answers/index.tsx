import { Link } from "react-router-dom";
import { PageSEO } from "@/components/seo/PageSEO";
import { StructuredData } from "@/components/seo/StructuredData";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.zoomind.co" },
    { "@type": "ListItem", position: 2, name: "Answers", item: "https://www.zoomind.co/answers" },
  ],
};

const answers = [
  {
    slug: "does-zoomind-work",
    question: "Does Zoomind actually work?",
    preview:
      "94% of users report improved focus. Here's what the research says and what to realistically expect.",
  },
  {
    slug: "zoomind-ingredients",
    question: "What's in Zoomind and why?",
    preview:
      "A plain-English breakdown of Phosphatidylserine, L-Tyrosine, EPA, and DHA — and the science behind each.",
  },
  {
    slug: "zoomind-vs-prescription-adhd",
    question: "How is Zoomind different from prescription ADHD medication?",
    preview:
      "An honest comparison. Zoomind is a supplement, not a stimulant. Here's exactly what that means.",
  },
];

export default function AnswersHub() {
  return (
    <>
      <PageSEO
        title="Common Questions About Zoomind — Answered Directly"
        description="Straight answers to the most common questions about Zoomind: does it work, what's in it, how it compares to prescription ADHD medication, and more."
        canonicalPath="/answers"
      />
      <StructuredData data={breadcrumbSchema} id="answers-breadcrumb" />

      <main className="max-w-3xl mx-auto px-6 py-16">
        <nav className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Answers</span>
        </nav>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Common Questions — Answered Directly
        </h1>
        <p className="text-lg text-gray-600 mb-12">
          Honest, clear answers to the questions families and adults ask most before trying Zoomind.
          No fluff, no jargon.
        </p>

        <div className="space-y-6">
          {answers.map((a) => (
            <Link
              key={a.slug}
              to={`/answers/${a.slug}`}
              className="block p-6 border border-gray-200 rounded-xl hover:border-teal-400 hover:shadow-sm transition-all group"
            >
              <h2 className="text-xl font-semibold text-gray-900 group-hover:text-teal-700 mb-2">
                {a.question}
              </h2>
              <p className="text-gray-600">{a.preview}</p>
              <span className="inline-block mt-3 text-teal-600 text-sm font-medium">
                Read the answer →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-16 p-6 bg-teal-50 rounded-xl text-center">
          <p className="text-gray-700 mb-4">
            Not finding what you need? Browse the full FAQ or take our free focus quiz.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/faq"
              className="px-5 py-2.5 border border-teal-600 text-teal-700 rounded-lg hover:bg-teal-100 transition"
            >
              See full FAQ
            </Link>
            <Link
              to="/adhd-quiz"
              className="px-5 py-2.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition"
            >
              Take the focus quiz →
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
