# Neo Study
## Definição revisada do MVP

**Objetivo:** provar valor e disposição a pagar antes de construir o ecossistema completo.

## 1. Hipótese principal

Instrutores, consultores e pequenas equipes de treinamento técnico pagarão por uma ferramenta que transforma referências confiáveis em um currículo alinhado a competências e capítulos práticos, com rastreabilidade e aprovação humana.

Essa hipótese é recomendada para teste, não um fato de mercado.

## 2. Usuário inicial

**Perfil proposto:** instrutor técnico, consultor ou responsável por capacitação que cria treinamentos recorrentes.

Problemas a validar:
- Pesquisa e curadoria tomam tempo.
- Ementas são produzidas sem relação explícita com evidências.
- Conteúdo fica desconectado de objetivos e avaliações.
- É difícil revisar citações e manter versões.
- Produzir exercícios práticos consistentes é trabalhoso.

Não começar atendendo simultaneamente autodidata, marketplace, escola, universidade e departamento de RH.

## 3. Promessa do MVP

"Transformar suas referências em um currículo estruturado e um primeiro capítulo com objetivos, citações e prática, mantendo você no controle das decisões."

Não prometer:
- Curso completo profissionalmente certificado.
- Garantia de empregabilidade.
- Pesquisa universal de mercado.
- Execução de código ou auditoria de repositório.
- Eficácia pedagógica comprovada.
- Publicação comercial ou marketplace.

## 4. Fluxo vertical obrigatório

```mermaid
flowchart TD
    A[Briefing] --> B[Adicionar PDF e URL]
    B --> C[Extrair e curar fontes]
    C --> D[Entrevistar ou descrever público]
    D --> E[Propor competências e objetivos]
    E --> F[Gerar ementa com evidências]
    F --> G{Aprovação humana}
    G -->|Revisar| F
    G -->|Aprovar| H[Gerar um capítulo]
    H --> I[Gerar exercício e rubrica]
    I --> J[Validar citações e objetivos]
    J --> K[Revisar e publicar privadamente]
```

O curso FDE é um cenário de aceitação. Os números dos mockups não são evidências de pesquisa real.

## 5. Priorização

### P0, indispensável

- Login e espaço pessoal.
- Criar curso e briefing.
- Upload de PDF e cadastro de URL pública.
- Extração, hash, curadoria e busca.
- Entrevista curta ou descrição manual.
- Contexto estruturado editável.
- Objetivos e competências.
- Ementa editável, versionada e aprovável.
- Geração de um capítulo.
- Citações vinculadas a chunks reais.
- Uma atividade simples e rubrica.
- Validação determinística e revisão humana.
- Pré-visualização privada.
- Tarefas persistidas, logs e telemetria de custo.
- Limites de consumo e créditos simulados.
- Testes de isolamento e recuperação.

### P1, depois de validar

- Pesquisa web mais ampla.
- Pesquisa de vagas e mercado.
- Análise de gaps mais rica.
- Produção em lote de capítulos.
- Colaboração e revisão por pares.
- Progresso de aluno e tutor contextual.
- Cobrança real, assinaturas e recargas.
- GitHub App somente leitura.
- Sandbox limitado, após threat model e prova de isolamento.

### P2, expansão

- Multimídia, slides, narração e vídeo.
- SCORM/LTI e exportações.
- Equipes, permissões avançadas e analytics.
- Marketplace e comercialização.
- Certificados com escopo e evidências claros.
- Integrações externas.

### P3, experimental

- Agentes autônomos de longa duração.
- Banca virtual automatizada.
- Avatares e voz personalizada.
- Execução autônoma de código e agentes em repositórios.
- Geração multimídia em lote.

## 6. O que não construir agora

- Um servidor por agente.
- Kubernetes.
- Banco vetorial separado.
- Temporal e LangGraph juntos.
- Redis e Celery se PGMQ atender.
- Marketplace.
- App mobile nativo.
- Vídeo e voz.
- Sandbox de programação.
- GitHub com escrita.
- Sistema de certificados.
- Painéis administrativos extensos.

## 7. Critérios de sucesso

As metas abaixo são metas de piloto a calibrar, não previsões.

| Dimensão | Critério proposto |
|---|---|
| Ativação | 70% dos participantes chegam a uma primeira proposta curricular. |
| Aprovação | 60% aprovam uma ementa após até duas rodadas de revisão. |
| Fundamentação | 95% dos marcadores de citação resolvem para uma fonte real. |
| Suporte | Pelo menos 80% das afirmações amostradas são consideradas sustentadas por revisores. |
| Qualidade | Média mínima 4/5 em rubrica calibrada com dois revisores. |
| Custo | p95 por capítulo dentro do teto definido antes do piloto. |
| Confiabilidade | Zero cobrança duplicada e zero perda de artefato aprovado. |
| Segurança | Zero acesso cruzado em testes de tenant, storage e RAG. |
| Experiência | Usuário consegue retomar o fluxo sem intervenção técnica. |
| Comercial | Obter pagamento, depósito ou compromisso verificável de parte dos participantes. |
| Retenção | Medir retorno em 30 dias e repetição de criação, sem assumir meta antes do piloto. |
| Aprendizagem | Medir pré/pós-teste e tarefa prática; piloto pequeno não prova causalidade. |

## 8. Desenho do piloto

- Recrutar 8 a 12 instrutores/consultores como amostra qualitativa inicial.
- Selecionar 2 a 3 cursos técnicos reais.
- Limitar cada curso a 1 módulo e 2 capítulos.
- Exigir pelo menos 3 fontes relevantes por curso, quando disponíveis.
- Fazer revisão humana de citações e qualidade.
- Comparar tempo e retrabalho com o processo atual do participante.
- Oferecer plano piloto pago ou proposta de preço após uso, evitando medir apenas elogios.
- Registrar motivos de abandono, correções e uso de fontes.

A amostra não é suficiente para estimar mercado total ou provar aprendizagem de longo prazo.

## 9. Critério de interrupção ou revisão

Rever a proposta se:
- Usuários preferirem ferramentas genéricas e não valorizarem a rastreabilidade.
- A maioria não aprovar os currículos sem reescrever quase tudo.
- Citações não forem confiáveis.
- Custo p95 superar o valor que o usuário aceita pagar.
- O uso for pontual, sem repetição.
- A tarefa de criar cursos não for frequente no segmento escolhido.

## 10. Primeiro resultado demonstrável

Um usuário fornece um PDF e um objetivo. O sistema devolve uma proposta de currículo com objetivos, competências, justificativas e citações que abrem os trechos originais. O usuário edita e aprova. O sistema gera um capítulo com uma atividade e uma rubrica. O usuário revisa e publica em privado.

Esse resultado é suficiente para testar a hipótese central sem construir todos os módulos.
