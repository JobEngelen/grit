"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  PiArrowUpRightLight,
  PiEnvelopeSimpleLight,
  PiHouseLight,
  PiListLight,
  PiMapPinLight,
  PiPaperPlaneTiltLight,
  PiPhoneLight,
  PiUserLight,
  PiWallLight,
  PiXLight,
} from "react-icons/pi";
import { useEnquiry } from "./EnquiryContext";
import { TransitionLink } from "./PageTransition";
import { site } from "../site";

const navItems = [
  { href: "/", label: "Home", icon: PiHouseLight },
  { href: "/about", label: "About", icon: PiUserLight },
  { href: "/specialities", label: "Specialities", icon: PiWallLight },
];

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <TransitionLink
      href="/"
      onClick={onClick}
      aria-label={`${site.name}, home`}
      className="inline-flex flex-col items-center text-brand"
    >
      <Image
        src="/images/engelen-emblem.webp"
        alt=""
        width={278}
        height={362}
        sizes="48px"
        loading="eager"
        className="h-[60px] w-auto"
      />
      <span className="mt-1.5 text-[1.0625rem] leading-none tracking-[0.2em] indent-[0.2em]">
        ENGELEN
      </span>
      <span className="mt-1 text-[0.5625rem] leading-none tracking-[0.1em] whitespace-nowrap">
        STONEMASONRY &amp; AQUASCAPES
      </span>
    </TransitionLink>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { setOpen: setEnquiryOpen } = useEnquiry();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="flex h-(--header-height) items-center justify-between px-5 md:px-10">
        <Logo />

        <nav aria-label="Main" className="label hidden gap-5 text-ink-muted md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 hover:text-ink ${
                  active ? "text-ink underline underline-offset-4" : ""
                }`}
              >
                <Icon className="size-3.5" aria-hidden />
                <span>{item.label}</span>
              </TransitionLink>
            );
          })}
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            className="label inline-flex cursor-pointer items-center gap-1.5 hover:text-ink"
          >
            <span>Enquire</span>
            <PiArrowUpRightLight className="size-3.5" aria-hidden />
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Open menu"
          className="inline-flex size-10 cursor-pointer items-center justify-center border border-rule text-ink md:hidden"
        >
          <PiListLight className="size-5" aria-hidden />
        </button>
      </header>

      <div
        aria-hidden
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-[60] bg-ink/20 transition-opacity duration-300 md:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        inert={!menuOpen}
        className={`paper-sheet fixed top-0 right-0 z-[60] flex h-dvh w-[min(320px,85vw)] flex-col justify-between border-l border-rule px-6 pt-5 pb-8 shadow-[-12px_0_30px_rgba(43,33,24,0.12)] transition-transform duration-300 ease-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-start justify-between">
            <Logo onClick={() => setMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex size-10 cursor-pointer items-center justify-center border border-rule text-ink"
            >
              <PiXLight className="size-5" aria-hidden />
            </button>
          </div>

          <nav className="mt-8">
            <ul className="text-2xl">
              {navItems.map((item, i) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <li
                    key={item.href}
                    className={`border-b border-rule ${i === 0 ? "border-t" : ""}`}
                  >
                    <TransitionLink
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center justify-between py-3"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="size-5 text-ink-muted" aria-hidden />
                        <span className={active ? "italic" : ""}>{item.label}</span>
                      </span>
                      {active && <span className="label text-ink-muted">Current</span>}
                    </TransitionLink>
                  </li>
                );
              })}
              <li className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setEnquiryOpen(true);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between py-3 text-left"
                >
                  <span className="inline-flex items-center gap-3">
                    <PiPaperPlaneTiltLight className="size-5 text-ink-muted" aria-hidden />
                    <span>Enquire</span>
                  </span>
                  <PiArrowUpRightLight className="size-4 text-ink-muted" aria-hidden />
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <dl className="label grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-ink-muted">
          <dt className="inline-flex items-center gap-1.5">
            <PiPhoneLight className="size-3.5" aria-hidden />
            <span>Phone</span>
          </dt>
          <dd className="normal-case">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-ink">
              {site.phone}
            </a>
          </dd>
          {site.email && (
            <>
              <dt className="inline-flex items-center gap-1.5">
                <PiEnvelopeSimpleLight className="size-3.5" aria-hidden />
                <span>Email</span>
              </dt>
              <dd className="normal-case">
                <a href={`mailto:${site.email}`} className="hover:text-ink">
                  {site.email}
                </a>
              </dd>
            </>
          )}
          <dt className="inline-flex items-center gap-1.5">
            <PiMapPinLight className="size-3.5" aria-hidden />
            <span>Area</span>
          </dt>
          <dd className="normal-case">{site.area}</dd>
        </dl>
      </aside>
    </>
  );
}
