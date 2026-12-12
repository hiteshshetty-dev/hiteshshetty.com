"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import LogoMarkInverted from "@/components/layout/LogoMarkInverted";
import SoundToggle from "@/components/layout/SoundToggle";
import profileData from "@/data/profile.json";
import { playSound } from "@/lib/sound";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blogs" },
] as const;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const mobileMenuId = useId();

  // Close the mobile menu with Esc and return focus to the menu button.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      document.getElementById(`${mobileMenuId}-button`)?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen, mobileMenuId]);
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      data-testid="header"
      className="on-dark sticky top-0 z-50 bg-brand-navy/95 backdrop-blur-sm border-b border-brand-steel/20"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className="flex items-center"
              data-testid="header-logo-link"
              aria-label="Hitesh Shetty — Home"
            >
              <LogoMarkInverted className="w-10 h-10 shrink-0" />
            </Link>

            <div className="hidden md:flex items-center space-x-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-testid={`header-nav-link-${link.label.toLowerCase()}`}
                  className={`font-medium transition-colors duration-200 ${
                    isActive(link.href)
                      ? "text-brand-amber border-b-2 border-brand-amber"
                      : "text-brand-beige hover:text-brand-amber"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <SoundToggle />

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-6 py-2 bg-brand-amber text-brand-charcoal font-medium rounded-lg hover:bg-brand-amber/90 transition-colors"
              data-testid="header-lets-talk-link"
              data-umami-event="Let's Talk"
            >
              <FaLinkedin size={20} aria-hidden className="shrink-0" />
              Let's Talk
            </a>

            <button
              type="button"
              onClick={() => {
                playSound("click");
                setIsMenuOpen(!isMenuOpen);
              }}
              className="md:hidden text-brand-beige p-2 rounded-lg hover:bg-brand-steel/20 transition-colors"
              aria-label="Toggle menu"
              id={`${mobileMenuId}-button`}
              aria-expanded={isMenuOpen}
              aria-controls={isMenuOpen ? mobileMenuId : undefined}
            >
              {isMenuOpen ? (
                <HiX size={24} aria-hidden />
              ) : (
                <HiMenu size={24} aria-hidden />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div
            id={mobileMenuId}
            className="md:hidden py-4 border-t border-brand-steel/20"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  data-testid={`header-mobile-nav-link-${link.label.toLowerCase()}`}
                  className={`font-medium transition-colors duration-200 px-2 py-1 ${
                    isActive(link.href)
                      ? "text-brand-amber border-l-2 border-brand-amber pl-3"
                      : "text-brand-beige hover:text-brand-amber"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 px-6 py-2 bg-brand-amber text-brand-charcoal font-medium rounded-lg hover:bg-brand-amber/90 transition-colors mt-2"
                data-testid="header-mobile-lets-talk-link"
                data-umami-event="Let's Talk"
              >
                <FaLinkedin size={20} aria-hidden className="shrink-0" />
                Let's Talk
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
