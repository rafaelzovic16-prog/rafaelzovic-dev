# Roadmap

> **Regra G1:** nenhuma fase começa sem aprovação explícita de Rafa. A conclusão de uma fase exige CI verde **e** aprovação visual humana (A3).
> A ordem segue o Briefing §16, com a estrutura de i18n antecipada para a Fase 1 (P5) e uma Fase 0 de documentação.

| Fase | Objetivo | Entregas principais | Critério de conclusão | Status |
|---|---|---|---|---|
| **0 · Documentação** | Registrar tudo o que foi aprovado antes de escrever código | Briefing, especificação v1.1, decisões, arquitetura, dependências, validação, inventário de conteúdo, `CLAUDE.md` | Rafa revisa e aprova a documentação | **Aprovada em 2026-11-06** |
| **1 · Fundação** | Projeto rodando, com qualidade e rotas desde o início | Dependências verificadas e teste de fumaça (A1); Next.js, TypeScript, Tailwind; ESLint, Prettier, Vitest, Playwright, CI; fontes; esqueleto das rotas PT/EN com layouts raiz, 404s, redirecionamentos e dicionários tipados; projeto na Vercel com previews (autorização específica) | `npm run check` verde; rotas, `lang`, 404s e redirecionamentos testados; preview no ar; aprovação de Rafa | **Concluída** — merge da PR #1 em 2026-11-14 (`d5cd387`, E16). O merge não publicou nada em produção (T6) |
| **2 · Sistema visual** | Identidade materializada em tokens e primitivos | Cores e superfícies, escala tipográfica fluida, grid 4/8/12, espaçamentos, primitivos com estados, página `/specimen`, sobreposição do grid | Capturas do `/specimen` em toda a matriz; tokens verificados; **validação visual da identidade por Rafa** | **Aprovada** em 2026-11-14 (E16) — validação responsiva (E15); merge da PR #2 autorizado depois da PR #1 ([`FASE-2.md`](FASE-2.md)) |
| **3 · Página principal** | Home completa, ainda sem animações | Header e menu, hero (com M1), Projetos (A/B), Sobre, Competências, Contato, rodapé — PT e EN; favicon e ícones | Testes de primeira dobra (Chromium/Android medido e WebKit), sem JS, teclado, alvos de toque, medida de 68 caracteres, linguagem, axe; capturas da matriz; aprovação de Rafa. A confirmação manual no Galaxy A15 foi substituída pelos testes nos perfis medidos (E15, E17) | **Em validação** — F3-1 a F3-10 resolvidas (E17); correção obrigatória dos projetos (E18) implementada; aguarda a avaliação de Rafa e o merge da PR #3 ([`FASE-3.md`](FASE-3.md)) |
| **4 · Estudos de caso** | Autoridade baseada em evidência | Rodada de atualização de dependências no início da fase (política de [`DEPENDENCIES.md`](DEPENDENCIES.md)); leitura dos repositórios privados com autorização; modelo de conteúdo com evidência; página de estudo de caso (figura, tabela de metadados, sumário, notas de margem, diagrama, próximo projeto); conteúdo do SaldoZen e do Qualyt Trend **sem informações sensíveis** (E17); capturas reais atualizadas (já em uso na home e nas páginas dos projetos desde E18); revisão do resumo do SaldoZen (F3-10) | Testes de evidência e de "nenhum link privado" verdes; **revisão de cada afirmação por Rafa**; aprovação visual | Não iniciada |
| **5 · Inglês e metadados** | Versão EN completa e natural | Revisão do EN; título, descrição, `canonical` e `hreflang` por página; imagens Open Graph; `sitemap.xml`; `robots.txt` final; JSON-LD só com fatos verdadeiros (nome público a decidir por Rafa); seletor que preserva a seção | Testes de paridade, troca de idioma, metadados e sitemap; revisão do EN por Rafa | Não iniciada |
| **6 · Refinamento** | Experiência final | Movimentos aprovados (entrada do hero, revelação na rolagem, transição entre páginas, cabeçalho que some ao rolar, item ativo — F3-5); movimento reduzido; cabeçalhos de segurança HTTP; desempenho medido no build local (E17); fontes e imagens otimizadas no build; custo do proxy na Vercel; 404 de endereços com extensão; verificação automatizada da árvore de acessibilidade (F3-12); capturas de referência travadas | Metas de desempenho relatadas (A4); axe limpo; regressão visual; aprovação final da experiência | Não iniciada |
| **7 · Publicação** | Site no ar no domínio próprio | Conteúdo pessoal final; copiar e-mail no Contato; fatos datados atualizados; `check:release` (pendências, links quebrados, links privados, datas) sem pendências; religar a publicação da `main` (T6) e a indexação (T5); consulta de domínio; compra, DNS e redirecionamento do endereço `.vercel.app` **apenas com autorização (G2)** | Checklist final no domínio definitivo; aprovação de Rafa para cada ação externa | Não iniciada |

Detalhes de cada fase ficam em `docs/FASE-N.md`, criado quando a fase começa.

## Fluxo de cada fase

Registrado por Rafa (commit `9f9501d`):

Branch própria → PR → CI verde → preview Vercel quando aplicável → relatório/capturas → revisão de Rafa → aprovação explícita → merge. Fase seguinte somente após aprovação da anterior. **Nenhum agente faz merge sem autorização explícita de Rafa.**

## Validações técnicas obrigatórias

Registrado por Rafa (commit `9f9501d`):

Versões exatas e compatibilidade de Next/React/TS/Tailwind e ferramentas devem ser verificadas na implementação, não presumidas. Prototipar dois layouts raiz e catch-all 404 na versão instalada. Mudanças que alterem requisito aprovado precisam de registro e aprovação.

## Matriz visual e critérios mensuráveis

Detalhados em [`VALIDATION.md`](VALIDATION.md). A matriz registrada por Rafa (`320×568; 375×548; 390×844; 768×1024; 1024×768; 1280×720; 1440×900; 1920×1080`) está contida na de `VALIDATION.md`; a diferença é que lá o iPhone 12–14 aparece pelo viewport **efetivo** do Safari (390 × 664) em vez do tamanho total da tela (390 × 844), e o Galaxy A15 de Rafa entra como perfil próprio (E3).
