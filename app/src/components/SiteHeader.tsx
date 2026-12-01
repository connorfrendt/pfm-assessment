"use client";

import { useEffect, useState } from "react";
import AttributedLink from "@/app/src/components/AttributedLink";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/landing", label: "Compare" },
    { href: "/blog/what-affects-your-car-insurance-rate", label: "Blog" },
];

const linkClass = "rounded font-semibold text-ink hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function SiteHeader() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if(!open) return;
        function onKeyDown(event: KeyboardEvent) {
            if(event.key === "Escape") setOpen(false);
        }
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open]);

    return (
        <header className="border-b border-ink/10 bg-background">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
                <AttributedLink href="/" className="text-xl font-bold text-ink">
                    ClearLane<span className="text-accent"> Auto</span>
                </AttributedLink>

                <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
                    {NAV_LINKS.map((link) => (
                        <AttributedLink key={link.href} href={link.href} className={linkClass}>
                            {link.label}
                        </AttributedLink>
                    ))}
                </nav>

                <button
                    type="button"
                    className="btn btn-secondary md:hidden"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen(!open)}
                >
                    {open ? "Close" : "Menu"}
                </button>
            </div>

            {open && (
                <nav id="mobile-menu" aria-label="Mobile" className="border-t border-ink/10 px-5 py-4 md:hidden">
                    <ul className="flex flex-col gap-1">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <AttributedLink
                                    href={link.href}
                                    className={`${linkClass} block px-2 py-3 text-lg`}
                                    onClick={() => setOpen(false)}
                                >
                                    {link.label}
                                </AttributedLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    )
}