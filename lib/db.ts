export interface ClubEvent {
    id: string;
    title: string;
    date: string;
    description: string;
}

export interface Club {
    slug: string;
    name: string;
    about: string;
    members: string[];
    events: ClubEvent[];
}

export const CLUBS: Club[] = [
    {
        slug: "robotics",
        name: "Robotics Club",
        about: "Building autonomous bots, competing in national challenges, and hosting hardware workshops.",
        members: ["Sara Ahmed", "Omar Khaled", "Lina Mansour"],
        events: [
            { id: "1", title: "Intro to Arduino", date: "2026-10-12", description: "Hands-on microcontroller basics." },
            { id: "3", title: "Annual RoboWars", date: "2026-11-05", description: "Campus-wide combat robot tournament." },
        ],
    },
    {
        slug: "debate",
        name: "Debate Society",
        about: "Weekly parliamentary debates, public speaking drills, and inter-university tournaments.",
        members: ["Yusuf Ali", "Nadia Hassan"],
        events: [
            { id: "2", title: "AI Ethics Open Debate", date: "2026-10-20", description: "Open floor debate on AI regulation." },
        ],
    },
    {
        slug: "photography",
        name: "Photography Club",
        about: "Photo walks, darkroom basics, and campus event coverage.",
        members: ["Tariq Ziad", "Mona Salem"],
        events: [],
    },
    {
        slug: "hiking",
        name: "Hiking Club",
        about: "Weekend mountain trails, outdoor survival skills, and nature conservation.",
        members: ["Kareem Nabil", "Huda Farouk"],
        events: [],
    },
];

export function getClubBySlug(slug: string) {
    return CLUBS.find((club) => club.slug === slug);
}

export function getClubEvent(slug: string, eventId: string) {
    const club = getClubBySlug(slug);
    if (!club) return null;
    const event = club.events.find((e) => e.id === eventId);
    return event ? { club, event } : null;
}