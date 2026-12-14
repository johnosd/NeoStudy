# Backlog

## Ideias Futuras

## Features

| Slug | Feature | Status | Spec | Progresso |
| --- | --- | --- | --- | --- |
| 005-entrada-web-research-kit | Entrada web e Research Kit | Especificada | [.sdd/specs/005-entrada-web-research-kit/spec.md](../.sdd/specs/005-entrada-web-research-kit/spec.md) | — |
| 004-programas-aprendizagem | Programas de aprendizagem e pesquisa | Convergida | [.sdd/specs/004-programas-aprendizagem/spec.md](../.sdd/specs/004-programas-aprendizagem/spec.md) | 8/8 (100%) |
| 003-painel-cursos | Painel local de cursos | Convergida | [.sdd/specs/003-painel-cursos/spec.md](../.sdd/specs/003-painel-cursos/spec.md) | 7/7 (100%) |
| 002-coleta-curricular-confiavel | Coleta curricular confiável | Convergida | [.sdd/specs/002-coleta-curricular-confiavel/spec.md](../.sdd/specs/002-coleta-curricular-confiavel/spec.md) | 8/8 (100%) |
| 001-pesquisa-cursos-referencia | Pesquisa de cursos de referência e coleta de conteúdos programáticos | Implementada | [.sdd/specs/001-pesquisa-cursos-referencia/spec.md](../.sdd/specs/001-pesquisa-cursos-referencia/spec.md) | 29/29 (100%) |

## Melhorias Ad-hoc

| Data | Área | Resumo |
| --- | --- | --- |
| 2026-12-07 | Inicialização local | Criado `.tools/start.sh` para iniciar interface e API pelo servidor existente, verificar Node.js 22+, resolver a raiz independentemente do diretório atual e repassar argumentos; uso documentado no README. Validação: `bash -n .tools/start.sh` e `sh -n .tools/start.sh` aprovados; inicialização real via `sh` a partir de outro diretório, com raiz temporária, `--port 0` e `--no-research`, retornou HTTP 200 para HTML, JavaScript e API e confirmou pesquisa desabilitada. Processo encerrado e pasta temporária removida. Build, tipos e lint não se aplicam: não há ferramentas correspondentes na raiz. Pesquisa externa não executada. |
