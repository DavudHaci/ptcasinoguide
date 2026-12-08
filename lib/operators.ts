export type Licence = {
  label: string;
  registerUrl: string;
};

export type Operator = {
  slug: string;
  name: string;
  domain: string;
  company: string;
  color: string;
  kicker: string;
  products: string[];
  licences: Licence[];
  offer: {
    title: string;
    kind: string;
    keyTerms: string;
    conditions: string[];
    rulesUrl: string;
  };
  visitUrl: string;
};

export const srijRegisterUrl = "https://www.srij.turismodeportugal.pt/pt/jogo-online/entidades-licenciadas/";

// Brand, company, licence number, and games come from the SRIJ register (checked 7 December 2026).
// Bonus amounts are deliberately not stated until they are copied from each operator's current offer rules.
// Replace visitUrl with your affiliate tracking link for each brand.
function operator(o: {
  slug: string;
  name: string;
  domain: string;
  company: string;
  color: string;
  kicker: string;
  products: string[];
  licence: string;
}): Operator {
  const site = `https://${o.domain}/`;
  return {
    slug: o.slug,
    name: o.name,
    domain: o.domain,
    company: o.company,
    color: o.color,
    kicker: o.kicker,
    products: o.products,
    licences: [{ label: `Licença SRIJ n.º ${o.licence} · Casino`, registerUrl: srijRegisterUrl }],
    offer: {
      title: "Oferta de boas-vindas para novos jogadores",
      kind: "O valor, os requisitos de aposta e o prazo são definidos pelo operador e mudam com frequência.",
      keyTerms: `Confirme o depósito mínimo, o rollover e o prazo em ${o.domain} antes de depositar · 18+`,
      conditions: [
        "Para novos jogadores com 18 ou mais anos, em Portugal.",
        "O operador verifica a sua identidade antes de qualquer levantamento.",
        "O bónus não é dinheiro: tem de cumprir os requisitos de aposta antes de o poder levantar.",
        "Valem o valor e as condições publicados no site do operador.",
      ],
      rulesUrl: site,
    },
    visitUrl: site,
  };
}

export const operators: Operator[] = [
  operator({
    slug: "betano",
    name: "Betano",
    domain: "betano.pt",
    company: "Kaizen Gaming International Limited",
    color: "#e8590c",
    kicker: "Casino e apostas desportivas",
    products: ["Slots", "Roleta", "Blackjack", "Crash"],
    licence: "017",
  }),
  operator({
    slug: "solverde",
    name: "Solverde",
    domain: "solverde.pt",
    company: "Solverde - Sociedade de Investimentos Turísticos da Costa Verde, S.A.",
    color: "#0f5132",
    kicker: "Grupo de casinos português",
    products: ["Slots", "Roleta", "Blackjack", "Banca francesa"],
    licence: "010",
  }),
  operator({
    slug: "casino-portugal",
    name: "Casino Portugal",
    domain: "casinoportugal.pt",
    company: "SFP Online S.A.",
    color: "#7a1f2b",
    kicker: "Roleta, blackjack e bacará",
    products: ["Slots", "Roleta", "Blackjack", "Bacará"],
    licence: "009",
  }),
  operator({
    slug: "betclic",
    name: "Betclic",
    domain: "betclic.pt",
    company: "BEM Operations Limited",
    color: "#b3121f",
    kicker: "Casino e apostas desportivas",
    products: ["Slots", "Roleta", "Blackjack", "Crash"],
    licence: "004",
  }),
  operator({
    slug: "esc-online",
    name: "ESC Online",
    domain: "estorilsolcasinos.pt",
    company: "Estoril Sol Digital, Online Gaming Products and Services, S.A.",
    color: "#1c3d6e",
    kicker: "Casino e póquer",
    products: ["Slots", "Roleta", "Blackjack", "Póquer"],
    licence: "003",
  }),
  operator({
    slug: "bwin",
    name: "bwin",
    domain: "bwin.pt",
    company: "Gobet - Entretenimento, S.A.",
    color: "#2b2b2b",
    kicker: "Casino e apostas desportivas",
    products: ["Slots", "Roleta", "Blackjack", "Crash"],
    licence: "006",
  }),
  operator({
    slug: "888",
    name: "888",
    domain: "888.pt",
    company: "888 Portugal Limited",
    color: "#1a5d2c",
    kicker: "Casino e póquer",
    products: ["Slots", "Roleta", "Póquer"],
    licence: "016",
  }),
  operator({
    slug: "bacanaplay",
    name: "Bacanaplay",
    domain: "bacanaplay.pt",
    company: "Skill On Net Limited",
    color: "#5b2a86",
    kicker: "Só casino",
    products: ["Slots", "Roleta", "Blackjack"],
    licence: "025",
  }),
];
