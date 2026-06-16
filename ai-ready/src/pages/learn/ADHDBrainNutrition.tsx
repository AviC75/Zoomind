import { Link } from "react-router-dom";
import { PageSEO } from "@/components/seo/PageSEO";
import { StructuredData } from "@/components/seo/StructuredData";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ADHD and Brain Nutrition: What Your Brain Actually Needs",
  description:
    "ADHD isn't just about behavior — it's about how the brain processes information. Here's how nutrition plays a role and what the research supports.",
  url: "https://www.zoomind.co/learn/adhd-brain-nutrition",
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
      name: "ADHD and Brain Nutrition",
      item: "https://www.zoomind.co/learn/adhd-brain-nutrition",
    },
  ],
};

export default function ADHDBrainNutrition() {
  return (
    <>
      <PageSEO
        title="ADHD and Brain Nutrition: What Your Brain Actually Needs"
        description="ADHD isn't just about behavior — it's about how the brain processes information. Here's how nutrition plays a role and what the research supports."
        canonicalPath="/learn/adhd-brain-nutrition"
        ogType="article"
      />
      <StructuredData data={articleSchema} id="article" />
      <StructuredData data={breadcrumbSchema} id="breadcrumb" />

      <main className="max-w-2xl mx-auto px-6 py-16">
        <nav className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/learn" className="hover:text-gray-700">Learn</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">ADHD and Brain Nutrition</span>
        </nav>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          ADHD and Brain Nutrition: What Your Brain Actually Needs
        </h1>
        <p className="text-sm text-gray-500 mb-8">7 min read · Last updated April 2026</p>

        {/* Summary box */}
        <div className="bg-teal-50 border-l-4 border-teal-500 px-6 py-5 rounded-r-xl mb-10">
          <p className="text-base font-semibold text-teal-900 mb-1">Key takeaway:</p>
          <p className="text-gray-800">
            The ADHD brain isn't broken — it's wired differently. Research shows that specific
            nutrients, especially <strong>Omega-3 fatty acids</strong> and{" "}
            <strong>Phosphatidylserine</strong>, may support brain cell health and
            neurotransmitter function in ways that are particularly relevant to attention and focus
            challenges.
          </p>
        </div>

        <section className="prose prose-gray max-w-none">
          <h2>The ADHD brain: a quick overview</h2>
          <p>
            ADHD (Attention Deficit Hyperactivity Disorder) is primarily a condition affecting
            executive function — the brain's ability to plan, focus, regulate impulses, and manage
            time. The neuroscience centers largely on dopamine and norepinephrine: neurotransmitters
            that play a key role in how the brain's reward and attention systems function.
          </p>
          <p>
            What this means practically: the ADHD brain often struggles with sustained attention on
            tasks that don't provide immediate stimulation, with transitions, and with working memory.
            It's not a lack of intelligence or willpower — it's a difference in how the brain
            processes signals.
          </p>

          <h2>Where nutrition comes in</h2>
          <p>
            The brain is a metabolically demanding organ — it makes up roughly 2% of body weight but
            consumes about 20% of the body's energy. Its structure and function depend heavily on the
            nutrients it receives. Several key nutrients have been studied specifically in the context
            of ADHD and attention:
          </p>

          <h3>Omega-3 Fatty Acids (EPA and DHA)</h3>
          <p>
            Multiple studies have found lower levels of omega-3 fatty acids in children with ADHD
            compared to neurotypical peers. DHA, the most abundant omega-3 in the brain, is critical
            for the structure of brain cell membranes — the very infrastructure through which neurons
            communicate. EPA supports healthy mood regulation and neuroinflammation control.
          </p>
          <p>
            Research suggests that omega-3 supplementation may modestly support attention, hyperactivity,
            and impulsivity measures in children with ADHD, though the effect size varies by study.
            The safety profile for children and adults is excellent.
          </p>

          <h3>Phosphatidylserine</h3>
          <p>
            PS is a phospholipid found in high concentrations in the brain. It plays a key role in
            cell signaling and the release of neurotransmitters including acetylcholine and dopamine.
            Several clinical studies — including double-blind, placebo-controlled trials — have
            examined PS specifically in children with ADHD-like symptoms, with promising results for
            attention and short-term memory.
          </p>
          <p>
            Notably, combining PS with Omega-3s appears to show synergistic effects in some research,
            as both target complementary aspects of brain cell membrane health and neurotransmitter
            function.
          </p>

          <h3>Amino Acid Precursors (L-Tyrosine)</h3>
          <p>
            Since dopamine plays a central role in ADHD, researchers have also studied amino acid
            precursors to dopamine. L-Tyrosine is the direct precursor to dopamine (and
            norepinephrine). While the evidence is less robust than for omega-3s or PS, L-Tyrosine
            has shown promise for supporting cognitive performance under stress and maintaining
            working memory function.
          </p>

          <h2>What nutrition can and can't do</h2>
          <p>
            It's important to be clear about expectations. Nutritional support for the brain:
          </p>
          <ul>
            <li>
              <strong>Can:</strong> provide essential building blocks for brain cell health, support
              healthy neurotransmitter production, and contribute to overall cognitive resilience
            </li>
            <li>
              <strong>Cannot:</strong> replace medical treatment for clinical ADHD, produce the rapid
              symptom relief of stimulant medications, or address structural or genetic factors
            </li>
          </ul>
          <p>
            For many families, nutrition is one piece of a broader strategy — alongside behavioral
            strategies, environmental supports, therapy, and in some cases medication. The key is
            working with qualified healthcare providers to build a plan that fits the individual.
          </p>

          <h2>Practical guidance</h2>
          <p>
            If you're exploring nutritional support for yourself or a child:
          </p>
          <ul>
            <li>Prioritize whole foods with omega-3-rich sources (fatty fish, walnuts, flaxseed)</li>
            <li>Consider a supplement if dietary omega-3 intake is low — especially for children who
            are picky eaters</li>
            <li>Look for supplements with transparent dosing, third-party testing, and clean ingredients</li>
            <li>Allow 4–8 weeks of consistent use before evaluating results</li>
            <li>Always consult your healthcare provider, especially when managing a medical condition</li>
          </ul>
        </section>

        {/* Disclaimer */}
        <div className="mt-10 p-5 bg-gray-50 rounded-xl text-gray-600 text-sm">
          <p>
            <strong>Note:</strong> This article is for educational purposes only and does not
            constitute medical advice. ADHD is a medical condition that should be evaluated and
            managed by qualified healthcare professionals. These statements have not been evaluated
            by the FDA. Dietary supplements are not intended to diagnose, treat, cure, or prevent
            any disease.
          </p>
        </div>

        {/* Internal links + CTA */}
        <section className="border-t border-gray-100 pt-8 mt-10">
          <p className="text-gray-600 mb-4">Related reading:</p>
          <div className="flex flex-col gap-2 mb-8">
            <Link to="/learn/phosphatidylserine-adhd" className="text-teal-600 hover:underline">
              → Phosphatidylserine and ADHD: what the research shows
            </Link>
            <Link to="/learn/natural-focus-supplements" className="text-teal-600 hover:underline">
              → Natural focus supplements: what works
            </Link>
            <Link to="/answers/zoomind-vs-prescription-adhd" className="text-teal-600 hover:underline">
              → Zoomind vs. prescription ADHD medication
            </Link>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Want to know if Zoomind might be a good fit? Take the free 2-minute focus quiz.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/adhd-quiz"
                className="px-6 py-3 bg-teal-700 text-white font-semibold rounded-xl hover:bg-teal-800 transition"
              >
                Take the quiz →
              </Link>
              <Link
                to="/#pricing"
                className="px-6 py-3 border border-teal-600 text-teal-700 rounded-xl hover:bg-teal-50 transition"
              >
                See pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
