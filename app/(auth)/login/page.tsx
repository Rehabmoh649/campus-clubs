import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession, isCouncilMember } from "@/lib/auth";
import { loginAction } from "@/app/actions/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();

  if (isCouncilMember(session)) {
    redirect("/admin");
  }

  const { error } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Sign in
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Council members will be taken directly to the admin console.
        </p>
      </div>

      {error === "invalid" && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          Incorrect email or password.
        </p>
      )}

      <form action={loginAction} className="space-y-4">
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
            placeholder="member@university.edu"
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
            placeholder="••••••••"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-800 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-900"
        >
          Sign In
        </button>
      </form>

      <p className="text-center text-sm text-slate-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-indigo-800 hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}