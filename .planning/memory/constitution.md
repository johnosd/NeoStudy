# Constitution — NeoStudy

Version: 1.0.0 | Ratified: 2026-12-02 | Last amended: 2026-12-02

## Princípios Fundamentais

### I. Originais e proveniência

O projeto DEVE preservar os materiais originais obtidos e registrar fonte, data e forma de obtenção. Traduções, resumos e outras transformações DEVE ser identificadas como derivados e nunca substituir a evidência original. Cada artefato persistido DEVE ter identidade verificável por hash de seus bytes.

### II. Cobertura honesta

O projeto DEVE distinguir material integral em relação à fonte, parcial, pendente, indisponível e com falha. DEVE declarar lacunas e incertezas, sem inventar conteúdo ou reputação. Concluir uma execução não DEVE ser apresentado como prova de cobertura integral.

### III. Regras independentes das ferramentas

O projeto DEVE separar regras de negócio e persistência dos comandos, skills e mecanismos de acesso externo. O núcleo DEVE ser utilizável por outro ponto de entrada, inclusive uma futura aplicação web, sem depender de uma conversa ou de uma ferramenta específica. Testes de negócio DEVE poder executar sem rede.

### IV. Preservação e retomada

O projeto DEVE preservar dados existentes em retomadas, falhas e reexecuções. Novos projetos DEVE ter identificadores distintos; novas versões de evidências DEVE conservar as anteriores. A execução DEVE tornar explícita a seleção do projeto e impedir gravações fora dele por nomes ou caminhos de artefatos.

### V. Qualidade verificável

Cada mudança DEVE ter validação proporcional ao comportamento alterado e registrar comandos, resultados e limitações. Contratos travados DEVE permanecer íntegros na execução. Evidências simuladas, locais e de acesso externo real DEVE ser distinguidas; testes locais não comprovam uma integração real.

## Restrições do Projeto

- Produto: apoio à criação de cursos a partir de referências verificáveis.
- Base inicial aprovada: skills/comandos com núcleo reutilizável em Node.js, seguindo as convenções existentes. A stack da aplicação web permanece em aberto.
- Operação inicial: local, por uma pessoa, sem deploy nesta fase. Isso não obriga a projetar autenticação ou multi-tenancy antecipadamente.
- Serviços pagos e envio de dados pessoais exigem autorização explícita. Nesta primeira feature, fontes que exigem e-mail, cadastro ou login geram pendência manual.
- Preservar os dados e scripts existentes, inclusive os de vagas. A primeira feature não migra a pasta de exemplo nem renomeia `data/vagas` existente.

## Fluxo de Desenvolvimento

1. Especificar comportamento e aceite em `spec.md`.
2. Planejar sob esta constitution, criar contratos quando pertinentes e verificar que falham pela ausência da implementação.
3. Executar pelas tasks, preservando contratos e registrando evidências por fase.
4. Convergir implementação e documentos antes de declarar a feature concluída.

### Pre-Acceptance Checklist

- Testes automatizados pertinentes aprovados e contratos com hashes íntegros.
- Fluxo ponta a ponta verificado, incluindo estados de erro/pendência relevantes.
- Para integrações externas alteradas, evidências reais de acesso/coleta; resultados locais ou simulados identificados separadamente.
- Persistência e retomada verificadas sem perda dos dados anteriores.
- Documentação operacional e limitações atualizadas; pendências abertas explícitas. Uma pendência de evidência obrigatória impede declarar conclusão integral.
- Build, tipos e lint são gates somente quando existirem ferramentas correspondentes no projeto; sua ausência deve ser declarada, sem inventar comandos.

## Governança

Emendas exigem decisão explícita registrada. MAJOR altera ou remove princípios; MINOR acrescenta regras; PATCH esclarece redação sem mudar obrigações. Mudanças de spec ou plano não alteram esta constitution implicitamente.

## Ratificação

Princípios I–V, Node.js inicial com stack web aberta, operação local individual e critérios de conclusão aprovados pelo usuário na entrevista de 2026-12-02 durante `sdd-plan`. Os hashes operacionalizam preservação e proveniência; não estabelecem autenticidade do publicador.
