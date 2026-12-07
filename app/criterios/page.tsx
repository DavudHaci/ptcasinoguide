import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Como ordenamos a lista",
  description: `Como o ${site.name} ordena os casinos online licenciados pelo SRIJ: licenças verificáveis, condições visíveis e ofertas fáceis de entender. A ordem é uma opinião, não uma probabilidade.`,
};

export default function CriteriaPage() {
  return (
    <ProsePage title="Como ordenamos a lista">
      <p>
        A ordem da lista é a nossa opinião editorial. Não é uma probabilidade de ganhar, uma taxa de retorno nem uma
        promessa de lucro. Os jogos de casino têm vantagem da casa. Pode perder o seu depósito.
      </p>
      <h2>O que cada cartão tem de mostrar</h2>
      <ul>
        <li>
          <strong>Uma licença verificável.</strong> Cada cartão indica a entidade exploradora e liga ao registo público
          do SRIJ. Operadores sem licença para a atividade não são incluídos.
        </li>
        <li>
          <strong>Só jogos licenciados.</strong> As etiquetas de jogos mostram o que a licença cobre. Atividades
          suspensas não são promovidas.
        </li>
        <li>
          <strong>As condições essenciais da oferta.</strong> O depósito mínimo, o rollover e o prazo ficam visíveis no
          cartão. A lista completa vem das regras oficiais do operador.
        </li>
      </ul>
      <h2>O que faz um operador subir</h2>
      <ul>
        <li>
          <strong>Rollover mais leve.</strong> Um requisito de aposta mais baixo e um prazo mais longo valem mais do que
          um bónus maior.
        </li>
        <li>
          <strong>Depósito mínimo mais baixo.</strong> Um primeiro pagamento menor é mais fácil para um novo jogador.
        </li>
        <li>
          <strong>Um produto mais simples.</strong> Preferimos ofertas que um jogador novo consiga entender.
        </li>
      </ul>
      <h2>O que a ordem não é</h2>
      <p>
        Um bónus maior não fica automaticamente em primeiro lugar. As parcerias comerciais podem influenciar os
        operadores incluídos e a sua ordem. Um pagamento de um operador não nos permite inventar uma licença, um bónus
        ou uma condição. Se a oferta no cartão for diferente da do site do operador, vale a do operador, e o cartão deve
        ser corrigido.
      </p>
      <h2>Manter a página honesta</h2>
      <p>
        Atualizamos o cartão quando um bónus ou uma licença muda. Um bónus desatualizado é uma alegação enganosa. As
        condições significativas — pelo menos o rollover e o depósito mínimo — ficam no cartão, junto ao título,
        também no telemóvel.
      </p>
    </ProsePage>
  );
}
