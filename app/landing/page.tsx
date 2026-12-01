import type { Metadata } from "next";
import { Suspense } from "react";
import AttributedLink from "@/app/src/components/AttributedLink";
import AgeZipFlow from "@/app/src/components/AgeZipFlow";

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

                    <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/10">
                        <Suspense fallback={null}>
                            <AgeZipFlow />
                        </Suspense>
                    </div>

                    <p className="mt-4 text-sm text-muted">
                        ClearLane helps you compare options. We don&apos;t issue policies.
                    </p>
                </section>
            </main>
        </>
    )
}