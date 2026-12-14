'use strict';
// Serializable DOM inspection: executes in any browser page, without Node or provider-specific URLs.
function inspectCurriculumDOM() {
 const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
 const visible=e=>!!e&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[hidden]');
 const selector=e=>{
  if(e.id)return '#'+CSS.escape(e.id);
  const parts=[];for(let n=e;n&&n.nodeType===1&&n!==document.documentElement;n=n.parentElement){
   const tag=n.localName;const siblings=[...n.parentElement.children].filter(s=>s.localName===tag);
   parts.unshift(tag+':nth-of-type('+(siblings.indexOf(n)+1)+')');
   if(n.parentElement.id){parts.unshift('#'+CSS.escape(n.parentElement.id));break;}
  }return parts.join(' > ');
 };
 const source=['.entry-content','.post-content','article','main','[role="main"]'].map(s=>document.querySelector(s)).find(Boolean)||document.body;
 const clone=source.cloneNode(true);
 clone.querySelectorAll('nav,header,footer,form,script,style,aside,.comments-area,#comments,.related-posts,.sharedaddy,.wpd-thread-wrapper').forEach(e=>e.remove());
 clone.querySelectorAll('p,div,li,h1,h2,h3,h4,h5,h6,section,article,br').forEach(e=>{e.prepend(document.createTextNode(' '));e.append(document.createTextNode(' '));});
 const contentText=clean(clone.textContent);
 const links=[];
 let bonusReached=false;
 // Links belong to the selected article/main, never to site-wide navigation.
 for(const a of source.querySelectorAll('a[href]')){
  if(a.closest('nav,header,footer,form,aside,.comments-area,#comments,.related-posts,.sharedaddy'))continue;
  const text=clean(a.innerText||a.textContent),url=a.href;
  if(!text||!/^https:/.test(url)||/checkout|comprar|matricul|login|sign.?in/i.test(text+' '+url))continue;
  // Ignore bonus/optional and related content after the required-course list in an article.
  const prefix=(source.innerText||'').split(text)[0];
  bonusReached=/Como b[oô]nus|cursos de b[oô]nus|Related posts|### Relacionado/i.test(prefix);
  let kind;
  if(/\.pdf(?:[?#]|$)/i.test(url)||/syllabus|brochure|download|baixar.*(?:programa|ementa)/i.test(text))kind='document';
  else if(/saiba mais|learn more|trilha de aprendizagem|learning path|conte[uú]do program[aá]tico|ementa|curriculum|syllabus|plan de estudios/i.test(text))kind='outline';
  else if(!bonusReached&&(/\/courses?\//i.test(url)||/^\d+\s*[-–.]\s/.test(clean(a.parentElement.textContent))))kind='component';
  if(kind&&!links.some(l=>l.url===url&&l.kind===kind))links.push({url,text,kind});
 }
 const expected=contentText.match(/\b(\d+|quatro|four|tres|três|three|dois|two)\s+cursos?\s+(?:obrigat[oó]rios|principais|inclusos)|\b(\d+|four|three|two)\s+(?:required|mandatory|core)\s+courses/i);
 const numbers={quatro:4,four:4,tres:3,'três':3,three:3,dois:2,two:2};
 const count=expected?Number(numbers[(expected[1]||expected[2]).toLowerCase()]||expected[1]||expected[2]):null;
 const headings=[...source.querySelectorAll('h1,h2,h3,h4')];
 const curricular=/ementa(?: do curso)?|conte[uú]do program[aá]tico|course curriculum|syllabus|curriculum|plan de estudios|temario|course content/i;
 const heading=headings.find(h=>curricular.test(clean(h.textContent)));
 let region=heading?.closest('section,[data-curriculum]')||null;
 if(!region&&heading){
  // Keep only siblings below the actual curriculum heading, stopping at the next peer heading.
  region=document.createElement('div');
  for(let n=heading.nextElementSibling;n;n=n.nextElementSibling){
   if(/^H[12]$/.test(n.tagName))break;
   region.appendChild(n.cloneNode(true));
  }
 }
 const modules=[],expansionTargets=[];
 const lw=source.querySelectorAll('.lw-course-contents-chapter');
 if(lw.length) {
  for(const chapter of lw){
   const title=chapter.querySelector('.lw-course-contents-chapter-name,h3');
   const units=[...chapter.querySelectorAll('[data-testid="course-contents-unit-title"],.lw-course-contents-unit')];
   const specific=chapter.querySelectorAll('[data-testid="course-contents-unit-title"]');
   const nodes=specific.length?[...specific]:units;
   const panel=chapter.querySelector('.lw-course-contents-units');
   const expanded=visible(panel);
   modules.push({title:clean(title?.textContent),topics:expanded?nodes.map(e=>clean(e.textContent)).filter(Boolean):[],
    locator:selector(chapter),scope:'curriculum'});
   if(title)expansionTargets.push({selector:selector(title),moduleLocator:selector(chapter),expanded});
  }
 } else if(region){
  const liveRegion=heading?.closest('section,[data-curriculum]');
  for(const d of (liveRegion||region).querySelectorAll('details')){
   const summary=d.querySelector('summary');if(!summary)continue;
   modules.push({title:clean(summary.textContent),topics:d.open?[...d.querySelectorAll('li')].map(e=>clean(e.textContent)):[],
    locator:liveRegion?selector(d):'curriculum details '+modules.length,scope:'curriculum'});
   if(liveRegion)expansionTargets.push({selector:selector(summary),moduleLocator:selector(d),expanded:d.open});
  }
  if(!modules.length)for(const h of region.querySelectorAll('h3,h4')){
   const topics=[];
   for(let n=h.nextElementSibling;n&&!/^H[1-4]$/.test(n.tagName);n=n.nextElementSibling)
    topics.push(...[...n.querySelectorAll('li')].map(e=>clean(e.textContent)),...(n.matches('li')?[clean(n.textContent)]:[]));
   modules.push({title:clean(h.textContent),topics,locator:liveRegion?selector(h):'curriculum heading '+modules.length,scope:'curriculum'});
  }
 }
 const enumerationComplete=modules.length>0&&modules.every(m=>m.topics.length>0)&&expansionTargets.every(t=>t.expanded);
 return {title:document.title,sourceUrl:location.href,contentText,modules,links,enumerationComplete,
  expansionTargets,expectedCourseCount:count,hasCurriculumHeading:!!heading,
  diagnostics:!modules.length&&heading?['Título de ementa encontrado sem módulos extraíveis; verificar renderização ou layout.']:[]};
}
module.exports={inspectCurriculumDOM};
