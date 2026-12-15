# Aellu Saber — site institucional

Site institucional da Aellu (Saúde e Saber), escola de formação continuada para
psicólogos. Construído com Next.js 16 (App Router), TypeScript e Tailwind CSS
4, com exportação estática para Cloudflare Pages.

## Comandos

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera o site estático em out/
npm run typecheck  # verifica os tipos
```

Para visualizar a versão de produção localmente:

```bash
npm run build
python3 -m http.server 4173 -d out
```

## Estrutura

```
app/                    # páginas (App Router) e metadados
  cursos/[slug]/        # páginas de curso geradas a partir do conteúdo
  sitemap.ts            # sitemap.xml
  robots.ts             # robots.txt
  globals.css           # tokens do Tailwind (@theme) e estilos base
components/             # componentes reutilizáveis (sem bibliotecas externas)
content/                # conteúdo editável: cursos, professores, site, FAQ
lib/                    # utilitários e JSON-LD
public/                 # _headers (Cloudflare), og.png
```

## Conteúdo demonstrativo

O site está com `demo: true` em `content/site.ts`. Nesse modo:

- todas as páginas recebem `noindex`;
- `robots.txt` bloqueia rastreadores;
- o rodapé exibe o aviso de conteúdo demonstrativo.

Antes da publicação oficial, revise os itens abaixo e altere `demo` para
`false`.

### Checklist de substituição

- [ ] `content/site.ts`: nome legal, CNPJ, e-mail, endereço, horário e redes sociais.
- [ ] `content/site.ts`: número de WhatsApp (ver observação abaixo).
- [ ] `content/cursos.ts`: títulos, cargas horárias, módulos, datas, investimento e certificação dos dois cursos.
- [ ] `content/professores.ts`: nomes, titulações, CRP, áreas e biografias reais.
- [ ] `content/depoimentos.ts`: substituir depoimentos fictícios por reais, com autorização.
- [ ] `content/faq.ts`: revisar respostas e linguagem regulatória.
- [ ] `app/privacidade/page.tsx`: validar a política com responsável jurídico.
- [ ] `public/og.png`: atualizar a imagem de compartilhamento, se necessário.
- [ ] Remover o aviso de demonstração do rodapé (automático ao definir `demo: false`).
- [ ] Confirmar a designação correta dos cursos (especialização, extensão etc.) e não prometer reconhecimento não comprovado.

### Atenção ao WhatsApp

O número atual é `553732150139` (`(37) 3215-0139`), no formato de telefone
fixo. Se o atendimento for por celular, o número provavelmente precisa do
dígito `9`: `5537932150139`. Atualize em `content/site.ts`.
> As mensagens serão enviadas pelo link https://wa.me/<número>

## Deploy na Cloudflare Pages

1. Suba o repositório para GitHub/GitLab.
2. No painel da Cloudflare, crie um projeto em **Workers & Pages → Pages** e
   conecte o repositório.
3. Configuração de build:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `out`
   - Node.js version: `22`
4. O primeiro deploy sai em `https://<projeto>.pages.dev`.
5. Antes de apontar o domínio, valide o site no preview.

### Migração do domínio (somente no lançamento)

O domínio `aellusaber.com.br` está hoje na Hostinger, com **e-mail ativo**
(MX `mx1/mx2.hostinger.com`, SPF da Hostinger). Não troque os nameservers sem
antes copiar os registros para a Cloudflare:

- MX (`mx1.hostinger.com`, `mx2.hostinger.com`)
- SPF (`v=spf1 include:_spf.mail.hostinger.com ~all`)
- DKIM e DMARC (obter no painel da Hostinger)
- Demais registros TXT/CNAME existentes

Depois de copiar os registros, troque os nameservers para a Cloudflare,
adicione `aellusaber.com.br` como domínio customizado do projeto Pages e
configure o redirecionamento de `www` para o apex.

## Design

- Paleta: ameixa (`plum`), areia (`sand`), terracota e sálvia.
- Tipografia: Fraunces (títulos) e Inter (texto), auto-hospedadas via
  `next/font`.
- Componentes próprios, ícones em SVG inline. Sem UI kit ou biblioteca de
  animação.

## Observações técnicas

- `output: "export"` e `trailingSlash: true` geram `out/` com URLs terminadas
  em `/`, ideais para hospedagem estática.
- `images.unoptimized: true` é exigido pelo export estático. As imagens devem
  ser otimizadas antes de entrar em `public/`.
- O formulário de contato não envia dados para servidor: ele monta uma
  mensagem e abre o WhatsApp do visitante.
- Sem analytics e sem cookies na versão atual.
