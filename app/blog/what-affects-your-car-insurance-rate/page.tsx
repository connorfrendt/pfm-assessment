import type { Metadata } from "next";
import SiteHeader from "@/app/src/components/SiteHeader";
import ArticleToc from "@/app/src/components/ArticleToc";
import { ARTICLE, FACTOR_TABLE, RELATED_ARTICLES } from "@/app/src/lib/article";
import AttributedLink from "@/app/src/components/AttributedLink";
import ArticleCard from "@/app/src/components/ArticleCard";
import SiteFooter from "@/app/src/components/SiteFooter";

export const metadata: Metadata = {
    title: "What affects your car insurance rate? | ClearLane Auto",
    description: "A plain-language look at the factors that shape car insurance rates, including your driving record, location, vehicle, and coverage choices, and why comparing options can help.",
};

export default function ArticlePage() {
    const tocItems = ARTICLE.sections.map((section) => ({ id: section.id, heading: section.heading }));

    return (
        <>
            <SiteHeader />
            <main className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
                <header>
                    <p className="font-semibold text-accent">Basics</p>
                    <h1 className="mt-2 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
                        {ARTICLE.title}
                    </h1>
                    <div className="mt-4 max-w-2xl space-y-3 text-lg text-muted">
                        {ARTICLE.intro.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                </header>

                <svg
                    viewBox="0 0 800 260"
                    role="img"
                    aria-label="A simple illustration of a car on a road"
                    className="mt-8 h-auto w-full rounded-2xl"
                >
                    <rect width="800" height="260" className="fill-tint" />
                    <rect y="196" width="800" height="64" className="fill-ink" />
                    <path d="M0 232 H800" strokeWidth="4" strokeDasharray="24 20" className="stroke-background" />
                    <rect x="230" y="150" width="360" height="46" rx="14" className="fill-accent" />
                    <path d="M300 150 L335 110 H465 L510 150 Z" className="fill-accent" />
                    <path d="M318 148 L343 118 H400 V148 Z M410 148 V118 H458 L488 148 Z" className="fill-tint" />
                    <circle cx="320" cy="196" r="24" strokeWidth="5" className="fill-ink stroke-background" />
                    <circle cx="500" cy="196" r="24" strokeWidth="5" className="fill-ink stroke-background" />
                </svg>

                <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
                    <article>
                        <details className="rounded-2xl bg-white p-4 ring-1 ring-ink/10 lg:hidden">
                            <summary className="cursor-pointer rounded font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                                On this page
                            </summary>
                            <nav aria-label="On this page" className="mt-3">
                                <ArticleToc items={tocItems} />
                            </nav>
                        </details>

                        {ARTICLE.sections.map((section) => (
                            <section
                                key={section.id}
                                id={section.id}
                                aria-labelledby={`${section.id}-heading`}
                                className="mt-10 scroll-mt-6"
                            >
                                <h2 id={`${section.id}-heading`} className="text-2xl font-bold sm:text-3xl">
                                    {section.heading}
                                </h2>
                                {section.body.map((paragraph) => (
                                    <p key={paragraph} className="mt-3 text-lg leading-relaxed">
                                        {paragraph}
                                    </p>
                                ))}
                            
                                {section.id === "what-you-can-change" && (
                                    <div className="mt-6 overflow-x-auto rounded-2xl bg-white ring-1 ring-ink/10">
                                        <table className="w-full text-left text-sm sm:text-base">
                                            <caption className="sr-only">Common rate factors and how much control you have over them</caption>
                                            <thead className="bg-tint">
                                                <tr>
                                                    <th scope="col" className="p-3 font-semibold">Factor</th>
                                                    <th scope="col" className="p-3 font-semibold">How much control</th>
                                                    <th scope="col" className="p-3 font-semibold">Worth knowing</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-ink/10">
                                                {FACTOR_TABLE.map((row) => (
                                                    <tr key={row.factor}>
                                                        <th scope="row" className="p-3 font-semibold">{row.factor}</th>
                                                        <td className="p-3">{row.control}</td>
                                                        <td className="p-3 text-muted">{row.note}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                {section.id === "why-comparing-helps" && (
                                    <div className="mt-6 rounded-2xl bg-ting p-6">
                                        <p className="text-xl font-semibold">Curious how your details line up?</p>
                                        <p className="mt-1 text-muted">Start with your age range and ZIP code.</p>
                                        <AttributedLink href="/landing" className="btn btn-primary mt-4">
                                            Compare my options
                                        </AttributedLink>
                                    </div>
                                )}
                            </section>
                        ))}
                    </article>

                    <aside className="hidden lg:block">
                        <div className="sticky top-6 rounded-2xl bg-white p-5 ring-1 ring-ink/10">
                            <p className="font-semibold">On this page</p>
                            <nav aria-label="On this page" className="mt-3">
                                <ArticleToc items={tocItems} />
                            </nav>
                        </div>
                    </aside>
                </div>

                <section aria-labelledby="realted-heading" className="mt-16">
                    <h2 id="related-heading" className="text-2xl font-bold sm:text-3xl">Keep reading</h2>
                    <ul className="mt-6 grid gap-4 md:grid-cols-2">
                        {RELATED_ARTICLES.map((item) => (
                            <li key={item.title}>
                                <ArticleCard {...item} />
                            </li>
                        ))}
                    </ul>
                </section>
            </main>

            <SiteFooter />
        </>
    )
}