import type { Attribution } from "./attribution";

export type SubmissionPayload = {
    age_range: string;
    zip: string;
    attribution: Attribution;
};

export const ERROR_TRIGGER_ZIP = "00000";
let shouldFailNext = true;

export async function mockSubmit(payload: SubmissionPayload): Promise<{ ok: true}> {
    await new Promise((resolve) => setTimeout(resolve, 1200));

    if(payload.zip === ERROR_TRIGGER_ZIP && shouldFailNext) {
        shouldFailNext = false;
        throw new Error("Mock request failed");
    }

    shouldFailNext = true;
    console.log("[mock submit] payload", payload);
    return { ok: true };
}