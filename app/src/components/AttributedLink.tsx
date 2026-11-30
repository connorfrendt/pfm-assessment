"use client";

import { Suspense, type ComponentProps } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { pickAttribution, withAttribution } from "../lib/attribution";

// Omit forces href to be a plain string, so `withAttribution` can work on it
type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

// Inner reads the current URL's params, filters them through the allow list
// and rebuilds the final href
function Inner({ href, ...props }: Props) {
    const searchParams = useSearchParams();
    const attribution = pickAttribution(searchParams);
    return <Link href={withAttribution(href, attribution)} {...props} />;
}

export default function AttributedLink(props: Props) {
    return (
        // Without a Suspense wrapper, a statically rendered page can fail "next build".
        // Wrapping it means every caller is safe by default
        // Fallback renders a normal link until the params are known
        <Suspense fallback={<Link {...props} />}>
            <Inner {...props} />
        </Suspense>
    )
}