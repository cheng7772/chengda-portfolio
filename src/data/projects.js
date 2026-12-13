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
    caseStudy: {
      overview:
        "A personal portfolio that brings my websites, apps, games and design work together in one place. I designed and built it from scratch as a long-term personal brand site.",
      problem:
        "Recruiters and clients need to understand what I can build quickly, but my work had no single home and no context about how each project was made.",
      objectives: [
        "Let visitors understand who I am within a few seconds",
        "Show the process behind each project, not just screenshots",
        "Add new projects by editing data only, without touching page code",
        "Work well on both mobile and desktop",
      ],
      features: [
        "Smart project filter with the category saved in the URL",
        "Keyword search by project name or technology",
        "A case study page for every project",
        "Dark Modern design system built with Tailwind CSS",
      ],
      role: "Solo project — design, development and deployment",
      screenshots: [],
      process: [
        "Planned the sitemap, content and visual direction",
        "Set up Vite, React and a Tailwind CSS design system",
        "Built routing, layout and reusable UI components",
        "Added project data, filtering and case study pages",
        "Deploy to Vercel and test on real devices",
      ],
      challenges: [
        {
          problem:
            "The Web, App, Game and Design pages had identical layouts, and copying them four times would be hard to maintain.",
          solution:
            "Built a single CategoryPage component that receives the category as a prop.",
        },
        {
          problem:
            "The selected filter was lost whenever the page was refreshed.",
          solution:
            "Moved the active category into the URL with useSearchParams, so the filter survives refreshes and can be shared as a link.",
        },
      ],
      demoVideo: "",
    },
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
