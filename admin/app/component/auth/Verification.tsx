"use client";

import { FC, KeyboardEvent, useEffect, useRef, useState } from "react";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { styles } from "../styles/style";
import { useSelector } from "react-redux";
import { useActivateUserMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";

type Props = {
  setRoute?: (route: string) => void;
};

/**
 * -------------------------------------------
 * Idea: store N digits in an array, one input per digit.
 *
 * 1. State  → otp[] holds each box value ("" or "0"-"9")
 * 2. Refs   → inputRefs[] lets us move focus between boxes
 * 3. Type   → keep only the last digit; strip non-numbers
 * 4. Focus  → if a digit was typed → focus next box
 *             if cleared          → focus previous box
 * 5. Backspace on empty box → jump to previous box
 * 6. Submit → join(otp); if length < N → show error, else verify
 */
const OTP_LENGTH = 6;

const Verification: FC<Props> = ({ setRoute }) => {
  const { token } = useSelector((state: any) => state.auth);
  const [activation, { isSuccess, data, isError, error, isLoading }] =
    useActivateUserMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Account activated successfully");
      setRoute?.("login");
    }
    if (error) {
      if ("data" in error) {
        const errorData = error.data as { message: string };
        toast.error(errorData.message || "Account activation failed");
        setInvalidError(true);
      } else {
        console.log("An error occured:", error);
      }
    }
  }, [isSuccess, error]);

  // 1) One slot per digit
  const [otp, setOtp] = useState<string[]>(() => Array(OTP_LENGTH).fill(""));
  const [invalidError, setInvalidError] = useState(false);

  // 2) Refs so we can focus boxes from code
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const focusBox = (index: number) => {
    inputRefs.current[index]?.focus();
  };

  // 3 + 4) On change: sanitize → update array → move focus
  const handleChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, "").slice(-1); // last numeric char only
    setInvalidError(false);

    setOtp((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });

    if (digit && index < OTP_LENGTH - 1) focusBox(index + 1);
    if (!digit && index > 0) focusBox(index - 1);
  };

  // 5) Backspace on an empty box → go left
  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      focusBox(index - 1);
    }
  };

  // 6) Submit: join digits → validate length → verify (API later)
  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length !== OTP_LENGTH) {
      setInvalidError(true);
      return;
    }

    await activation({ activationToken: token, activationCode: code });
    // setRoute?.("login");
  };

  return (
    <div className="w-full">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-600/15 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300">
        <VscWorkspaceTrusted size={32} />
      </div>
      <h1 id="modal-title" className={styles.title}>
        Verify Your Account
      </h1>
      <p id="modal-description" className={styles.subtitle}>
        Enter the 6-digit code we sent to your email.
      </p>

      <div className="mt-8 flex items-center justify-center gap-2 sm:gap-3">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={1}
            aria-label={`Digit ${index + 1}`}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={`h-11 w-11 rounded-xl border bg-transparent text-center font-Poppins text-2xl sm:h-[52px] sm:w-[52px] sm:text-[26px] font-semibold outline-none transition focus:ring-4 dark:text-white ${
              invalidError
                ? "border-rose-500 shake focus:border-rose-500 focus:ring-rose-500/15"
                : "border-slate-300 focus:border-teal-500 focus:ring-teal-500/15 dark:border-slate-600 dark:focus:border-teal-400"
            }`}
          />
        ))}
      </div>

      {invalidError && (
        <p className={`${styles.error} text-center`}>
          Please enter a valid 6-digit code.
        </p>
      )}

      <div className="mt-8">
        <button type="button" onClick={handleVerify} className={styles.button}>
          Verify OTP
        </button>
      </div>

      <p className="mt-6 text-center font-Poppins text-sm text-slate-600 dark:text-slate-300">
        Go back to sign in?{" "}
        <button
          type="button"
          className={styles.link}
          onClick={() => setRoute?.("login")}
        >
          Sign in
        </button>
      </p>
    </div>
  );
};

export default Verification;
