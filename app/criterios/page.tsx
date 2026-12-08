import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { srijRegisterUrl } from "@/lib/operators";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Como ordenamos a lista",
  description: `Como o ${site.name} escolhe e ordena os casinos online licenciados pelo SRIJ. A ordem é editorial, pode refletir acordos comerciais e não é uma probabilidade de ganhar.`,
};

export default function CriteriaPage() {
  return (
    <ProsePage title="Como ordenamos a lista">
      <p>
        A ordem da lista é a nossa opinião editorial. Não é uma probabilidade de ganhar, uma taxa de retorno nem uma
        promessa de lucro. Os jogos de casino têm vantagem da casa. Pode perder o seu depósito.
      </p>
      <h2>Quem pode entrar na lista</h2>
      <ul>
        <li>
          <strong>Licença de casino ativa do SRIJ.</strong> Só incluímos marcas que constam do{" "}
          <a href={srijRegisterUrl} target="_blank" rel="noopener noreferrer">
            registo de entidades licenciadas do SRIJ
          </a>{" "}
          com uma licença de jogos de fortuna ou azar.
        </li>
        <li>
          <strong>Atividade não suspensa.</strong> Marcas cuja exploração está suspensa no registo não são incluídas.
        </li>
      </ul>
      <h2>O que cada cartão mostra</h2>
      <ul>
        <li>A marca, o domínio e a entidade exploradora, tal como constam do registo do SRIJ.</li>
        <li>O número da licença de casino, com ligação ao registo.</li>
        <li>Os jogos que a licença autoriza, como slots, roleta, blackjack, bacará ou póquer.</li>
        <li>
          Uma ligação para a oferta de boas-vindas no site do operador. Não indicamos valores de bónus que não
          tenhamos confirmado nas regras oficiais do operador.
        </li>
      </ul>
      <h2>Como a ordem é definida</h2>
      <p>
        A ordem é escolhida pela equipa editorial e pode refletir acordos comerciais com os operadores. Não se baseia
        em valores de bónus, que não comparamos. A posição de uma marca não significa que seja melhor para si.
      </p>
      <p>
        Um pagamento de um operador não nos permite inventar uma licença, um bónus ou uma condição. Se a informação de
        um cartão for diferente da do site do operador ou do registo do SRIJ, valem essas fontes, e o cartão é
        corrigido.
      </p>
      <h2>Atualizações</h2>
      <p>
        Verificamos as licenças no registo do SRIJ e atualizamos a data da verificação na página inicial. Última
        verificação: {site.updated}.
      </p>
    </ProsePage>
  );
}
