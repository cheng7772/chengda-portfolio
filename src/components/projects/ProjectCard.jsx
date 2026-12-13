import { Link } from "react-router";
import Tag from "../ui/Tag";

const categoryLabels = {
  web: "Website",
  app: "App",
  game: "Game",
  design: "UI/UX",
};

const statusStyles = {
  Completed: "bg-emerald-500/10 text-emerald-400",
  "In Progress": "bg-amber-500/10 text-amber-400",
  Planned: "bg-surface-2 text-muted",
};

export default function ProjectCard({ project }) {
  const { slug, title, tagline, category, tech, status, cover } = project;

  return (
    <Link
      to={`/projects/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent"
    >
      {/* 封面 */}
      <div className="aspect-video bg-linear-to-br from-accent/20 to-surface-2">
        {cover ? (
          <img
            src={cover}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-5xl font-bold text-accent/40">
            {title.charAt(0)}
          </div>
        )}
      </div>

      {/* 内容 */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="font-medium uppercase tracking-wider text-accent">
            {categoryLabels[category]}
          </span>
          <span className={`rounded-full px-2 py-0.5 ${statusStyles[status]}`}>
            {status}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold transition-colors group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-muted">{tagline}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
