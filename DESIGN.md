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

<!-- impeccable:design-map -->
Name: Currículo Marcelo Henrique da Silva
Colors: primary: accent-navy #1f3a56; secondary: accent-wash #e8eef5; neutral: paper-sand #f6f4f0; neutral: paper-ivory #fffdfa; neutral: ink-deep #1b2129; neutral: ink-body #273140 (+5 more in the sidecar)
Fonts: IBM Plex Sans (display, headline, title, body, label)
Type sizes: display clamp(2rem, 3.6vw, 2.75rem), headline 1.06rem, title 1.08rem, body 1rem, label 0.76rem
Spacing: xs 8px, sm 16px, md 24px, lg 32px, xl 44px
Radius: none 0px
North Star: "O Dossiê de Carreira"
Rules:
- The Warm Paper Rule. Todo neutro de superfície permanece quente (areia ou marfim); o fundo da página nunca é branco puro, e o branco puro só aparece como topo do gradiente dos cartões ou como texto sobre a tinta.
- The Navy Ink Rule. A Tinta Marinho marca estrutura e ação (títulos, links, estado ativo, foco), nunca preenchimento decorativo de grandes áreas.
- The Single Column Rule. O conteúdo flui em uma única coluna centrada; nenhuma grade multicoluna, sidebar ou card de estatística é introduzida.
- The Sheet on the Desk Rule. Uma única folha elevada por vez; dentro dela não há sombras, apenas hairlines.
- The Square Corner Rule. Cantos de componentes são sempre retos (0px); nada de pills, chips arredondados ou cantos suavizados (exceção única: marcadores circulares de 9px na linha do tempo de cargos).
- The Hairline Rule. Divisores e contornos usam 1px sólido em Areia; nunca sombras internas ou bordas grossas.
Don't:
- Don't parecer template de banco de currículos: sem colunas densas, tabelas de experiência ou excesso de caixas aninhadas.
- Don't adotar estética de startup/marketing: sem gradientes saturados, botões coloridos, badges ou linguagem promocional.
- Don't transformar o currículo em portfólio criativo chamativo: sem animações vistosas, tipografia decorativa ou efeitos que competem com o texto.
- Don't usar `border-radius` em componentes estruturais nem pills/chips arredondados (a única exceção são os marcadores de 9px da `role-timeline`).
- Don't usar branco puro como fundo da página ou da folha; o branco puro se limita ao topo do gradiente dos cartões e ao texto sobre a tinta.
- Don't adicionar sombras dentro da folha; a separação interna é feita por hairlines Areia.
Do:
- Do manter o papel quente como base (`#f6f4f0`) e a folha em Marfim (`#fffdfa`), separados por hairline Areia (`#d9d3c8`).
- (+5 more)
Components (10): Language Switch, Language Button (Inactive), Contact Link, Copy Email Button, Role Timeline, Section Block, Project Card, Page Sheet, Closing Contact Block, Focus Ring
Full: .impeccable/design-full.md (read a section when you need its detail)
