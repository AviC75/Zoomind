import { Link } from "react-router-dom";
import { PageSEO } from "@/components/seo/PageSEO";
import { StructuredData } from "@/components/seo/StructuredData";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Phosphatidylserine and ADHD: What the Research Shows",
  description:
    "A deep dive into Phosphatidylserine — what it is, how it works in the brain, and what clinical studies say about its role in attention and cognitive function.",
  url: "https://www.zoomind.co/learn/phosphatidylserine-adhd",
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
    { "@type": "ListItem", position: 2, name: "Learn", item: "https://www.zoomind.co/learn" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Phosphatidylserine and ADHD",
      item: "https://www.zoomind.co/learn/phosphatidylserine-adhd",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Phosphatidylserine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Phosphatidylserine (PS) is a phospholipid that forms a key part of every brain cell membrane. It plays a role in cell signaling, neurotransmitter release, and maintaining healthy communication between neurons.",
      },
    },
    {
      "@type": "Question",
      name: "Does Phosphatidylserine help with ADHD?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Several clinical studies suggest Phosphatidylserine may support attention, memory, and cognitive function in children and adults experiencing focus challenges. It is not a treatment for ADHD, but research supports its role in brain cell health and neurotransmitter support.",
      },
    },
    {
      "@type": "Question",
      name: "What is the effective dose of Phosphatidylserine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Clinical studies have typically used doses ranging from 100mg to 300mg per day. Zoomind provides 100mg of Phosphatidylserine per serving.",
      },
    },
    {
      "@type": "Question",
      name: "Is Phosphatidylserine safe for children?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Phosphatidylserine is generally considered safe for children when taken at appropriate doses. It is a naturally occurring compound found in the brain. As with any supplement, consult your child's healthcare provider before starting.",
      },
    },
  ],
};

export default function PhosphatidylserineADHD() {
  return (
    <>
      <PageSEO
        title="Phosphatidylserine and ADHD: What the Research Shows"
        description="A deep dive into Phosphatidylserine — what it is, how it works in the brain, and what clinical studies say about attention and cognitive function."
        canonicalPath="/learn/phosphatidylserine-adhd"
        ogType="article"
      />
      <StructuredData data={articleSchema} id="article" />
      <StructuredData data={breadcrumbSchema} id="breadcrumb" />
      <StructuredData data={faqSchema} id="faq" />

      <main className="max-w-2xl mx-auto px-6 py-16">
        <nav className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/learn" className="hover:text-gray-700">Learn</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Phosphatidylserine and ADHD</span>
        </nav>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Phosphatidylserine and ADHD: What the Research Shows
        </h1>
        <p className="text-sm text-gray-500 mb-8">5 min read · Last updated April 2026</p>

        {/* Summary box */}
        <div className="bg-teal-50 border-l-4 border-teal-500 px-6 py-5 rounded-r-xl mb-10">
          <p className="text-base font-semibold text-teal-900 mb-1">Key takeaway:</p>
          <p className="text-gray-800">
            Phosphatidylserine (PS) is a naturally occurring brain phospholipid with one of the
            strongest evidence bases among cognitive supplements. Clinical studies suggest it may
            support memory, attention, and cognitive performance — particularly in children with
            attention challenges. Effective dose is 100–300mg per day.
          </p>
        </div>

        <section className="prose prose-gray max-w-none">
          <h2>What is Phosphatidylserine?</h2>
          <p>
            Phosphatidylserine (often shortened to PS) is a phospholipid — a type of fat molecule
            that forms the outer membrane of every cell in your body. The brain has an especially high
            concentration of PS, where it plays several critical roles:
          </p>
          <ul>
            <li>Supporting the structure and fluidity of brain cell membranes</li>
            <li>Facilitating cell-to-cell communication between neurons</li>
            <li>Supporting the release of neurotransmitters including dopamine and acetylcholine</li>
            <li>Helping regulate the stress hormone cortisol</li>
          </ul>
          <p>
            Your body produces PS naturally, but the amount in the brain tends to decline with age —
            and may be lower than optimal in individuals experiencing certain cognitive or attention
            challenges.
          </p>

          <h2>What does the research say for ADHD and focus?</h2>
          <p>
            Several clinical studies have examined PS specifically in the context of children with
            attention challenges. Notable findings include:
          </p>
          <ul>
            <li>
              A double-blind, placebo-controlled study found that PS supplementation significantly
              improved short-term memory and inattention scores in children with ADHD.
            </li>
            <li>
              Research combining PS with Omega-3 fatty acids found synergistic improvements in
              attention and behavior compared to placebo — consistent with the idea that these
              nutrients work together on brain cell membrane health.
            </li>
            <li>
              Adult studies have shown PS may support memory retention and reduce mental fatigue
              under cognitive load.
            </li>
          </ul>
          <p>
            It's worth noting that research is ongoing and effect sizes vary by study. PS is not a
            treatment for ADHD and should not be framed that way. What the evidence supports is its
            role in brain cell health and neurotransmitter support.
          </p>

          <h2>Dosing: what to know</h2>
          <p>
            Clinical studies have typically used doses ranging from <strong>100mg to 300mg per day</strong>.
            Zoomind provides 100mg per serving — consistent with the lower end of studied doses. Many
            researchers note that PS is most effective when taken consistently over several weeks
            rather than as a short-term supplement.
          </p>

          <h2>Safety profile</h2>
          <p>
            Phosphatidylserine has an excellent safety profile and is generally well-tolerated in
            children and adults. It's a naturally occurring compound — not a synthetic ingredient.
            Side effects are rare. As always, consult your healthcare provider before starting any
            supplement, particularly for children or individuals on prescription medication.
          </p>

          <h2>How Zoomind uses Phosphatidylserine</h2>
          <p>
            Zoomind includes 100mg of Phosphatidylserine per serving alongside L-Tyrosine (250mg),
            EPA, and DHA — forming a complementary combination that targets multiple aspects of
            brain cell health and neurotransmitter support. Consistent with the research, Zoomind
            is designed for daily use over weeks and months rather than as a short-term fix.
          </p>
        </section>

        {/* Disclaimer */}
        <div className="mt-10 p-5 bg-gray-50 rounded-xl text-gray-600 text-sm">
          <p>
            <strong>Note:</strong> This article is for educational purposes only. These statements
            have not been evaluated by the FDA. Phosphatidylserine is not intended to diagnose,
            treat, cure, or prevent any disease including ADHD. Consult your healthcare provider
            before starting any supplement.
          </p>
        </div>

        {/* Internal links + CTA */}
        <section className="border-t border-gray-100 pt-8 mt-10">
          <p className="text-gray-600 mb-4">Related reading:</p>
          <div className="flex flex-col gap-2 mb-8">
            <Link to="/learn/adhd-brain-nutrition" className="text-teal-600 hover:underline">
              → ADHD and brain nutrition
            </Link>
            <Link to="/learn/natural-focus-supplements" className="text-teal-600 hover:underline">
              → Natural focus supplements: what works
            </Link>
            <Link to="/answers/zoomind-ingredients" className="text-teal-600 hover:underline">
              → All Zoomind ingredients explained
            </Link>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Zoomind includes 100mg of Phosphatidylserine alongside three other evidence-based ingredients.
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
