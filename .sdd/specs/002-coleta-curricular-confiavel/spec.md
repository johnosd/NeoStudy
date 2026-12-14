# Feature Specification: Coleta curricular confiável

**Feature**: 002-coleta-curricular-confiavel
**Created**: 2026-12-02
**Status**: Convergida

## Context
Derivada de .sdd/assessments/coleta-conteudo-programatico-confiavel. O usuário autorizou atuar na melhoria após confirmar insuficiência da captura DSA. Modo contínuo já autorizado. Fontes globais, originais, núcleo reutilizável e restrições anteriores permanecem.

## Scope
Incluído: descoberta curricular vinculada, captura pública renderizada, hierarquia verificável sem ruído, cobertura por partes, lacunas acionáveis, reavaliação da coleção existente e recoleta DSA.
Fora: aulas, compras, dados pessoais, autenticação, OCR obrigatório, modelo pago, frontend e varredura irrestrita.

## User Scenarios & Testing
### US1 — P1: Saber se o material é útil
Marketing ou menu extenso deve resultar em conteúdo insuficiente. Ementa deve apresentar módulos e tópicos rastreáveis. Legado sem avaliação aparece como não avaliado.
### US2 — P1: Encontrar as partes do programa
Seguir trilha, componentes e ementas; expandir acordeões públicos; mostrar links não percorridos. Um componente ausente impede integralidade.
### US3 — P2: Consultar uma coleta confiável
Markdown curricular e relatório com originais. Retomada preserva versões. DSA: quatro componentes detalhados ou com lacuna explícita.

## Requirements
### Functional Requirements
- FR-001: Distinguir arquivo obtido, conteúdo curricular e cobertura verificada.
- FR-002: Menus, formulários, propaganda e títulos vazios NÃO DEVEM comprovar ementa.
- FR-003: Módulos/tópicos DEVE manter evidência textual, origem e vínculo ao original.
- FR-004: Navegação DEVE registrar relações e limitar páginas, profundidade, hosts e expansões.
- FR-005: Conteúdo dinâmico público DEVE ser expandido e renderizado, com falhas/limites explícitos.
- FR-006: Originais/versões DEVE permanecer íntegros; derivados identificados.
- FR-007: Cobertura DEVE agregar componentes; total desconhecido deve ser declarado, impedindo completude da formação.
- FR-008: Lacunas DEVE conter motivo, URL, próxima ação e diferenciar bloqueado/falha/indisponível/não verificado.
- FR-009: Materiais legados DEVE aparecer sem avaliação curricular até revisão explícita.
- FR-010: DSA DEVE ter quatro componentes obtidos ou com pendências específicas.
- FR-011: CLI e skill DEVE permitir repetir o fluxo para outras instituições, independente do navegador usado.
- FR-012: PDF/imagem sem extração suportada DEVE ser preservado com revisão pendente; ausência de texto não comprova ausência de currículo.

### Key Entities
Execução curricular, página original, link e papel, componente, módulo/tópico com evidência, diagnóstico, derivado.

### Measurable Outcomes
- SC-001: Zero falso positivo nos cenários de marketing/menu/ementa vazia dos contratos.
- SC-002: Cada item entregue tem artefato, URL e evidência verificável.
- SC-003: Todo link curricular descoberto fica percorrido ou com razão/ação explícitas.
- SC-004: DSA com quatro componentes e situação individual.
- SC-005: Hashes anteriores iguais após recoleta; retomada verifica novos.
- SC-006: Testes simulados, E2E local e coleta externa distintos.

## Edge Cases
Ciclos/fragmentos, redirecionamento, host externo, falha de expansão, PDF sem texto, título sem tópicos, limite, componente ausente, dados antigos.

## Assumptions
Verificada significa cobertura da publicação identificada; não atesta qualidade de ensino. Heurísticas conservadoras e revisáveis, sem prometer exaustividade.

## Clarifications
### Sessão 2026-12-02
Escopo/aceite aprovados pelo pedido "certo vamos atuar nisso", incorporando problem.md/decision.md. Sem escolhas bloqueantes novas.
