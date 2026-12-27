// Perfil opcional: correo y contraseña con Firebase Authentication, progreso en Firestore. Solo usa fetch.
// La app siempre trabaja sobre la copia local; la nube se une con ella cuando hay conexión.
import { FIREBASE } from './config.js'; import * as S from './estado.js';
const SES = 'pua-cuenta', DUE = 'pua-duenio';
const lee = k => { try { return localStorage.getItem(k); } catch { return null; } }, pon = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
const AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts:', TOK = 'https://securetoken.googleapis.com/v1/token', FS = 'https://firestore.googleapis.com/v1';
export const disponible = () => !!FIREBASE.apiKey && !!FIREBASE.projectId && !globalThis.claude?.use;
let ses = null; try { ses = JSON.parse(lee(SES)); if (!ses?.uid || !ses?.refresh) ses = null; } catch {}
export const cuenta = { get correo() { return ses?.correo || ''; }, get activa() { return !!ses; }, estado:'', hora:0 }; // estado: '', 'uniendo', 'listo', 'sin-red', 'error', 'caducada'
const oyentes = new Set(); export const alCambiarCuenta = f => oyentes.add(f);
const di = e => { cuenta.estado = e; if (e === 'listo') cuenta.hora = Date.now(); oyentes.forEach(f => f()); };
class Falla extends Error { constructor(c, s) { super(c); this.codigo = c; this.http = s; } }
async function pide(url, op) {
  let r; try { r = await fetch(url, { cache:'no-store', ...op }); } catch { throw new Falla('SIN_RED', 0); }
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Falla(j.error?.status === 'FAILED_PRECONDITION' ? 'FAILED_PRECONDITION' : String(j.error?.message || j.error?.status || r.status).split(' ')[0], r.status); return j;
}
const auth = (ac, d) => pide(`${AUTH}${ac}?key=${FIREBASE.apiKey}`, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(d) });
let idt = null, vence = 0;
const abreSesion = j => { ses = { uid:j.localId, correo:j.email, refresh:j.refreshToken }; idt = j.idToken; vence = Date.now() + j.expiresIn * 1000; pon(SES, JSON.stringify(ses)); };
async function llave() {
  if (idt && Date.now() < vence - 60000) return idt;
  try {
    const j = await pide(`${TOK}?key=${FIREBASE.apiKey}`, { method:'POST', headers:{ 'Content-Type':'application/x-www-form-urlencoded' }, body:new URLSearchParams({ grant_type:'refresh_token', refresh_token:ses.refresh }) });
    idt = j.id_token; vence = Date.now() + j.expires_in * 1000; ses.refresh = j.refresh_token; pon(SES, JSON.stringify(ses)); return idt;
  } catch (e) { if (/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN/.test(e.codigo)) { ses = null; idt = null; pon(SES, null); di('caducada'); throw new Falla('CADUCADA', 401); } throw e; }
}
const ruta = () => `${FS}/projects/${FIREBASE.projectId}/databases/(default)/documents/progreso/${ses.uid}`;
const doc = async (op = {}, q = '') => { const t = await llave(); return pide(ruta() + q, { ...op, headers:{ Authorization:'Bearer ' + t, ...(op.body ? { 'Content-Type':'application/json' } : {}) } }); };
const canon = o => JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v));

let curso = null, otra = false;
export function sincronizar() { // una a la vez; si algo cambia mientras tanto, repite al terminar
  if (!ses) return Promise.resolve(false); if (curso) { otra = true; return curso; }
  return (curso = (async () => {
    di('uniendo');
    try {
      for (let i = 0; i < 4; i++) {
        let r = null; try { r = await doc(); } catch (e) { if (e.http !== 404) throw e; }
        const nube = r ? S.limpiar(JSON.parse(r.fields?.datos?.stringValue || '{}')) : null;
        if (nube) { const m = S.unir(S.E, nube); if (canon(m) !== canon(S.E)) S.poner(m); }
        if (nube && canon(S.E) === canon(nube)) break;
        const pre = r ? 'currentDocument.updateTime=' + encodeURIComponent(r.updateTime) : 'currentDocument.exists=false';
        try { await doc({ method:'PATCH', body:JSON.stringify({ fields:{ datos:{ stringValue:JSON.stringify(S.E) }, cambio:{ integerValue:String(Date.now()) } } }) }, '?' + pre); break; }
        catch (e) { if (i < 3 && (e.http === 409 || e.codigo === 'FAILED_PRECONDITION')) continue; throw e; } // otro dispositivo guardó primero: leer y unir de nuevo
      }
      di('listo'); return true;
    } catch (e) { if (e.codigo !== 'CADUCADA') di(e.codigo === 'SIN_RED' ? 'sin-red' : 'error'); return false; }
    finally { curso = null; if (otra) { otra = false; setTimeout(sincronizar, 1500); } }
  })());
}
async function entrar(j, nueva) {
  if (lee(DUE) && lee(DUE) !== j.localId) S.poner(S.nuevo()); // lo que hay aquí es de otra cuenta
  else S.E.mod = nueva ? Date.now() : 0; // si la cuenta ya existía, mandan sus preferencias
  abreSesion(j); pon(DUE, j.localId); S.enganchar(sincronizar); return sincronizar();
}
export async function crear(correo, clave) { return entrar(await auth('signUp', { email:correo, password:clave, returnSecureToken:true }), true); }
export async function acceder(correo, clave) { return entrar(await auth('signInWithPassword', { email:correo, password:clave, returnSecureToken:true })); }
export const recuperar = correo => auth('sendOobCode', { requestType:'PASSWORD_RESET', email:correo });
export async function salir() { // primero guarda; si no se puede, no borra nada
  if (curso) await curso; if (!await sincronizar()) return false;
  ses = null; idt = null; pon(SES, null); pon(DUE, null); S.enganchar(null); S.poner({ ...S.nuevo(), intro:true }); di(''); return true;
}
export async function eliminar(clave) { // pide la contraseña otra vez; el progreso queda solo en este dispositivo
  const j = await auth('signInWithPassword', { email:ses.correo, password:clave, returnSecureToken:true }); S.enganchar(null); if (curso) await curso; abreSesion(j);
  try { await doc({ method:'DELETE' }); await auth('delete', { idToken:idt }); } catch (e) { S.enganchar(sincronizar); throw e; }
  ses = null; idt = null; pon(SES, null); pon(DUE, null); di('');
}
export const explica = e => ({ EMAIL_EXISTS:'Ya hay un perfil con ese correo. Elige «Entrar».', INVALID_LOGIN_CREDENTIALS:'El correo o la contraseña no coinciden.', INVALID_PASSWORD:'El correo o la contraseña no coinciden.', EMAIL_NOT_FOUND:'El correo o la contraseña no coinciden.', INVALID_EMAIL:'Revisa el correo: parece incompleto.', WEAK_PASSWORD:'La contraseña debe tener al menos 6 caracteres.', PASSWORD_DOES_NOT_MEET_REQUIREMENTS:'Usa una contraseña más larga y variada.', TOO_MANY_ATTEMPTS_TRY_LATER:'Demasiados intentos. Espera unos minutos.', USER_DISABLED:'Este perfil está desactivado.', SIN_RED:'No hay conexión. Tu progreso sigue guardado aquí.' }[e?.codigo] || 'No se pudo completar. Inténtalo de nuevo en un momento.');
export function iniciar() {
  if (!disponible()) return; if (ses) { S.enganchar(sincronizar); sincronizar(); }
  addEventListener('online', sincronizar); let ult = Date.now();
  document.addEventListener('visibilitychange', () => { if (document.hidden || Date.now() - ult > 20000) { ult = Date.now(); sincronizar(); } });
}
