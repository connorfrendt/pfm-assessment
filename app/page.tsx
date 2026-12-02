import type { Metadata } from "next";
import AttributedLink from "@/app/src/components/AttributedLink";
import SiteHeader from "@/app/src/components/SiteHeader";
import StepList from "@/app/src/components/StepList";
import CoverageExplorer from "@/app/src/components/CoverageExplorer";
import ArticleCard from "@/app/src/components/ArticleCard";
import FaqList from "@/app/src/components/FaqList";
import SiteFooter from "./src/components/SiteFooter";

export const metadata: Metadata = {
    title: "ClearLane Auto | Compare auto insurance options",
    description: "ClearLane Auto helps everyday drivers explore and compare auto insurance options. We're a comparison and referral service, not an insurer.",
};

const STEPS = [
    {
        title: "Share a few details",
        body: "Start with your age range and ZIP code. Rates vary by both."
    },
    {
        title: "Explore your options",
        body: "See the kinds of coverage worth comparing and how they differ."
    },
    {
        title: "Choose what fits",
        body: "You decide what suits your needs. ClearLane doesn't issue policies."
    },
];

const WHY_COMPARE = [
    {
        title: "Insurers weigh things differently",
        body: "Two companies can look at the same driver and see different things, so options may vary.",
    },
    {
        title: "Your life changes",
        body: "A move, a new car, or a shorter commute can all change what makes sense for you.",
    },
    {
        title: "Coverage isn't one-size-fits-all",
        body: "Seeing choices side by side helps you spot what's included and what isn't.",
    },
];

const RESOURCES = [
    {
        category: "Basics",
        title: "What affects your car insurance rate?",
        excerpt: "A plain-language look at the factors that shape what you're offered.",
        href: "/blog/what-affects-your-car-insurance-rate",
    },
    {
        category: "Coverage",
        title: "How deductibles work",
        excerpt: "What a deductible is and how it can change what you pay when something happens.",
    },
    {
        category: "Switching",
        title: "Questions to ask before you switch",
        excerpt: "A short checklist to review before moving from one policy to another.",
    },
];

const FAQS = [
    {
        question: "What is ClearLane?",
        answer: "ClearLane is a comparison and referral service that helps you explore auto insurance options. We don't issue policies."
    },
    {
        question: "What do I need to get started?",
        answer: "Just your age range and ZIP code. We don't ask for your name or phone number at that step."
    },
    {
        question: "Are the coverage examples actual policies?",
        answer: "No. They're educational examples to help you understand common types of coverage. Real policies vary."
    },
    {
        question: "Can ClearLane promise I'll save money?",
        answer: "No. What you pay depends on many factors, and comparing helps you see your options."
    },
];

export default function Home() {
    return (
        <>
            <SiteHeader />
            <main className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
                <section className="grid items-center gap-10 md:grid-cols-2">
                    <div>
                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                            Car insurance shopping, made clearer
                        </h1>
                        <p className="mt-4 text-lg text-muted">
                            ClearLane helps you explore your options so you can compare with confidence.
                            We&apos;re a comparison and referral service. We don&apos;t issue policies.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <AttributedLink href="/landing" className="btn btn-primary">
                                Compare my options
                            </AttributedLink>
                            <a href="#how-it-works" className="btn btn-secondary">
                                See how it works
                            </a>
                        </div>
                    </div>

                    <svg
                        viewBox="0 0 400 300"
                        role="img"
                        aria-label="A road leading toward the horizon under a rising sun"
                        className="h-auto w-full rounded-2xl"
                    >
                        <rect width="400" height="300" className="fill-tint" />
                        <circle cx="200" cy="130" r="46" className="fill-background" />
                        <path d="M0 170 Q100 130 200 165 T400 160 V300 H0 Z" className="fill-accent/30" />
                        <path d="M170 165 L230 165 L330 300 L70 300 Z" className="fill-ink" />
                        <path d="M200 170 L200 300" strokeWidth="6" strokeDasharray="14 14" className="stroke-background" />
                    </svg>
                </section>

                <section id="how-it-works" aria-labelledby="how-heading" className="mt-20 scroll-mt-6">
                    <h2 id="how-heading" className="text-2xl font-bold sm:text-3xl">How it works</h2>
                    <StepList steps={STEPS} />
                </section>

                <section aria-labelledby="coverage-heading" className="mt-20">
                    <h2 id="coverage-heading" className="text-2xl font-bold sm:text-3xl">Explore coverage</h2>
                    <p className="mt-2 max-w-2xl text-muted">
                        Policies are built from a few common types of coverage. Pick one to see how it differs.
                    </p>
                    <CoverageExplorer />
                </section>

                <section aria-labelledby="why-heading" className="mt-20">
                    <h2 id="why-heading" className="text-2xl font-bold sm:text-3xl">Why compare?</h2>
                    <ul className="mt-6 grid gap-4 md:grid-cols-3">
                        {WHY_COMPARE.map((item) => (
                            <li key={item.title} className="rounded-2xl bg-tint p-5">
                                <h3 className="text-lg font-semibold">{item.title}</h3>
                                <p className="mt-2 text-muted">{item.body}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="resources-heading" className="mt-20">
                    <h2 id="resources-heading" className="text-2xl font-bold sm:text-3xl">Resources</h2>
                    <ul className="mt-6 grid gap-4 md:grid-cols-3">
                        {RESOURCES.map((item) => (
                            <li key={item.title}>
                                <ArticleCard {...item} />
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="faq-heading" className="mt-20 max-w-2xl">
                    <h2 id="faq-heading" className="text-2xl font-bold sm:text-3xl">Common Questions</h2>
                    <div className="mt-6">
                        <FaqList items={FAQS} />
                    </div>
                </section>

                <section className="mt-20 rounded-2xl bg-tint p-8 text-center">
                    <h2 className="text-2xl font-bold sm:text-3xl">Ready to compare?</h2>
                    <p className="mt-2 text-muted">It starts with your age range.</p>
                    <AttributedLink href="/landing" className="btn btn-primary mt-6">
                        Compare my options
                    </AttributedLink>
                </section>
            </main>

            <SiteFooter />
        </>
    );
}