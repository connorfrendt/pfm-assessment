import type { Metadata } from "next";
import AttributedLink from "@/app/src/components/AttributedLink";
import SiteHeader from "@/app/src/components/SiteHeader";
import StepList from "@/app/src/components/StepList";
import CoverageExplorer from "@/app/src/components/CoverageExplorer";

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
                    <p className="mt-2 max-2-2xl text-muted">
                        Policies are built from a few common types of coverage. Pick one to see how it differs.
                    </p>
                    <CoverageExplorer />
                </section>
            </main>
        </>
    );
}