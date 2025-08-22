import { ButtonLink } from "@/common/button";
import { DesktopMenu, MobileMenu } from "./navigation-menu";
import Image from "next/image";

export const Header = () => {
  const navigationItems = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Projects", href: "/projects" },
    { title: "Experience", href: "/experience" },
    { title: "Contact", href: "/contact" },
  ];

  const rightCtas = [{ label: "Download Resume", href: "/resume.pdf", type: "primary" }];

  return (
    <header className="sticky left-0 top-0 z-[110] flex w-full flex-col border-b border-[--border] bg-[--surface-primary] dark:border-[--dark-border] dark:bg-[--dark-surface-primary]">
      <div className="flex h-[--header-height] bg-[--surface-primary] dark:bg-[--dark-surface-primary]">
        <div className="container mx-auto grid w-full grid-cols-[1fr_max-content_1fr] place-items-center content-center items-center px-6 *:first:justify-self-start">
          <ButtonLink unstyled className="flex items-center ring-offset-2" href="/">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
              <span className="text-xl font-bold">Portfolio</span>
            </div>
          </ButtonLink>
          <DesktopMenu navbar={{ items: navigationItems }} rightCtas={{ items: rightCtas }} />
          <MobileMenu navbar={{ items: navigationItems }} rightCtas={{ items: rightCtas }} />
        </div>
      </div>
    </header>
  );
};
