"use client";

import { useState } from "react";

const COVERAGES = [
    {
        id: "liability",
        name: "Liability",
        summary: "Damage or injury you cause to others.",
        protects: "Other people and their property.",
        situation: "You're at fault in a crash that damages another car or hurts someone.",
        note: "Requirements vary by state, so it's worth checking what yours asks for.",
    },
    {
        id: "collision",
        name: "Collision",
        summary: "Damage to your own car from a crash.",
        protects: "Your own car.",
        situation: "Your car is damage in a crash with another vehicle or an object, like a fence.",
        note: "It's often optional, though a lender may ask for it if you're financing or leasing.",
    },
    {
        id: "comphrehensive",
        name: "Comprehensive",
        summary: "Damage to your car from things other than a crash.",
        protects: "Your own car.",
        situation: "Your car is damaged by something like theft, hail, or a fallen branch.",
        note: "It's often paired with collision. Deductibles and limits differ from policy to policy.",
    },
];

export default function CoverageExplorer() {
    const [selectedId, setSelectedId] = useState(COVERAGES[0].id);
    const selected = COVERAGES.find((coverages) => coverages.id === selectedId) ?? COVERAGES[0];

    return (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
            <fieldset>
                <legend className="sr-only">Choose a coverage example</legend>
                <div className="flex flex-col gap-3">
                    {COVERAGES.map((coverages) => (
                        <label
                            key={coverages.id}
                            className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-ink/10 bg-white p-4 has-[:checked]:border-accent has-[:checked]:bg-tint has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
                        >
                            <input
                                type="radio"
                                name="coverage"
                                value={coverages.id}
                                checked={selectedId === coverages.id}
                                onChange={() => setSelectedId(coverages.id)}
                                className="mt-1 h-4 w-4 accent-accent"
                            />
                            <span>
                                <span className="block font-semibold">{coverages.name}</span>
                                <span className="block text-muted">{coverages.summary}</span>
                            </span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div aria-live="polite" className="rounded-2xl bg-white p-6 ring-1 ring-ink/10">
                    <h3 className="text-xl font-semibold">{selected.name}</h3>
                    <dl className="mt-4 space-y-4">
                        <div>
                            <dt className="font-semibold">Who it protects</dt>
                            <dd className="text-muted">{selected.protects}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold">A typical situation</dt>
                            <dd className="text-muted">{selected.situation}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold">Worth knowing</dt>
                            <dd className="text-muted">{selected.note}</dd>
                        </div>
                    </dl>
                    <p className="mt=6 text-sm text-muted">
                        Educational example only. This isn&apos;t actual policy, and real coverage terms vary.
                    </p>
            </div>
        </div>
    )
}