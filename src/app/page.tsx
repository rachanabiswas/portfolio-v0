import HomeContent from "@/components/HomeContent";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

const HomePage = () => <HomeContent />;

export default HomePage;
