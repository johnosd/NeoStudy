# Neo Study
## Segurança, privacidade e matriz de riscos

**Data:** 08/12/2026  
**Status:** análise de ameaças de planejamento, não teste de invasão.

## 1. Ativos e fronteiras

Ativos:
- Currículos, fontes, arquivos e artefatos.
- Conversas, currículos enviados e dados de perfil.
- Credenciais, tokens e chaves de provedores.
- Carteiras, cotações, reservas e ledger.
- Repositórios GitHub futuros.
- Resultados de avaliação e progresso.
- Prompts, schemas, modelos e traces.

Fronteiras:
1. Navegador e API.
2. API e banco.
3. API e storage.
4. Worker e fila.
5. Worker e provedores de IA.
6. Serviço de coleta e URLs externas.
7. Agente e ferramentas.
8. Tenant A e tenant B.
9. Sandbox e ambiente de aplicação.
10. Sistema de billing e gateway de pagamento.

## 2. Referenciais

A auditoria usa:
- OWASP Top 10:2025 para aplicações web.
- OWASP Top 10 for LLM Applications 2026.
- OWASP SSRF Prevention Cheat Sheet.
- LGPD e regulamentação de transferência internacional da ANPD.
- Guia de segurança da ANPD para agentes de tratamento de pequeno porte.

Referências:
- https://top10.owasp.org/2025/pt-BR/0x00_2025-Introduction/
- https://genai.owasp.org/top-10-for-llm-applications-2026/
- https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024
- https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte

### 2.1 Mapeamento explícito do OWASP Top 10:2025

| Categoria | Aplicação no Neo Study | Controle prioritário |
|---|---|---|
| A01 Broken Access Control | Vazamento entre tenants, IDs manipulados, SSRF e acesso a fontes | RLS, autorização por recurso, filtros no RAG e proteção SSRF |
| A02 Security Misconfiguration | Storage público, CORS, headers, chaves e ambientes | Baseline seguro, revisão de configuração e varredura |
| A03 Software Supply Chain Failures | Dependências, imagens, CI/CD, prompts e ferramentas externas | Lockfiles, SBOM, scanner, pinagem e revisão de fornecedores |
| A04 Cryptographic Failures | Dados pessoais, tokens, backups e tráfego | TLS, criptografia em repouso, gestão e rotação de chaves |
| A05 Injection | SQL, HTML, prompt injection e conteúdo de documentos | Queries parametrizadas, escaping, validação e isolamento de instruções |
| A06 Insecure Design | Agente com poderes excessivos, billing sem teto e ausência de aprovação | Threat modeling, limites e confirmação humana |
| A07 Authentication Failures | Sessões, recuperação de conta, tokens e integrações | Provedor de identidade, MFA para funções críticas e revogação |
| A08 Software or Data Integrity Failures | Artefatos alterados, citações inventadas, eventos duplicados | Hash, versionamento, assinatura de webhooks e idempotência |
| A09 Logging and Alerting Failures | Incidente sem detecção ou traces com dados sensíveis | Logs redigidos, correlação, alertas e retenção mínima |
| A10 Mishandling of Exceptional Conditions | Retry infinito, falha parcial, saldo inconsistente e worker órfão | Estados explícitos, timeouts, retries limitados e reconciliação |

## 3. Matriz de riscos

Escalas: probabilidade e impacto de 1 a 5. Gravidade é avaliação qualitativa do risco residual antes de controles comprovados.

| Risco | Prob. | Impacto | Gravidade | Controle preventivo | Detecção e resposta |
|---|---:|---:|---|---|---|
| Vazamento entre tenants | 3 | 5 | Crítico | RLS, FK composta, autorização server-side | Testes cruzados, alertas, revogar sessões |
| Prompt injection em PDF/site | 4 | 4 | Crítico | Conteúdo externo tratado como dado, tool allowlist | Corpus adversarial, bloquear ferramenta e registrar |
| SSRF na ingestão de URL | 3 | 5 | Crítico | Bloquear IP privado, metadata, redirects e protocolos | Logs de DNS/IP, bloquear coleta e investigar |
| Vazamento de credenciais | 3 | 5 | Crítico | Cofre de segredos, rotação, sem segredo em prompt | Scanner, alerta, revogação imediata |
| Uso excessivo de ferramentas | 3 | 4 | Alto | Limite de chamadas, custo, tempo e escopo | Detecção de loops, interromper tarefa |
| Saída LLM malformada | 4 | 3 | Alto | Schema, validação e escape | Erro de validação, retry limitado |
| Upload malicioso | 3 | 4 | Alto | MIME real, tamanho, quarentena, extração isolada | Scanner, bloquear objeto |
| Envenenamento de base de conhecimento | 3 | 4 | Alto | Curadoria, origem, versão e hash | Revisão de fonte, retirar versão |
| Exposição em traces | 3 | 4 | Alto | Redação, minimização, retenção curta | Auditoria de traces, apagar e restringir |
| Fraude de créditos | 3 | 5 | Crítico | Ledger append-only, atomicidade e idempotência | Reconciliação, alertas de saldo |
| Reentrega de job com efeito duplicado | 4 | 4 | Alto | Idempotency key, fencing token e constraints | Eventos duplicados, reconciliação |
| Abuso de pesquisa/custos | 4 | 4 | Alto | Quotas, cache, limites por tenant | Anomalia de consumo, suspender tarefa |
| Execução de código malicioso futura | 3 | 5 | Crítico | Sandbox microVM, sem segredos, rede bloqueada | Telemetria isolada, destruir sandbox |
| GitHub com escopo excessivo | 2 | 5 | Alto | GitHub App, repo selecionado, read-only | Auditoria de instalação e revogação |
| Dependência comprometida | 3 | 4 | Alto | Lockfiles, SBOM, pinagem e scanner | Alertas CVE, rollback |
| Direitos autorais violados | 3 | 4 | Alto | Política de ingestão, direitos e remoção | Reclamação, retirar fonte/artefato |
| Falha de backup | 2 | 5 | Alto | Backup automático e teste de restauração | Exercício de recuperação |
| Dados pessoais sem base/finalidade | 3 | 5 | Crítico | Inventário, minimização, base legal e retenção | Auditoria e canal do titular |

## 4. Prompt injection

Fontes externas podem conter texto que tente:
- Ignorar instruções de sistema.
- Solicitar dados de outros cursos.
- Exfiltrar prompts, segredos ou arquivos.
- Induzir chamada de ferramenta.
- Alterar citações ou evidências.
- Solicitar publicação ou cobrança.

Controles:
1. Separar instruções de sistema e conteúdo externo.
2. Marcar trechos recuperados como não confiáveis.
3. Não colocar segredos no contexto do modelo.
4. Ferramentas só recebem argumentos tipados.
5. Cada ferramenta revalida identidade, tenant, escopo e permissão.
6. Agentes não acessam ledger, SQL arbitrário ou publicação.
7. Aprovação humana para ação de impacto.
8. Limitar chamadas, duração e custo.
9. Avaliar corpus adversarial em CI.
10. Não confiar em classificador de prompt injection como defesa única.

## 5. SSRF e ingestão

A coleta de URLs é superfície de ataque importante. O serviço deve:
- Permitir apenas HTTP/HTTPS.
- Resolver DNS e validar IP antes de conectar.
- Revalidar cada redirect.
- Bloquear loopback, RFC1918, link-local, multicast e endpoints de metadata.
- Canonicalizar IPv4, IPv6 e endereços mapeados.
- Limitar tamanho, redirects, MIME e tempo.
- Não aceitar URLs com credenciais embutidas.
- Não encaminhar cookies ou cabeçalhos internos.
- Usar egress controlado.
- Não abrir portas internas.

Preferir allowlist de domínios quando a função permitir. O bloqueio por denylist isolada é insuficiente.

## 6. Multi-tenancy e Supabase

- `organization_id` obrigatório em entidades privadas.
- RLS por tabela e operação.
- Testes `select`, `insert`, `update`, `delete` para anon e authenticated.
- Chaves secret/service role nunca no browser.
- Backend revalida JWT e permissão.
- Não confiar em `user_metadata` editável para papéis.
- Storage privado e path com tenant.
- URLs assinadas curtas.
- RAG aplica filtros de tenant antes da similaridade.
- SSE filtra por autorização.
- Testes com IDs manipulados e curso de outra organização.

O uso de service role pode ignorar RLS. O backend precisa ter controles explícitos e credenciais protegidas.

## 7. Segurança de agentes e ferramentas

- Tool registry com allowlist.
- Ferramenta por capacidade, não por agente livre.
- Sem shell no MVP.
- Sem SQL arbitrário.
- Sem acesso a credenciais.
- Sem ferramenta de billing para o modelo.
- Limites por tarefa, usuário e tenant.
- Saídas validadas.
- Ferramentas com side effects exigem idempotência e autorização.
- Registro de quem autorizou a ação.

## 8. Sandbox e GitHub futuros

E2B publica isolamento por microVM, mas o produto ainda precisa configurar limites, egress, identidade, retenção e integração de forma segura.

Requisitos:
- Sandbox efêmero por execução.
- Sem credenciais do backend.
- Sem acesso ao banco ou metadata.
- Egress bloqueado por padrão.
- CPU, memória, disco e tempo limitados.
- Destruição após uso.
- Logs separados.
- Testes de isolamento e tentativa de exfiltração.
- Não confiar apenas no provedor.

Para GitHub, preferir GitHub App com repositórios escolhidos e permissão read-only. Evitar OAuth amplo com escopo `repo` quando uma GitHub App puder limitar acesso.

## 9. LGPD e direitos

Dados potenciais: nome, email, currículo, entrevistas, preferências, progresso, respostas, repositórios e dados de equipe.

Ações:
- Mapear controlador, operador e suboperadores.
- Definir finalidade e base legal por operação.
- Coletar apenas dados necessários.
- Informar uso de modelos e fornecedores.
- Definir retenção e exclusão.
- Atender direitos dos titulares.
- Registrar operações de tratamento.
- Avaliar necessidade de RIPD.
- Contratos de operador e subprocessadores.
- Plano de incidentes.
- Revisar transferência internacional conforme Resolução CD/ANPD nº 19/2024.
- Verificar região e política de retenção de cada fornecedor.

Não assumir que consentimento é sempre a única base legal. Não afirmar conformidade apenas por usar Supabase ou um provedor de IA. A análise jurídica deve ser feita com profissional habilitado.

## 10. Direitos autorais e fontes

- Usuário declara que tem direito de enviar material.
- Não contornar paywall.
- Não baixar livros ou cursos inteiros sem autorização.
- Preservar metadados, licença, autoria e origem.
- Distinguir texto original, resumo e inferência de IA.
- Armazenar somente o conteúdo permitido.
- Política de reclamação, contestação e remoção.
- Não reproduzir ementas protegidas como curso próprio.
- Direitos de voz e imagem exigem autorização específica.

## 11. Operação e resposta a incidentes

Runbooks:
- Vazamento de tenant.
- Segredo exposto.
- Prompt injection com ferramenta.
- SSRF.
- Job órfão.
- Divergência de ledger.
- Provedor indisponível.
- Ransomware ou exclusão acidental.
- Reclamação de direitos autorais.
- Pedido de exclusão de dados.

Métricas:
- Tentativas de acesso negadas.
- Falhas de RLS.
- SSRF bloqueado.
- Ferramentas rejeitadas.
- Custo por tenant.
- Retries e loops.
- Jobs presos.
- Reservas pendentes.
- Divergências de ledger.
- Exposição de dados em traces.

## 12. Conclusão

O risco mais grave é vazamento de dados entre cursos e organizações, seguido por prompt injection com excesso de agência, SSRF, fraude de créditos e execução de código futura. O MVP deve ser desenhado para não permitir que o modelo atravesse fronteiras de autorização. A arquitetura proposta tem bons princípios, mas os controles precisam virar testes automatizados e runbooks antes de qualquer piloto com documentos reais.
