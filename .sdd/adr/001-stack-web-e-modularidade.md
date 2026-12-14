# ADR-001: Aplicação web TypeScript com Next.js e núcleo independente

## Status

Proposta — aguardando conclusão da discussão arquitetural. Não autoriza contratação, deploy, chamadas pagas ou migração de dados.

## Date

2026-12-02

## Context

O projeto tem núcleo Node.js CommonJS, painel HTML/JS e dados locais. A 005 introduz landing, Google login, workspace privado e entradas de documentos. O usuário priorizou serviços gerenciados para poucos usuários, sem contratar/publicar agora.

## Proposed Decision

- Adotar Next.js com React e TypeScript para landing, workspace e API de interação.
- Organizar como aplicação modular: identidade, programas, acervo, pesquisas, processamento e créditos; manter contratos de domínio independentes de Next.js e LangChain.
- Worker Node.js em processo separado para tarefas demoradas; compartilhar regras e tipos, sem criar microserviços de negócio neste momento.
- Reaproveitar núcleo existente por adaptadores, migrando progressivamente módulos tocados; não reescrever os scripts/dados legados em bloco.
- Hospedagem da web e do worker permanece em aberto: pode exigir serviços distintos. Usar Next.js não obriga hospedagem em Vercel.

## Alternatives Considered

- Manter servidor HTTP/HTML atual: menor mudança imediata, mas exige construir mais estrutura de navegação, autenticação e estado para a evolução prevista.
- SPA separada de uma API independente: viável, mas acrescenta fronteira de sessão, contratos e implantação antes de haver necessidade concreta.
- Backend inteiramente Python: útil em processamento especializado, mas troca a base principal sem requisito que justifique; componentes auxiliares futuros podem usar Python.
- Microserviços: adiados pelo custo operacional e de consistência para equipe/MVP pequenos.

## Consequences

Positivas: uma linguagem principal, reaproveitamento do núcleo, suporte a páginas públicas e fluxos autenticados.
Negativas: framework e build adicionais; fronteiras servidor/cliente precisam ser respeitadas; processo worker é um componente operacional a manter.

## Migration and Revisit Conditions

Introduzir a nova entrada web mantendo acervo local preservado. Revisitar separação de serviços se surgirem equipes, escala ou requisitos de isolamento independentes.

## Open Decisions

Aprovação da proposta técnica e detalhamento no sdd-plan.

## Sources

[Server and Client Components — Next.js](https://nextjs.org/docs/app/getting-started/server-and-client-components)

