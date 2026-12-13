import Link from "next/link";
import { CLUBS } from "@/lib/db";

export default function AdminDashboardPage() {
    const totalEvents = CLUBS.reduce((sum, club) => sum + club.events.length, 0);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Council Overview
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                    Manage university clubs, rosters, and upcoming events.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Total Clubs
                    </p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">
                        {CLUBS.length}
                    </p>
                    <Link
                        href="/admin/clubs"
                        className="mt-4 inline-block text-sm font-semibold text-indigo-800 hover:underline"
                    >
                        Manage Clubs &rarr;
                    </Link>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Total Scheduled Events
                    </p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">
                        {totalEvents}
                    </p>
                    <Link
                        href="/admin/events"
                        className="mt-4 inline-block text-sm font-semibold text-indigo-800 hover:underline"
                    >
                        Manage Events &rarr;
                    </Link>
                </div>
            </div>
        </div>
    );
}