// lib/users.ts
export type Role = "member" | "admin" | "student";

export interface User {
    id: string;
    name: string;
    email: string;
    password: string; 
    role: Role;
}

export const users: User[] = [
    {
        id: "user_1",
        name: "Council Member",
        email: "member@university.edu",
        password: "change-me",
        role: "member",
    },
    {
        id: "user_2",
        name: "Admin User",
        email: "admin@university.edu",
        password: "admin-pass",
        role: "admin",
    },
];