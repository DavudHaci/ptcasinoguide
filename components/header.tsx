"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./logo-mark";
import { site } from "@/lib/site";

export type NavKey = "operators" | "guide" | "safe" | "about" | "contact";

const nav: { key: NavKey; href: string; label: string }[] = [
  { key: "operators", href: "/#list", label: "Operadores" },
  { key: "guide", href: "/#guide", label: "Guia" },
  { key: "safe", href: "/jogo-responsavel", label: "Jogo responsável" },
  { key: "about", href: "/sobre", label: "Sobre nós" },
  { key: "contact", href: "/contacto", label: "Contacto" },
];

export function Header({ current }: { current?: NavKey }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-[rgb(8_7_6/0.92)] backdrop-blur-md">
      <div className="wrap relative flex min-h-13 items-center justify-between gap-3">
        <Link
          href="/"
          aria-label={`${site.name}, página inicial`}
          className="flex items-center gap-2 font-serif text-xl font-semibold tracking-tight"
        >
          <LogoMark />
          {site.name}
        </Link>

        <div className="flex items-center gap-2.5">
          <nav
            id="site-nav"
            aria-label="Principal"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[calc(100%+1px)] flex-col rounded-b-2xl border border-line-strong bg-paper p-1.5 shadow-[0_18px_30px_rgb(0_0_0/0.5)] desk:static desk:flex desk:flex-row desk:gap-1 desk:border-0 desk:bg-transparent desk:p-0 desk:shadow-none`}
          >
            {nav.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={current === item.key ? "page" : undefined}
                className="rounded-lg px-3 py-3 text-base font-semibold hover:bg-paper-2 hover:text-gold-light aria-[current=page]:bg-paper-2 aria-[current=page]:text-gold desk:px-2.5 desk:py-1.5 desk:text-[0.92rem]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/jogo-responsavel"
            className="rounded-lg border-[1.5px] border-gold px-2 py-0.5 text-xs font-extrabold tracking-wide text-gold"
          >
            18+
          </Link>

          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-[10px] border border-line-strong bg-paper px-3 text-[0.9rem] font-bold desk:hidden"
          >
            <span aria-hidden="true" className="flex w-4 flex-col gap-[3px]">
              <span className="h-0.5 rounded bg-current" />
              <span className="h-0.5 rounded bg-current" />
              <span className="h-0.5 rounded bg-current" />
            </span>
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
