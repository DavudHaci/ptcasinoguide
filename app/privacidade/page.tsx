import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidade",
  description: `O que o ${site.name} guarda: uma confirmação de idade no seu navegador. Sem conta, sem pedidos de tipos de letra a terceiros e sem rastreadores publicitários.`,
};

export default function PrivacyPage() {
  return (
    <ProsePage title="Privacidade">
      <p>
        Esta página descreve o {site.name} tal como está publicado hoje, {site.updated}. Se adicionarmos estatísticas,
        um chat ou uma etiqueta publicitária, esta página será atualizada antes de recolhermos qualquer dado.
      </p>
      <h2>Quem somos</h2>
      <p>
        O responsável pelo tratamento é {site.entity}, editora do {site.name}, contactável em {site.email}.
      </p>
      <h2>O que guardamos</h2>
      <p>
        Se tocar em “Tenho 18 anos ou mais”, o navegador guarda um indicador chamado <code>{site.ageStorageKey}</code>{" "}
        no armazenamento local do seu dispositivo. Usamo-lo apenas para que a pergunta sobre a idade não volte a cada
        visita. Não é enviado para o nosso servidor. Apagar os dados do site neste domínio remove-o.
      </p>
      <p>
        Não pedimos que crie uma conta e o site não define cookies próprios. Os tipos de letra são servidos a partir
        deste domínio, por isso não há pedidos a fornecedores de tipos de letra. Não usamos ferramentas de
        estatística, pixels publicitários nem etiquetas de conversão.
      </p>
      <p>
        Se chegar através de um anúncio da Google, o endereço pode incluir um identificador de clique (por exemplo,{" "}
        <code>gclid</code>). Este site não lê nem guarda esse identificador.
      </p>
      <h2>Terceiros</h2>
      <p>
        Os botões da lista abrem o site de um operador. Quando um botão é um link de afiliado, o endereço pode passar
        por uma rede de afiliação e incluir um código que identifica o {site.name} como origem da visita; o operador ou
        a rede podem definir cookies no domínio deles. A partir desse momento aplica-se a política de privacidade do
        operador. Os operadores e o nosso fornecedor de alojamento (Vercel) podem registar dados técnicos, como o
        endereço IP, nos seus registos.
      </p>
      <p>
        Se nos enviar um email, a mensagem chega a essa caixa de correio. Não envie palavras-passe nem números de
        cartão.
      </p>
      <h2>Os seus direitos</h2>
      <p>
        Nos termos do RGPD, pode pedir acesso, retificação ou apagamento dos seus dados escrevendo para {site.email}, e
        pode apresentar reclamação à CNPD.
      </p>
      <h2>Menores</h2>
      <p>Este site destina-se a adultos. Não recolhemos intencionalmente dados de menores de 18 anos.</p>
    </ProsePage>
  );
}
