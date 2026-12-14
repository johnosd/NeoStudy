'use strict';
const dns = require('node:dns/promises');
const net = require('node:net');
const { error } = require('./store.cjs');
function publicAddress(address) {
  if (net.isIP(address) === 4) {
    const [a,b,c] = address.split('.').map(Number);
    return !(a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && (b === 168 || (b === 0 && (c === 0 || c === 2)) || (b === 88 && c === 99))) ||
      (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) || (a === 203 && b === 0 && c === 113));
  }
  if (net.isIP(address) === 6) {
    const lower = address.toLowerCase();
    return /^[23]/.test(lower) && !lower.startsWith('2001:db8:') && !lower.startsWith('2002:') && !lower.startsWith('2001:0:');
  }
  return false;
}
function abortable(promise, signal) {
  return new Promise((resolve,reject) => {
    const abort = () => reject(signal.reason);
    if (signal.aborted) return abort();
    signal.addEventListener('abort', abort, { once: true });
    Promise.resolve(promise).then(resolve,reject).finally(() => signal.removeEventListener('abort', abort));
  });
}
async function validateDestination(value, lookup = dns.lookup, signal) {
  let parsed;
  try { parsed = new URL(value); } catch { throw error('INVALID_SOURCE_URL', 'URL da fonte inválida.'); }
  const host = parsed.hostname.replace(/^\[|\]$/g, '');
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password ||
      host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local'))
    throw error('INVALID_SOURCE_URL', 'Somente HTTPS público sem credenciais é aceito.');
  const pending = net.isIP(host) ? Promise.resolve([{ address: host }]) : lookup(host, { all: true });
  const addresses = signal ? await abortable(pending,signal) : await pending;
  if (!Array.isArray(addresses) || !addresses.length || addresses.some(a => !publicAddress(a.address)))
    throw error('PRIVATE_DESTINATION', 'Destino local, privado ou reservado recusado.');
  return parsed;
}
function pending(url, reason) {
  return { status: 'pending_manual', actionUrl: url, reason, nextAction: 'Acesse o link e forneça o material baixado, sem enviar dados pelo agente.' };
}
async function acquireHttp(reference, source = {}, dependencies = {}) {
  const fetcher = dependencies.fetch || globalThis.fetch;
  const lookup = dependencies.lookup || dns.lookup;
  const timeoutMs = source.timeoutMs ?? 60000;
  const maxBytes = source.maxBytes ?? 100 * 1024 * 1024;
  const maxRedirects = source.maxRedirects ?? 5;
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || !Number.isInteger(maxBytes) || maxBytes < 1 ||
      !Number.isInteger(maxRedirects) || maxRedirects < 0 || maxRedirects > 5)
    throw error('INVALID_ACQUISITION', 'Limites de aquisição inválidos.');
  if (source.headers || source.cookies || source.authorization)
    throw error('INVALID_ACQUISITION', 'Credenciais e cabeçalhos pessoais não são aceitos.');
  const signal = AbortSignal.timeout(timeoutMs);
  let current = source.url || reference.url;
  for (let redirects = 0; redirects <= maxRedirects; redirects++) {
    const target = await validateDestination(current, lookup, signal);
    const response = await fetcher(target.href, { method: 'GET', redirect: 'manual', signal, credentials: 'omit',
      headers: { 'User-Agent': 'NeoStudy/1.0 (public curriculum research)' } });
    if ([301,302,303,307,308].includes(response.status)) {
      await response.body?.cancel();
      if (redirects === maxRedirects) throw error('REDIRECT_LIMIT', 'Limite de redirecionamentos atingido.');
      const location = response.headers.get('location');
      if (!location) throw error('INVALID_REDIRECT', 'Redirecionamento sem destino.');
      try { current = new URL(location, target).href; } catch { throw error('INVALID_REDIRECT', 'Destino de redirecionamento inválido.'); }
      continue;
    }
    if ([401,403].includes(response.status)) { await response.body?.cancel(); return pending(target.href, 'Fonte exige acesso adicional ou bloqueou a aquisição pública (HTTP ' + response.status + ').'); }
    if ([404,410].includes(response.status)) { await response.body?.cancel(); return { status:'unavailable', actionUrl:target.href, reason:'Fonte indisponível (HTTP ' + response.status + ').' }; }
    if (!response.ok) { await response.body?.cancel(); throw error('HTTP_' + response.status, 'Aquisição pública não concluída.'); }
    if (response.status === 206) { await response.body?.cancel(); throw error('PARTIAL_RESPONSE', 'Servidor entregou somente parte do arquivo.'); }
    if (Number(response.headers.get('content-length')) > maxBytes) {
      await response.body?.cancel(); throw error('MATERIAL_TOO_LARGE', 'Material excede o limite configurado.');
    }
    if (!response.body) throw error('EMPTY_MATERIAL', 'Fonte não entregou conteúdo.');
    const reader = response.body.getReader();
    const chunks = []; let length = 0;
    try {
      while (true) {
        const { value, done } = await abortable(reader.read(), signal);
        if (done) break;
        length += value.byteLength;
        if (length > maxBytes) throw error('MATERIAL_TOO_LARGE', 'Material excede o limite configurado.');
        chunks.push(Buffer.from(value));
      }
    } catch (e) { await reader.cancel().catch(() => {}); throw e; }
    finally { reader.releaseLock(); }
    const bytes = Buffer.concat(chunks);
    if (!bytes.length) throw error('EMPTY_MATERIAL', 'Fonte não entregou conteúdo.');
    const mediaType = (response.headers.get('content-type') || 'application/octet-stream').split(';')[0].trim().toLowerCase();
    const html = mediaType.includes('html') || /^\s*<(?:!doctype|html)/i.test(bytes.subarray(0,100).toString());
    let accessRestriction;
    if (html) {
      const content = bytes.toString('utf8');
      const visible = content.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
      const hasCurriculum = /syllabus|curriculum|ementa|conte[uú]do program[aá]tico|what you will learn|o que voc[eê] vai aprender|plan de estudios|temario|programa del curso/i.test(visible);
      const passwordForm = /<input\b[^>]*type\s*=\s*["']?password/i.test(content);
      const forms = content.match(/<form\b[\s\S]*?<\/form>/gi) || [];
      const brochureForm = forms.some(form => /<input\b[^>]*type\s*=\s*["']?email/i.test(form) &&
        /download|baixar|descargar/i.test(form) && /brochure|syllabus|programa|ementa/i.test(form));
      const authHeading=/<(?:title|h1)\b[^>]*>\s*(?:login|sign in|log in|entrar|acessar conta)\b/i.test(content);
      const fileRequested=/\.pdf$/i.test(target.pathname) || mediaType==='application/pdf';
      if ((passwordForm && authHeading && !hasCurriculum) || (fileRequested && brochureForm))
        return pending(target.href,'Página exige login, cadastro ou e-mail para obter o material.');
      if (brochureForm) accessRestriction = pending(target.href,'Página pública preservada; brochure vinculada exige e-mail/cadastro.');
    }
    const expectsPdf = mediaType === 'application/pdf' || /\.pdf$/i.test(target.pathname);
    if (expectsPdf && !bytes.subarray(0,5).equals(Buffer.from('%PDF-')))
      throw error('INVALID_MATERIAL_TYPE', 'A resposta não contém o PDF esperado.');
    const disposition = response.headers.get('content-disposition') || '';
    const match = disposition.match(/filename\s*=\s*"?([^";]+)"?/i);
    let name = match?.[1] || decodeURIComponent(target.pathname.split('/').pop() || '');
    if (!name || (!/\.[a-z0-9]{1,8}$/i.test(name) && html)) name = 'source.html';
    return {
      status:'obtained', bytes, filename:name || 'material.bin', kind:html ? 'page':'file',
      mediaType, sourceUrl:target.href, obtainedAt:new Date().toISOString(),
      assessment:source.assessment, captureMode:html ? 'http_response':'original_file',
      accessReviewed:true, ...(accessRestriction?{accessRestriction}:{}),
    };
  }
  throw error('REDIRECT_LIMIT', 'Limite de redirecionamentos atingido.');
}
module.exports = { publicAddress, validateDestination, acquireHttp };
