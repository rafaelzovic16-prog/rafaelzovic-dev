# Inventário de conteúdo

> Tudo o que o site precisa mostrar e ainda não está disponível, ou que precisa de confirmação.
> **Regra C2:** nada é publicado sem fonte verificável ou confirmação de Rafa. Durante o desenvolvimento, item pendente aparece como marcador "pendente"; na publicação, o comando `check:release` falha se algum item obrigatório continuar pendente.

Atualizado em 2026-11-06. Revisado em 2026-11-14 (Fase 3): o que a home já usa e onde cada pendência aparece está em [`FASE-3.md`](FASE-3.md). Na home, toda pendência aparece como "<item> — pendente" com o atributo `data-pending`. Revisado em 2026-11-27 (correção E18): endereço do Qualyt Trend e capturas reais dos dois projetos.

---

## 1. Identidade e contato

| Item | Situação | Necessário a partir de | Bloqueia publicação | Observações |
|---|---|---|---|---|
| Nome público | Disponível | — | — | Rafa |
| Posicionamento PT/EN | Aprovado | — | — | D1/D2 em [`DECISIONS.md`](DECISIONS.md) |
| Assinatura | Aprovada | — | — | Menos ruído. Mais intenção. |
| Fotografia profissional | Pendente | Fase 3 (moldura "pendente" até lá) | Sim | Especificação em [`DESIGN-SPEC.md`](DESIGN-SPEC.md) §7. |
| URL do GitHub | **Confirmada em 2026-11-06** (E4) | Fase 3 | — | Perfil `rafaelzovic16-prog` → `https://github.com/rafaelzovic16-prog`. **Em uso na home (Contato) desde a Fase 3.** Em 2026-11-27 Rafa informou `https://github.com/rafaelzovic16`, perfil que não existe no GitHub: mantido o E4 até confirmação (F3-18). |
| URL do LinkedIn | Pendente | Fase 3 | Sim | — |
| E-mail profissional | Pendente | Fase 3 | Sim | — |
| WhatsApp | **Decisão pendente:** exibir ou não | Fase 3 | Só se Rafa decidir exibir | Nenhum número fictício. |

## 2. Textos

| Item | Situação | Necessário a partir de | Bloqueia publicação | Observações |
|---|---|---|---|---|
| Texto da seção Sobre (PT e EN) | Pendente | Fase 3 (estrutura) | Sim | Escrito por Rafa, ou rascunho aprovado por Rafa. Abertura orientada por D8. Evitar frases genéricas (Briefing §6.4). |
| "Como trabalho" (3 afirmações) | Pendente | Fase 3 | Sim | Temas aprovados: Intenção · Engenharia · Evolução. |
| Frase de cada área de competência | Pendente | Fase 3 | Sim | Cada área precisa de evidência em um estudo de caso. |
| Tecnologias "em estudo" | Pendente | Fase 3 | Não (a lista pode ficar vazia) | Informadas por Rafa. |

## 3. Projetos

### 3.1 Qualyt Trend

| Item | Situação | Observações |
|---|---|---|
| Fonte | Repositório **privado** `rafaelzovic16-prog/qualyt-trend` | Leitura apenas com autorização, na Fase 4. Sem link público (C1). **Sem informações sensíveis** (E17): o trabalho de auditoria e contenção aparece pela natureza e pelo processo, sem detalhes exploráveis, e só com problemas já corrigidos. |
| Fatos conhecidos | Só os informados, **não verificados** | Briefing: e-commerce com Next.js e Supabase, catálogo real, estrutura de dados e experiência de compra. Registro de Rafa (commit `b869a2c`): em desenvolvimento; comércio digital/catálogo de produtos mineiros e mercearia. |
| Ano, estágio atual, funcionalidades e status | Pendente | Verificados no repositório ou informados por Rafa. |
| Contexto, decisões técnicas, desafios, processo | Pendente | Base do estudo de caso. |
| Capturas reais | **Em uso desde 2026-11-27** (E18) | 4 telas do site público: página inicial, catálogo, página de produto e página inicial no celular. Sem o aviso de boas-vindas, que mostra nome e WhatsApp de contato. |
| Site público | **`https://qualyt-trend-mu.vercel.app`** (E18) | Informado por Rafa; confirmado como domínio de produção do projeto `qualyt-trend` na Vercel (consulta só de leitura) e respondendo 200 em 2026-11-27. Link "Visitar site ↗" na home e na página do projeto. O site mostra a marca "Quality Trend" (F3-19). |

### 3.2 SaldoZen

| Item | Situação | Observações |
|---|---|---|
| Fonte | Repositório **privado** `rafaelzovic16-prog/saldozen-financeiro` | Usado apenas para leitura (G3). Sem link público (C1). |
| Fatos verificados em 2026-11-05 | README, `package.json` e histórico | Fundação técnica (Fase 1) concluída. Funções de dinheiro e datas com testes (Fase 2.1) integradas à `main` em 2026-10-27. **Ainda sem login, banco de dados ou dados financeiros.** Stack em uso: Next.js, React, TypeScript, Tailwind CSS, Vitest, Playwright. Supabase **planejado, não instalado**. |
| Documentação de processo | Disponível | `docs/ROADMAP.md`, `docs/FASE-0.md`, `docs/FASE-1.md`, `docs/FASE-2.md`, CI e PRs. Base para "Processo" e "Decisões técnicas". |
| Ano, contexto, decisões e desafios | A redigir na Fase 4 | Rascunho a partir das fontes, revisado afirmação por afirmação por Rafa. |
| Capturas reais | **Em uso desde 2026-11-27** (E18) | 3 telas da aplicação executada localmente (commit `0736a23`): página inicial, prévia do painel (estrutura demonstrativa, sem dados) e página inicial no celular. |
| Demonstração | **Não existe** (verificado em 2026-11-27) | README do SaldoZen e conta Vercel sem projeto dele. "Demo não publicada" na home e na página do projeto. |

**Status do SaldoZen muda com o tempo:** os fatos acima são relidos na Fase 4 e de novo antes da publicação.

## 4. Evidências aceitas

Registrado por Rafa (commit `b869a2c`): commit/PR identificável; arquivo/documento; deploy verificável; captura real; teste automatizado/CI; demonstração verificável. Cada funcionalidade registra status (concluída/em andamento/planejada), data de verificação e evidência obrigatória se concluída.

## 5. Bloqueios de release

- [ ] Foto final.
- [x] URL GitHub confirmada (E4).
- [ ] URL LinkedIn.
- [ ] E-mail profissional.
- [ ] Decisão sobre WhatsApp.
- [ ] Texto Sobre aprovado.
- [ ] Inventário dos projetos (Fase 4). Capturas reais em uso desde 2026-11-27 (E18); refazer antes da publicação.
- [ ] Links de demonstração/repositórios, conforme visibilidade.
- [ ] Domínio e configuração externa autorizados.
- [ ] Revisão final PT/EN.
- [ ] Nome público nos dados estruturados e no Open Graph ("Rafa" ou nome completo), decisão de Rafa (Fase 5).
- [ ] E-mail: endereço existente ou no domínio (este exige serviço de e-mail), decisão de Rafa.
- [x] Favicon e ícones (Fase 3, F3-11).

## 6. Publicação

| Item | Situação | Observações |
|---|---|---|
| Domínio `rafaelzovic.dev` | Não verificado | Consulta de disponibilidade e preço na Fase 7. **Compra só com autorização de Rafa (G2).** |
| Projeto na Vercel | **Criado em 2026-11-06** (E6) | Previews protegidos; publicação automática da `main` desligada até a Fase 7 (T6); nenhuma publicação de produção. |
