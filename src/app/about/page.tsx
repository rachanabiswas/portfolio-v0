import AboutContent from "@/components/AboutContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Rachana Biswas, a fullstack software engineering learner focused on building modern, accessible web applications with React, Next.js, and TypeScript.",
};

const AboutPage = () => <AboutContent />;

export default AboutPage;
