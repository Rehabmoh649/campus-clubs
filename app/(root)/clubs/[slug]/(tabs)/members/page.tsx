import { notFound } from "next/navigation";
import { CLUBS } from "@/lib/db";

export default async function ClubMembersPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const club = CLUBS.find((c) => c.slug === slug);

    if (!club) notFound();

    return (
        <div>
            <h2 className="text-lg font-semibold text-slate-900">
                Active Members ({club.members.length})
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {club.members.map((member) => (
                    <li
                        key={member}
                        className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-800"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-800">
                            {member.charAt(0)}
                        </span>
                        {member}
                    </li>
                ))}
            </ul>
        </div>
    );
}