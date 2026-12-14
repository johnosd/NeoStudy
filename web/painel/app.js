'use strict';
const $=id=>document.getElementById(id);
const state={projects:[],dashboard:null,detail:null,projectId:null,selected:null,tab:'syllabus',request:0,uploadReference:null,busy:false};
const labels={verified:'Ementa verificada',documento_conferido:'Documento conferido',partial:'Conteúdo parcial',insufficient:'Conteúdo insuficiente',acesso_pendente:'Acesso pendente',not_evaluated:'Não avaliado'};
function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
function external(value){try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:null;}catch{return null;}}
function link(text,href,className){const a=el('a',className,text);const safe=external(href);if(safe){a.href=safe;a.target='_blank';a.rel='noopener noreferrer';}return a;}
function badge(text,status){return el('span','badge '+(status||''),text);}
function date(value){return value?new Date(value).toLocaleString('pt-BR'):'Não registrada';}
function bytes(size){return size<1024?size+' B':size<1048576?(size/1024).toFixed(1)+' KiB':(size/1048576).toFixed(1)+' MiB';}
function notice(container,text,kind='info'){container.replaceChildren(el('div','notice '+kind,text));}
function announce(text,kind='success'){notice($('project-view').hidden?$('learning-feedback'):$('global-message'),text,kind);}
async function api(route,options={}) {
 const response=await fetch(route,{...options,headers:{...(options.body?{'Content-Type':'application/json','X-NeoStudy':'local'}:{}),...options.headers}});
 const data=await response.json();if(!response.ok)throw new Error(data.error||'Não foi possível concluir a operação.');return data;
}
function base(){return '/api/projects/'+state.projectId;}
function routeState(){const q=new URLSearchParams({project:state.projectId});if(state.selected)q.set('program',state.selected);q.set('tab',state.tab);history.replaceState(null,'','/?'+q);}
function inline(node,text) {
 const regex=/\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\x60([^\x60]+)\x60/g;let last=0,m;
 while((m=regex.exec(text))){node.append(document.createTextNode(text.slice(last,m.index)));if(m[1]){const href=external(m[2]);node.append(href?link(m[1],href):document.createTextNode(m[1]));}else if(m[3])node.append(el('strong','',m[3]));else node.append(el('code','',m[4]));last=regex.lastIndex;}
 node.append(document.createTextNode(text.slice(last)));
}
function markdown(text) {
 const root=el('article','syllabus');let list=null,code=null;
 for(const line of text.split(/\r?\n/)){
  if(line.startsWith(String.fromCharCode(96).repeat(3))){if(code)code=null;else{code=el('pre');root.append(code);}list=null;continue;}
  if(code){code.append(document.createTextNode(line+'\n'));continue;}
  if(!line.trim()){list=null;continue;}
  const heading=line.match(/^(#{1,6})\s+(.+)/),item=line.match(/^\s*(?:[-*+]|\d+[.)])\s+(.+)/);
  if(heading){const node=el('h'+Math.min(heading[1].length+1,4));inline(node,heading[2]);root.append(node);list=null;}
  else if(item){if(!list){list=el('ul');root.append(list);}const li=el('li');inline(li,item[1]);list.append(li);}
  else if(/^[-*_]{3,}\s*$/.test(line)){root.append(el('hr'));list=null;}
  else{const p=el('p');inline(p,line);root.append(p);list=null;}
 }
 return root;
}
function showCatalog(){if(state.busy)return;$('editor').hidden=true;$('guide').hidden=true;$('catalog').hidden=false;}
function showGuide(){if(state.busy)return;$('editor').hidden=true;$('guide').hidden=false;$('catalog').hidden=true;}
function openEditor(kind) {
 if(state.busy)return;
 $('catalog').hidden=true;$('guide').hidden=true;$('editor').hidden=false;
 $('program-form').hidden=kind!=='program';$('upload-form').hidden=kind!=='upload';$('form-message').replaceChildren();
 $('editor-title').textContent=kind==='program'?'Incluir curso de referência':'Importar arquivo original';
 $('editor-context').textContent='Programa de aprendizagem: '+state.dashboard.project.name+(kind==='upload'?' · Referência: '+state.detail.reference.name:'');
 if(kind==='program')$('program-form').reset();
 else{$('upload-form').reset();state.uploadReference=state.selected;$('upload-form').elements.sourceUrl.value=state.detail.reference.url;}
 $(kind==='program'?'program-form':'upload-form').querySelector('input').focus();
}
function renderOverview(){
 const c=state.dashboard.counts,box=$('overview');box.replaceChildren();
 for(const [key,title]of [['total','cursos de referência'],['verified','ementas verificadas'],['documento_conferido','documentos conferidos'],['partial','parciais'],['acesso_pendente','acessos pendentes']]){
  const s=el('span');if(key!=='total')s.append(el('i','dot '+key));s.append(el('strong','',c[key]),document.createTextNode(title));box.append(s);
 }
 if(c.insufficient)box.append(el('span','',c.insufficient+' insuficientes'));
 if(c.not_evaluated)box.append(el('span','',c.not_evaluated+' não avaliados'));
 if(c.awaitingReview)box.append(el('span','',c.awaitingReview+' arquivos aguardando conferência'));
 $('collection-info').textContent=c.materials+' materiais preservados';$('revision').textContent='Dados salvos em '+date(state.dashboard.writtenAt);$('storage-guide').textContent=state.dashboard.project.directory+'/data/cursos/';
}
function filtered(){
 const term=$('search').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
 return state.dashboard.programs.filter(p=>{
  const text=(p.name+' '+(p.provider||'')).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
  return text.includes(term)&&(!$('quality').value||p.status===$('quality').value)&&(!$('pending-only').checked||p.pendingCount>0)&&(!$('manual-only').checked||p.awaitingReview>0);
 });
}
function renderList(){
 if(!state.dashboard)return;
 const programs=filtered(),box=$('programs');box.replaceChildren();$('result-count').textContent=programs.length+' de '+state.dashboard.programs.length;
 for(const p of programs){
  const b=el('button','program-row');b.type='button';b.dataset.id=p.id;b.setAttribute('aria-current',String(p.id===state.selected));
  const top=el('span','row-top');top.append(el('span','provider',p.provider||'Instituição não informada'),el('span','language',p.language||'Idioma não informado'));
  const bottom=el('span','row-bottom');bottom.append(badge(p.label,p.status),el('span','row-meta',p.originalCount+' originais'));
  if(p.awaitingReview)bottom.append(badge(p.awaitingReview+' aguardando conferência','partial'));
  b.append(top,el('span','row-name',p.name),bottom);b.addEventListener('click',()=>selectProgram(p.id,true));box.append(b);
 }
 if(!programs.length){
  box.append(el('div','empty','Nenhum programa corresponde aos filtros.'));state.selected=null;state.detail=null;state.request++;$('detail').replaceChildren(el('div','empty','Ajuste a busca ou os filtros para consultar um programa.'));return;
 }
 if(!programs.some(p=>p.id===state.selected))selectProgram(programs[0].id); else if(!state.detail)selectProgram(state.selected);
}
async function selectProgram(id,scroll=false){
 state.selected=id;state.detail=null;const request=++state.request;
 for(const b of $('programs').querySelectorAll('button'))b.setAttribute('aria-current',String(b.dataset.id===id));
 $('detail').replaceChildren(el('p','muted','Carregando programa…'));routeState();
 try{
  const detail=await api(base()+'/programs/'+encodeURIComponent(id));if(request!==state.request)return;
  state.detail=detail;renderDetail();if(scroll&&matchMedia('(max-width:760px)').matches)$('detail').scrollIntoView({behavior:'auto',block:'start'});
 }catch(e){if(request===state.request)notice($('detail'),e.message,'error');}
}
function renderDetail(){
 const d=state.detail,root=$('detail');root.replaceChildren();root.scrollTop=0;
 root.append(el('p','institution',d.reference.provider||'Instituição não informada'),el('h2','',d.reference.name));
 const heading=el('div','detail-heading');heading.append(badge(d.label,d.status));if(d.awaitingReview)heading.append(badge(d.awaitingReview+' arquivo(s) aguardando conferência','partial'));root.append(heading,el('p','description',d.description));
 if(d.reviewStale)root.append(el('div','notice','A revisão editorial é de uma execução anterior. A qualidade exibida considera a avaliação curricular mais recente.'));
 const stats=el('div','summary-line');stats.append(el('span','',d.modules+' seções publicadas'),el('span','',d.topics+' itens'),el('span','',d.materialCount+' materiais'));root.append(stats);
 const actions=el('div','detail-actions');actions.append(link('Abrir site da instituição',d.reference.url));const upload=el('button','primary','Importar arquivo');upload.addEventListener('click',()=>openEditor('upload'));actions.append(upload);root.append(actions);
 const tabs=el('div','tabs');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Conteúdo do programa');
 const content=el('div');content.id='tab-content';content.setAttribute('role','tabpanel');content.tabIndex=0;
 const entries=[['syllabus','Ementa'],['files','Arquivos ('+d.materialCount+')'],['pending','Pendências ('+d.pending.length+')'],['source','Proveniência']];
 entries.forEach(([key,title],index)=>{
  const b=el('button','',title);b.id='tab-'+key;b.setAttribute('role','tab');b.setAttribute('aria-controls','tab-content');b.setAttribute('aria-selected',String(state.tab===key));b.tabIndex=state.tab===key?0:-1;
  b.addEventListener('click',()=>{state.tab=key;routeState();renderDetail();$('tab-'+key).focus();});
  b.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(index+1)%entries.length;if(event.key==='ArrowLeft')next=(index+entries.length-1)%entries.length;if(event.key==='Home')next=0;if(event.key==='End')next=entries.length-1;if(next!==undefined){event.preventDefault();state.tab=entries[next][0];routeState();renderDetail();$('tab-'+state.tab).focus();}});
  tabs.append(b);
 });
 root.append(tabs,content);content.setAttribute('aria-labelledby','tab-'+state.tab);
 if(state.tab==='syllabus')renderSyllabus(content,d);else if(state.tab==='files')renderFiles(content,d);else if(state.tab==='pending')renderPending(content,d);else renderSource(content,d);
}
function renderSyllabus(root,d){
 if(d.syllabusError){notice(root,d.syllabusError,'error');return;}
 if(d.awaitingReview)root.append(el('div','notice',d.awaitingReview+' arquivo(s) manual(is) preservado(s), aguardando conferência. Veja na aba Arquivos. A ementa abaixo, se disponível, continua sendo a da coleta anterior.'));
 if(!d.syllabus){const empty=el('div','empty');empty.append(el('h3','','Ementa ainda não disponível'),el('p','','Não há uma extração curricular registrada para este programa. Consulte as pendências ou importe um arquivo obtido na fonte.'));root.append(empty);return;}
 const note=el('div','provenance');note.append(document.createTextNode('Derivado para leitura · conteúdo mantido no idioma da fonte. '),downloadLink('Baixar ementa',d.syllabus.materialId));root.append(note);
 if(d.documentReview)root.append(el('div','notice info','Conferência documental: '+d.documentReview.method));
 root.append(markdown(d.syllabus.text));
}
function downloadLink(text,id){const a=el('a','download',text);a.href=base()+'/materials/'+encodeURIComponent(id);a.setAttribute('download','');return a;}
function renderFiles(root,d){
 root.append(el('p','muted','Originais e derivados permanecem separados. O hash é conferido novamente a cada download.'));
 if(!d.materials.length){root.append(el('div','empty','Nenhum arquivo foi preservado para este programa.'));return;}
 const ordered=[...d.materials].sort((a,b)=>Number(b.method==='manual')-Number(a.method==='manual')||Number(b.evidence)-Number(a.evidence)||Number(!!a.derivedFrom)-Number(!!b.derivedFrom));
 for(const m of ordered){
  const row=el('article','file-row');row.append(el('h3','',m.originalFilename));const tags=el('div','row-bottom');tags.append(badge(m.derivedFrom?'Derivado':'Original',m.derivedFrom?'':'verified'));
  if(m.method==='manual')tags.append(badge(m.assessment?.verified?'Importação conferida':'Aguardando conferência',m.assessment?.verified?'verified':'partial'));
  else if(m.evidence)tags.append(badge('Evidência da avaliação atual','documento_conferido'));else if(m.historical)tags.append(badge('Captura anterior / fora da evidência atual'));
  row.append(tags,el('p','file-meta',bytes(m.byteLength)+' · '+date(m.obtainedAt)+' · '+(m.method==='manual'?'Importação manual':'Aquisição automática')),link('Fonte do material',m.sourceUrl,'file-meta'));
  const details=el('details');details.append(el('summary','','Ver proveniência e hash'),el('p','path',m.relativePath),el('p','hash','SHA256: '+m.sha256),el('p','',m.assessment?.reason||'Sem avaliação de conteúdo.'));
  if(m.derivedFrom)details.append(el('p','','Derivado do material '+m.derivedFrom));
  row.append(details,downloadLink('Baixar '+(m.derivedFrom?'derivado':'original'),m.id));root.append(row);
 }
}
function renderPending(root,d){
 if(d.documentReview)root.append(el('div','notice info','A conferência documental foi registrada após a análise automática. Os diagnósticos abaixo são preservados para rastreabilidade; não significam que o PDF conferido esteja ausente.'));
 if(d.awaitingReview)root.append(el('div','notice','Arquivo importado aguardando conferência. A incorporação não encerra automaticamente as lacunas abaixo.'));
 if(!d.pending.length){root.append(el('div','notice success','Nenhuma lacuna registrada na avaliação atual. Isso não comprova acesso às aulas ou materiais pagos.'));return;}
 for(const p of d.pending){
  const row=el('article','pending-row');let label='Lacuna curricular';
  if(/403|bloquead|denied|blocked/i.test(p.reason))label='Falha de acesso';else if(/e-mail|email|cadastro|login|telefone|solicita/i.test(p.reason))label='Obtenção manual / solicitação';else if(p.type==='failed')label='Falha de coleta';
  row.append(badge(label,p.type==='failed'?'acesso_pendente':'partial'),el('h3','',p.reason),el('p','',p.nextAction),link('Abrir fonte para conferir ou baixar',p.url));root.append(row);
 }
}
function renderSource(root,d){
 root.append(el('h3','','Sobre esta referência'),el('p','',d.reference.relevance),link(d.reference.url,d.reference.url),el('p','file-meta','Consulta registrada: '+date(d.reference.consultedAt)+' · Idioma: '+(d.reference.language||'não informado')),el('h3','','Reputação'),el('p','',d.reference.reputation.explanation));
 for(const evidence of d.reference.reputation.evidence||[])root.append(link(evidence.description,evidence.url));
 root.append(el('h3','','Avaliação e armazenamento'),el('p','','Estado automático: '+(labels[d.automaticStatus]||d.automaticStatus)+'. Uma conferência documental, quando presente, é exibida separadamente.'),el('p','path',d.storage.directory),el('p','','Originais e derivados: data/cursos/. Histórico imutável: state/.'));
 if(d.run)root.append(el('p','file-meta','Última avaliação: '+date(d.run.finishedAt)+' · Execução '+d.run.id));
}
async function loadProject(id){
 state.isHome=false;$('home-view').hidden=true;$('project-view').hidden=false;$('guide-button').disabled=false;$('guide-button').hidden=false;document.title='NeoStudy — Cursos de referência';clearTimeout(state.researchTimer);
 $('research-panel').replaceChildren(el('p','muted','Carregando a pesquisa relacionada…'));
 state.projectId=id;state.request++;state.detail=null;state.dashboard=null;$('project').value=id;
 $('programs').replaceChildren(el('div','empty','Carregando coleção…'));$('detail').replaceChildren();$('add-button').disabled=true;
 try{const dashboard=await api(base());if(state.projectId!==id)return;state.dashboard=dashboard;$('project-name').textContent=dashboard.project.name;renderOverview();renderList();$('add-button').disabled=false;await loadResearch();}catch(e){announce(e.message,'error');}
}
async function refresh(keep=null){state.selected=keep||state.selected;state.request++;state.detail=null;const data=await api(base());state.dashboard=data;renderOverview();renderList();if(state.selected)await selectProgram(state.selected);}
function busy(form,value){state.busy=value;for(const control of document.querySelectorAll('#editor button,#editor input,#editor textarea,#project,#add-button,#guide-button,#refresh'))control.disabled=value;form.setAttribute('aria-busy',String(value));}
$('program-form').addEventListener('submit',async event=>{
 event.preventDefault();const form=event.currentTarget,data=Object.fromEntries(new FormData(form));busy(form,true);notice($('form-message'),'Salvando programa…');
 try{const created=await api(base()+'/programs',{method:'POST',body:JSON.stringify(data)});$('search').value='';$('quality').value='';$('pending-only').checked=false;$('manual-only').checked=false;await refresh(created.id);busy(form,false);showCatalog();announce('Referência incluída neste programa de aprendizagem. Você já pode importar um arquivo.');}
 catch(e){notice($('form-message'),e.message,'error');}finally{busy(form,false);}
});
$('upload-form').addEventListener('submit',async event=>{
 event.preventDefault();const form=event.currentTarget,file=form.elements.file.files[0];
 if(!file||!file.size||file.size>25*1024*1024){notice($('form-message'),'Selecione um arquivo não vazio de até 25 MiB.','error');return;}
 const sourceUrl=form.elements.sourceUrl.value,note=form.elements.note.value;busy(form,true);notice($('form-message'),'Preservando arquivo e registrando proveniência…');
 try{
  const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=()=>reject(new Error('Não foi possível ler o arquivo selecionado.'));reader.readAsDataURL(file);});
  await api(base()+'/import',{method:'POST',body:JSON.stringify({referenceId:state.uploadReference,filename:file.name,sourceUrl,note,base64})});state.tab='files';await refresh(state.uploadReference);busy(form,false);showCatalog();announce('Arquivo preservado com sucesso. Ele está aguardando conferência; as lacunas anteriores continuam registradas.');
 }catch(e){notice($('form-message'),e.message,'error');}finally{busy(form,false);}
});
$('search').addEventListener('input',renderList);for(const id of ['quality','pending-only','manual-only'])$(id).addEventListener('change',renderList);
$('project').addEventListener('change',()=>{state.selected=null;$('search').value='';showCatalog();loadProject($('project').value);});
$('guide-button').addEventListener('click',showGuide);$('close-guide').addEventListener('click',showCatalog);$('cancel-editor').addEventListener('click',showCatalog);$('add-button').addEventListener('click',()=>openEditor('program'));
$('refresh').addEventListener('click',async()=>{try{await initialize();announce('Dados atualizados.');}catch(e){announce(e.message+' Tente Atualizar dados.','error');}});
async function initialize(){
 const data=await api('/api/projects');state.projects=data.projects;renderHome(data);
 const q=new URLSearchParams(location.search);
 if(!q.has('project')){showHome(false);return;}
 if(!state.projectId){state.selected=q.get('program');state.tab=['syllabus','files','pending','source'].includes(q.get('tab'))?q.get('tab'):'syllabus';}
 $('project').replaceChildren();
 for(const p of data.projects){const option=el('option','',p.name+' · '+p.id.slice(0,8)+(p.historical?' · histórica':'')+' · '+p.referenceCount+' referências');option.value=p.id;$('project').append(option);}
 if(!data.projects.length){
  showHome(false);
  state.projectId=null;state.selected=null;state.detail=null;state.dashboard=null;$('add-button').disabled=true;$('project').disabled=true;
  $('programs').replaceChildren();$('overview').replaceChildren();$('result-count').textContent='';$('collection-info').textContent='Nenhuma coleção';$('revision').textContent='';
  notice($('detail'),'Nenhuma coleção válida encontrada. Crie uma coleção pelo comando cursos e clique em Atualizar dados.');return;
 }
 $('project').disabled=false;
 const requested=data.projects.some(p=>p.id===q.get('project'))?q.get('project'):data.projects.some(p=>p.id===state.projectId)?state.projectId:data.defaultProjectId;
 await loadProject(requested);if(data.warnings.length)announce(data.warnings.map(w=>w.message+' ('+w.id+')').join(' '),'error');
}
initialize().catch(e=>announce(e.message+' Tente Atualizar dados.','error'));
