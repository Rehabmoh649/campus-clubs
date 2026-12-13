import { notFound } from "next/navigation";
import { getClubBySlug } from "@/lib/db";

export default async function ClubAboutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const club = getClubBySlug(slug);

  if (!club) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-slate-900">
        About {club.name}
      </h2>
      <p className="leading-relaxed text-slate-600">
        {club.about}
      </p>
    </div>
  );
}