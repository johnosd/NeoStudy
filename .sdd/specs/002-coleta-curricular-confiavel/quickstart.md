# Verificação
1. node scripts/check-contract-tests.cjs --slug 002-coleta-curricular-confiavel
2. node --test tests/contracts/002-coleta-curricular-confiavel.test.cjs tests/cursos/curriculum.test.cjs
3. node --test tests/cursos/curriculum-browser.test.cjs (fixture local, sem rede externa).
4. CLI curriculum com config de hosts e Playwright; report curricular em nova sessão.
5. DSA: índice em data/cursos, quatro componentes, módulos/tópicos ou lacunas e hashes anteriores preservados.
Navegador e instalação são opcionais ao núcleo; módulo Playwright precisa ser fornecido. Sem OCR/adapter de PDF, documento preservado fica pendente de extração/revisão. Não submeter dados pessoais.

## Resultado real
2026-12-02: DSA 4/4, 77 seções, 1729 itens; 24 hashes anteriores preservados, 119 materiais verificados. Evidência em evidence/real-validation.md. CLI em processo novo confirmada. Consulte dsa-ementas.md na coleção principal. Demais fontes explicitamente não avaliadas curricularmente.
