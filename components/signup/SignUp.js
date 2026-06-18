import Link from "next/link";
import { Bike, User, Mail, Lock } from "lucide-react";

export default function SignUp() {
  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-app-green relative items-center justify-center">
        <img
          src="/grocery-assets/hero_bg.jpeg"
          alt=""
          className="absolute inset-0 object-cover h-full bg-center opacity-10"
        />

        <div className="relative text-center px-12">
          <h2 className="text-4xl font-semibold text-white mb-4">
            Welcome back to Instacart
          </h2>
          <p className="text-white/60 font-serif text-xl max-w-sm mx-auto">
            Fresh groceries and organic produce, delivered to your doorstep.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex-center px-4 py-12 bg-app-cream">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 mb-6"
            >
              <Bike className="size-8 text-app-green" />

              <span className="text-2xl font-semibold text-app-green">
                Instacart
              </span>
            </Link>

            <h1 className="text-2xl font-semibold text-app-green mb-2">
              Sign up for an account
            </h1>

            <p className="text-sm text-app-text-light ">
              Already have an account?
              <span className="text-orange-500 ml-1 font-semibold hover:text-orange-600 transition-colors">
                <Link href="/login">Sign in</Link>
              </span>
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5">
            {/* Name */}
            <label className="text-sm flex flex-col gap-1">
              Name
              <div className="relative">
                <User className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-app-text-light" />

                <input
                  type="text"
                  placeholder="Your name"
                  required
                  className="w-full pl-11 pr-4 py-3 text-sm bg-white rounded-xl border not-focus:border-app-border transition-all"
                />
              </div>
            </label>

            {/* Email */}
            <label className="text-sm flex flex-col gap-1">
              Email Address
              <div className="relative">
                <Mail className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-app-text-light" />

                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="w-full pl-11 pr-4 py-3 text-sm bg-white rounded-xl border not-focus:border-app-border transition-all"
                />
              </div>
            </label>

            {/* Password */}
            <label className="text-sm flex flex-col gap-1">
              Password
              <div className="relative">
                <Lock className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-app-text-light" />

                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  className="w-full pl-11 pr-4 py-3 text-sm bg-white rounded-xl border not-focus:border-app-border transition-all"
                />
              </div>
            </label>

            {/* Button */}
            <button
              type="submit"
              className="flex-center w-full py-3 bg-green-950 text-white font-semibold rounded-xl hover:bg-green-900 transition-colors disabled:opacity-50"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
