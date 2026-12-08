import Link from "next/link";
import { LogoMark } from "./logo-mark";
import { helpLinks, site } from "@/lib/site";

const siteLinks = [
  { href: "/sobre", label: `Sobre o ${site.name}` },
  { href: "/criterios", label: "Como ordenamos a lista" },
  { href: "/contacto", label: "Contacto" },
  { href: "/termos", label: "Termos" },
  { href: "/privacidade", label: "Privacidade" },
] as const;

const titleClass = "mb-2 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-gold";
const linkClass = "text-ink hover:text-gold-light";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-gold/35 bg-night pt-8 pb-9 text-[0.88rem] text-muted">
      <div className="wrap">
        <div className="grid gap-6 desk:grid-cols-[1.4fr_1fr_1fr] desk:gap-8">
          <div>
            <Link href="/" aria-label={`${site.name}, página inicial`} className="flex items-center gap-2 font-serif text-xl font-semibold text-ink">
              <LogoMark />
              {site.name}
            </Link>
            <p className="mt-3 max-w-[70ch]">
              Site informativo e de afiliação sobre operadores de casino online licenciados. O {site.name} não é um
              operador de jogo.
            </p>
            <address className="mt-2 not-italic leading-relaxed">
              Editor: {site.entity}
              <br />
              {site.address && (
                <>
                  {site.address}
                  <br />
                </>
              )}
              <a className={linkClass} href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </address>
          </div>

          <div>
            <p className={titleClass}>Site</p>
            <ul className="space-y-1.5">
              {siteLinks.map((l) => (
                <li key={l.href}>
                  <Link className={linkClass} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={titleClass}>Precisa de ajuda?</p>
            <ul className="space-y-1.5">
              <li>
                <Link className={linkClass} href="/jogo-responsavel">
                  Jogo responsável
                </Link>
              </li>
              {helpLinks.map((l) => (
                <li key={l.name}>
                  <a className={linkClass} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 space-y-2 border-t border-line pt-4 text-[0.8rem] text-soft">
          <p className="font-bold text-gold-light">Proibido a menores de 18 anos. Jogue com responsabilidade.</p>
          <p className="max-w-[70ch]">
            <strong className="text-muted">Transparência comercial:</strong> O {site.name} pode receber uma comissão
            através de ligações de afiliado. As relações comerciais podem influenciar a seleção e a ordem de
            apresentação dos operadores. O website não explora jogos de fortuna ou azar nem aceita apostas.
          </p>
          <p className="max-w-[70ch]">
            Os links comerciais levam apenas a operadores licenciados pelo SRIJ para as atividades promovidas.
          </p>
          <p>
            © 2026 {site.name} · Atualizado a {site.updated}
          </p>
        </div>
      </div>
    </footer>
  );
}
