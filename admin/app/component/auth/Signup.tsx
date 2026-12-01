"use client";

import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import * as Yup from "yup";
import {
  AiFillGithub,
  AiOutlineEye,
  AiOutlineEyeInvisible,
} from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { styles } from "../styles/style";
import { useRegisterUserMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";

type Props = {
  setRoute?: (route: string) => void;
};

const schema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const Signup: FC<Props> = ({ setRoute }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [registerUser, { isSuccess, data, error }] = useRegisterUserMutation();

  useEffect(() => {
    if (isSuccess) {
      const message = data?.message || "Registration successful";
      toast.success(message);
      setRoute?.("verification");
    }

    if (error) {
      if ("data" in error) {
        const errorData = error.data as { message: string };
        const message = errorData.message || "Registration failed";
        toast.error(message);
      }
    }
  }, [isSuccess, error]);

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: schema,
    onSubmit: async ({ name, email, password }) => {
      const data = { name, email, password };
      await registerUser(data);
    },
  });

  const { errors, touched, handleChange, handleSubmit, values } = formik;

  return (
    <div className="w-full">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 font-Josefin text-2xl font-bold text-white shadow-md shadow-teal-600/25">
        E
      </div>
      <h1 id="modal-title" className={styles.title}>
        Join ELearning
      </h1>
      <p id="modal-description" className={styles.subtitle}>
        Create an account and start learning today.
      </p>

      <form onSubmit={handleSubmit} className="mt-6" noValidate>
        <div className="mb-4">
          <label htmlFor="name" className={styles.label}>
            Full name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            placeholder="John Doe"
            aria-invalid={Boolean(errors.name && touched.name)}
            className={`${styles.input} pr-3.5 ${
              errors.name && touched.name
                ? "border-rose-400 focus:border-rose-400 focus:ring-rose-400/15"
                : ""
            }`}
          />
          {errors.name && touched.name && (
            <span className={styles.error}>{errors.name}</span>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="email" className={styles.label}>
            Email address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email && touched.email)}
            className={`${styles.input} pr-3.5 ${
              errors.email && touched.email
                ? "border-rose-400 focus:border-rose-400 focus:ring-rose-400/15"
                : ""
            }`}
          />
          {errors.email && touched.email && (
            <span className={styles.error}>{errors.email}</span>
          )}
        </div>

        <div className="mb-2">
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              autoComplete="new-password"
              value={values.password}
              onChange={handleChange}
              placeholder="••••••••"
              aria-invalid={Boolean(errors.password && touched.password)}
              className={`${styles.input} ${
                errors.password && touched.password
                  ? "border-rose-400 focus:border-rose-400 focus:ring-rose-400/15"
                  : ""
              }`}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 mt-[3px] inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:text-slate-700 dark:hover:text-slate-200"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <AiOutlineEyeInvisible size={20} />
              ) : (
                <AiOutlineEye size={20} />
              )}
            </button>
          </div>
          {errors.password && touched.password && (
            <span className={styles.error}>{errors.password}</span>
          )}
        </div>

        <div className="mt-6">
          <button type="submit" className={styles.button}>
            Sign Up
          </button>
        </div>

        <div className="my-5 flex items-center gap-3" aria-hidden>
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          <span className="font-Poppins text-xs font-medium uppercase tracking-wide text-slate-400">
            or continue with
          </span>
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 font-Poppins text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <FcGoogle size={20} /> Google
          </button>
          <button
            type="button"
            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 font-Poppins text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <AiFillGithub size={20} /> GitHub
          </button>
        </div>

        <p className="mt-6 text-center font-Poppins text-sm text-slate-600 dark:text-slate-300">
          Already have an account?{" "}
          <button
            type="button"
            className={styles.link}
            onClick={() => setRoute?.("login")}
          >
            Sign in
          </button>
        </p>
      </form>
    </div>
  );
};

export default Signup;
