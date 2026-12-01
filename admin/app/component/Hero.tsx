"use client";

import { FC, FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiFillStar } from "react-icons/ai";
import { BiPlayCircle, BiSearch } from "react-icons/bi";
import HeroIllustration from "./HeroIllustration";

const avatars = [
  { src: "/assets/avatars/avatar-1.svg", alt: "Learner 1" },
  { src: "/assets/avatars/avatar-2.svg", alt: "Learner 2" },
  { src: "/assets/avatars/avatar-3.svg", alt: "Learner 3" },
];

const stats = [
  { value: "40K+", label: "Online courses" },
  { value: "500K+", label: "Registered learners" },
  { value: "4.8/5", label: "Average rating" },
];

const Hero: FC = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    // Search results page can consume ?q= later; keep the hero self-contained.
    if (query.trim()) {
      window.location.href = `/courses?q=${encodeURIComponent(query.trim())}`;
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* soft decorative washes (flat gradients, no net pattern) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-teal-400/15 blur-3xl dark:bg-teal-400/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-10 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/10"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-8 lg:pb-24 lg:pt-16">
        {/* ------- Copy ------- */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-600/25 bg-teal-50 px-3.5 py-1.5 font-Poppins text-[13px] font-semibold text-teal-700 dark:border-teal-400/25 dark:bg-teal-400/10 dark:text-teal-300">
            <span className="h-2 w-2 rounded-full bg-teal-500 dark:bg-teal-300" />
            #1 Online Learning Platform
          </span>

          <h1 className="mt-6 font-Josefin text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl xl:text-[3.6rem]">
            Improve your online learning experience,{" "}
            <span className="bg-gradient-to-r from-teal-600 to-indigo-500 bg-clip-text text-transparent dark:from-teal-300 dark:to-indigo-300">
              better &amp; instantly
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl font-Poppins text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg lg:mx-0">
            Learn job-ready skills with 40,000+ expert-led courses, live
            mentorship and certificates — anytime, on any device.
          </p>

          <form
            onSubmit={handleSearch}
            role="search"
            className="mx-auto mt-8 flex h-14 w-full max-w-xl items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/5 transition focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-500/15 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/30 lg:mx-0"
          >
            <BiSearch className="ml-2 shrink-0 text-slate-400" size={22} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, topics, mentors…"
              aria-label="Search courses"
              className="h-full w-full bg-transparent font-Poppins text-[15px] text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />
            <button
              type="submit"
              className="h-full shrink-0 cursor-pointer rounded-xl bg-teal-600 px-5 font-Poppins text-sm font-semibold text-white transition hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
            >
              Search
            </button>
          </form>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              href="/courses"
              className="rounded-xl bg-slate-900 px-6 py-3 font-Poppins text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              Explore Courses
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl px-2 py-3 font-Poppins text-sm font-semibold text-teal-700 transition hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200"
            >
              <BiPlayCircle size={24} />
              How it works
            </Link>
          </div>

          {/* trusted-by */}
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <div className="flex items-center">
              {avatars.map((avatar, index) => (
                <Image
                  key={avatar.src}
                  src={avatar.src}
                  alt={avatar.alt}
                  width={40}
                  height={40}
                  className={`h-10 w-10 rounded-full border-2 border-[#f6f8fb] object-cover dark:border-[#0a1120] ${
                    index > 0 ? "-ml-3" : ""
                  }`}
                />
              ))}
              <span className="-ml-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#f6f8fb] bg-indigo-500 font-Poppins text-[11px] font-bold text-white dark:border-[#0a1120]">
                500K
              </span>
            </div>
            <div className="text-left">
              <span className="flex items-center justify-center gap-0.5 text-amber-400 lg:justify-start" aria-label="Rated 4.8 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <AiFillStar key={i} size={15} />
                ))}
              </span>
              <p className="mt-0.5 font-Poppins text-sm font-medium text-slate-600 dark:text-slate-300">
                Loved by <strong className="text-slate-900 dark:text-white">500K+ learners</strong> worldwide
              </p>
            </div>
          </div>

          {/* stats */}
          <dl className="mx-auto mt-10 grid max-w-xl grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-5 dark:divide-slate-700/70 dark:border-slate-700/70 lg:mx-0">
            {stats.map((stat) => (
              <div key={stat.label} className="px-3 text-center lg:text-left lg:first:pl-0">
                <dt className="order-2 mt-1 block font-Poppins text-[13px] text-slate-500 dark:text-slate-400">
                  {stat.label}
                </dt>
                <dd className="font-Josefin text-2xl font-bold text-slate-900 dark:text-white sm:text-[1.7rem]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ------- Visual ------- */}
        <div className="relative order-1 mx-auto w-full max-w-[540px] lg:order-2">
          <HeroIllustration className="h-auto w-full drop-shadow-sm" />
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-slate-200/80 bg-white/90 px-4 py-2 shadow-lg shadow-slate-900/5 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 sm:left-auto sm:right-2 sm:translate-x-0">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
            </span>
            <span className="font-Poppins text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              12,400 learning live now
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
