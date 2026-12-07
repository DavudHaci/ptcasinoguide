import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { helpLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jogo responsável",
  description:
    "O jogo deve continuar a ser entretenimento. Proibido a menores de 18. Onde obter ajuda em Portugal: Linha 1414, autoexclusão SRIJ e SNS 24.",
};

export default function ResponsibleGamblingPage() {
  return (
    <ProsePage title="Jogo responsável" current="safe">
      <p>Esta página está aberta a todos. Não precisa de confirmar a sua idade para a ler.</p>
      <p>
        O jogo é entretenimento para adultos, pago com dinheiro que pode perder. Não é uma forma de obter rendimento,
        pagar contas ou recuperar dinheiro já perdido. Tem de ter 18 anos ou mais.
      </p>
      <h2>Antes de depositar</h2>
      <ul>
        <li>Decida um limite e defina-o no site do operador antes de pagar.</li>
        <li>Defina um limite de tempo, além do limite de dinheiro.</li>
        <li>Não peça dinheiro emprestado para jogar e não tente recuperar perdas.</li>
        <li>Não jogue quando estiver perturbado, a beber ou a tentar resolver um problema financeiro.</li>
        <li>Um bónus não é dinheiro. Os requisitos de aposta podem impedir que o levante.</li>
      </ul>
      <h2>Quando parar</h2>
      <p>
        Pare se está a gastar mais do que planeou, a esconder o jogo das pessoas próximas ou a sentir-se inquieto
        quando não joga. Os operadores licenciados oferecem limites de depósito, pausas e autoexclusão nas definições
        da conta.
      </p>
      <h2>Autoexclusão</h2>
      <p>
        Pode pedir a autoexclusão no site do operador onde joga, válida só para esse site, ou na plataforma do SRIJ,
        válida para todos os sites de jogo online licenciados em Portugal. O período mínimo é de 3 meses.
      </p>
      <h2>Ajuda</h2>
      <p>
        <strong>
          Linha <a href="tel:1414">1414</a>
        </strong>{" "}
        — aconselhamento psicológico anónimo, gratuito e confidencial do ICAD, nos dias úteis das 10h às 18h. Também por
        email: <a href="mailto:1414@icad.min-saude.pt">1414@icad.min-saude.pt</a>.
      </p>
      <ul>
        {helpLinks.map((l) => (
          <li key={l.name}>
            <a href={l.href} target="_blank" rel="noopener noreferrer">
              {l.name}
            </a>{" "}
            — {l.note}.
          </li>
        ))}
      </ul>
      <p>Se estiver em perigo imediato, ligue 112.</p>
    </ProsePage>
  );
}
