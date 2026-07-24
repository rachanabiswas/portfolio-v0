import Link from "next/link";
import ThemeToggleButton from "../ThemeToggleButton";

const navLinks = [
  { href: "/" as const, label: "Home" },
  { href: "/about" as const, label: "About" },
  { href: "/projects" as const, label: "Projects" },
  { href: "/contact" as const, label: "Contact" },
];

const Header = () => {
  return (
    <header
      className="fixed right-0 left-0 border-b shadow"
      aria-label="app-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href={"/"}>
          <h1 className="text-2xl font-semibold">Rachana Biswas</h1>
        </Link>

        <nav className="flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}>
              {label}
            </Link>
          ))}
          <ThemeToggleButton />
        </nav>
      </div>
    </header>
  );
};

export default Header;
