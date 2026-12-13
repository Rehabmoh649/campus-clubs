import Link from "next/link";
import { notFound } from "next/navigation";
import { CLUBS } from "@/lib/db";

export default async function EventDetailPage({
    params,
}: {
    params: Promise<{ slug: string; eventId: string }>;
}) {
    const { slug, eventId } = await params;
    const club = CLUBS.find((c) => c.slug === slug);

    if (!club) notFound();

    const event = club.events.find((e) => e.id === eventId);

    if (!event) {
        return (
            <section className="mx-auto max-w-3xl px-4 py-16 text-center">
                <h1 className="text-2xl font-bold text-slate-900">Event not found</h1>
                <Link
                    href={`/clubs/${club.slug}/events`}
                    className="mt-4 inline-block text-sm font-semibold text-indigo-800 hover:underline"
                >
                    &larr; Back to {club.name} Events
                </Link>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-7xl  sm:px-2">
            {/* <Link
                href={`/clubs/${club.slug}/events`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-indigo-800"
            >
                &larr; Back to {club.name} Events
            </Link> */}

            <article className="mt-1 rounded-xl border border-slate-200 bg-white p-8 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-800">
                    {club.name} &middot; Official Event
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                    {event.title}
                </h1>
                <p className="mt-2 text-sm font-medium text-slate-500">
                    Scheduled Date: {event.date}
                </p>
                <div className="mt-6 border-t border-slate-100 pt-6 leading-relaxed text-slate-700">
                    {event.description}
                </div>
            </article>
        </section>
    );
}