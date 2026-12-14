# ADR-004: Google login e isolamento por criador

## Status

Proposta — aguardando conclusão da discussão arquitetural. Não autoriza contratação, deploy, chamadas pagas ou migração de dados.

## Date

2026-12-02

## Context

O usuário aprovou contas individuais com programas privados, vinculação explícita do acervo legado e serviços gerenciados. A visão futura distingue criador de aluno. Login não concede autorização para consumir a antiga conta Codex.

## Proposed Decision

- Propor Supabase Auth com Google como provedor de identidade inicial.
- Cada programa pertence a um criador autenticado. Vincular propriedade a ID estável interno, sem usar e-mail como autorização principal.
- Validar sessão/autorização no servidor; aplicar políticas de acesso às tabelas e objetos como defesa adicional.
- O worker deve executar sob contexto do criador/programa/tarefa autorizado. Credencial administrativa não elimina a obrigação de escopo, pois pode contornar políticas de linha.
- Segredos permanecem no servidor; não expor chaves de API de modelos ou credenciais administrativas ao navegador.
- Conceder apenas permissões necessárias ao login; Google login não implica acesso ao Drive.
- Vinculação de legado exige responsável autorizado, seleção, confirmação de destino e auditoria. Não atribuir acervo ao primeiro login.
- Na 005 o fluxo é do criador. Papéis e concessões de acesso para alunos serão especificados depois; aluno não é pagador implícito de créditos.

## Alternatives Considered

- Implementar Google OAuth e sessões inteiramente próprios: mais controle, mas maior responsabilidade de segurança/operação sem necessidade inicial.
- Somente controle na interface: não protege requisições diretas ou arquivos.
- Confiar exclusivamente em políticas de banco usando credencial administrativa: incorreto, pois a credencial privilegiada pode ignorá-las.

## Consequences

Positivas: identidade gerenciada e política de propriedade coerente entre banco, arquivos e execução.
Negativas: configuração OAuth, testes de sessão e políticas exigem validação real; dependência do serviço de identidade.

## Migration and Revisit Conditions

Manter IDs de programa e controlar associação às contas. O painel local antigo não pode permanecer exposto como atalho sem autenticação para os mesmos dados. Revisitar organizações/equipes somente com demanda de compartilhamento.

## Open Decisions

Aprovação da proposta técnica e detalhamento no sdd-plan.

## Sources

[Google login — Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)
[Row Level Security — Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security)

