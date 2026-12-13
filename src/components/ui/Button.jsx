import { Link } from "react-router";

export default function Button({
  children,
  variant = "primary",
  to,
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

  let Component = "button";
  if (to) Component = Link;
  else if (href) Component = "a";

  return (
    <Component
      to={to}
      href={href}
      className={`${base} ${styles[variant]}`}
      {...props}
    >
      {children}
    </Component>
  );
}
