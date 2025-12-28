import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between mb-12 text-sm">
      <div className="flex gap-2 sm:gap-4">
        <Link href="/" className="hover:text-accent transition-colors duration-200">
          <span className="hidden sm:inline">[h] </span>home
        </Link>
        <Link href="/projects" className="hover:text-accent transition-colors duration-200">
          <span className="hidden sm:inline">[p] </span>projects
        </Link>
        <Link href="/contact" className="hover:text-accent transition-colors duration-200">
          <span className="hidden sm:inline">[c] </span>contact
        </Link>
        <Link
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors duration-200"
        >
          <span className="hidden sm:inline">[r] </span>resume
        </Link>
      </div>
      <ThemeToggle />
    </nav>
  );
}
