"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

function isAllowed() {
  try {
    return (
      localStorage.getItem(site.ageStorageKey) === "1" ||
      new URLSearchParams(location.search).get("preview") === "1"
    );
  } catch {
    return false;
  }
}

export function AgeGate({ children }: { children: React.ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const yesRef = useRef<HTMLButtonElement>(null);
  const releaseRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isAllowed()) {
      root.dataset.age = "ok";
      return;
    }
    const page = pageRef.current;
    root.dataset.gate = "open";
    page?.setAttribute("inert", "");
    yesRef.current?.focus();

    const release = () => {
      delete root.dataset.gate;
      page?.removeAttribute("inert");
    };
    releaseRef.current = release;
    return release;
  }, []);

  function confirm() {
    try {
      localStorage.setItem(site.ageStorageKey, "1");
    } catch {}
    document.documentElement.dataset.age = "ok";
    releaseRef.current?.();
    const heading = pageRef.current?.querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  return (
    <>
      <div ref={pageRef} className="flex min-h-full flex-col">
        {children}
      </div>
      <noscript>
        <style>{".gate{display:none!important}"}</style>
      </noscript>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        className="gate fixed inset-0 z-50 items-center justify-center bg-black/80 p-5"
      >
        <div className="w-full max-w-[420px] rounded-[18px] border border-gold/50 bg-paper px-[22px] pt-[26px] pb-5 shadow-[0_24px_60px_rgb(0_0_0/0.6)]">
          <p className="inline-block rounded-lg border-[1.5px] border-gold px-2 py-0.5 text-xs font-extrabold text-gold">
            18+
          </p>
          <p id="gate-title" className="mt-3 mb-2 font-serif text-[clamp(1.7rem,6vw,2.15rem)] leading-[1.05] tracking-tight">
            Tem 18 anos ou mais?
          </p>
          <p className="mb-3.5 text-muted">
            Esta página compara sites de casino a dinheiro real. Tem de ser maior de idade para continuar. O jogo é
            entretenimento e pode criar dependência.
          </p>
          <button ref={yesRef} type="button" onClick={confirm} className="btn-gold mt-2 w-full">
            Tenho 18 anos ou mais
          </button>
          <a
            href="https://www.sns24.gov.pt/pt/tema/dependencias/perturbacao-de-jogo/"
            className="mt-2 flex min-h-12 items-center justify-center rounded-xl border-[1.5px] border-line-strong font-bold hover:border-gold"
          >
            Sair
          </a>
          <p className="mt-3.5 text-[0.92rem]">
            <Link href="/jogo-responsavel" className="text-gold-light underline">
              Preciso de ajuda com o jogo
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
