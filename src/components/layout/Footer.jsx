import { Link } from "react-router";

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
      </div>
    </footer>
  );
}
