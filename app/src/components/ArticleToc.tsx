type TocItem = { id: string; heading: string; };

export default function ArticleToc({ items }: { items: TocItem[] }) {
    return (
        <ol className="space-y-2">
            {items.map((item) => (
                <li key={item.id}>
                    <a
                        href={`#${item.id}`}
                        className="rounded text-ink hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                        {item.heading}
                    </a>
                </li>
            ))}
        </ol>
    );
}