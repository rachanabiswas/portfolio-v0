export type Project = {
  title: string;
  description: string;
  tags: string[];
  repo: string;
  live?: string;
  featured?: boolean;
};

export type ProjectStats = Record<string, number | null>;

export const projects: Project[] = [
  {
    title: "listly",
    description:
      "A task management app with user authentication, task CRUD, priority levels, due dates, and reminders. Built with Better Auth for auth and Prisma with SQLite.",
    tags: [
      "Next.js",
      "Prisma",
      "SQLite",
      "Better Auth",
      "Tailwind CSS",
      "TypeScript",
    ],
    repo: "https://github.com/rachanabiswas/listly",
    featured: true,
  },
  {
    title: "file-crud-relation",
    description:
      "A student-teacher management system showcasing one-to-many database relations. Teachers can have multiple students with full CRUD for both entities.",
    tags: ["Next.js", "Prisma", "SQLite", "Tailwind CSS", "TypeScript"],
    repo: "https://github.com/rachanabiswas/file-crud-relation",
  },
  {
    title: "user-crud-app",
    description:
      "A user management app with full CRUD operations. Create, read, update, and delete user records with fields for name, email, gender, and phone.",
    tags: ["Next.js", "Prisma", "SQLite", "Tailwind CSS", "TypeScript"],
    repo: "https://github.com/rachanabiswas/user-crud-app",
  },
];
