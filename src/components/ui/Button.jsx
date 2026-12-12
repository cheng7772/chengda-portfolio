export default function Button({
  children,
  variant = "primary",
  href,
  ...props
}) {
  const base =
    "inline-flex items-center gap-2 rounded-xl px-5 py-3 font-medium transition-colors";

  const styles = {
    primary: "bg-accent text-white hover:bg-accent-hover",
    ghost:
      "border border-border text-text hover:border-accent hover:text-accent",
  };

  const Tag = href ? "a" : "button";

  return (
    <Tag href={href} className={`${base} ${styles[variant]}`} {...props}>
      {children}
    </Tag>
  );
}
