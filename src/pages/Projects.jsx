import { useState } from "react";
import { useSearchParams } from "react-router";
import { Search, X } from "lucide-react";
import { categories, getProjectsByCategory } from "../data/projects";
import ProjectGrid from "../components/projects/ProjectGrid";
import Button from "../components/ui/Button";

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const active = searchParams.get("cat") ?? "all";
  const [query, setQuery] = useState("");

  // 派生数据：每次 render 根据 state 算出来，不另外存
  const q = query.trim().toLowerCase();
  const filtered = getProjectsByCategory(active).filter(
    (p) =>
      q === "" ||
      p.title.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q)),
  );

  const isFiltering = active !== "all" || q !== "";

  function selectCategory(id) {
    if (id === "all") {
      setSearchParams({}); // 网址变回 /projects
    } else {
      setSearchParams({ cat: id }); // 网址变成 /projects?cat=game
    }
  }

  function clearFilters() {
    setSearchParams({});
    setQuery("");
  }

  return (
    <section>
      <h1 className="font-display text-4xl font-bold">Projects</h1>
      <p className="mt-2 mb-8 text-muted">
        Websites, apps, games and design work — filter by type or search by
        technology.
      </p>

      {/* 分类按钮 */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => selectCategory(c.id)}
            aria-pressed={active === c.id}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active === c.id
                ? "bg-accent text-white"
                : "border border-border text-muted hover:border-accent hover:text-text"
            }`}
          >
            {c.label} ({getProjectsByCategory(c.id).length})
          </button>
        ))}
      </div>

      {/* 搜索框 */}
      <div className="relative mb-4 max-w-md">
        <Search
          size={18}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or tech (e.g. React)"
          className="w-full rounded-xl border border-border bg-surface py-2.5 pr-4 pl-10 text-sm placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </div>

      {/* 结果数量与清除 */}
      <div className="mb-8 flex items-center gap-4 text-sm text-muted">
        <span>
          {filtered.length} project{filtered.length !== 1 && "s"}
        </span>
        {isFiltering && (
          <button
            onClick={clearFilters}
            className="inline-flex items-center gap-1 text-accent hover:underline"
          >
            <X size={14} /> Clear filters
          </button>
        )}
      </div>

      {/* 结果或空状态 */}
      {filtered.length > 0 ? (
        <ProjectGrid projects={filtered} />
      ) : (
        <div className="rounded-2xl border border-dashed border-border py-16 text-center">
          <p className="text-lg font-medium">No projects found</p>
          <p className="mt-1 mb-6 text-sm text-muted">
            Try another keyword or category.
          </p>
          <Button variant="ghost" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      )}
    </section>
  );
}
