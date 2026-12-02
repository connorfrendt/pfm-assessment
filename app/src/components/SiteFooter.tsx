import AttributedLink from "@/app/src/components/AttributedLink";
import { NAV_LINKS } from "@/app/src/lib/navLinks";

export default function SiteFooter() {
    return (
        <footer className="mt-20 border-t border-ink/10 bg-white">
            <div className="mx-auto max-w-5xl px-5 py-10">
                <p className="text-lg font-bold">
                    ClearLane<span className="text-accent"> Auto</span>
                </p>
                <nav aria-label="Footer" className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {NAV_LINKS.map((link) => (
                        <AttributedLink
                            key={link.href}
                            href={link.href}
                            className="rounded font-semibold text-ink hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                            {link.label}
                        </AttributedLink>
                    ))}
                </nav>
                <p className="mt-6 max-w-2xl text-sm text-muted">
                    ClearLane Auto is a comparison and referral service, not an insurer. We don&apos;t issue
                    policies or make coverage decisions. Coverage descriptions on this site are educational
                    examples, and real policy terms vary.
                </p>
            </div>
        </footer>
    );
}