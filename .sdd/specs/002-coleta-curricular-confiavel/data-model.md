# Dados
state.curriculumRuns é array opcional; ausente significa nenhuma avaliação.
Run: id, referenceId, startedAt, finishedAt?, status, limits, pages[], links[], gaps[], expectedCourses (number|null), verifiedCourses, courses[], markdown, derivedMaterialId.
Page: url, parentUrl, kind, accessStatus, title, materialId, originalPath, module evidence, evaluation.
Module: title, topics[], locator, scope=curriculum, materialId, sourceUrl; cada painel pode referenciar um material distinto.
Link: url, parentUrl, text, kind=component/outline/document, status, reason.
Gap: url, reason, nextAction.
Curso agregado é página component; sem componentes, página com ementa própria é curso. Total desconhecido permanece null; existência de quatro links sem declaração de total não prova exaustividade.
