import { getProjectsByCategory } from "../data/projects";
import ProjectGrid from "../components/projects/ProjectGrid";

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
        <ProjectGrid projects={items} />
      )}
    </section>
  );
}
