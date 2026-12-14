# API adicional
GET /api/projects inclui researchAvailable e learning por programa; o formato anterior permanece.
POST /api/projects {prompt,name?,requestId?} cria projeto e agenda pesquisa, HTTP202. root vem somente da configuração do servidor; corpo não escolhe caminhos.
GET /api/projects/:guid/research retorna solicitação, estado, execuções, consultas, limites e pesquisas legadas.
POST /api/projects/:guid/research agenda nova tentativa,409 se já ativa.
GET /api/projects/:guid/research-evidence/:id entrega registro original verificado como anexo, sem aceitar caminho arbitrário.
Mecanismo ausente:503 antes da criação; a interface desabilita iniciar pesquisa e informa configuração pendente. Mesmas restrições de Host/Origin/cabeçalho local da API003.
