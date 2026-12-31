# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recrutadores e hiring managers no Brasil e no exterior avaliando Marcelo Henrique da Silva para vagas full-stack remotas. O visitante chega por indicação, LinkedIn ou candidatura e precisa entender rapidamente quem é, qual a stack, qual o impacto entregue e como entrar em contato, em português ou inglês.

## Product Purpose

Currículo profissional online de Marcelo Henrique da Silva, Engenheiro de Software Full-stack (Python/Django/FastAPI, Vue.js/Nuxt e IA Aplicada) e fundador da Maniva Software (HelpMed). Existe para apresentar trajetória, competências, projetos e formação de forma direta e verificável. Sucesso é o visitante entrar em contato por email ou LinkedIn.

## Positioning

Engenheiro de software full-stack com quase 5 anos em escala na Buser Brasil e foco recente em IA e LLMs em produção (ex.: agente de upsell com 500K+ viagens avaliadas, ~99% menos aberturas no WhatsApp, reembolso em carteira com 65K+ cancelamentos, 380K+ NF-e emitidas e setup de frota ~83% mais rápido), complementado pela Maniva Software e projetos open source ativos. Conteúdo completo e equivalente em PT/EN para alcance nacional e internacional.

## Operating Context

Visitado em desktop e celular, frequentemente em paralelo ao LinkedIn e ao GitHub do candidato, durante triagem de candidaturas ou conversas de recrutamento. O conteúdo é lido em português por recrutadores brasileiros e em inglês por recrutadores internacionais.

## Capabilities and Constraints

- Site estático de página única em HTML, CSS e JavaScript, sem etapa de build.
- Bilíngue PT/EN com inglês como padrão no HTML/sem JS (`#lang-en`), detecção inicial via `navigator.language` (idiomas não reconhecidos caem em PT com JS), alternância sem depender de JS (radios + CSS `:has()`) e persistência no navegador (`localStorage` protegido com `try/catch`).
- Publicado no GitHub Pages via GitHub Actions, domínio próprio `marcelos.dev` (CNAME).
- Canais de contato: email `mhenrique94@outlook.com`, LinkedIn (`linkedin.com/in/marcelohsilva`), GitHub (`github.com/mhenrique94`), estúdio (`manivasoftware.com.br`) e produto (`helpmed.app`).
- O conteúdo atual de `index.html` (alinhado com `origin/main` em produção: resumo, competências, Buser em timeline, Maniva Software, HEINEKEN, Syngenta, Stony Brook, projetos HelpMed/JobScouter/OpenCode Portal, formação com Etec Votorantim e idiomas) é a fonte de verdade; não inventar dados, números, depoimentos ou credenciais.
- Conteúdo durável em português (pt-BR) e inglês com equivalência entre versões.

## Brand Commitments

- Nome: Marcelo Henrique da Silva; domínio `marcelos.dev`.
- Voz factual e orientada a impacto de negócio, em primeira pessoa de forma discreta ("Reestruturei", "Desenvolvi", "Arquitetei").
- Identidade bilíngue PT/EN preservada em qualquer evolução.

## Evidence on Hand

- Currículo completo em `index.html` (resumo, competências técnicas, experiência na Buser Brasil em timeline, Maniva Software, experiências anteriores, três projetos pessoais, formação acadêmica com intercâmbio e Etec Votorantim, e seção de idiomas).
- Links reais: `https://manivasoftware.com.br`, `https://helpmed.app`, `https://github.com/mhenrique94/jobscouter`, `https://github.com/mhenrique94/opencode-portal`, LinkedIn e GitHub.
- Ausentes (não fabricar): depoimentos, estudos de caso, dados de imprensa, currículo em PDF para download, fotografias ou portfólio visual.

## Product Principles

1. Contato primeiro: email e LinkedIn devem estar sempre fáceis de achar e acionar.
2. Bilíngue de verdade: PT e EN completos e equivalentes, não traduções parciais.
3. Fatos verificáveis: só conteúdo real do currículo, com links reais para projetos e perfil.
4. Leitura rápida com profundidade: em poucos segundos o recrutador entende perfil, stack e impacto; os detalhes ficam disponíveis para quem quiser aprofundar.
5. Operação simples: estático, sem build, com deploy automático no GitHub Pages sob `marcelos.dev`.
