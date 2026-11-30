"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { pickAttribution } from "@/app/src/lib/attribution";
import { track } from "@/app/src/lib/track";
import { mockSubmit } from "../lib/mockSubmit";

const AGE_RANGES = ["35-44", "45-54", "55-65"] as const;

type AgeRange = (typeof AGE_RANGES)[number];

type Step = "age" | "zip";
type Status = "idle" | "submitting" | "success" | "error";

export default function AgeZipFlow() {
    const [step, setStep] = useState<Step>("age");
    const [ageRange, setAgeRange] = useState<AgeRange | null>(null);
    const [zip, setZip] = useState("");
    const [zipError, setZipError] = useState<string | null>(null);
    const [status, setStatus] = useState<Status>("idle");
    const inFlight = useRef(false);
    const searchParams = useSearchParams();
    const attribution = pickAttribution(searchParams);

    function handleSelectAge(range: AgeRange) {
        setAgeRange(range);
        setStep("zip");
        track("age_selected", { age_range: range, ...attribution });
    }

    function validateZip(value: string): string | null {
        if(!value) return "Enter your ZIP code.";
        if(!/^\d{5}$/.test(value)) return "Enter a 5-digit ZIP code.";
        return null;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if(inFlight.current || !ageRange) return;

        const error = validateZip(zip);
        if(error) {
            setZipError(error);
            return;
        }
        setZipError(null);

        inFlight.current = true;
        setStatus("submitting");

        try {
            await mockSubmit({ age_range: ageRange, zip, attribution });
            setStatus("success");
            track("comparison_started", { age_range: ageRange, ...attribution });
        }
        catch {
            setStatus("error");
        }
        finally {
            inFlight.current = false;
        }
    }

    return (
        <div>
            {status === "success" ? (
                <div role="status">
                    <h2 className="text-2xl font-semibold">You&apos;re all set</h2>
                    <p className="mt-2 text-muted">Your comparison is getting started.</p>
                </div>
            ) : step === "age" ? (
                <fieldset>
                    <legend className="text-2xl font-semibold">How old are you?</legend>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {AGE_RANGES.map((range) => (
                            <button
                                key={range}
                                type="button"
                                aria-pressed={ageRange === range}
                                className={`btn btn-secondary ${ageRange === range ? "bg-tint" : ""}`}
                                onClick={() => handleSelectAge(range)}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                </fieldset>
            ) : (
                <form onSubmit={handleSubmit} noValidate>
                    <p className="text-muted">Age range: {ageRange}</p>
                    <label htmlFor="zip" className="mt-4 block text-2xl font-semibold">
                        What&apos;s your ZIP code?
                    </label>
                    <input
                        id="zip"
                        name="zip"
                        type="text"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        maxLength={5}
                        value={zip}
                        onChange={(event) => {
                            setZip(event.target.value.replace(/\D/g, ""))
                            setZipError(null);
                        }}
                        aria-invalid={zipError ? true : undefined}
                        className={`mt-2 block w-full rounded-lg border-2 bg-white px-4 py-3 text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                            zipError ? "border-danger" : "border-ink/30"
                        }`}
                    />
                    {zipError && (
                        <p id="zip-error" role="alert" className="mt-2 text-danger">
                            {zipError}
                        </p>
                    )}
                    {status === "error" && (
                        <p role="alert" className="mt-4 text-danger">
                            Something went wrong on our end. Your answers are saved, so you can try again.
                        </p>
                    )}
                    <div className="mt-6 flex flex-wrap gap-3">
                        <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
                            {status === "submitting" ? "Checking..." : status === "error" ? "Try again" : "Compare my options"}
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            disabled={status === "submitting"}
                            onClick={() => setStep("age")}
                        >
                            Change age
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}