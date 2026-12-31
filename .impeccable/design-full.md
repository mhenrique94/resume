---
name: Currículo Marcelo Henrique da Silva
description: Currículo profissional bilíngue em papel quente e tinta marinho, com leitura sóbria e orientada a impacto.
colors:
  accent-navy: "#1f3a56"
  accent-wash: "#e8eef5"
  paper-sand: "#f6f4f0"
  paper-ivory: "#fffdfa"
  ink-deep: "#1b2129"
  ink-body: "#273140"
  slate-muted: "#586270"
  sand-line: "#d9d3c8"
  card-top: "#ffffff"
  card-bottom: "#faf8f3"
  on-accent: "#ffffff"
typography:
  display:
    fontFamily: "IBM Plex Sans, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "IBM Plex Sans, Segoe UI, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 600
    lineHeight: 1.72
    letterSpacing: "0.075em"
  title:
    fontFamily: "IBM Plex Sans, Segoe UI, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 500
    lineHeight: 1.72
    letterSpacing: "0em"
  body:
    fontFamily: "IBM Plex Sans, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Sans, Segoe UI, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 600
    lineHeight: 1.72
    letterSpacing: "0.07em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "44px"
components:
  page-sheet:
    backgroundColor: "{colors.paper-ivory}"
    textColor: "{colors.ink-deep}"
    rounded: "{rounded.none}"
    padding: "40px 44px"
  lang-button:
    textColor: "{colors.slate-muted}"
    fontSize: "0.82rem"
    fontWeight: 500
    letterSpacing: "0.08em"
    rounded: "{rounded.none}"
    padding: "0 14px"
  lang-button-hover:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.accent-navy}"
  lang-button-active:
    backgroundColor: "{colors.accent-navy}"
    textColor: "{colors.on-accent}"
  section-heading:
    textColor: "{colors.accent-navy}"
    typography: "{typography.headline}"
  project-card:
    backgroundColor: "{colors.card-bottom}"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.none}"
    padding: "20px"
  project-link:
    textColor: "{colors.accent-navy}"
---

# Design System: Currículo Marcelo Henrique da Silva

## Overview

**Creative North Star: "O Dossiê de Carreira"**

O sistema visual trata o currículo como um dossiê editorial impresso em papel de qualidade: uma folha sóbria e bem organizada, com hierarquia silenciosa, bordas finas e nenhum ornamento que dispute atenção com a trajetória profissional. O visitante deve sentir que está lendo um documento confiável, preparado com cuidado, e não um template genérico.

O clima é sóbrio, confiável e humano. O papel quente (areia e marfim) suaviza a frieza do azul-marinho, enquanto o cinza-ardósia mantém metadados e textos de apoio em segundo plano. A tipografia única IBM Plex Sans (pesos 400, 500 e 600) sustenta toda a leitura.

Este sistema rejeita ativamente três direções: aparência de template de banco de currículos (Word/Docs, colunas densas, excesso de caixas), estética de site de startup/marketing (gradientes berrantes, botões coloridos, badges, linguagem promocional) e portfólio criativo chamativo (animações vistosas, tipografia decorativa, efeitos que competem com o conteúdo).

**Key Characteristics:**
- Papel quente + tinta marinho, sem cores saturadas.
- Uma única família tipográfica, com hierarquia por caixa, peso e tracking — não por tamanho exagerado.
- Cantos retos (0px) e separação por hairlines areia de 1px.
- Uma folha central levemente elevada sobre fundo com washes radiais discretos.
- Movimento contido: fade-up de 400ms na entrada dos blocos e transições de 180ms em estados de interação.

## Colors

Paleta sóbria de papel quente e tinta azul-marinho, com cinzentos ardósia como vozes secundárias; nenhuma cor saturada.

### Primary
- **Tinta Marinho** (`#1f3a56`): acento estrutural e de autoridade — títulos de seção (`h2`), links de contato e de projeto, rótulo "Contato", botão de copiar e-mail, estado ativo do seletor de idioma, rótulos de projeto e anel de foco.
- **Névoa Azulada** (`#e8eef5`): wash de hover e foco em botões do seletor de idioma e no botão de copiar e-mail.
- **Branco sobre Tinta** (`#ffffff`): texto do idioma ativo sobre Tinta Marinho.

### Neutral
- **Areia de Papel** (`#f6f4f0`): fundo base da página, sob dois washes radiais discretos (Tinta Marinho a 8% no canto superior direito; ardósia `#5d7086` a 8% no canto inferior esquerdo).
- **Marfim** (`#fffdfa`): superfície da folha central.
- **Tinta Profunda** (`#1b2129`): texto principal da página (`html, body`).
- **Tinta Ardósia** (`#273140`): parágrafos dentro dos blocos (resumo, itens).
- **Ardósia** (`#586270`): texto de apoio — cargo, localização, datas, linhas de projeto, botão de idioma inativo e link secundário (GitHub); mantém pelo menos 5,04:1 sobre o pior ponto do gradiente no mobile.
- **Areia** (`#d9d3c8`): bordas de 1px, divisores do contato e contorno do seletor de idioma.
- **Branco Cartão** (`#ffffff`) e **Areia Clara** (`#faf8f3`): gradiente vertical descendente dos cartões de projeto (de Branco Cartão no topo a Areia Clara na base).

### Named Rules
**The Warm Paper Rule.** Todo neutro de superfície permanece quente (areia ou marfim); o fundo da página nunca é branco puro, e o branco puro só aparece como topo do gradiente dos cartões ou como texto sobre a tinta.

**The Navy Ink Rule.** A Tinta Marinho marca estrutura e ação (títulos, links, estado ativo, foco), nunca preenchimento decorativo de grandes áreas.

## Typography

**Display / Body / Label Fonts:** IBM Plex Sans (pesos 400, 500 e 600; fallbacks `Segoe UI`, sans-serif) em toda a interface.

A hierarquia é contida e editorial: títulos de seção são pequenos, em caixa alta e com tracking aberto, enquanto o corpo de texto carrega o peso da leitura com entrelinha generosa (1.72).

### Hierarchy
- **Display / Headline / Title / Body / Label** (peso, tamanho, altura de linha, tracking):
  - **Display** (`h1`, peso 600, `clamp(2rem, 3.6vw, 2.75rem)`, altura 1.15, tracking -0.012em): nome no topo; no mobile ≤900px usa `clamp(1.9rem, 4.6vw, 2.35rem)` e ≤480px fixa `1.8rem`.
  - **Headline** (`h2`, peso 600, `1.06rem`, caixa alta, tracking 0.075em, altura 1.72, cor Tinta Marinho): títulos das seções; ≤480px usa `0.94rem` e tracking 0.065em.
  - **Title** (`h3`, peso 500, `1.08rem`, altura 1.72): nome da empresa e cargo dentro de `article`.
  - **Body** (peso 400, `1rem`, altura 1.72, Tinta Profunda): texto corrido e listas; parágrafos de bloco usam Tinta Ardósia; ≤480px reduz para `0.97rem`.
  - **Label** (peso 600, `0.76rem`, caixa alta, tracking 0.07em, Tinta Marinho): rótulos `Projeto / Stack / Resultado` com largura mínima de 84px; no mobile ≤720px, 76px. O seletor de idioma usa um label próximo: peso 500, `0.82rem`, tracking 0.08em (≤480px: `0.78rem`).

## Layout

Coluna única de leitura com folha central de `width: min(980px, 92vw)`, margens `48px auto 64px` e padding interno `40px 44px`. O `header.hero` organiza nome/bloco textual à esquerda e seletor de idioma à direita (`display: flex`, `justify-content: space-between`, `gap: 24px`), com divisor inferior de 1px e margem de 24px; o texto do herói tem `max-width: 720px`.

O ritmo vertical é regular: seção de contato com dois grupos empilhados (`Contato` e `Estúdio & produto`, cada um com rótulo acima dos links), `gap: 16px`, padding inferior de 24px, margem inferior de 32px e hairline inferior; cada `.block` tem `margin: 32px 0`, padding inferior de 24px e hairline inferior (exceto o último); listas usam recuo de 20px e espaçamento de 10px entre itens; cartões de projeto têm padding de 20px, margem superior de 16px e espaçamento de 16px entre itens. Os passes de espaçamento registrados são 8 / 16 / 24 / 32 / 44px. O texto corrido dos blocos é limitado a `max-width: 60ch` (e as linhas dos cartões a `72ch`), mantendo cartões e divisores na largura da folha.

Breakpoints observados:
- **≤900px:** padding da folha reduz para 32px; `h1` passa para `clamp(1.9rem, 4.6vw, 2.35rem)`.
- **≤720px:** a folha perde borda, sombra e fundo (`background: transparent`), com margem `16px auto 32px` e padding `24px 20px 32px`; o herói vira coluna (`gap: 16px`); o seletor de idioma permanece no fluxo do herói, abaixo do texto; o grupo `Estúdio & produto` ganha hairline superior com `padding-top: 14px`; o cabeçalho de projeto empilha; cartões ficam com padding 16px; rótulo de projeto com 76px.
- **≤480px:** margem `16px auto 24px` e padding `20px 16px 28px`; `h1` 1.8rem; `h2` 0.94rem; corpo 0.97rem; botões de idioma com `padding: 0 12px` e fonte `0.78rem`.

### Named Rules
**The Single Column Rule.** O conteúdo flui em uma única coluna centrada; nenhuma grade multicoluna, sidebar ou card de estatística é introduzida.

## Elevation & Depth

Estrutura de camadas suaves: o fundo é o papel Areia de Papel com dois washes radiais quase imperceptíveis; sobre ele repousa a folha Marfim, separada por uma hairline e por uma sombra ambiente larga e baixa. Tudo dentro da folha é plano — os blocos são separados por linhas, não por sombras. No mobile ≤720px a folha abandona sombra e borda e o conteúdo passa a flutuar diretamente sobre o fundo Areia de Papel; nenhum outro elemento recebe elevação.

**Shadow Vocabulary:**
- `0 18px 42px rgba(15, 23, 42, 0.06)` — sombra ambiente da folha principal em desktop e tablet.

### Named Rules
**The Sheet on the Desk Rule.** Uma única folha elevada por vez; dentro dela não há sombras, apenas hairlines. No mobile, nada recebe elevação.

## Shapes

Forma dominante: retângulos retos e degraus editoriais. Não há `border-radius` nos componentes estruturais (folha, cartões de projeto, divisores e botões permanecem com cantos vivos; o seletor de idioma declara explicitamente `border-radius: 0`). A única exceção editorial são os marcadores circulares de 9px (`border-radius: 50%`) da linha do tempo de cargos em `.role-entry::before`. A separação vem de bordas sólidas de 1px em Areia e de um gradiente vertical sutil nos cartões. O anel de foco é um contorno externo de 2px em Tinta Marinho com `outline-offset: 2px`. Sem clipping, sem ornamentos, sem pills.

### Named Rules
**The Square Corner Rule.** Cantos de componentes são sempre retos (0px); nada de pills, chips arredondados ou cantos suavizados (exceção única: marcadores circulares de 9px na linha do tempo de cargos).

**The Hairline Rule.** Divisores e contornos usam 1px sólido em Areia; nunca sombras internas ou bordas grossas.

## Components

**Language switch (seletor de idioma).** Controle segmentado retangular com caráter de chave de documento, feito de dois radios nativos visualmente ocultos e dois labels estilizados como botões. Contorno de 1px em Areia, fundo Marfim, labels com `min-width: 44px`, `min-height: 44px`, `padding: 0 14px`, separados por borda esquerda de 1px em Areia, `border-radius: 0`, label 0.82rem/peso 500/tracking 0.08em em Ardósia. O estado ativo (`:checked + label`) preenche com Tinta Marinho e texto branco; hover e `:focus-visible` no label inativo aplicam fundo Névoa Azulada e texto Tinta Marinho; o foco do radio desenha o anel de 2px no label irmão. Transições de `background-color` e `color` em 180ms ease. Permanece no fluxo do herói em todos os breakpoints (nunca fixo); no ≤480px o padding horizontal cai para 12px e a fonte para 0.78rem. O estado alternado funciona sem JavaScript via `html:has(#lang-pt:checked)` (EN é o padrão no HTML), e o script detecta `navigator.language` na primeira visita sem preferência salva, sincronizando `html lang`, título, metadados, `aria-label` do grupo e uma região viva que anuncia a troca. O rótulo do grupo acompanha o idioma ("Seletor de idioma" / "Language switcher").

**Page sheet (folha).** Container central com fundo Marfim, borda 1px Areia, padding `40px 44px`, sombra ambiente `0 18px 42px rgba(15, 23, 42, 0.06)`, sem raio. No mobile ≤720px, fundo transparente, sem borda e sem sombra. Contém o herói separado por hairline inferior.

**Contact bar (seção de contato).** Dois grupos empilhados (`.contact-group`, `gap: 16px`), cada um com rótulo `<p class="contact-label">` em sua própria linha (`0.82rem`, peso 600, sentence case, cor Ardósia) acima do `.contact-row` (`display: flex; flex-wrap: wrap; gap: 4px 20px; align-items: center`), sem separadores `|`. Fechada por `padding-bottom: 24px` e `border-bottom: 1px solid var(--line)`. O e-mail, LinkedIn, `manivasoftware.com.br` e `helpmed.app` são links primários em Tinta Marinho com sublinhado persistente `rgba(31, 58, 86, 0.35)` que fica sólido em hover/focus (transição de 180ms); o GitHub é link secundário em Ardósia com sublinhado persistente. Todos os links têm `min-height: 44px`. Ao lado do e-mail fica o botão `Copiar e-mail` / `Copy email` (contorno 1px Areia, fundo transparente, Tinta Marinho, Label em caixa alta, `min-height: 44px`, sem raio), que grava o endereço na área de transferência com fallback legado e confirma numa região viva visível ("E-mail copiado." / "Email copied."); falhas orientam a selecionar o endereço manualmente.

**Role timeline (linha do tempo de cargos).** Usada na experiência da Buser Brasil para agrupar evolução de cargo sob um único cabeçalho (`h3`). Linha vertical fina de 1px em Areia com marcadores circulares de 9px (`border-radius: 50%`, exceção editorial herdada de produção): cargo atual preenchido em Tinta Marinho, anteriores vazados com borda Ardósia.

**Section block (bloco de seção).** Seção com `margin: 32px 0`, padding inferior 24px, borda inferior 1px Areia e entrada `fade-up 400ms ease both` (opacidade 0 → 1, `translateY(8px)` → 0). Último bloco dispensa margem inferior, padding e borda. Títulos `h2` em Headline Tinta Marinho; parágrafos em Tinta Ardósia; texto corrido limitado a `60ch` com `text-wrap: pretty`.

**Project card (cartão de projeto).** Item de lista sem marcador, borda 1px Areia, gradiente vertical de Branco Cartão para Areia Clara, padding 20px. Cabeçalho em flex com nome em peso forte e link de ação em Tinta Marinho 0.9rem com sublinhado `rgba(31, 58, 86, 0.25)` que fica sólido em hover/focus (transição de 180ms), preenchimento de 10px por 9px e margem negativa equivalente para manter a posição visual com alvo de toque ≥44px. Linhas de projeto em Ardósia (`max-width: 72ch`) com rótulo Label em Tinta Marinho (largura mínima 84px; 76px no mobile). No mobile ≤720px, cabeçalho empilha e o cartão reduz para padding 16px.

**Closing contact block (bloco de contato final).** Último bloco da folha, reaproveitando o título Headline "Contato"/"Contact", a nota factual "Entre em contato por e-mail ou LinkedIn." / "Get in touch by email or LinkedIn.", a linha `.contact-row` (sem rótulo repetido e sem borda inferior própria) e um link "Voltar ao topo" / "Back to top" (`.block .back-to-top` com `margin-top: 32px`, `padding-top: 16px` e `border-top: 1px solid var(--line)`) em Tinta Marinho, sublinhado e com `min-height: 44px`, apontando para `#top`.

**Lists and focus.** Listas nativas com `padding-left: 20px` e `margin-top: 10px` entre itens. Links, botões e labels de idioma compartilham o anel de foco: `outline: 2px solid` Tinta Marinho com `outline-offset: 2px`. Com `prefers-reduced-motion: reduce`, toda animação e transição é desligada (`animation: none !important; transition: none !important`).

## Do's and Don'ts

### Do:
- **Do** manter o papel quente como base (`#f6f4f0`) e a folha em Marfim (`#fffdfa`), separados por hairline Areia (`#d9d3c8`).
- **Do** usar Tinta Marinho (`#1f3a56`) apenas em estrutura e ação: `h2`, links de contato e projeto, botão de copiar e-mail, estado ativo do idioma, rótulos e foco.
- **Do** preservar cantos retos (0px) e bordas de 1px em todos os componentes estruturais (exceção: marcadores circulares de 9px na `role-timeline`).
- **Do** manter a hierarquia tipográfica contida: `h2` em caixa alta e 1.06rem com tracking 0.075em, corpo 1rem com entrelinha 1.72 e medida de 60ch no texto corrido.
- **Do** concentrar a elevação na folha (`0 18px 42px rgba(15, 23, 42, 0.06)`) em desktop e tablet; no mobile nada recebe elevação.
- **Do** respeitar o anel de foco de 2px em Tinta Marinho com offset de 2px, manter alvos de toque ≥44px e desligar movimento sob `prefers-reduced-motion`.

### Don't:
- **Don't** parecer template de banco de currículos: sem colunas densas, tabelas de experiência ou excesso de caixas aninhadas.
- **Don't** adotar estética de startup/marketing: sem gradientes saturados, botões coloridos, badges ou linguagem promocional.
- **Don't** transformar o currículo em portfólio criativo chamativo: sem animações vistosas, tipografia decorativa ou efeitos que competem com o texto.
- **Don't** usar `border-radius` em componentes estruturais nem pills/chips arredondados (a única exceção são os marcadores de 9px da `role-timeline`).
- **Don't** usar branco puro como fundo da página ou da folha; o branco puro se limita ao topo do gradiente dos cartões e ao texto sobre a tinta.
- **Don't** adicionar sombras dentro da folha; a separação interna é feita por hairlines Areia.
