import Link from "next/link";

export default function ClubNotFound() {
    return (
        <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs sm:p-12">
                <span className="inline-flex items-center rounded-md bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-red-700">
                    404 &middot; Invalid Organization
                </span>

                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                    Club not found
                </h1>

                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                    The student organization you requested does not exist, may have been renamed, or is not
                    currently chartered by the Student Council.
                </p>

                <div className="mt-8 flex justify-center">
                    <Link
                        href="/clubs"
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-800 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
                    >
                        <span aria-hidden="true">&larr;</span>
                        Return to University Clubs
                    </Link>
                </div>
            </div>
        </section>
    );
}