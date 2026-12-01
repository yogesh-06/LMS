"use client";

import { FC, useEffect, useState } from "react";
import Link from "next/link";

const columns = [
  {
    heading: "Platform",
    links: [
      { name: "Courses", href: "/courses" },
      { name: "About", href: "/about" },
      { name: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "Policy", href: "/policy" },
      { name: "About us", href: "/about" },
      { name: "FAQ", href: "/faq" },
    ],
  },
];

const Footer: FC = () => {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-950/40">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 font-Josefin text-xl font-bold text-white shadow-md shadow-teal-600/25">
              E
            </span>
            <span className="font-Poppins text-[21px] font-semibold tracking-tight text-slate-900 dark:text-white">
              E<span className="text-teal-600 dark:text-teal-300">Learning</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm font-Poppins text-sm leading-6 text-slate-500 dark:text-slate-400">
            Learn job-ready skills with expert-led courses, live mentorship and
            verified certificates — anytime, anywhere.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h3 className="font-Poppins text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {column.heading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={`${column.heading}-${link.name}`}>
                  <Link
                    href={link.href}
                    className="font-Poppins text-sm text-slate-500 transition hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800">
        <p className="mx-auto w-full max-w-7xl px-4 py-5 text-center font-Poppins text-[13px] text-slate-400 sm:px-6 lg:px-8">
          © {year ?? ""} ELearning. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
