import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacte o editor do ${site.name}. Não resolvemos problemas de contas, bónus ou levantamentos de casinos. Esses pedidos são do operador.`,
};

export default function ContactPage() {
  return (
    <ProsePage title="Contacto" current="contact">
      <p>Para questões sobre este site, escreva ao editor:</p>
      <p>
        <a
          className="btn-gold inline-flex px-[18px]"
          href={`mailto:${site.email}?subject=${encodeURIComponent(`Contacto ${site.name}`)}`}
        >
          {site.email}
        </a>
      </p>
      <p>
        Não podemos desbloquear uma conta de casino, libertar um levantamento, alterar um bónus nem autoexcluí-lo de um
        operador. Esses pedidos são feitos ao operador. Se o jogo o está a prejudicar, use os serviços indicados na
        página de <Link href="/jogo-responsavel">jogo responsável</Link> em vez de esperar pela nossa resposta.
      </p>
      <address className="mb-4 not-italic leading-relaxed text-[#e2d8c3]">
        Editor: {site.entity}
        {site.address && (
          <>
            <br />
            {site.address}
          </>
        )}
      </address>
    </ProsePage>
  );
}
