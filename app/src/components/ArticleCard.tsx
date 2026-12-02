import AttributedLink from "@/app/src/components/AttributedLink";

type ArticleCardProps = {
    category: string;
    title: string;
    excerpt: string;
    href?: string;
};

export default function ArticleCard({ category, title, excerpt, href }: ArticleCardProps) {
    const base = "flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-ink/10";

    const content = (
        <>
            <span className="text-sm font-semibold text-accent">{category}</span>
            <h3 className="mt-2 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-muted">{excerpt}</p>
            {href ? (
                <span className="mt-4 font-semibold text-accent">Read article →</span>
            ) : (
                <span className="mt-4 w-fit rounded-full bg-tint px-3 py-1 text-sm font-semibold text-muted">
                    Preview, coming soon
                </span>
            )}
        </>
    );

    if(href) {
        return (
            <AttributedLink
                href={href}
                className={`${base} hover:ring-2 hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
            >
                {content}
            </AttributedLink>
        );
    }

    return <div className={base}>{content}</div>
}