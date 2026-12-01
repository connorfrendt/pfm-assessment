import type { Metadata } from "next";
import { Suspense } from "react";
import AttributedLink from "@/app/src/components/AttributedLink";
import AgeZipFlow from "@/app/src/components/AgeZipFlow";
import FaqList from "@/app/src/components/FaqList";
import SiteHeader from "@/app/src/components/SiteHeader";

const STEPS = [
    { title: "Share two details", body: "Tell us your age range and ZIP code. Rates vary by both." },
    { title: "Explore your options", body: "See what kinds of coverage are worth comparing and how they differ." },
    { title: "Choose what fits", body: "You decide. ClearLane doesn't issue policies, so any policy comes from the insurer." },
]

const FAQS = [
    { question: "Is ClearLane an insurance company?", answer: "No. ClearLane is a comparison and referral service. We don't issue policies or make coverage decisions." },
    { question: "Why do you ask for my age and ZIP code?", answer: "Rates vary by both, so they're the two details we need to get started. We don't ask for your name or phone number at this step." },
    { question: "Will I save money?", answer: "We can't promise savings. What you pay depends on many factors, and comparing helps you see your options." },
    { question: "What if I picked the wrong age range?", answer: "Use the Change age button on the ZIP step. Your answers stay put." },
]

export const metadata: Metadata = {
    title: "Compare auto insurance options for your age | ClearLane Auto",
    description: "Answer two quick questions to start comparing auto insurance options. ClearLane is a comparison and referral service, not an insurer.",
}

export default function LandingPage() {
    return(
        <>
            <header className="border-b border-ink/10">
                <div className="mx-auto flex max-w-5xl items-center px-5 py-4">
                    <AttributedLink href="/" className="text-xl font-bold text-ink">
                        ClearLane<span className="text-accent"> Auto</span>
                    </AttributedLink>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
                <section className="max-w-2xl">
                    <p className="font-semibold text-accent">
                        Compare auto insurance options for your age
                    </p>
                    <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">
                        A clearer road to your next policy
                    </h1>
                    <p className="mt-4 text-lg text-muted">
                        Answer two quick questions to start comparing options. Rates vary by age and location, so we ask for both.
                    </p>

                    <div id="start" className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/10">
                        <Suspense fallback={null}>
                            <AgeZipFlow />
                        </Suspense>
                    </div>

                    <p className="mt-4 text-sm text-muted">
                        ClearLane helps you compare options. We don&apos;t issue policies.
                    </p>
                </section>

                <section aria-labelledby="next-heading" className="mt-16">
                    <h2 id="next-heading" className="text-2xl font-bold sm:text-3xl">What happens next</h2>
                    <ol className="mt-6 grid gap-4 sm:grid-cols-3">
                        {STEPS.map((step, i) => (
                            <li key={step.title} className="rounded-2xl bg-white p-5 ring-1 ring-ink/10">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-tint font-bold text-accent">
                                    {i + 1}
                                </span>
                                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                                <p className="mt-1 text-muted">{step.body}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section aria-labelledby="faq-heading" className="mt-16 max-w-2xl">
                    <h2 id="faq-heading" className="text-2xl font-bold sm:text-3xl">Common questions</h2>
                    <div className="mt-6">
                        <FaqList items={FAQS} />
                    </div>
                </section>

                <section className="mt-16 rounded-2xl bg-tint p-8 text-center">
                    <h2 className="text-2xl font-bold sm:text-3xl">Ready to compare?</h2>
                    <p className="mt-2 text-muted">It starts with your age range.</p>
                    <a href="#start" className="btn btn-primary mt-6">Compare my options</a>
                </section>
            </main>
        </>
    )
}