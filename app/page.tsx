import Link from "next/link";
import { AgeGate } from "@/components/age-gate";
import { OperatorCard } from "@/components/operator-card";
import { SiteShell } from "@/components/site-shell";
import { operators } from "@/lib/operators";
import { helpLinks, site } from "@/lib/site";

const trust = ["Licença SRIJ em cada cartão", "Entidade exploradora identificada", "Jogos licenciados", "18+"];

const method = [
  { title: "Registo do SRIJ", text: "Confirmamos a marca, a entidade exploradora, o domínio e a licença de cada atividade." },
  { title: "Jogos licenciados", text: "Mostramos apenas os jogos abrangidos pela licença. Atividades suspensas não são promovidas." },
  { title: "Ofertas", text: "Não indicamos valores de bónus que não tenhamos confirmado. Cada cartão liga à oferta no site do operador." },
  { title: "Datas e fontes", text: "A lista indica a data da última verificação e cada cartão tem ligação às fontes." },
];

const compare = [
  { title: "Jogos licenciados", text: "Confirme que a licença cobre o que quer jogar. Nem todos os operadores têm póquer ou bacará." },
  { title: "Tipo de oferta", text: "Bónus de depósito, jogadas grátis e cashback funcionam de forma diferente. Nenhum é dinheiro levantável no primeiro dia." },
  { title: "Rollover e prazo", text: "Um requisito de aposta mais baixo e um prazo mais longo são mais fáceis de cumprir do que um valor grande." },
  { title: "Depósito mínimo", text: "Consulte o depósito mínimo exigido. Defina um limite de depósito antes de começar e respeite os limites definidos." },
];

const profiles = [
  { title: "Primeira vez", text: "Consulte os requisitos de depósito e o rollover antes de aceitar uma oferta." },
  { title: "Slots", text: "Confirme que slots contam para o rollover e se as jogadas grátis se limitam a certos jogos." },
  { title: "Jogos de mesa", text: "Roleta e blackjack costumam contar menos para o rollover. Um cashback pode ser mais simples." },
  { title: "Sem bónus", text: "Pode recusar a oferta de boas-vindas. Assim não há rollover a cumprir antes de levantar." },
];

const faqs = [
  {
    q: `O ${site.name} é um casino?`,
    a: `Não. O ${site.name} é um site informativo e de afiliação. Não aceita apostas nem depósitos e não gere contas de jogador. O registo e o jogo acontecem no site de cada operador.`,
  },
  {
    q: "Os casinos online são legais em Portugal?",
    a: "Sim, quando o operador tem licença do SRIJ. Sites sem licença não lhe dão qualquer proteção. Todas as marcas desta página constam do registo do SRIJ.",
  },
  {
    q: "Como confirmo que um site tem licença?",
    a: "Procure o número da licença no rodapé do site do operador e confirme-o no registo público do SRIJ. Cada cartão desta página tem ligação ao registo.",
  },
  {
    q: "Qual é a idade mínima?",
    a: "18 anos. Os operadores licenciados verificam a sua identidade e, com ela, a sua idade.",
  },
  {
    q: "O que é o rollover?",
    a: "É o número de vezes que um bónus tem de ser apostado antes de poder levantar os ganhos. Um rollover de 30x sobre um bónus de 100 € significa 3000 € em apostas.",
  },
  {
    q: "Quanto tempo demora um levantamento?",
    a: "Depende do operador, do método de pagamento e da verificação da conta. Consulte os termos de pagamento do operador. Não medimos os tempos de levantamento.",
  },
  {
    q: "Posso ter conta em vários operadores?",
    a: "Sim, em operadores licenciados. Os limites que define num operador aplicam-se apenas a esse operador.",
  },
  {
    q: "Os bónus de boas-vindas compensam?",
    a: "Depende das condições. Um bónus não é dinheiro levantável. Leia o depósito mínimo, o rollover e o prazo antes de aceitar.",
  },
];

const eyebrow = "mb-1 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-gold";
const h2 = "mb-2 font-serif text-[1.6rem] leading-[1.12] font-semibold tracking-tight";
const lead = "mb-3 leading-relaxed text-muted";
const goldLink = "text-gold-light underline";

function Tiles({ items, numbered }: { items: { title: string; text: string }[]; numbered?: boolean }) {
  return (
    <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2 desk:grid-cols-4">
      {items.map((t, i) => (
        <li key={t.title} className="rounded-2xl border border-line bg-paper p-4">
          {numbered && (
            <span className="mb-2 block font-serif text-[1.4rem] leading-none text-gold">
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          <h3 className="mb-1.5 font-extrabold">{t.title}</h3>
          <p className="text-[0.92rem] leading-relaxed text-muted">{t.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <AgeGate>
      <SiteShell>
        <div className="pt-3.5 pb-1.5 desk:grid desk:grid-cols-[1.4fr_1fr] desk:items-end desk:gap-9 desk:pt-[34px] desk:pb-[22px]">
          <div>
            <p className="mb-2 inline-block rounded-full bg-gold px-2.5 py-0.5 text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-gold-ink">
              {site.checkedMonth}
            </p>
            <h1 className="mb-1.5 font-serif text-[1.45rem] leading-[1.08] font-semibold tracking-tight desk:text-[2.55rem]">
              Casinos online licenciados em Portugal: <span className="gold-text">ofertas e condições</span> lado a lado
            </h1>
            <p className="mt-2.5 hidden max-w-[58ch] text-muted desk:block">
              {operators.length} operadores licenciados pelo SRIJ para jogos de casino online em Portugal, com a
              entidade exploradora e o número de licença de cada marca.
            </p>
            <div className="mt-4 hidden desk:flex">
              <a href="#list" className="btn-gold px-[22px]">
                Ver os operadores
              </a>
            </div>
          </div>
          <div>
            <ul aria-label="O que mostra cada cartão" className="mb-3 hidden flex-wrap gap-2 desk:flex">
              {trust.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[0.82rem] font-semibold"
                >
                  <span className="font-extrabold text-gold">✓</span> {t}
                </li>
              ))}
            </ul>
            <p className="my-2 mb-3 border-l-[3px] border-gold pl-2.5 text-[0.8rem] leading-snug text-muted desk:m-0">
              <strong className="text-gold-light">Transparência comercial:</strong> O {site.name} pode receber uma
              comissão através de ligações de afiliado. As relações comerciais podem influenciar a seleção e a ordem de
              apresentação dos operadores. O website não explora jogos de fortuna ou azar nem aceita apostas.
            </p>
          </div>
        </div>

        <div className="mt-2 mb-3.5 hidden max-w-[72ch] desk:block">
          <h2 className={h2}>Lista de operadores licenciados</h2>
          <p className="text-muted">
            Todas as marcas têm licença de casino online do SRIJ, o regulador português. A ordem é editorial e pode ser
            influenciada por parcerias comerciais. A lista não cobre todo o mercado. Licenças verificadas no registo do
            SRIJ a {site.updated}.
          </p>
        </div>

        <ol id="list" aria-label="Operadores de casino" className="flex flex-col gap-3">
          {operators.map((op, i) => (
            <OperatorCard key={op.slug} op={op} rank={i + 1} />
          ))}
        </ol>

        <section id="guide" aria-labelledby="g-what" className="mt-11 max-w-[68ch]">
          <p className={eyebrow}>Guia de casino</p>
          <h2 id="g-what" className={h2}>
            O que é uma comparação de casinos online?
          </h2>
          <p className={lead}>
            Um casino online permite jogar slots, jogos de mesa e roleta a dinheiro real. Os operadores diferem nos
            jogos para os quais têm licença, nas condições das ofertas, nos limites e nas ferramentas de controlo que
            disponibilizam.
          </p>
          <p className={lead}>
            Esta página mostra uma lista de operadores licenciados, com a empresa por trás de cada marca, a sua licença
            e os jogos que essa licença autoriza. O {site.name} não aceita apostas nem depósitos. O
            registo e o jogo acontecem no site de cada operador.
          </p>
        </section>

        <section aria-labelledby="g-legal" className="mt-11 grid gap-[18px] desk:grid-cols-[1.3fr_1fr] desk:items-start desk:gap-8">
          <div className="max-w-[68ch]">
            <p className={eyebrow}>Regulação</p>
            <h2 id="g-legal" className={h2}>
              Casinos licenciados e porque a licença importa
            </h2>
            <p className={lead}>
              Em Portugal, o jogo online é regulado pelo SRIJ — Serviço de Regulação e Inspeção de Jogos. A licença é
              atribuída à entidade exploradora para jogos específicos, como slots, roleta ou blackjack. Confirma que a
              atividade é autorizada; não diz que o operador é a melhor escolha para si.
            </p>
            <p className={lead}>
              Sites sem licença não lhe dão proteção legal nem a possibilidade de reclamar junto do regulador. Jogue
              apenas em operadores licenciados pelo SRIJ.
            </p>
          </div>
          <div className="rounded-2xl border border-gold/35 bg-paper p-[18px]">
            <p id="steps-title" className="mb-3 text-[0.72rem] font-extrabold uppercase tracking-[0.12em] text-gold">
              Verifique uma licença em três passos
            </p>
            <ol aria-labelledby="steps-title" className="steps">
              {[
                "Procure o selo do SRIJ e o número da licença no rodapé do site do operador.",
                "Confirme que o nome da entidade exploradora e o domínio coincidem.",
                "Procure a marca no registo público do SRIJ. Cada cartão acima tem ligação ao registo.",
              ].map((s) => (
                <li key={s} className="grid grid-cols-[34px_1fr] items-start gap-2.5 border-t border-line py-2.5">
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="g-method" className="mt-11">
          <div className="max-w-[68ch]">
            <p className={eyebrow}>O nosso método</p>
            <h2 id="g-method" className={h2}>
              Como verificamos a informação
            </h2>
            <p className={lead}>
              Cada cartão tem por base fontes públicas: o registo do SRIJ e o site oficial do operador.
              Leia os critérios completos em{" "}
              <Link href="/criterios" className={goldLink}>
                Como ordenamos a lista
              </Link>
              .
            </p>
          </div>
          <Tiles items={method} numbered />
        </section>

        <section aria-labelledby="g-compare" className="mt-11">
          <p className={eyebrow}>Comparar</p>
          <h2 id="g-compare" className={h2}>
            O que comparar antes de escolher
          </h2>
          <Tiles items={compare} />
        </section>

        <section aria-labelledby="g-profile" className="mt-11">
          <div className="max-w-[68ch]">
            <p className={eyebrow}>O seu perfil</p>
            <h2 id="g-profile" className={h2}>
              Características e condições das ofertas
            </h2>
            <p className={lead}>
              Nenhuma oferta serve para todos. É legal ter conta em vários operadores licenciados. Os limites que define
              num operador aplicam-se apenas a esse operador.
            </p>
          </div>
          <Tiles items={profiles} />
        </section>

        <section aria-labelledby="g-rg" className="mt-11">
          <div className="max-w-[68ch]">
            <p className={eyebrow}>Jogue com moderação</p>
            <h2 id="g-rg" className={h2}>
              Jogo responsável
            </h2>
            <p className={lead}>
              O jogo deve ser entretenimento, nunca uma forma de ganhar dinheiro. Defina um orçamento, faça pausas e não
              tente recuperar perdas. Use os limites de depósito, as pausas e a autoexclusão na sua conta de jogador.
            </p>
          </div>
          <div className="mt-4 rounded-2xl border border-gold/40 bg-gold/7 p-[18px]">
            <h3 className="mb-1 text-[1.05rem] font-bold text-gold-light">Precisa de ajuda?</h3>
            <p className="mb-2.5 text-muted">
              Existe apoio gratuito e confidencial. Ligue para a <a href="tel:1414" className={goldLink}>Linha 1414</a>.
            </p>
            <ul className="list-disc space-y-1 pl-[1.1rem] marker:text-gold">
              {helpLinks.map((l) => (
                <li key={l.name}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={goldLink}>
                    {l.name}
                  </a>{" "}
                  — {l.note}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="g-faq" className="mt-11 grid gap-[18px] desk:grid-cols-[280px_1fr] desk:gap-8">
          <div>
            <p className={eyebrow}>Perguntas frequentes</p>
            <h2 id="g-faq" className={h2}>
              Perguntas comuns
            </h2>
            <p className={lead}>As perguntas que os novos jogadores mais fazem sobre casinos online licenciados.</p>
            <div className="rounded-2xl border border-line bg-paper p-4">
              <h3 className="mb-1.5 font-bold">Não encontrou a resposta?</h3>
              <p className="text-[0.92rem] text-muted">
                Escreva-nos através da{" "}
                <Link href="/contacto" className={goldLink}>
                  página de contacto
                </Link>{" "}
                ou consulte o SRIJ.
              </p>
            </div>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q} className="border-t border-line-strong py-3 last:border-b">
                <summary className="plain-summary grid grid-cols-[32px_1fr_18px] items-baseline gap-2 font-bold">
                  {f.q}
                </summary>
                <p className="mt-2 mb-0.5 ml-10 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </SiteShell>
    </AgeGate>
  );
}
