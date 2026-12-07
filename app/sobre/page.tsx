import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre nós",
  description: `O ${site.name} é um site independente de comparação. Não somos um casino. Podemos receber uma comissão quando visita um operador.`,
};

export default function AboutPage() {
  return (
    <ProsePage title={`Sobre o ${site.name}`} current="about">
      {site.sample && (
        <>
          <p>
            <strong>Conclua estes passos antes de anunciar.</strong>
          </p>
          <ul>
            <li>
              Em <code>lib/operators.ts</code>, substitua cada <code>visitUrl</code> pelo seu link de afiliado e
              adicione a oferta de boas-vindas atual a partir das regras oficiais de cada operador.
            </li>
            <li>Volte a verificar cada licença no registo do SRIJ antes de cada campanha.</li>
            <li>
              Indique a entidade legal e a morada da sede em <code>lib/site.ts</code> e confirme que{" "}
              {site.email} recebe correio.
            </li>
            <li>
              Defina <code>sample: false</code> em <code>lib/site.ts</code> só depois de estes dados serem verdadeiros.
            </li>
            <li>
              Anuncie apenas em Portugal, com a certificação de jogo da Google válida para Portugal, e no mesmo idioma
              desta página.
            </li>
          </ul>
        </>
      )}
      <p>
        O {site.name} publica uma lista curta de operadores de casino online licenciados pelo SRIJ, para adultos. Não
        somos um casino, uma casa de apostas nem uma empresa de pagamentos. Não abrimos contas de jogador, não aceitamos
        apostas e não guardamos saldos.
      </p>
      <p>
        Se usar um link da lista, podemos receber uma comissão do operador. A comissão pode influenciar os operadores
        incluídos e a ordem da lista. Não deve alterar a oferta que o operador lhe apresenta. É o operador que decide a
        elegibilidade, e os termos em vigor no site do operador são os que contam.
      </p>
      <p>
        A ordem da lista é a nossa opinião editorial. Não é uma probabilidade nem uma previsão de ganhos. Leia{" "}
        <Link href="/criterios">como ordenamos a lista</Link> antes de confiar nela.
      </p>
      <p>
        A publicidade ao jogo é regulada. Se tem menos de 18 anos, saia deste site.
      </p>
      <p>
        Questões sobre depósitos, bónus ou levantamentos têm de ser colocadas ao operador. Explicamos como nos contactar
        na página de <Link href="/contacto">contacto</Link> e onde obter ajuda na página de{" "}
        <Link href="/jogo-responsavel">jogo responsável</Link>.
      </p>
    </ProsePage>
  );
}
