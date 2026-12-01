"use client";

import Link from "next/link";
import { FC, useEffect, useState } from "react";
import { BiMenuAltRight, BiUserCircle, BiX } from "react-icons/bi";
import NavItems from "../utils/NavItems";
import { ThemeSwitcher } from "../utils/ThemeSwitcher";
import CustomModal from "../utils/CustomModal";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import Verification from "./auth/Verification";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeItem: number;
  setRoute: (route: string) => void;
  route: string;
};

const Logo = ({ onClick }: { onClick?: () => void }) => (
  <Link
    href="/"
    onClick={onClick}
    className="flex shrink-0 items-center gap-2.5"
    aria-label="ELearning home"
  >
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 font-Josefin text-xl font-bold text-white shadow-md shadow-teal-600/25">
      E
    </span>
    <span className="font-Poppins text-[21px] font-semibold tracking-tight text-slate-900 dark:text-white">
      E<span className="text-teal-600 dark:text-teal-300">Learning</span>
    </span>
  </Link>
);

const Header: FC<Props> = ({ open, setOpen, activeItem, setRoute, route }) => {
  const [scrolled, setScrolled] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = openSidebar ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openSidebar]);

  const openLogin = () => {
    setRoute("login");
    setOpen(true);
    setOpenSidebar(false);
  };

  const openSignup = () => {
    setRoute("signup");
    setOpen(true);
    setOpenSidebar(false);
  };

  const iconButtonClass =
    "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400/50 dark:hover:text-teal-300";

  return (
    <header
      className={`sticky top-0 z-[80] w-full border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "border-slate-200/80 bg-white/85 shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-[#0a1120]/85 dark:shadow-black/20"
          : "border-slate-200/60 bg-white/60 dark:border-slate-800/70 dark:bg-[#0a1120]/60"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="hidden lg:block">
          <NavItems activeItem={activeItem} />
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeSwitcher />

          <button
            type="button"
            onClick={openLogin}
            className="hidden cursor-pointer font-Poppins text-[15px] font-medium text-slate-700 transition hover:text-teal-700 dark:text-slate-200 dark:hover:text-teal-300 sm:block"
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={openSignup}
            className="hidden cursor-pointer rounded-xl bg-teal-600 px-5 py-2.5 font-Poppins text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400 sm:block"
          >
            Get Started
          </button>

          <button
            type="button"
            aria-label="Account"
            onClick={openLogin}
            className={`${iconButtonClass} sm:hidden`}
          >
            <BiUserCircle size={21} />
          </button>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={openSidebar}
            onClick={() => setOpenSidebar(true)}
            className={`${iconButtonClass} lg:hidden`}
          >
            <BiMenuAltRight size={21} />
          </button>
        </div>
      </div>

      {/* ------- Mobile drawer ------- */}
      {openSidebar && (
        <div className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 h-full w-full cursor-default bg-slate-950/50 backdrop-blur-[2px]"
            onClick={() => setOpenSidebar(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[82%] max-w-[330px] flex-col bg-white p-5 shadow-2xl dark:bg-slate-900">
            <div className="mb-7 flex items-center justify-between">
              <Logo onClick={() => setOpenSidebar(false)} />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpenSidebar(false)}
                className={iconButtonClass}
              >
                <BiX size={22} />
              </button>
            </div>

            <NavItems
              activeItem={activeItem}
              isMobile
              onNavigate={() => setOpenSidebar(false)}
            />

            <div className="mt-auto space-y-3 border-t border-slate-200 pt-5 dark:border-slate-700">
              <button
                type="button"
                onClick={openSignup}
                className="w-full cursor-pointer rounded-xl bg-teal-600 px-5 py-3 font-Poppins text-sm font-semibold text-white transition hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950"
              >
                Get Started
              </button>
              <button
                type="button"
                onClick={openLogin}
                className="w-full cursor-pointer rounded-xl border border-slate-300 px-5 py-3 font-Poppins text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Sign in
              </button>
            </div>
          </div>
        </div>
      )}

      {route === "login" && open && (
        <CustomModal
          open={open}
          setOpen={setOpen}
          activeItem={activeItem}
          component={<Login setRoute={setRoute} />}
          setRoute={setRoute}
        />
      )}
      {route === "signup" && open && (
        <CustomModal
          open={open}
          setOpen={setOpen}
          activeItem={activeItem}
          component={<Signup setRoute={setRoute} />}
          setRoute={setRoute}
        />
      )}
      {route === "verification" && open && (
        <CustomModal
          open={open}
          setOpen={setOpen}
          activeItem={activeItem}
          component={<Verification setRoute={setRoute} />}
          setRoute={setRoute}
        />
      )}
    </header>
  );
};

export default Header;
