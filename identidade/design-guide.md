# Identidade visual

> Como a marca aparece em tudo que o MazyOS gera.
> As skills de conteúdo, carrossel e post leem esse arquivo antes de criar qualquer visual.
> Edite quando a marca evoluir.

---

## Cores

- **Fundo principal:** `#0B0710` (preto com fundo roxo-ameixa, sempre escuro — não tem versão clara)
- **Cor de destaque / CTA:** gradiente `#5B2A78` (roxo) → `#FF6B7A` (coral), mesmo gradiente do logo
- **Texto principal:** `#F5F1F8` (quase branco)
- **Texto secundário / muted:** `#AB9CBB`
- **Fundo alternativo / cards:** `#150E1F`
- **Bordas:** `rgba(245, 241, 248, 0.1)`
- **Cor proibida:** gradiente arco-íris, cores saturadas fora da paleta roxo→coral do logo

---

## Tipografia

- **Títulos e destaques:** Inter, peso 600-700, letter-spacing levemente negativo
- **Corpo, subtítulos e botões:** Inter, peso 400-500
- **Peso do título:** 600 (semibold) pros H1, 700 quando precisar de mais impacto

---

## Estilo geral

Editorial, escuro, premium — clima de streaming/dorama sem copiar
literalmente a identidade visual da Netflix. Fundo sempre escuro (roxo
quase preto), textos claros, um único gradiente de destaque (o do
próprio logo) usado com moderação — em CTA, número/palavra de impacto,
nunca no fundo inteiro.

---

## Elementos-chave

- Bordas: 1px, `rgba(245, 241, 248, 0.1)`, discretas
- Border-radius dos cards: 12-16px; botões e inputs em pill (rounded-full)
- Botões primários: gradiente roxo→coral, texto branco, peso 600
- Sombras: evitar — o contraste vem da cor de fundo, não de sombra

---

## O que NUNCA fazer

- Gradiente arco-íris ou cores fora da paleta roxo/coral do logo
- Emoji decorativo, clip-art, template genérico de IA
- Fundo claro/branco (a marca é escura por padrão)
- Prometer "assista qualquer dorama aqui dentro" — a reprodução embutida
  é só pro subconjunto curado; o resto aponta pra plataforma oficial

---

## Logo

- **Arquivo:** `identidade/logo.svg` (vetor original) e
  `identidade/favicon/doravii-favicon-1024-transparent.png` (versão
  raster leve, usada no app em `public/logo-mark.png`)
- **Versão pra fundo escuro:** o logo já é o padrão — funciona direto
  sobre `#0B0710`
- **Onde usar:** header do app/site, slide final do carrossel (CTA),
  favicon (kit completo em `identidade/favicon/`)
- **Tamanho sugerido:** 32-40px no header, 120-200px em CTAs de carrossel

---

## Observações adicionais

Paleta e tipografia definidas em 2026-07-03 ao construir a landing page
do micro app (Next.js). Ainda não passou pelo `/instalar` formal — se a
marca evoluir, atualizar aqui primeiro, o resto do sistema (carrossel,
posts) lê daqui.
