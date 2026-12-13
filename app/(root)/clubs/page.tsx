import Link from "next/link";
import { CLUBS } from "@/lib/db";

export default function ClubsListPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Formal Academic Header */}
      <div className="border-b border-slate-200 pb-6 mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-800">
          Student Council &middot; Campus Organizations
        </p>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            University Clubs
          </h1>
          <p className="text-sm font-medium text-slate-500">
            {CLUBS.length} Chartered {CLUBS.length === 1 ? "Organization" : "Organizations"}
          </p>
        </div>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          Explore official student-run clubs across campus. Select an organization to view its
          mission, upcoming events, and active members.
        </p>
      </div>

    
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CLUBS.map((club) => (
          <Link
            key={club.slug}
            href={`/clubs/${club.slug}`}
            className="group relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-800">
                  Chartered Club
                </span>
                <span
                  aria-hidden="true"
                  className="text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-indigo-700"
                >
                  &rarr;
                </span>
              </div>

              <h2 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-900">
                {club.name}
              </h2>

              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                {club.about}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
              <span>
                {club.members.length}{" "}
                {club.members.length === 1 ? "Member" : "Members"}
              </span>
              <span>
                {club.events.length}{" "}
                {club.events.length === 1 ? "Event" : "Events"}
              </span>
              <span className="font-semibold text-indigo-800 group-hover:underline">
                View Club
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}