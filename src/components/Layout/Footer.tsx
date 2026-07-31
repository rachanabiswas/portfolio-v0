import { siteConfig } from "@/lib/site";

const Footer = () => {
  return (
    <footer className="text-muted-foreground border-t py-6 text-center text-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6">
        <div>
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
