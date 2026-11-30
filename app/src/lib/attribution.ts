export const ATTRIBUTION_KEYS = [
    "utm_source",
    "utm_campaign",
    "click_id",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;


type ParamSource = { get(name: string): string | null };

// reads params off of URL, returns only the ones present.
// Trims whitespace, skips empty values, and caps length at 200 chars
export function pickAttribution(source: ParamSource): Attribution {
    const result: Attribution = {};

    for(const key of ATTRIBUTION_KEYS) {
        const value = source.get(key)?.trim();
        if(value) result[key] = value.slice(0, 200);
    }
    return result;
}

// Takes a path, adds params to it. It handles a path that already has a query ( "/compare?x=1" )
// Keeps a hash at the end ( "/blog#faq" )
export function withAttribution(path: string, attribution: Attribution): string {
    const [beforeHash, hash = ""] = path.split('#');
    const [base, existingQuery = ""] = beforeHash.split("?");
    const query = new URLSearchParams(existingQuery);

    for(const key of ATTRIBUTION_KEYS) {
        const value = attribution[key];
        if(value) query.set(key, value);
    }

    const queryString = query.toString();
    return `${base}${queryString ? `?${queryString}` : ""}${hash ? `#${hash}` : ""}`;
}