'use strict';
// Uses the existing panel's text-only rendering helpers and project services.
Object.assign(state,{isHome:!new URLSearchParams(location.search).has('project'),researchTimer:null,researchStatus:null,researchAvailable:false,createRequestId:null});
$('home-view').hidden=!state.isHome;$('project-view').hidden=state.isHome;$('guide-button').hidden=state.isHome;
function learningStatus(item){return item.learning?.label||'Em criação';}
function showHome(push=true){
 clearTimeout(state.researchTimer);state.isHome=true;state.request++;
 $('home-view').hidden=false;$('project-view').hidden=true;$('guide-button').disabled=true;$('guide-button').hidden=true;document.title='NeoStudy — Programas de aprendizagem';
 if(push)history.pushState(null,'','/');
 renderHomeProjects();
}
function renderHomeProjects(){
 const query=$('learning-search').value.toLocaleLowerCase('pt-BR'),root=$('learning-projects');root.replaceChildren();
 const projects=state.projects.filter(p=>(p.name+' '+(p.learning?.prompt||'')).toLocaleLowerCase('pt-BR').includes(query));
 if(!projects.length){root.append(el('div','empty',state.projects.length?'Nenhum programa corresponde à busca.':'Você ainda não criou um programa de aprendizagem. Comece descrevendo o que quer aprender acima.'));return;}
 for(const p of projects){
  const row=el('article','learning-row'),title=el('div');title.append(el('h3','',p.name));
  if(p.learning?.prompt)title.append(el('p','',p.learning.prompt));
  title.append(el('p','subtle',(p.historical?'Coleção histórica · ':'')+'Atualizado em '+date(p.learning?.updatedAt)+' · '+p.id.slice(0,8)));
  const status=el('div','program-state');status.append(badge(learningStatus(p),p.learning?.status||'draft'),el('span','subtle','Programa em criação'));
  const counts=el('div','row-references',p.referenceCount+' cursos de referência');
  const open=el('button','',p.learning?.status==='running'?'Acompanhar pesquisa':'Abrir programa');
  open.addEventListener('click',()=>openLearningProgram(p.id));
  row.append(title,status,counts,open);root.append(row);
 }
}
function renderHome(data){
 state.researchAvailable=data.researchAvailable===true;renderHomeProjects();
 $('project').replaceChildren();for(const p of state.projects){const o=el('option','',p.name+' · '+p.id.slice(0,8)+(p.historical?' · histórica':'')+' · '+p.referenceCount+' referências');o.value=p.id;$('project').append(o);}
 if(state.projectId)$('project').value=state.projectId;
 $('start-learning').disabled=!state.researchAvailable;
 $('research-engine-note').textContent=state.researchAvailable?'A pesquisa usa a conta Codex conectada e abre no seu programa. As referências ainda precisam de avaliação curricular.':'A pesquisa automática aguarda configuração. Você pode consultar os programas já existentes.';
}
async function openLearningProgram(id){
 state.isHome=false;state.selected=null;state.tab='syllabus';state.researchStatus=null;
 $('search').value='';$('quality').value='';$('pending-only').checked=false;$('manual-only').checked=false;
 history.pushState(null,'','/?project='+encodeURIComponent(id));await loadProject(id);
}
function researchStateText(status){
 return ({queued:'Na fila para pesquisar',running:'Pesquisando referências',completed:'Pesquisa inicial concluída',no_results:'Nenhuma referência encontrada',failed:'A pesquisa não foi concluída',interrupted:'Pesquisa interrompida',available:'Pesquisa relacionada',draft:'Programa em criação'})[status]||'Pesquisa relacionada';
}
function queriesList(root,queries){
 const ul=el('ul');for(const q of queries||[])ul.append(el('li','',q));if(!ul.childNodes.length)ul.append(el('li','muted','Nenhuma consulta registrada nesta execução.'));root.append(ul);
}
async function loadResearch(){
 const id=state.projectId;if(state.isHome||!id)return;clearTimeout(state.researchTimer);
 try{
  const research=await api(base()+'/research');if(state.projectId!==id||state.isHome)return;
  renderResearch(research);
  const previous=state.researchStatus;state.researchStatus=research.status;
  if(['queued','running'].includes(research.status))state.researchTimer=setTimeout(loadResearch,2000);
  else if(['queued','running'].includes(previous)){await refresh();const data=await api('/api/projects');state.projects=data.projects;renderHome(data);}
 }catch(e){
  if(state.projectId===id&&!state.isHome){notice($('research-panel'),e.message+' Use Atualizar dados para tentar novamente.','error');}
 }
}
function renderResearch(research){
 const root=$('research-panel');root.replaceChildren();
 const head=el('div','research-head'),heading=el('div');const title=el('h2','',researchStateText(research.status));title.id='research-title';heading.append(title,badge(research.label,research.status));
 if(['running','queued'].includes(research.status)){const busyMark=el('span','research-running');busyMark.setAttribute('aria-hidden','true');heading.prepend(busyMark);}
 const retry=el('button','quiet',research.latest?'Pesquisar novamente':'Iniciar nova pesquisa');
 retry.disabled=!state.researchAvailable||['running','queued'].includes(research.status);
 retry.addEventListener('click',async()=>{
  retry.disabled=true;
  try{await api(base()+'/research',{method:'POST',body:'{}'});await loadResearch();}
  catch(e){const message=el('div','notice error research-retry-error',e.message);message.setAttribute('role','alert');root.querySelector('.research-retry-error')?.remove();root.prepend(message);retry.disabled=false;}
 });
 head.append(heading,retry);root.append(head);
 if(research.prompt)root.append(el('p','research-request',research.prompt));
 if(research.latest?.error)root.append(el('div','notice error',research.latest.error.message));
 if(research.status==='completed')root.append(el('p','',research.latest.referenceIds.length+' referências encontradas. Explore os cursos abaixo; a pesquisa não comprova a qualidade ou a integralidade das ementas.'));
 if(research.status==='no_results')root.append(el('p','','A busca terminou sem referências. Consulte as limitações e tente uma descrição mais específica.'));
 if(['running','queued'].includes(research.status))root.append(el('p','','Você pode sair desta tela e voltar a este programa para acompanhar. Os resultados serão vinculados a ele.'));
 const progress=research.latest?.progress?.at(-1);if(progress)root.append(el('p','research-event',progress.message+' · '+date(progress.at)));
 const details=el('details');details.open=['failed','interrupted','no_results'].includes(research.status);details.append(el('summary','','Ver pesquisa, consultas e histórico'));
 const runs=research.runs||[];
 for(const run of [...runs].reverse()){
  const section=el('section');section.append(el('h3','',researchStateText(run.status)+' · '+date(run.createdAt)));
  queriesList(section,run.queries);
  if(run.limitations?.length){section.append(el('p','','Limitações declaradas:'));const ul=el('ul');for(const text of run.limitations)ul.append(el('li','',text));section.append(ul);}
  if(run.evidence){const a=el('a','','Baixar registro original da pesquisa');a.href=base()+'/research-evidence/'+run.evidence.id;a.download='';section.append(a,el('p','hash','SHA256: '+run.evidence.sha256));}
  details.append(section);
 }
 if(!runs.length){
  for(const search of [...research.legacySearches].reverse()){
   const section=el('section');section.append(el('h3','',search.topic+' · '+date(search.createdAt)));queriesList(section,search.queries);
   for(const text of search.limitations||[])section.append(el('p','muted',text));details.append(section);
  }
  if(!research.legacySearches.length)details.append(el('p','','Nenhuma pesquisa registrada ainda. Os arquivos e inclusões manuais continuam disponíveis.'));
 }
 root.append(details);
}
$('learning-form').addEventListener('submit',async event=>{
 event.preventDefault();const prompt=$('learning-prompt').value.trim(),name=$('learning-name').value.trim(),form=event.currentTarget;
 if(!prompt)return;
 if(!state.createRequestId)state.createRequestId=crypto.randomUUID();
 const button=$('start-learning');button.disabled=true;$('learning-prompt').disabled=true;$('learning-name').disabled=true;form.setAttribute('aria-busy','true');notice($('learning-feedback'),'Criando o programa e iniciando a pesquisa…');
 try{
  const created=await api('/api/projects',{method:'POST',body:JSON.stringify({prompt,...(name?{name}:{}),requestId:state.createRequestId})});
  state.createRequestId=null;form.reset();$('learning-feedback').replaceChildren();
  const data=await api('/api/projects');state.projects=data.projects;renderHome(data);await openLearningProgram(created.project.id);
 }catch(e){notice($('learning-feedback'),e.message,'error');}
 finally{button.disabled=!state.researchAvailable;$('learning-prompt').disabled=false;$('learning-name').disabled=false;form.setAttribute('aria-busy','false');}
});
for(const id of ['learning-prompt','learning-name'])$(id).addEventListener('input',()=>{if($('learning-form').getAttribute('aria-busy')!=='true')state.createRequestId=null;});
$('learning-search').addEventListener('input',renderHomeProjects);
$('back-home').addEventListener('click',()=>showHome());
$('refresh-home').addEventListener('click',async()=>{
 try{const data=await api('/api/projects');state.projects=data.projects;renderHome(data);}
 catch(e){notice($('learning-feedback'),e.message,'error');}
});
window.addEventListener('popstate',()=>{state.isHome=!new URLSearchParams(location.search).has('project');if(state.isHome)showHome(false);else initialize();});
