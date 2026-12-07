import { Footer } from "./footer";
import { Header, type NavKey } from "./header";
import { site } from "@/lib/site";

export function SiteShell({ current, children }: { current?: NavKey; children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-gold px-4 py-2 font-bold text-gold-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Saltar para o conteúdo
      </a>
      {site.sample && (
        <p className="bg-[#3a2c0c] px-3.5 py-1.5 text-center text-[0.76rem] leading-snug text-[#f6e3a8]">
          Rascunho: adicione os links de afiliado, os valores atuais das ofertas e os dados do editor no rodapé antes
          de anunciar.
        </p>
      )}
      <p className="gold-strip px-3 py-1.5 text-center text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-gold-ink">
        18+ <span className="opacity-55">|</span> Jogo responsável <span className="opacity-55">|</span> Publicidade
      </p>
      <Header current={current} />
      <main id="main" className="wrap flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
