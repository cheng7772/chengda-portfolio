import { visibleProjects } from "../data/projects";

export default function Projects() {
  return (
    <section>
      <h1 className="font-display text-4xl font-bold mb-8">Projects</h1>
      <ul className="space-y-2">
        {visibleProjects.map((p) => (
          <li key={p.slug}>
            {p.title} <span className="text-muted">— {p.status}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
