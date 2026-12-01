type Step = { title: string; body: string };

export default function StepList({ steps }: { steps: Step[] }) {
    return (
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {steps.map((step, i) => (
                <li key={step.title} className="rounded-2xl bg-white p-5 ring-1 ring-ink/10">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ting font-bold text-accent">
                        {i + 1}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1 text-muted">{step.body}</p>
                </li>
            ))}
        </ol>
    )
}