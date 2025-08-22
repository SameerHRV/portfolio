import { ButtonLink } from "@/common/button";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { ThemeSwitcher } from "./theme-switcher";

export const Footer = () => {
  const navigationItems = [
    { title: "Home", url: "/" },
    { title: "About", url: "/about" },
    { title: "Projects", url: "/projects" },
    { title: "Experience", url: "/experience" },
    { title: "Contact", url: "/contact" },
  ];

  const socialLinks = [
    { title: "GitHub", url: "https://github.com/yourusername", icon: Github },
    { title: "LinkedIn", url: "https://linkedin.com/in/yourusername", icon: Linkedin },
    { title: "Twitter", url: "https://twitter.com/yourusername", icon: Twitter },
    { title: "Email", url: "mailto:your.email@example.com", icon: Mail },
  ];

  return (
    <footer className="border-t border-[--border] py-16 dark:border-[--dark-border]">
      <div className="container mx-auto grid grid-cols-2 grid-rows-[auto_auto_auto] place-items-start items-center gap-y-7 px-6 sm:grid-cols-[1fr_auto_1fr] sm:grid-rows-2 sm:gap-x-3 sm:gap-y-16">
        <ButtonLink unstyled aria-label="Homepage" href="/">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
            <span className="text-xl font-bold">Portfolio</span>
          </div>
        </ButtonLink>

        <nav className="col-start-1 row-start-2 flex flex-col gap-x-2 gap-y-3 self-center sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:flex-row sm:items-center sm:place-self-center md:gap-x-4 lg:gap-x-8">
          {navigationItems.map(({ title, url }) => (
            <ButtonLink
              key={title}
              unstyled
              className="px-2 font-light tracking-tight text-[--text-tertiary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
              href={url}
            >
              {title}
            </ButtonLink>
          ))}
        </nav>

        <div className="col-start-2 row-start-1 flex items-center gap-3 self-center justify-self-end sm:col-span-1 sm:col-start-3 sm:row-start-1">
          <p className="hidden text-[--text-tertiary] dark:text-[--dark-text-tertiary] sm:block">
            Appearance
          </p>
          <ThemeSwitcher />
        </div>

        <p className="col-span-2 text-pretty text-sm text-[--text-tertiary] dark:text-[--dark-text-tertiary] sm:col-span-1">
          © 2024 Portfolio. All rights reserved.
        </p>

        <ul className="col-span-2 col-start-1 row-start-3 flex w-full items-center gap-x-3.5 gap-y-4 sm:col-span-1 sm:col-start-3 sm:row-start-2 sm:w-auto sm:flex-wrap sm:justify-self-end">
          {socialLinks.map((link) => {
            const IconComponent = link.icon;
            return (
              <li key={link.title} className="shrink-0 sm:first:ml-auto">
                <ButtonLink
                  unstyled
                  className="block aspect-square p-0.5 hover:brightness-75 dark:brightness-50 dark:hover:brightness-75"
                  href={link.url}
                  target="_blank"
                  aria-label={link.title}
                >
                  <IconComponent size={24} />
                </ButtonLink>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
};
