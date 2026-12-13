import Link from "next/link";
import { notFound } from "next/navigation";
import { getClubBySlug } from "@/lib/db";

export default async function ClubEventsPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const club = getClubBySlug(slug);

    if (!club) {
        notFound();
    }

    if (club.events.length === 0) {
        return (
            <p className="text-sm text-slate-500">
                No events scheduled for {club.name} at this time.
            </p>
        );
    }

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">
                Upcoming &amp; Past Events
            </h2>
            <div className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                {club.events.map((event) => (
                    <Link
                        key={event.id}
                        href={`/clubs/${club.slug}/events/${event.id}`}
                        className="flex select-none items-center justify-between p-4 transition hover:bg-slate-50"
                    >
                        <div>
                            <p className="font-semibold text-slate-900">{event.title}</p>
                            <p className="mt-1 text-xs text-slate-500">{event.date}</p>
                        </div>
                        <span className="text-sm font-semibold text-indigo-800">
                            View Details &rarr;
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}