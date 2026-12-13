export default function CaseSection({ number, title, children }) {
  return (
    <section className="border-t border-border pt-10">
      <p className="text-sm font-medium text-accent">
        {String(number).padStart(2, "0")}
      </p>
      <h2 className="mt-1 mb-4 font-display text-2xl font-bold">{title}</h2>
      <div className="space-y-4 leading-relaxed text-muted">{children}</div>
    </section>
  );
}
