
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { users } from "@/lib/users";


export async function loginAction(formData: FormData) {
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "");

    const user = users.find(
        (u) => u.email.toLowerCase() === email && u.password === password
    );


    if (!user || user.role === "student") {
        redirect("/login?error=invalid");
    }

    const cookieStore = await cookies();
    cookieStore.set("council_session", user.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
    });

    redirect("/admin");
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("council_session");
    redirect("/login");
}