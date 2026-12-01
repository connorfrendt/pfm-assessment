type FaqItem = { question: string; answer: string };

export default function FaqList({ items}: { items: FaqItem[] }) {
    return (
        <div className="divide-y divide-ink/10 rounded-2xl bg-white ring-1 ring-ink/10">
            {items.map((item) => (
                <details key={item.question} className="group p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                        {item.question}
                        <span aria-hidden className="text-accent transition-transform group-open:rotate-180">
                            ▾
                        </span>
                    </summary>

                    <p className="mt-3 text-muted">{item.answer}</p>
                </details>
            ))}
        </div>
    )
}