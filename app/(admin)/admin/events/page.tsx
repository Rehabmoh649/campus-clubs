import Link from "next/link";
import { CLUBS } from "@/lib/db";

export default function AdminEventsPage() {
    const allEvents = CLUBS.flatMap((club) =>
        club.events.map((event) => ({
            ...event,
            clubName: club.name,
            clubSlug: club.slug,
        }))
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Events Management
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                    All events across registered university clubs.
                </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                <div className="divide-y divide-slate-200">
                    {allEvents.map((event) => (
                        <div
                            key={`${event.clubSlug}-${event.id}`}
                            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div>
                                <p className="font-semibold text-slate-900">{event.title}</p>
                                <p className="text-xs text-slate-500">
                                    {event.clubName} &middot; {event.date}
                                </p>
                            </div>
                            <Link
                                href={`/clubs/${event.clubSlug}/events/${event.id}`}
                                className="text-sm font-semibold text-indigo-800 hover:underline"
                            >
                                Open Event &rarr;
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}