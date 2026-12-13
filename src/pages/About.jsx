import { Download } from "lucide-react";
import { skills, timeline, learning } from "../data/skills";
import Tag from "../components/ui/Tag";
import Button from "../components/ui/Button";

export default function About() {
  return (
    <div className="mx-auto max-w-4xl space-y-20">
      {/* 介绍 */}
      <section className="grid items-center gap-10 md:grid-cols-[200px_1fr]">
        <div className="flex aspect-square items-center justify-center rounded-3xl border border-border bg-linear-to-br from-accent/30 to-surface-2 font-display text-6xl font-bold text-accent">
          CD
        </div>
        <div>
          <p className="font-medium text-accent">About Me</p>
          <h1 className="mt-2 font-display text-4xl font-bold">
            Hi, I'm Ching Cheng Da
          </h1>
          <p className="mt-6 leading-relaxed text-muted">
            I am a junior developer and a creative problem-solver with a passion
            for building websites, mobile applications, and games. I focus on
            both the functional implementation of products and the user
            experience.
          </p>
          <div className="mt-8">
            <Button href="/resume.pdf" download>
              <Download size={18} /> Download CV
            </Button>
          </div>
        </div>
      </section>

      {/* 技能 */}
      <section>
        <h2 className="mb-8 font-display text-3xl font-bold">Skills</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map(({ group, items }) => (
            <div
              key={group}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="mb-4 font-semibold">{group}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 正在学习 */}
      <section>
        <h2 className="mb-2 font-display text-3xl font-bold">
          What I'm Learning Now
        </h2>
        <p className="mb-6 text-muted">
          Technologies I'm actively studying and using in new projects.
        </p>
        <div className="flex flex-wrap gap-3">
          {learning.map((item) => (
            <span
              key={item}
              className="rounded-full border border-dashed border-accent px-4 py-2 text-sm text-accent"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 学历与经历：时间轴 */}
      <section>
        <h2 className="mb-8 font-display text-3xl font-bold">
          Education & Experience
        </h2>
        <ol className="relative space-y-10 border-l border-border pl-8">
          {timeline.map((item) => (
            <li key={item.title} className="relative">
              <span className="absolute top-1.5 -left-[37px] h-3 w-3 rounded-full bg-accent ring-4 ring-bg" />
              <p className="text-sm text-accent">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-muted">{item.place}</p>
              <p className="mt-2 text-muted">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
