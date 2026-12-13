// lib/auth.ts
import { cookies } from "next/headers";
import { users, type Role } from "@/lib/users";

export interface SessionUser {
    id: string;
    name: string;
    role: Role;
}

export async function getSession(): Promise<SessionUser | null> {
    const cookieStore = await cookies();
    const userId = cookieStore.get("council_session")?.value;

    if (!userId) return null;

    const user = users.find((u) => u.id === userId);
    if (!user) return null;

    return { id: user.id, name: user.name, role: user.role };
}

export function isCouncilMember(session: SessionUser | null): boolean {
    return Boolean(session && (session.role === "member" || session.role === "admin"));
}