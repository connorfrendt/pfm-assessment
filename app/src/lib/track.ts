type EventName = "age_selected" | "comparison_started";

export function track(name: EventName, payload: Record<string, string | undefined>) {
    console.log(`[track] ${name}`, {
        ...payload,
        timestamp: new Date().toISOString(),
    });
}