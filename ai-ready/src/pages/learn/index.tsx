import { Link } from "react-router-dom";
import { PageSEO } from "@/components/seo/PageSEO";
import { StructuredData } from "@/components/seo/StructuredData";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.zoomind.co" },
    { "@type": "ListItem", position: 2, name: "Learn", item: "https://www.zoomind.co/learn" },
  ],
};

const articles = [
  {
    slug: "natural-focus-supplements",
    title: "Natural Focus Supplements: What Works and What Doesn't",
    description:
      "A research-based guide to natural ingredients that may support focus and attention — and how to tell the good ones from the noise.",
    readTime: "6 min read",
  },
  {
    slug: "adhd-brain-nutrition",
    title: "ADHD and Brain Nutrition: What Your Brain Actually Needs",
    description:
      "ADHD isn't just about behavior — it's about how the brain processes information. Here's how nutrition plays a role.",
    readTime: "7 min read",
  },
  {
    slug: "phosphatidylserine-adhd",
    title: "Phosphatidylserine and ADHD: What the Research Shows",
    description:
      "A deep dive into one of Zoomind's key ingredients — what it is, how it works, and what clinical studies actually say.",
    readTime: "5 min read",
  },
];

export default function LearnHub() {
  return (
    <>
      <PageSEO
        title="Learn About ADHD, Focus, and Brain Nutrition"
        description="Research-based guides on natural focus support, ADHD brain nutrition, and the science behind key ingredients like Phosphatidylserine and Omega-3."
        canonicalPath="/learn"
      />
      <StructuredData data={breadcrumbSchema} id="learn-breadcrumb" />

      <main className="max-w-3xl mx-auto px-6 py-16">
        <nav className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Learn</span>
        </nav>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Learn About Focus & Brain Nutrition
        </h1>
        <p className="text-lg text-gray-600 mb-12">
          Research-based guides on ADHD, natural cognitive support, and the science behind what
          actually helps the brain stay clear, calm, and focused.
        </p>

        <div className="space-y-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              to={`/learn/${article.slug}`}
              className="block p-6 border border-gray-200 rounded-xl hover:border-teal-400 hover:shadow-sm transition-all group"
            >
              <div className="flex items-start justify-between mb-2">
                <h2 className="text-xl font-semibold text-gray-900 group-hover:text-teal-700 flex-1 pr-4">
                  {article.title}
                </h2>
                <span className="text-xs text-gray-500 whitespace-nowrap mt-1">{article.readTime}</span>
              </div>
              <p className="text-gray-600 mb-3">{article.description}</p>
              <span className="inline-block text-teal-600 text-sm font-medium">Read article →</span>
            </Link>
          ))}
        </div>

        <div className="mt-16 p-6 bg-teal-50 rounded-xl text-center">
          <p className="text-gray-700 mb-4">
            Want to see if Zoomind might be right for you or your child?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/adhd-quiz"
              className="px-5 py-2.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition"
            >
              Take the free focus quiz →
            </Link>
            <Link
              to="/answers"
              className="px-5 py-2.5 border border-teal-600 text-teal-700 rounded-lg hover:bg-teal-100 transition"
            >
              Read common questions
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
