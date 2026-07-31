import ContactContent from "@/components/ContactContent";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} on GitHub, LinkedIn, or via email.`,
};

const ContactPage = () => <ContactContent />;

export default ContactPage;
