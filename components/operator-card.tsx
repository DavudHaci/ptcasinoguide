import type { Operator } from "@/lib/operators";

export function OperatorCard({ op, rank }: { op: Operator; rank: number }) {
  const first = rank === 1;

  return (
    <li
      className={`flex flex-col gap-2.5 rounded-2xl border bg-linear-to-b from-[#19160f] to-paper p-3.5 desk:grid desk:grid-cols-[minmax(260px,1fr)_minmax(320px,1.35fr)_200px] desk:grid-rows-[auto_1fr] desk:items-start desk:gap-x-[22px] desk:gap-y-2.5 desk:p-[18px] desk:[grid-template-areas:'head_offer_actions'_'meta_offer_actions'] ${
        first
          ? "border-gold shadow-[0_0_0_1px_rgb(212_175_55/0.35),0_12px_32px_rgb(212_175_55/0.12)]"
          : "border-line-strong hover:border-gold-deep"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3 desk:[grid-area:head]">
        <span
          aria-hidden="true"
          style={{ backgroundColor: op.color }}
          className="grid h-[52px] w-[92px] shrink-0 place-items-center rounded-xl border border-gold/45 px-2 py-1 text-center font-serif text-[0.86rem] leading-[1.05] font-semibold text-white"
        >
          {op.name}
        </span>
        <div className="min-w-0">
          <p className="mb-0.5 text-[0.66rem] font-extrabold uppercase tracking-[0.1em] text-gold">
            {String(rank).padStart(2, "0")} · {op.kicker}
          </p>
          <h3 className="font-serif text-[1.3rem] leading-[1.1] font-semibold tracking-tight">
            {op.name}
            <span className="mt-0.5 block font-sans text-[0.76rem] font-medium tracking-normal text-soft">
              {op.domain}
            </span>
          </h3>
          <p className="mt-1 text-[0.68rem] leading-snug uppercase tracking-[0.04em] text-soft sm:text-[0.72rem]">
            {op.company}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 desk:[grid-area:meta]">
        <ul className="hidden flex-wrap gap-1.5 sm:flex">
          {op.products.map((p) => (
            <li
              key={p}
              className="rounded-full border border-line-strong bg-paper-2 px-2.5 py-0.5 text-[0.76rem] font-bold text-muted"
            >
              {p}
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-1.5">
          {op.licences.map((l) => (
            <li key={l.label}>
              <a
                href={l.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${l.label} de ${op.name} no registo do SRIJ, abre num novo separador`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-gold/8 px-2.5 py-1 text-[0.75rem] font-bold text-gold-light hover:border-gold"
              >
                <span aria-hidden="true" className="size-[7px] rounded-full bg-gold" />
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="overflow-hidden rounded-xl border border-line-strong bg-paper-2 desk:[grid-area:offer]">
        <div className="px-3 pt-2.5 pb-2">
          <p className="text-[1.12rem] leading-tight font-extrabold tracking-tight text-[#fff6df]">{op.offer.title}</p>
          <p className="mt-1 hidden text-[0.82rem] text-muted sm:block">{op.offer.kind}</p>
          <p className="mt-1.5 text-[0.8rem] leading-snug text-muted">{op.offer.keyTerms}</p>
        </div>
        <details className="conds border-t border-line-strong">
          <summary className="plain-summary px-3 py-2 text-[0.8rem] font-bold text-gold-light">Informações gerais sobre a oferta</summary>
          <ul className="list-disc space-y-1.5 pr-3.5 pb-1 pl-7 text-[0.85rem] leading-relaxed text-muted marker:text-gold">
            {op.offer.conditions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <a
            href={op.offer.rulesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-3 mt-0.5 mb-2.5 inline-block text-[0.8rem] text-gold-light underline"
          >
            Oferta atual em {op.domain} ↗
          </a>
        </details>
      </div>

      <div className="flex flex-col gap-1.5 desk:self-center desk:[grid-area:actions]">
        <a
          href={op.visitUrl}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          aria-label={`Visitar o site ${op.name}, abre num novo separador. Link publicitário.`}
          className="btn-gold w-full"
        >
          Visitar {op.name} ↗
        </a>
        <a
          href={op.licences[0]?.registerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-[42px] items-center justify-center rounded-xl border border-line-strong text-[0.88rem] font-bold hover:border-gold hover:text-gold-light desk:flex"
        >
          Verificar licença ↗
        </a>
        <p className="text-center text-[0.7rem] text-soft">18+ · Link publicitário · Termos no site do operador</p>
      </div>
    </li>
  );
}
