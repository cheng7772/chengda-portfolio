import { getProjectsByCategory } from "../data/projects";

export default function CategoryPage({ category }) {
  const items = getProjectsByCategory(category);

  return (
    <section>
      <h1 className="font-display text-4xl font-bold mb-8">
        Category: {category}
      </h1>

      {items.length === 0 ? (
        <p className="text-muted">No projects yet. Coming soon!</p>
      ) : (
        <ul className="space-y-2">
          {items.map((p) => (
            <li key={p.slug}>
              {p.title} <span className="text-muted">— {p.status}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
