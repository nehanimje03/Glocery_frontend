"use client";

import Link from "next/link";
import Image from "next/image";
import { RiBikeLine, RiMailLine, RiLockLine } from "react-icons/ri";

export default function Login() {
  return (
    <div className="flex min-h-screen">
      {/* Left Side */}
      <div className="relative hidden items-center justify-center bg-app-green lg:flex lg:w-1/2">
        <Image
          src="/grocery-assets/hero_bg.jpeg"
          alt=""
          fill
          className="absolute inset-0 h-full object-cover opacity-10"
        />

        <div className="relative px-12 text-center">
          <h2 className="mb-4 text-4xl font-semibold text-white">
            Welcome back to Instacart
          </h2>

          <p className="mx-auto max-w-sm font-serif text-xl text-white/60">
            Fresh groceries and organic produce, delivered to your doorstep.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex flex-1 items-center justify-center bg-app-cream px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8 text-center">
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-2"
            >
              <RiBikeLine className="size-8 text-app-green" />
              <span className="text-2xl font-semibold text-app-green">
                Instacart
              </span>
            </Link>

            <h1 className="mb-2 text-2xl font-semibold text-app-green">
              Sign in to your account
            </h1>

            <p className="text-sm text-app-text-light">
              Don't have an account?
              <span className="text-orange-500 ml-1 font-semibold hover:text-orange-600 transition-colors">
                <Link href="/signup"> Create one</Link>
              </span>
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5">
            {/* Email */}
            <label className="flex flex-col gap-1 text-sm">
              Email Address
              <div className="relative">
                <RiMailLine className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-app-text-light" />

                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm transition-all focus:border-app-green focus:outline-none"
                />
              </div>
            </label>

            {/* Password */}
            <label className="flex flex-col gap-1 text-sm">
              Password
              <div className="relative">
                <RiLockLine className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-app-text-light" />

                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm transition-all focus:border-app-green focus:outline-none"
                />
              </div>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-xl bg-green-950 py-3 font-semibold text-white transition-colors hover:bg-green-900 disabled:opacity-50"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
