# ADR-003: Arquivos originais em armazenamento privado de objetos

## Status

Proposta — aguardando conclusão da discussão arquitetural. Não autoriza contratação, deploy, chamadas pagas ou migração de dados.

## Date

2026-12-02

## Context

Os insumos incluem MD, TXT, HTML, PDF, Word e planilhas; EPUB está previsto posteriormente. Arquivos originais precisam manter bytes, identidade e proveniência. Seu conteúdo não deve ficar condicionado ao formato interno de um modelo.

## Proposed Decision

- Usar armazenamento de objetos para originais e derivados persistidos; propor Supabase Storage privado inicialmente.
- Guardar cada original como objeto imutável identificado; novas versões recebem objetos distintos. Persistir SHA256, tamanho, MIME, nome original, fonte, data e chave do objeto no PostgreSQL.
- Isolar objetos por conta/programa, com autorização de acesso e download. Deduplicação inicial fica limitada ao contexto autorizado; não revelar existência de arquivos de outras contas por hash.
- Conservar MD/TXT/HTML originais como arquivos, mesmo quando seu texto também é indexado no banco.
- Derivados e trechos apontam ao original, versão da extração e localização (página, seção, aba). HTML não deve executar conteúdo ativo na aplicação.
- Banco e armazenamento não formam uma transação única: usar ciclo explícito de upload/validação/registro e reconciliação de falhas/órfãos.
- Backup e restauração precisam cobrir banco E objetos, com manifesto de integridade; backup do banco não equivale a backup dos arquivos.

## Alternatives Considered

- Binários/base64 nas tabelas principais: possível, mas mistura ciclo de arquivos e dados transacionais, aumenta volume e acoplamento de backups.
- Disco local como armazenamento definitivo: manter como adaptador de desenvolvimento/legado; não depender dele para serviço web multiusuário.
- URLs públicas permanentes: rejeitadas para materiais privados.
- Guardar apenas texto extraído: perde o original e não satisfaz proveniência.

## Consequences

Positivas: preservação de formatos, isolamento e evolução de parsers sem perder fonte.
Negativas: coordenação entre dois armazenamentos; custos de volume/tráfego e rotinas próprias de backup/restauração.

## Migration and Revisit Conditions

Copiar arquivos legados sem remover fontes; comparar contagem, tamanho e hash de todos os objetos. Ativar acesso pela nova conta só após vínculo autorizado. Adaptador de storage permite mudar fornecedor sem trocar identidade dos materiais.

## Open Decisions

Provedor/região, limites de arquivo e retenção/backup a definir antes de contratar. Nenhuma migração autorizada por esta proposta.

## Sources

[Storage — Supabase](https://supabase.com/docs/guides/storage)
[Buckets privados — Supabase](https://supabase.com/docs/guides/storage/buckets/fundamentals)

