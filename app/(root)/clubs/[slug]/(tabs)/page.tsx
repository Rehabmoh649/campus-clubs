import { notFound } from "next/navigation";
import { CLUBS } from "@/lib/db";

export default async function ClubAboutPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const club = CLUBS.find((c) => c.slug === slug);

    if (!club) notFound();

    return (
        <div>
            <h2 className="text-lg font-semibold text-slate-900">About {club.name}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{club.about}</p>
        </div>
    );
}