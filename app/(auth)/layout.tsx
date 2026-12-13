import Link from "next/link";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12">
            <div className="w-full max-w-md space-y-6">
              
                <div className="flex flex-col items-center text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2.5 text-slate-900 transition hover:opacity-90"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold tracking-wider text-white shadow-xs">
                            SC
                        </div>
                        <span className="text-lg font-bold tracking-tight">
                            Student Council
                        </span>
                    </Link>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-indigo-800">
                        Campus Clubs Portal
                    </p>
                </div>

              
                <div className="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}