"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ClubTabsNav({
    slug,
    eventsCount,
    membersCount,
}: {
    slug: string;
    eventsCount: number;
    membersCount: number;
}) {
    const pathname = usePathname();

    const tabs = [
        { label: "About", href: `/clubs/${slug}` },
        { label: "Events", href: `/clubs/${slug}/events`, count: eventsCount },
        { label: "Members", href: `/clubs/${slug}/members`, count: membersCount },
    ];

    return (
        <nav
            aria-label="Club sections"
            className="flex gap-2 overflow-x-auto border-x border-b border-slate-200 bg-slate-50 px-6 sm:gap-6"
        >
            {tabs.map((tab) => {
                const isActive =
                    tab.href === `/clubs/${slug}`
                        ? pathname === tab.href
                        : pathname === tab.href || pathname.startsWith(`${tab.href}/`);

                return (
                    <Link
                        key={tab.href}
                        href={tab.href}
                        className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 py-3.5 text-sm font-semibold transition-colors ${isActive
                            ? "border-indigo-800 text-indigo-900"
                            : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900"
                            }`}
                    >
                        <span>{tab.label}</span>
                        {typeof tab.count === "number" && (
                            <span
                                className={`rounded-full px-2 py-0.5 text-xs font-medium ${isActive
                                    ? "bg-indigo-100 text-indigo-800"
                                    : "bg-slate-200/70 text-slate-600"
                                    }`}
                            >
                                {tab.count}
                            </span>
                        )}
                    </Link>
                );
            })}
        </nav>
    );
}