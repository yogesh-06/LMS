import { FC } from "react";
import Link from "next/link";

export const navItems = [
  { name: "Home", link: "/" },
  { name: "Courses", link: "/courses" },
  { name: "About", link: "/about" },
  { name: "Policy", link: "/policy" },
  { name: "FAQ", link: "/faq" },
];

type Props = {
  activeItem: number;
  isMobile?: boolean;
  onNavigate?: () => void;
};

const NavItems: FC<Props> = ({ activeItem, isMobile = false, onNavigate }) => {
  return (
    <nav
      aria-label={isMobile ? "Mobile navigation" : "Primary navigation"}
      className={
        isMobile ? "flex flex-col gap-1.5" : "flex items-center gap-1.5"
      }
    >
      {navItems.map((item, index) => {
        const isActive = activeItem === index;
        return (
          <Link
            key={item.link}
            href={item.link}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={`cursor-pointer rounded-full font-Poppins text-[15px] transition-colors duration-200 ${
              isMobile ? "px-4 py-3" : "px-4 py-2"
            } ${
              isActive
                ? "bg-teal-600/10 font-semibold text-teal-700 dark:bg-teal-400/10 dark:text-teal-300"
                : "font-medium text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            }`}
          >
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavItems;
