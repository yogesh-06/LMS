"use client";

import Link from "next/link";
import { FC, useEffect, useRef, useState } from "react";
import { BiLogOut, BiMenuAltRight, BiUserCircle, BiX } from "react-icons/bi";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import NavItems from "../utils/NavItems";
import { ThemeSwitcher } from "../utils/ThemeSwitcher";
import CustomModal from "../utils/CustomModal";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import Verification from "./auth/Verification";
import {
  useLogoutUserMutation,
  useSocialAuthMutation,
} from "@/redux/features/auth/authApi";
import { useSession } from "next-auth/react";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeItem: number;
  setRoute: (route: string) => void;
  route: string;
};

type AuthUser = {
  name?: string;
  email?: string;
  avatar?: {
    url?: string;
  };
};

/** "Yogesh Pawar" → "YP", "Yogesh" → "Y" */
const getInitials = (name?: string) => {
  if (!name?.trim()) return "U";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const second = parts[1]?.[0] ?? "";
  return (first + second).toUpperCase() || "U";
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

const ProfileAvatar = ({
  user,
  size = "md",
}: {
  user: AuthUser;
  size?: "sm" | "md";
}) => {
  const sizeClass = size === "sm" ? "h-9 w-9 text-xs" : "h-10 w-10 text-sm";
  const avatarUrl = user.avatar?.url;

  if (avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatarUrl}
        alt={user.name || "Profile"}
        className={`${sizeClass} rounded-full object-cover`}
      />
    );
  }

  return (
    <span
      className={`${sizeClass} inline-flex items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-teal-600 font-Poppins font-semibold text-white`}
      aria-hidden
    >
      {getInitials(user.name)}
    </span>
  );
};

const Header: FC<Props> = ({ open, setOpen, activeItem, setRoute, route }) => {
  const [scrolled, setScrolled] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  const [openProfileMenu, setOpenProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const { user } = useSelector((state: any) => state.auth);
  const { data } = useSession();
  const [socialAuth, { isSuccess, error }] = useSocialAuthMutation();
  const [logoutUser, { isLoading: isLoggingOut }] = useLogoutUserMutation();
  const isLoggedIn = Boolean(user && typeof user === "object" && user.name);

  useEffect(() => {
    if (!user) {
      if (data) {
        socialAuth({
          email: data?.user?.email || "",
          name: data?.user?.name || "",
          avatar: data?.user?.image || "",
        });
      }
    }
    if (isSuccess) {
      toast.success("Logged in successfully");
    }
  }, [data, user]);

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

  useEffect(() => {
    if (!openProfileMenu) return;

    const onPointerDown = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setOpenProfileMenu(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenProfileMenu(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openProfileMenu]);

  const openLogin = () => {
    setRoute("login");
    setOpen(true);
    setOpenSidebar(false);
    setOpenProfileMenu(false);
  };

  const openSignup = () => {
    setRoute("signup");
    setOpen(true);
    setOpenSidebar(false);
    setOpenProfileMenu(false);
  };

  const handleLogout = async () => {
    try {
      await logoutUser(undefined).unwrap();
      toast.success("Logged out successfully");
    } catch {
      toast.success("Logged out successfully");
    } finally {
      setOpenProfileMenu(false);
      setOpenSidebar(false);
    }
  };

  const iconButtonClass =
    "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400/50 dark:hover:text-teal-300";

  return (
    <>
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

            {isLoggedIn ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  aria-label="Open profile menu"
                  aria-expanded={openProfileMenu}
                  aria-haspopup="menu"
                  onClick={() => setOpenProfileMenu((prev) => !prev)}
                  className="cursor-pointer rounded-full ring-offset-2 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:ring-offset-slate-950"
                >
                  <ProfileAvatar user={user} />
                </button>

                {openProfileMenu && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-2 shadow-xl dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                      <p className="truncate font-Poppins text-sm font-semibold text-slate-900 dark:text-white">
                        {user.name}
                      </p>
                      {user.email && (
                        <p className="mt-0.5 truncate font-Poppins text-xs text-slate-500 dark:text-slate-400">
                          {user.email}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      disabled={isLoggingOut}
                      onClick={handleLogout}
                      className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 font-Poppins text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-rose-400 dark:hover:bg-rose-500/10"
                    >
                      <BiLogOut size={18} />
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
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
              </>
            )}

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
      </header>

      {/*
        Mobile drawer must stay OUTSIDE the blurred sticky header.
        backdrop-filter on a parent makes position:fixed children use that
        parent as containing block, so the panel only covered ~72px and
        looked "transparent" over the page.
      */}
      {openSidebar && (
        <div
          className="fixed inset-0 z-[9999] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 h-full w-full cursor-default bg-slate-950/55"
            onClick={() => setOpenSidebar(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[82%] max-w-[330px] flex-col border-l border-slate-200 bg-[#ffffff] p-5 shadow-2xl dark:border-slate-700 dark:bg-[#0b1220]">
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
              {isLoggedIn ? (
                <>
                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 dark:bg-slate-800">
                    <ProfileAvatar user={user} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate font-Poppins text-sm font-semibold text-slate-900 dark:text-white">
                        {user.name}
                      </p>
                      {user.email && (
                        <p className="truncate font-Poppins text-xs text-slate-500 dark:text-slate-400">
                          {user.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={isLoggingOut}
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-200 px-5 py-3 font-Poppins text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-rose-500/30 dark:text-rose-400 dark:hover:bg-rose-500/10"
                  >
                    <BiLogOut size={18} />
                    {isLoggingOut ? "Logging out..." : "Logout"}
                  </button>
                </>
              ) : (
                <>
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
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {route === "login" && open && (
        <CustomModal
          open={open}
          setOpen={setOpen}
          activeItem={activeItem}
          component={<Login setRoute={setRoute} setOpen={setOpen} />}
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
    </>
  );
};

export default Header;
