import Link from "next/link";
import { CLUBS } from "@/lib/db";

export default function AdminClubsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Clubs Management
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Review chartered organizations, member counts, and event counts.
                    </p>
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                <div className="divide-y divide-slate-200">
                    {CLUBS.map((club) => (
                        <div
                            key={club.slug}
                            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div>
                                <p className="font-semibold text-slate-900">{club.name}</p>
                                <p className="text-xs text-slate-500">
                                    Slug: <span className="font-mono">{club.slug}</span> &middot;{" "}
                                    {club.members.length} Members &middot; {club.events.length}{" "}
                                    Events
                                </p>
                            </div>
                            <Link
                                href={`/clubs/${club.slug}`}
                                className="text-sm font-semibold text-indigo-800 hover:underline"
                            >
                                View Public Page &rarr;
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}