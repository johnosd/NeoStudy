'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {fs,path,setup}=require('./helpers.cjs');
const {acquireHttp,validateDestination}=require('../../lib/cursos/acquire-http.cjs');
const {acquireCapture}=require('../../lib/cursos/acquire-capture.cjs');
const ref={id:'a',url:'https://example.org/syllabus.pdf'};
const lookup=async()=>[{address:'93.184.216.34',family:4}];
const response=(bytes,status=200,headers={})=>new Response(bytes,{status,headers});
test('HTTP público preserva bytes sem truncar e identifica original',async()=>{
  const bytes=Buffer.from('%PDF-1.4\nINÍCIO\u0000FINAL');
  const data=await acquireHttp(ref,{}, {lookup,fetch:async()=>response(bytes,200,{'content-type':'application/pdf'})});
  assert.deepEqual(data.bytes,bytes);assert.equal(data.kind,'file');assert.equal(data.captureMode,'original_file');
});
test('destinos locais/privados/reservados e credenciais são recusados, inclusive em redirects',async()=>{
  for(const value of ['https://127.0.0.1/a','https://10.0.0.1/a','https://[::1]/a','https://[::ffff:127.0.0.1]/a','https://localhost/a','https://u:p@example.org/'])
    await assert.rejects(validateDestination(value,lookup));
  await assert.rejects(validateDestination(ref.url,async()=>[{address:'192.168.0.1'}]),{code:'PRIVATE_DESTINATION'});
  let calls=0;
  await assert.rejects(acquireHttp(ref,{}, {lookup,fetch:async()=>{calls++;return response(null,302,{location:'https://127.0.0.1/secret'});}}),{code:'PRIVATE_DESTINATION'});
  assert.equal(calls,1);
});
test('cadastro e restrição geram pendência; remoção é distinta de falha e PDF inválido é rejeitado',async()=>{
  const deps=bytes=>({lookup,fetch:async()=>bytes});
  const form=response('<form><input type="email">Download brochure</form>',200,{'content-type':'text/html'});
  assert.equal((await acquireHttp(ref,{},deps(form))).status,'pending_manual');
  assert.equal((await acquireHttp(ref,{},deps(response(null,401)))).status,'pending_manual');
  assert.equal((await acquireHttp(ref,{},deps(response(null,404)))).status,'unavailable');
  await assert.rejects(acquireHttp(ref,{},deps(response(null,429))),{code:'HTTP_429'});
  await assert.rejects(acquireHttp(ref,{},deps(response('<html>wrong file</html>',200,{'content-type':'text/html'}))),{code:'INVALID_MATERIAL_TYPE'});
});
test('limite de tamanho, resposta parcial e loops de redirect não são materiais integrais',async()=>{
  await assert.rejects(acquireHttp(ref,{maxBytes:4},{lookup,fetch:async()=>response('%PDF-1.4 oversized')}),{code:'MATERIAL_TOO_LARGE'});
  await assert.rejects(acquireHttp(ref,{}, {lookup,fetch:async()=>response('%PDF-',206)}),{code:'PARTIAL_RESPONSE'});
  let calls=0;
  await assert.rejects(acquireHttp(ref,{maxRedirects:2},{lookup,fetch:async()=>{calls++;return response(null,302,{location:'/again.pdf'});}}),{code:'REDIRECT_LIMIT'});
  assert.equal(calls,3);
});
test('timeout aborta o transporte e não retorna bytes incompletos',async()=>{
  const keepAlive=setTimeout(()=>{},200);
  try {
    await assert.rejects(acquireHttp(ref,{timeoutMs:10},{lookup,fetch:async(_url,{signal})=>new Promise((_resolve,reject)=>{
      if(signal.aborted)reject(signal.reason);else signal.addEventListener('abort',()=>reject(signal.reason),{once:true});
    })}),{name:'TimeoutError'});
  } finally {clearTimeout(keepAlive);}
});
test('captura mantém DOM exportado e recusa truncamento declarado',async t=>{
  const {root}=await setup(t);
  const file=path.join(root,'source.html');
  const html='<h1>Curriculum</h1><p>FINAL</p>';await fs.writeFile(file,html);
  const source={file,metadata:{kind:'page',mediaType:'text/html',sourceUrl:'https://example.org/program',
    obtainedAt:new Date().toISOString(),captureMode:'rendered_dom'}};
  assert.equal((await acquireCapture(ref,source)).bytes.toString(),html);
  source.metadata.truncated=true;
  await assert.rejects(acquireCapture(ref,source),{code:'INVALID_CAPTURE'});
});

test('formulário auxiliar não descarta currículo público; brochure restrita fica separada',async()=>{
  const auxiliary='<h1>Course syllabus</h1><p>Module 1</p><form><input type="password">Sign in</form><p>FINAL module</p>';
  const publicData=await acquireHttp({url:'https://example.org/course'}, {}, {lookup,fetch:async()=>response(auxiliary,200,{'content-type':'text/html'})});
  assert.equal(publicData.status,'obtained');assert.equal(publicData.bytes.toString(),auxiliary);
  assert.equal(publicData.accessReviewed,true);assert.equal(publicData.accessRestriction,undefined);
  const brochure='<h1>Curriculum</h1><p>Public topics</p><form><input type="email"><button>Download brochure</button></form>';
  const restricted=await acquireHttp({url:'https://example.org/course'}, {}, {lookup,fetch:async()=>response(brochure,200,{'content-type':'text/html'})});
  assert.equal(restricted.status,'obtained');assert.equal(restricted.bytes.toString(),brochure);
  assert.equal(restricted.accessRestriction.status,'pending_manual');
});

test('login auxiliar em formação pública sem a palavra syllabus não bloqueia a página',async()=>{
  const html='<title>Formação Forward Deployed Engineer 4.0</title><h1>Formação</h1><p>4 Cursos Inclusos</p><form><input type="password"><button>Entrar</button></form>';
  const data=await acquireHttp({url:'https://example.org/formacao'}, {}, {lookup,fetch:async()=>response(html,200,{'content-type':'text/html'})});
  assert.equal(data.status,'obtained');assert.equal(data.bytes.toString(),html);
  const login='<title>Login</title><form><input type="password"></form>';
  const blocked=await acquireHttp({url:'https://example.org/login'}, {}, {lookup,fetch:async()=>response(login,200,{'content-type':'text/html'})});
  assert.equal(blocked.status,'pending_manual');
});

test('blocos especiais não bloqueiam faixas públicas vizinhas por engano',()=>{
  const {publicAddress}=require('../../lib/cursos/acquire-http.cjs');
  assert.equal(publicAddress('192.0.78.24'),true);
  assert.equal(publicAddress('198.51.5.4'),true);
  for(const address of ['192.0.0.5','192.0.2.5','198.51.100.5','198.18.0.1','203.0.113.5'])
    assert.equal(publicAddress(address),false,address);
});
