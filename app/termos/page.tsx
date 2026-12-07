import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termos",
  description: `Termos de utilização do ${site.name}. Não somos um casino. Valem as ofertas publicadas nos sites dos operadores. 18+.`,
};

export default function TermsPage() {
  return (
    <ProsePage title="Termos">
      <p>
        Estes termos regem a utilização deste site. Não são os termos de nenhum casino. Quando abre o site de um
        operador, aplicam-se os termos, as regras de bónus e a política de privacidade desse operador.
      </p>
      <h2>O que é este site</h2>
      <p>
        Uma comparação publicada para adultos com 18 anos ou mais. Não oferecemos jogo, não processamos depósitos e não
        pagamos prémios. Nada aqui é aconselhamento jurídico, financeiro ou de jogo, nem uma promessa de ganhos.
      </p>
      <h2>Ofertas</h2>
      <p>
        Bónus, requisitos de aposta e depósitos mínimos mudam. Vale o que estiver publicado no site do operador no
        momento em que aceita a oferta.
      </p>
      {site.sample && (
        <p>
          Enquanto os valores atuais das ofertas não forem adicionados, a lista descreve apenas operadores licenciados.
          Confirme cada oferta no site do operador antes de depositar.
        </p>
      )}
      <h2>Links</h2>
      <p>
        Os botões para sites externos são links de afiliado, salvo indicação em contrário. Podemos receber uma comissão.
        Não controlamos o site do operador, a sua disponibilidade, os seus jogos nem os seus pagamentos.
      </p>
      <h2>Responsabilidade</h2>
      <p>
        O site é fornecido tal como publicado. Na medida permitida por lei, o editor não é responsável por perdas
        resultantes do jogo, da confiança num cartão desatualizado ou da utilização de um site de terceiros. Mantêm-se
        os direitos que a lei portuguesa não permite excluir.
      </p>
      <h2>Utilização aceitável</h2>
      <p>
        Não copie este site para se fazer passar por um operador ou para esconder quem anuncia. Não use o site se tiver
        menos de 18 anos.
      </p>
    </ProsePage>
  );
}
