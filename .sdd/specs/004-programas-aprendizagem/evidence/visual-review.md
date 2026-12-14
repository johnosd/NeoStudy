# Revisão independente
Capturas reais home-real-desktop/mobile e research-real-desktop/mobile inspecionadas; código e evidências consultados.
Disposição inicial: fix pontual, sem bloqueio visual ou necessidade de reconstrução.
1. aria-labelledby da pesquisa referia ID ausente: título dinâmico passou a receber research-title.
2. Erro de Pesquisar novamente removia painel: alerta agora preserva título e botão reabilitado.
E2E comprovou ambas as correções: accessibleResearchName e retryErrorPreservesPanel em browser.json.
Veredito do revisor: **ambos resolved; ship**, sem necessidade de recaptura por mudanças não visuais.
Capturas da pesquisa real usam servidor de leitura isolado com CTA de nova pesquisa desabilitado deliberadamente; painel principal4317 tem pesquisador ativo, confirmado em real-ui.json.
Documenter comparou CSS/código/capturas e atualizou somente DESIGN.md/sidecar, preservando paleta e sem snippets/rampas artificiais novos.
Sem aparelho físico, leitor de tela ou alegação de auditoria completa WCAG.
