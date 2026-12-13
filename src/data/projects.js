export const categories = [
  { id: "all", label: "All" },
  { id: "web", label: "Websites" },
  { id: "app", label: "Applications" },
  { id: "game", label: "Games" },
  { id: "design", label: "UI/UX Design" },
];

// Case Study 模板（对应计划第 3 节的 10 段）
const emptyCaseStudy = {
  overview: "",
  problem: "",
  objectives: [],
  features: [],
  role: "",
  screenshots: [],
  process: [],
  challenges: [], // [{ problem: "", solution: "" }]
  demoVideo: "",
};

export const projects = [
  {
    slug: "chengda-portfolio",
    title: "CHENG DA Portfolio",
    tagline: "My personal portfolio built with React, Tailwind CSS and Vercel.",
    category: "web",
    tech: ["React", "Tailwind CSS", "React Router", "Vercel"],
    year: 2026,
    status: "In Progress", // "Completed" | "In Progress" | "Planned"
    featured: true,
    published: true,
    cover: "",
    links: {
      live: "",
      github: "https://github.com/cheng7772/chengda-portfolio",
      figma: "",
    },
    caseStudy: { ...emptyCaseStudy },
  },
  {
    slug: "personal-finance-tracker",
    title: "Personal Finance Tracker",
    tagline: "Track income, expenses and monthly budgets on Android.",
    category: "app",
    tech: ["Kotlin", "Firebase"],
    year: 2027,
    status: "Planned",
    featured: false,
    published: false,
    cover: "",
    links: { live: "", github: "", figma: "" },
    caseStudy: { ...emptyCaseStudy },
  },
  {
    slug: "2d-platformer-game",
    title: "2D Platformer Game",
    tagline:
      "A side-scrolling platformer with enemies, coins and multiple levels.",
    category: "game",
    tech: ["Godot", "GDScript"],
    year: 2027,
    status: "Planned",
    featured: false,
    published: false,
    cover: "",
    links: { live: "", github: "", figma: "" },
    caseStudy: { ...emptyCaseStudy },
  },
  {
    slug: "fitness-app-ux-case-study",
    title: "Fitness App UX Case Study",
    tagline:
      "Designing a simple workout tracker that keeps beginners motivated.",
    category: "design",
    tech: ["Figma", "User Research", "Prototyping"],
    year: 2027,
    status: "Planned",
    featured: false,
    published: false,
    cover: "",
    links: { live: "", github: "", figma: "" },
    caseStudy: { ...emptyCaseStudy },
  },
];

// 开发模式（npm run dev）显示全部；上线后只显示 published 的项目
const isVisible = (p) => p.published || import.meta.env.DEV;
export const visibleProjects = projects.filter(isVisible);

export function getProjectBySlug(slug) {
  return visibleProjects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return visibleProjects.filter((p) => p.featured);
}

export function getProjectsByCategory(category) {
  if (category === "all") return visibleProjects;
  return visibleProjects.filter((p) => p.category === category);
}

const validCategories = categories
  .map((c) => c.id)
  .filter((id) => id !== "all");

if (import.meta.env.DEV) {
  projects.forEach((p) => {
    if (!validCategories.includes(p.category)) {
      console.warn(`[projects] "${p.slug}" 的 category 无效："${p.category}"`);
    }
  });
}
