import Button from "../components/ui/Button";
import Tag from "../components/ui/Tag";

export default function Home() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <p className="text-accent font-medium mb-4">Hi, I'm</p>
      <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
        CHING CHENG DA
      </h1>
      <p className="text-2xl text-muted mb-10">Developer. Designer. Creator.</p>
      <div className="rounded-2xl border border-border bg-surface p-6">
        <p className="text-muted">
          I turn ideas into reality through design and technology.
        </p>
      </div>
      <div className="mt-10 flex flex-wrap gap-4">
        <Button href="#projects">View My Work</Button>
        <Button href="#contact" variant="ghost">
          Contact Me
        </Button>
      </div>
      <div className="flex gap-2 mt-6">
        <Tag>React</Tag>
        <Tag>Firebase</Tag>
        <Tag>Figma</Tag>
      </div>
    </section>
  );
}
