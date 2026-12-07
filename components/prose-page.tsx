import Link from "next/link";
import type { NavKey } from "./header";
import { SiteShell } from "./site-shell";

export function ProsePage({
  title,
  current,
  children,
}: {
  title: string;
  current?: NavKey;
  children: React.ReactNode;
}) {
  return (
    <SiteShell current={current}>
      <article className="prose-page max-w-[68ch] pt-6 pb-2">
        <h1 className="mb-3 font-serif text-[2rem] leading-tight font-semibold tracking-tight">{title}</h1>
        {children}
        <p>
          <Link href="/">Voltar à lista de operadores</Link>
        </p>
      </article>
    </SiteShell>
  );
}
