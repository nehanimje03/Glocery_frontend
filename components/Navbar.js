"use client";

import Link from "next/link";
import { Bike, Search, ShoppingCart, User, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-app-border bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-[22px] font-medium"
        >
          <Bike className="size-6" />
          <span>Instacart</span>
        </Link>

        <div className="flex w-full items-center justify-end gap-4 lg:gap-10">
          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 text-sm text-zinc-600 md:flex">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link
              href="/deals"
              className="text-app-orange"
            >
              Deals
            </Link>
          </div>

          {/* Search */}
          <form className="hidden max-w-sm flex-1 text-xs sm:flex sm:text-sm">
            <div className="relative w-full">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />

              <input
                type="text"
                placeholder="Search for groceries..."
                className="w-full rounded-full bg-orange-50 p-2 pl-8 ring ring-app-orange/15 focus:ring-app-orange/30"
              />
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="relative rounded-xl p-2">
              <ShoppingCart className="size-5 text-zinc-900" />
            </button>

            <div className="relative">
              <div className="flex-center gap-2 text-white">
                <Link
                  href="/login"
                  className="hidden items-center gap-2 rounded-full bg-green-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-900 md:flex"
                >
                  <User size={16} />
                  Sign In
                </Link>

                <Menu className="md:hidden" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
