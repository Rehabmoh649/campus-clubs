import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession, isCouncilMember } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";

const ADMIN_NAV_ITEMS = [
    { label: "Overview", href: "/admin" },
    { label: "Manage Clubs", href: "/admin/clubs" },
    { label: "Manage Events", href: "/admin/events" },
];

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getSession();

    if (!isCouncilMember(session)) {
        redirect("/login");
    }

    return (
        <div className="flex min-h-screen w-full bg-slate-50 text-slate-900">
            <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-slate-900 text-white">
                <div>
                    <div className="border-b border-slate-800 px-6 py-5">
                        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                            Student Council
                        </p>
                        <p className="mt-1 text-lg font-bold tracking-tight">
                            Admin Console
                        </p>
                    </div>

                    <nav className="space-y-1 p-4" aria-label="Admin navigation">
                        {ADMIN_NAV_ITEMS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="border-t border-slate-800 p-4 text-xs text-slate-400">
                    <p className="font-medium text-slate-200">{session?.name}</p>
                    <p className="mt-0.5 capitalize">Role: {session?.role}</p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                        <Link
                            href="/clubs"
                            className="text-indigo-300 hover:underline"
                        >
                            &larr; Back to Portal
                        </Link>

                        <form action={logoutAction}>
                            <button
                                type="submit"
                                className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
                            >
                                Sign Out
                            </button>
                        </form>
                    </div>
                </div>
            </aside>

            <main className="min-w-0 flex-1 px-4 py-8 sm:px-8">
                <div className="w-full">{children}</div>
            </main>
        </div>
    );
}