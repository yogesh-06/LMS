"use client";

import Link from "next/link";
import { FC, useEffect, useState } from "react";
import NavItems from "../utils/NavItems";
import { ThemeSwitcher } from "../utils/ThemeSwitcher";
import {
  HiOutlineMenuAlt3,
  HiOutlineUserCircle,
  HiOutlineX,
} from "react-icons/hi";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeItem: number;
};

const Header: FC<Props> = ({ open, setOpen, activeItem }) => {
  const [active, setActive] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  const iconClass = "cursor-pointer dark:text-white text-black";

  useEffect(() => {
    const handleScroll = () => setActive(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative z-[80] w-full">
      <div
        className={`w-full border-b dark:border-[#ffffff1c] h-[80px] z-[80] dark:shadow ${
          active ? "bg-white shadow-md dark:bg-opacity-50" : "bg-transparent"
        }`}
      >
        <div className="w-[95%] 800px:w-[92%] m-auto py-2 h-full">
          <div className="w-full h-[80px] flex items-center justify-between p-3">
            <div>
              <Link
                href="/"
                className="text-[25px] font-Poppins font-[500] text-black dark:text-white"
              >
                Elearning
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <div
                id="screen"
                className={
                  openSidebar
                    ? "fixed w-full h-screen top-0 left-0 z-[99999] bg-[#00000024] 800px:hidden"
                    : "hidden 800px:block"
                }
                onClick={(e) => {
                  if ((e.target as HTMLElement).id === "screen") {
                    setOpenSidebar(false);
                  }
                }}
              >
                <div
                  className={
                    openSidebar
                      ? "w-[70%] h-screen bg-white dark:bg-slate-900 dark:bg-opacity-90 p-6 ml-auto"
                      : ""
                  }
                >
                  {openSidebar && (
                    <HiOutlineX
                      size={25}
                      className={`${iconClass} ml-auto mt-3`}
                      onClick={() => setOpenSidebar(false)}
                    />
                  )}
                  <NavItems activeItem={activeItem} isMobile={openSidebar} />
                </div>
              </div>
              <ThemeSwitcher />

              <HiOutlineUserCircle
                size={25}
                className={iconClass}
                onClick={() => setOpen(true)}
              />
              {/* only for mobile */}
              <div className="800px:hidden">
                <HiOutlineMenuAlt3
                  size={25}
                  className={iconClass}
                  onClick={() => setOpenSidebar(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
