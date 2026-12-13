import { Link } from "react-router";
import { Globe, Smartphone, Gamepad2, Palette, ArrowRight } from "lucide-react";
import { getFeaturedProjects, getProjectsByCategory } from "../data/projects";
import ProjectGrid from "../components/projects/ProjectGrid";
import Button from "../components/ui/Button";
import { contacts, email } from "../data/contact";

const services = [
  {
    to: "/web",
    id: "web",
    icon: Globe,
    title: "Web Development",
    text: "Responsive websites and web apps built with React.",
  },
  {
    to: "/app",
    id: "app",
    icon: Smartphone,
    title: "App Development",
    text: "Android apps with clean flows and real data.",
  },
  {
    to: "/game",
    id: "game",
    icon: Gamepad2,
    title: "Game Development",
    text: "2D games with Godot, focused on logic and play.",
  },
  {
    to: "/design",
    id: "design",
    icon: Palette,
    title: "UI/UX Design",
    text: "Research, wireframes and prototypes in Figma.",
  },
];

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <div className="space-y-28">
      {/* ① Hero */}
      <section className="pt-12">
        <p className="mb-4 font-medium text-accent">Hi, I'm</p>
        <h1 className="font-display text-5xl font-bold md:text-7xl">
          CHING CHENG DA
        </h1>
        <p className="mt-6 text-2xl text-muted">
          Developer. Designer. Creator.
        </p>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted">
          I build digital experiences through websites, mobile apps and games. I
          turn ideas into reality through design and technology.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/projects">
            View My Work <ArrowRight size={18} />
          </Button>
          <Button href={`mailto:${email}`} variant="ghost">
            Contact Me
          </Button>
        </div>
      </section>

      {/* ② Featured Projects */}
      {featured.length > 0 && (
        <section>
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-3xl font-bold">Featured Work</h2>
            <Link
              to="/projects"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              View all →
            </Link>
          </div>
          <ProjectGrid projects={featured} />
        </section>
      )}

      {/* ③ What I Do */}
      <section>
        <h2 className="mb-8 font-display text-3xl font-bold">What I Do</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map(({ to, id, icon: Icon, title, text }) => {
            const count = getProjectsByCategory(id).length;

            return (
              <Link
                key={to}
                to={to}
                className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-xl font-bold group-hover:text-accent">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
                <p className="mt-4 text-xs text-muted">
                  {count === 0
                    ? "Coming soon"
                    : `${count} project${count === 1 ? "" : "s"}`}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ④ Contact */}
      <section
        id="contact"
        className="rounded-3xl border border-border bg-linear-to-br from-accent/20 to-surface p-10 text-center md:p-16"
      >
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Have an idea?
        </h2>
        <p className="mt-4 text-muted">
          I'm open to developer roles and freelance projects.
        </p>
        <a
          href={`mailto:${email}`}
          className="mt-6 inline-block font-display text-xl font-bold text-accent hover:underline md:text-2xl"
        >
          {email}
        </a>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {contacts.map(({ icon: Icon, label, href, external }) => (
            <Button
              key={label}
              href={href}
              variant="ghost"
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <Icon size={18} /> {label}
            </Button>
          ))}
          <Button href="/resume.pdf" download>
            Download CV
          </Button>
        </div>
      </section>
    </div>
  );
}
