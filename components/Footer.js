"use client";

import Link from "next/link";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  RiBikeLine,
  RiMapPinLine,
  RiPhoneLine,
  RiMailLine,
} from "react-icons/ri";

export default function Footer() {
  return (
    <footer className="bg-app-green text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <Link
              href="/"
              className="mb-4 flex items-center gap-2"
            >
              <RiBikeLine className="size-6 text-white" />
              <span className="text-xl font-semibold">Instacart</span>
            </Link>

            <p className="mb-4 text-sm text-white/70">
              Bringing fresh, organic groceries straight from local farms to
              your doorstep. Nourish your home with Earth's finest.
            </p>

            <div className="flex gap-3">
              <Link
                href="#"
                className="flex-center size-9 rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <FaFacebookF className="size-4" />
              </Link>

              <Link
                href="#"
                className="flex-center size-9 rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <FaXTwitter className="size-4" />
              </Link>

              <Link
                href="#"
                className="flex-center size-9 rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <FaInstagram className="size-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase">
              Quick Links
            </h3>

            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/products"
                  className="text-sm text-white/70 hover:text-white"
                >
                  All Products
                </Link>
              </li>

              <li>
                <Link
                  href="/deals"
                  className="text-sm text-white/70 hover:text-white"
                >
                  Flash Deals
                </Link>
              </li>

              <li>
                <Link
                  href="/orders"
                  className="text-sm text-white/70 hover:text-white"
                >
                  Track Order
                </Link>
              </li>

              <li>
                <Link
                  href="/delivery"
                  className="text-sm text-white/70 hover:text-white"
                >
                  Delivery Partner
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase">
              Customer Service
            </h3>

            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/account"
                  className="text-sm text-white/70 hover:text-white"
                >
                  My Account
                </Link>
              </li>

              <li>
                <Link
                  href="/orders"
                  className="text-sm text-white/70 hover:text-white"
                >
                  Order History
                </Link>
              </li>

              <li>
                <Link
                  href="/addresses"
                  className="text-sm text-white/70 hover:text-white"
                >
                  Addresses
                </Link>
              </li>

              <li>
                <Link
                  href="/help"
                  className="text-sm text-white/70 hover:text-white"
                >
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase">Contact Us</h3>

            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-white/70">
                <RiMapPinLine className="mt-0.5 size-4 shrink-0 text-white" />
                <span>123 Green Valley Rd, Portland</span>
              </li>

              <li className="flex gap-3 text-sm text-white/70">
                <RiPhoneLine className="mt-0.5 size-4 shrink-0 text-white" />
                <span>+1 (111) 123-4567</span>
              </li>

              <li className="flex gap-3 text-sm text-white/70">
                <RiMailLine className="mt-0.5 size-4 shrink-0 text-white" />
                <span>hello@example.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/50">
            © 2026 Greatstack. All rights reserved.
          </p>

          <div className="flex gap-4">
            <Link
              href="/privacy-policy"
              className="text-xs text-white/50 hover:text-white/70"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-of-service"
              className="text-xs text-white/50 hover:text-white/70"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
