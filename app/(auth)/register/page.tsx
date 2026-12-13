import Link from "next/link";

export default function RegisterPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Create an account
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                    Join campus clubs and manage upcoming events.
                </p>
            </div>

            <form className="space-y-4">
                <div>
                    <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-700"
                    >
                        Full Name
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Sara Ahmed"
                        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-800 focus:outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-700"
                    >
                        University Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="student@university.edu"
                        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-800 focus:outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="password"
                        className="block text-sm font-medium text-slate-700"
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        placeholder="Create a password"
                        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-800 focus:outline-none"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full rounded-lg bg-indigo-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-900"
                >
                    Create Account
                </button>
            </form>

            <p className="text-center text-sm text-slate-600">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="font-semibold text-indigo-800 hover:underline"
                >
                    Sign in
                </Link>
            </p>
        </div>
    );
}