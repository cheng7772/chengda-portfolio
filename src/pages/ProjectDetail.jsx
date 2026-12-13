import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Code,
  PenTool,
} from "lucide-react";
import { getProjectBySlug, visibleProjects } from "../data/projects";
import CaseSection from "../components/projects/CaseSection";
import Tag from "../components/ui/Tag";
import Button from "../components/ui/Button";

// 判断字段有没有内容：数组看长度，其他看是不是空的
const hasContent = (value) =>
  Array.isArray(value) ? value.length > 0 : Boolean(value);

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  // 1. 先处理“找不到项目”
  if (!project) {
    return (
      <section className="py-24 text-center">
        <title>Project not found — CHING CHENG DA</title>
        <p className="mt-2 mb-8 text-muted">
          This project doesn't exist or isn't published yet.
        </p>
        <Button to="/projects">Back to Projects</Button>
      </section>
    );
  }

  const index = visibleProjects.findIndex((p) => p.slug === slug);
  const next = visibleProjects[(index + 1) % visibleProjects.length];

  const {
    title,
    tagline,
    tech,
    status,
    year,
    cover,
    links,
    caseStudy: cs,
  } = project;

  // 2. 段落写成数据：标题 + 内容 + 怎么显示
  const sections = [
    {
      title: "Overview",
      content: cs.overview,
      render: (v) => <p>{v}</p>,
    },
    {
      title: "Problem",
      content: cs.problem,
      render: (v) => <p>{v}</p>,
    },
    {
      title: "Objectives",
      content: cs.objectives,
      render: (list) => (
        <ul className="list-disc space-y-2 pl-5">
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "Key Features",
      content: cs.features,
      render: (list) => (
        <ul className="list-disc space-y-2 pl-5">
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "Screenshots",
      content: cs.screenshots,
      render: (list) => (
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((shot) => (
            <figure key={shot.src}>
              <img
                src={shot.src}
                alt={shot.caption}
                loading="lazy"
                className="rounded-xl border border-border"
              />
              <figcaption className="mt-2 text-sm">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      ),
    },
    {
      title: "Development Process",
      content: cs.process,
      render: (list) => (
        <ol className="space-y-3">
          {list.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-medium text-accent">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      ),
    },
    {
      title: "Challenges & Solutions",
      content: cs.challenges,
      render: (list) => (
        <div className="space-y-4">
          {list.map((c) => (
            <div
              key={c.problem}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <p className="font-medium text-text">Challenge</p>
              <p className="mt-1">{c.problem}</p>
              <p className="mt-4 font-medium text-accent">Solution</p>
              <p className="mt-1">{c.solution}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Demo Video",
      content: cs.demoVideo,
      render: (url) => (
        <div className="aspect-video overflow-hidden rounded-xl border border-border">
          <iframe
            src={url}
            title={`${title} demo`}
            className="h-full w-full"
            allowFullScreen
          />
        </div>
      ),
    },
  ].filter((s) => hasContent(s.content)); // 3. 空的段落直接拿掉

  return (
    <article className="mx-auto max-w-3xl">
      <title>{`${title} — CHING CHENG DA`}</title>
      <Link
        to="/projects"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={16} /> All projects
      </Link>

      {/* Hero */}
      <header>
        <p className="text-sm text-muted">
          {year} · {status}
          {cs.role && ` · ${cs.role}`}
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg text-muted">{tagline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {links.live && (
            <Button href={links.live} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} /> Live Demo
            </Button>
          )}
          {links.github && (
            <Button
              href={links.github}
              variant="ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code size={16} /> Source Code
            </Button>
          )}
          {links.figma && (
            <Button
              href={links.figma}
              variant="ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PenTool size={16} /> Figma
            </Button>
          )}
        </div>
      </header>

      {/* 封面 */}
      <div className="my-12 aspect-video overflow-hidden rounded-2xl border border-border bg-linear-to-br from-accent/20 to-surface-2">
        {cover ? (
          <img src={cover} alt={title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-7xl font-bold text-accent/40">
            {title.charAt(0)}
          </div>
        )}
      </div>

      {/* Case Study 段落 */}
      <div className="space-y-12">
        {sections.map((s, i) => (
          <CaseSection key={s.title} number={i + 1} title={s.title}>
            {s.render(s.content)}
          </CaseSection>
        ))}
      </div>

      {/* 下一个项目 */}
      {next.slug !== slug && (
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-16 flex items-center justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
        >
          <div>
            <p className="text-sm text-muted">Next project</p>
            <p className="mt-1 font-display text-xl font-bold group-hover:text-accent">
              {next.title}
            </p>
          </div>
          <ArrowRight className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" />
        </Link>
      )}
    </article>
  );
}
