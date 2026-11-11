import type { Metadata } from "next";

import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Saiba como a Aellu trata os dados pessoais coletados em seu site, em conformidade com a Lei Geral de Proteção de Dados (LGPD).",
  alternates: { canonical: "/privacidade/" },
  robots: site.demo
    ? { index: false, follow: true }
    : { index: true, follow: true },
};

export default function PrivacidadePage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-page max-w-3xl">
        <p className="eyebrow">Informações legais</p>
        <h1 className="mt-3 text-[2.4rem] leading-[1.08] sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-muted">
          Última atualização: 11 de novembro de 2026.
        </p>

        <div className="prose-aellu mt-10 text-base">
          <p>
            A {site.name} respeita a sua privacidade e está comprometida com a
            proteção dos seus dados pessoais, nos termos da Lei nº 13.709/2018
            (Lei Geral de Proteção de Dados — LGPD).
          </p>
          <p>
            Esta política explica quais dados podem ser coletados, para que são
            utilizados, como são tratados e quais são os seus direitos.
          </p>
          {site.demo ? (
            <p>
              Este site está em versão demonstrativa. Os dados institucionais
              abaixo serão atualizados antes da publicação oficial.
            </p>
          ) : null}

          <h2>1. Quem somos</h2>
          <p>
            {site.legalName}, inscrita no CNPJ sob o nº {site.cnpj}, com
            endereço em {site.address.street}, {site.address.city} —{" "}
            {site.address.state}, é a controladora dos dados pessoais tratados
            neste site.
          </p>
          <p>
            Para dúvidas sobre privacidade, entre em contato pelo e-mail{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>2. Quais dados coletamos</h2>
          <p>
            O site não possui formulário com envio para servidor. Ao preencher
            o formulário de contato, os dados informados (nome, e-mail,
            telefone, curso de interesse e mensagem) são utilizados apenas para
            compor uma mensagem no WhatsApp, aberta no seu próprio dispositivo.
          </p>
          <p>
            Podemos receber dados quando você entra em contato diretamente
            pelos canais oficiais, como WhatsApp e e-mail, incluindo informações
            que você decide compartilhar.
          </p>

          <h2>3. Finalidade do tratamento</h2>
          <ul>
            <li>Responder solicitações e dúvidas sobre cursos e turmas;</li>
            <li>Prestar informações sobre processos de matrícula;</li>
            <li>Cumprir obrigações legais e regulatórias aplicáveis;</li>
            <li>Melhorar a experiência de navegação e o conteúdo do site.</li>
          </ul>

          <h2>4. Compartilhamento de dados</h2>
          <p>
            Não vendemos dados pessoais. O compartilhamento pode ocorrer com
            prestadores de serviços necessários à operação do site e do
            atendimento, sempre limitado à finalidade e com medidas de
            segurança adequadas, ou mediante obrigação legal.
          </p>

          <h2>5. Cookies e tecnologias semelhantes</h2>
          <p>
            Na versão atual, o site não utiliza cookies de análise ou
            publicidade. Caso isso mude, esta política será atualizada e, quando
            necessário, será solicitado o seu consentimento.
          </p>

          <h2>6. Segurança</h2>
          <p>
            Adotamos medidas técnicas e administrativas para proteger os dados
            contra acessos não autorizados, perda, alteração ou divulgação
            indevida. Nenhum sistema é totalmente imune a incidentes, mas
            trabalhamos para responder de forma rápida e transparente.
          </p>

          <h2>7. Seus direitos</h2>
          <p>
            Nos termos da LGPD, você pode solicitar a confirmação da existência
            de tratamento, o acesso, a correção, a anonimização, o bloqueio ou a
            eliminação de dados desnecessários, além de informações sobre
            compartilhamento e a revogação de consentimento, quando aplicável.
          </p>
          <p>
            Para exercer seus direitos, envie um e-mail para{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. Responderemos
            dentro dos prazos legais.
          </p>

          <h2>8. Alterações nesta política</h2>
          <p>
            Esta política pode ser atualizada para refletir mudanças legais ou
            operacionais. A data de última atualização será sempre indicada no
            início do documento.
          </p>

          <h2>9. Contato</h2>
          <p>
            {site.name}
            <br />
            E-mail: <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            WhatsApp: {site.whatsapp.display}
            <br />
            Endereço: {site.address.street}, {site.address.city} —{" "}
            {site.address.state}
          </p>
        </div>
      </div>
    </section>
  );
}
