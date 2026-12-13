import { Link } from "react-router";
import { contacts } from "../../data/contact";

const categories = [
  { to: "/web", label: "Web" },
  { to: "/app", label: "App" },
  { to: "/game", label: "Game" },
  { to: "/design", label: "Design" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 md:flex-row md:justify-between">
        <p className="text-sm text-muted">
          © {year} CHING CHENG DA. All rights reserved.
        </p>

        <ul className="flex gap-6 text-sm">
          {categories.map((c) => (
            <li key={c.to}>
              <Link
                to={c.to}
                className="text-muted transition-colors hover:text-accent"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex gap-4">
          {contacts.map(({ icon: Icon, label, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="text-muted transition-colors hover:text-accent"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
