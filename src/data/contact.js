import { Mail, Briefcase, Code } from "lucide-react";

export const email = "your.email@gmail.com";

export const contacts = [
  { icon: Mail, label: "Email", href: `mailto:${email}`, external: false },
  {
    icon: Briefcase,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-profile",
    external: true,
  },
  {
    icon: Code,
    label: "GitHub",
    href: "https://github.com/your-username",
    external: true,
  },
];
