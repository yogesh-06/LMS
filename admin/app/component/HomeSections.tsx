import { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiFillStar } from "react-icons/ai";
import {
  BiBadgeCheck,
  BiBookOpen,
  BiGroup,
  BiPlayCircle,
  BiTimeFive,
  BiTrendingUp,
} from "react-icons/bi";

const features = [
  {
    icon: BiPlayCircle,
    iconClass: "bg-teal-600/10 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300",
    title: "Expert-led video courses",
    text: "Structured lessons with lifetime access, downloadable resources and hands-on projects.",
  },
  {
    icon: BiGroup,
    iconClass: "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300",
    title: "Live mentorship",
    text: "Weekly live classes and 1-to-1 mentor reviews so you never learn alone or get stuck.",
  },
  {
    icon: BiBadgeCheck,
    iconClass: "bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300",
    title: "Verified certificates",
    text: "Earn shareable certificates on completion and showcase them on your profile and resume.",
  },
];

const categories = [
  { name: "Development", courses: "12,400 courses", tile: "from-teal-400 to-teal-600", initials: "</>" },
  { name: "Data Science", courses: "6,800 courses", tile: "from-indigo-400 to-indigo-600", initials: "DS" },
  { name: "UI / UX Design", courses: "4,200 courses", tile: "from-pink-400 to-rose-500", initials: "UX" },
  { name: "Business", courses: "5,600 courses", tile: "from-amber-400 to-orange-500", initials: "Bz" },
  { name: "Marketing", courses: "3,900 courses", tile: "from-sky-400 to-blue-600", initials: "Mk" },
  { name: "Cloud & DevOps", courses: "3,100 courses", tile: "from-violet-400 to-purple-600", initials: "Cl" },
];

const courses = [
  {
    title: "Full-Stack Web Development Bootcamp",
    category: "Development",
    level: "Beginner",
    rating: "4.9",
    duration: "38.5 hours",
    lessons: "420 lessons",
    price: "$24.99",
    tile: "from-teal-400 via-teal-500 to-indigo-600",
    avatar: "/assets/avatars/avatar-1.svg",
    instructor: "Sarah Kim",
  },
  {
    title: "Data Science & Machine Learning A–Z",
    category: "Data Science",
    level: "Intermediate",
    rating: "4.8",
    duration: "44 hours",
    lessons: "510 lessons",
    price: "$29.99",
    tile: "from-indigo-400 via-indigo-500 to-purple-600",
    avatar: "/assets/avatars/avatar-2.svg",
    instructor: "David Rao",
  },
  {
    title: "UI/UX Design Masterclass with Figma",
    category: "Design",
    level: "All levels",
    rating: "4.9",
    duration: "26 hours",
    lessons: "310 lessons",
    price: "$19.99",
    tile: "from-pink-400 via-rose-400 to-amber-500",
    avatar: "/assets/avatars/avatar-3.svg",
    instructor: "Emma Wilson",
  },
];

const sectionHeading =
  "text-center font-Josefin text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl";
const sectionSub =
  "mx-auto mt-3 max-w-2xl text-center font-Poppins text-[15px] leading-7 text-slate-500 dark:text-slate-400";

const HomeSections: FC = () => {
  return (
    <>
      {/* ---------- Why us ---------- */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 className={sectionHeading}>Why learners choose ELearning</h2>
        <p className={sectionSub}>
          Everything you need to go from your first lesson to a job-ready
          portfolio, in one place.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-700/70 dark:bg-slate-900 dark:hover:shadow-black/30"
            >
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${feature.iconClass}`}>
                <feature.icon size={26} />
              </span>
              <h3 className="mt-4 font-Poppins text-lg font-semibold text-slate-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 font-Poppins text-sm leading-6 text-slate-500 dark:text-slate-400">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section className="border-y border-slate-200/70 bg-white/60 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className={sectionHeading}>Explore top categories</h2>
          <p className={sectionSub}>Pick a path and start with a free preview lesson today.</p>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href="/courses"
                className="group rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-lg dark:border-slate-700/70 dark:bg-slate-900"
              >
                <span
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br font-Josefin text-lg font-bold text-white shadow-md ${category.tile}`}
                >
                  {category.initials}
                </span>
                <span className="mt-3 block font-Poppins text-[15px] font-semibold text-slate-800 group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-300">
                  {category.name}
                </span>
                <span className="mt-0.5 block font-Poppins text-[13px] text-slate-400">
                  {category.courses}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Featured courses ---------- */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-Josefin text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Featured courses
            </h2>
            <p className="mt-2 font-Poppins text-[15px] text-slate-500 dark:text-slate-400">
              Hand-picked by our instructors, loved by learners.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 font-Poppins text-sm font-semibold text-teal-700 transition hover:text-teal-600 dark:text-teal-300"
          >
            View all courses <BiTrendingUp size={18} />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <article
              key={course.title}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8 dark:border-slate-700/70 dark:bg-slate-900 dark:hover:shadow-black/40"
            >
              <div className={`relative flex h-44 items-end bg-gradient-to-br p-5 ${course.tile}`}>
                <BiBookOpen className="absolute right-5 top-5 text-white/50" size={56} />
                <div>
                  <span className="rounded-full bg-white/20 px-3 py-1 font-Poppins text-xs font-semibold text-white backdrop-blur">
                    {course.level}
                  </span>
                  <p className="mt-3 font-Josefin text-xl font-bold leading-snug text-white">
                    {course.category}
                  </p>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-Poppins text-[17px] font-semibold leading-snug text-slate-900 transition group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                  {course.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-Poppins text-[13px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                    <AiFillStar size={15} /> {course.rating}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BiTimeFive size={15} /> {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BiPlayCircle size={15} /> {course.lessons}
                  </span>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <span className="flex items-center gap-2.5">
                    <Image
                      src={course.avatar}
                      alt=""
                      width={34}
                      height={34}
                      className="h-[34px] w-[34px] rounded-full object-cover"
                    />
                    <span className="font-Poppins text-sm font-medium text-slate-600 dark:text-slate-300">
                      {course.instructor}
                    </span>
                  </span>
                  <span className="font-Poppins text-lg font-bold text-teal-700 dark:text-teal-300">
                    {course.price}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-600 via-teal-600 to-indigo-600 px-6 py-12 text-center shadow-xl shadow-teal-600/20 sm:px-12">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-black/10" />
          <h2 className="relative font-Josefin text-3xl font-bold text-white sm:text-4xl">
            Start learning today — your first course is on us
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl font-Poppins text-[15px] leading-7 text-teal-50/90">
            Join 500,000+ learners building real skills with expert mentors and
            verified certificates.
          </p>
          <Link
            href="/courses"
            className="relative mt-7 inline-flex rounded-xl bg-white px-7 py-3 font-Poppins text-sm font-semibold text-teal-700 shadow-lg transition hover:bg-teal-50"
          >
            Browse Free Courses
          </Link>
        </div>
      </section>
    </>
  );
};

export default HomeSections;
