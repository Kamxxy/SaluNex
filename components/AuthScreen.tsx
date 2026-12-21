"use client";

import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Button from "./Button";
import Logo from "./Logo";

type Role = "patient" | "practitioner";
type Mode = "login" | "register";

type AuthScreenProps = {
  role: Role;
  mode: Mode;
};

const inputClass =
  "h-12 w-full rounded-[10px] border border-line-strong bg-surface px-3.5 text-[15px] text-ink placeholder:text-muted transition-[border-color,box-shadow] duration-150 ease-soft focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

const textLinkClass =
  "rounded-sm font-semibold text-accent underline-offset-4 transition-colors duration-150 ease-soft hover:text-accent-hover hover:underline";

export default function AuthScreen({ role, mode }: AuthScreenProps) {
  const practitioner = role === "practitioner";
  const registering = mode === "register";
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Demo only: connect this form to a secure backend before production.
    router.push(practitioner ? "/practitioner/dashboard" : "/patient/dashboard");
  }

  const formTitle = registering
    ? practitioner
      ? "Create a practitioner account"
      : "Create a patient account"
    : practitioner
      ? "Practitioner sign in"
      : "Patient sign in";

  return (
    <div className="grid min-h-dvh bg-surface lg:grid-cols-[0.85fr_1.15fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-navy p-10 text-on-navy lg:flex xl:p-16">
        <div
          aria-hidden="true"
          className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
        />
        <div className="relative">
          <Logo light />
        </div>

        <div className="relative max-w-md">
          <p className="eyebrow text-accent-on-dark">
            SaluNex · {practitioner ? "Practitioner space" : "Patient space"}
          </p>
          <p className="mt-5 font-display text-[36px] font-extrabold leading-[1.1] tracking-[-0.04em] text-on-navy xl:text-[40px]">
            {practitioner
              ? "Your expertise can make a difference"
              : "A more informed health journey starts here"}
          </p>
          <p className="mt-5 text-[15px] leading-7 text-on-navy-muted">
            {practitioner
              ? "Create your professional presence and prepare to connect with people seeking care"
              : "Find helpful health information and explore pathways to appropriate care"}
          </p>
        </div>

        <p className="relative flex items-center gap-2.5 text-sm text-on-navy-muted">
          <ShieldCheck
            size={18}
            strokeWidth={2}
            className="text-accent-on-dark"
            aria-hidden="true"
          />
          Your privacy and trust matter
        </p>
      </aside>

      <div className="flex flex-col px-6 py-6 sm:px-10 lg:px-14 lg:py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start rounded-md text-sm font-medium text-secondary transition-colors duration-150 ease-soft hover:text-accent"
        >
          <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          Back to home
        </Link>

        <div className="mx-auto flex w-full max-w-[410px] flex-1 flex-col justify-center py-10 lg:py-12">
          <div className="mb-10 lg:hidden">
            <Logo />
          </div>

          <p className="eyebrow text-accent">
            {practitioner ? "Practitioner account" : "Patient account"}
          </p>
          <h1 className="mt-3 font-display text-[30px] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[34px]">
            {formTitle}
          </h1>
          <p className="mt-2.5 text-[15px] leading-6 text-secondary">
            {registering
              ? "Enter your details to get started with SaluNex"
              : "Sign in to continue to your SaluNex workspace"}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {registering && (
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-ink"
                >
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  type="text"
                  autoComplete="name"
                  placeholder={practitioner ? "Dr. Amina Yusuf" : "Your full name"}
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  className={inputClass}
                />
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-ink"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                required
                type="email"
                autoComplete="email"
                placeholder="name@example.org"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                className={inputClass}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-ink"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  required
                  minLength={6}
                  type={showPassword ? "text" : "password"}
                  autoComplete={registering ? "new-password" : "current-password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(event) =>
                    setForm({ ...form, password: event.target.value })
                  }
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-[10px] text-muted transition-colors duration-150 ease-soft hover:text-accent"
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Eye size={18} strokeWidth={2} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {!registering && (
              <div className="flex items-center justify-between gap-4 text-sm">
                <label className="flex items-center gap-2 text-secondary">
                  <input
                    type="checkbox"
                    name="remember"
                    className="h-4 w-4 rounded border-line-strong accent-accent"
                  />
                  Remember me
                </label>
                <a href="#forgot" className={textLinkClass}>
                  Forgot password?
                </a>
              </div>
            )}

            <Button type="submit" className="h-12 w-full">
              {registering ? "Create account" : "Sign in"}
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Button>
          </form>

          {registering && (
            <p className="mt-5 text-center text-xs leading-5 text-muted">
              By creating an account, you agree to our{" "}
              <a href="#terms" className={textLinkClass}>
                Terms of use
              </a>{" "}
              and{" "}
              <a href="#privacy" className={textLinkClass}>
                Privacy notice
              </a>
              .
            </p>
          )}

          <p className="mt-6 text-center text-sm text-secondary">
            {registering ? "Already have an account?" : "New to SaluNex?"}{" "}
            <Link
              href={`/${role}/${registering ? "login" : "register"}`}
              className={textLinkClass}
            >
              {registering ? "Sign in" : "Create an account"}
            </Link>
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-x-1.5 gap-y-1 border-t border-line pt-5 text-center text-sm text-secondary">
            <span>
              {practitioner
                ? "Looking for care?"
                : "Are you a healthcare professional?"}
            </span>
            <Link
              href={practitioner ? "/patient/login" : "/practitioner/login"}
              className={textLinkClass}
            >
              {practitioner ? "Patient sign in" : "Practitioner sign in"}
            </Link>
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-muted">
            Prototype preview: authentication is simulated. No account or patient
            data is saved.
          </p>
        </div>
      </div>
    </div>
  );
}
