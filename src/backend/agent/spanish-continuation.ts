// Spanish signal detection is deliberately conservative. These signals schedule
// the existing finish check; they do not authorize any action.
const plainSpanish = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[*_`>#]/gu, "")
    .trim();

const WORD_END = String.raw`(?!\p{L})`;
const CLITICS = `(?:(?:me|te|se|nos|os|le|les)?(?:lo|la|los|las)|me|te|se|nos|os|le|les)?`;
const WORK_INFINITIVES = [
  "hacer",
  "arreglar",
  "reparar",
  "corregir",
  "solucionar",
  "resolver",
  "aplicar",
  "ejecutar",
  "comprobar",
  "verificar",
  "probar",
  "actualizar",
  "editar",
  "escribir",
  "crear",
  "anadir",
  "instalar",
  "abrir",
  "leer",
  "buscar",
  "investigar",
  "revisar",
  "analizar",
  "consultar",
  "configurar",
  "descargar",
  "compilar",
  "implementar",
  "generar",
  "guardar",
  "preparar",
  "terminar",
  "finalizar",
  "continuar",
  "empezar",
  "iniciar",
  "reiniciar",
  "enviar",
  "modificar",
  "cambiar",
  "mover",
  "renombrar",
  "organizar",
  "eliminar",
  "borrar",
  "completar",
  "trabajar",
] as const;
const infinitive = `(?:${WORK_INFINITIVES.join("|")})${CLITICS}${WORD_END}`;
// Only request forms with an explicit work verb, never every interrogative.
const imperative = `(?:haz|arregla|repara|corrige|soluciona|resuelve|aplica|ejecuta|comprueba|verifica|prueba|actualiza|edita|escribe|crea|anade|instala|abre|lee|busca|investiga|revisa|analiza|consulta|configura|descarga|compila|implementa|genera|guarda|prepara|termina|finaliza|continua|empieza|inicia|reinicia|envia|modifica|cambia|mueve|renombra|organiza|elimina|borra|completa|trabaja|hazte)${CLITICS}${WORD_END}`;
const requestLead = String.raw`(?:^|[.!?;:\n])\s*[¿¡]?\s*(?:(?:hola|oye|por\s+favor|vale|bien|entendido|de\s+acuerdo)[,:]?\s+)*`;
const modal = String.raw`(?:(?:(?:me|te|nos|lo|la|los|las)\s+){0,2}(?:puedes|podrias|podras|puede|podria|sabes|quieres|vas a)\s+(?:por\s+favor\s+)?|(?:me\s+ayudas\s+a|te\s+encargas\s+de|serias\s+capaz\s+de)\s+)`;
const actionQuestion = new RegExp(`${requestLead}${modal}${infinitive}`, "u");
const subjunctive = `(?:hagas|arregles|repares|corrijas|soluciones|resuelvas|apliques|ejecutes|compruebes|verifiques|pruebes|actualices|edites|escribas|crees|anadas|instales|abras|leas|busques|investigues|revises|analices|consultes|configures|descargues|compiles|implementes|generes|guardes|prepares|termines|finalices|continues|empieces|inicies|reinicies|envies|modifiques|cambies|muevas|renombres|organices|elimines|borres|completes)${WORD_END}`;
const actionImperative = new RegExp(
  String.raw`${requestLead}(?:${imperative}|(?:quiero\s+que|necesito\s+que|te\s+pido\s+que)\s+(?:me\s+|lo\s+|la\s+|nos\s+)*${subjunctive})`,
  "u",
);
const cliticQuestion = new RegExp(
  String.raw`${requestLead}(?:(?:me|te|nos|lo|la|los|las)\s+){1,2}(?:arreglas|reparas|corriges|aplicas|ejecutas|compruebas|revisas|creas|preparas|guardas|instalas|configuras|envias|modificas|terminas|completas|haces)${WORD_END}`,
  "u",
);
export function spanishRequestsAction(request: string): boolean {
  const text = plainSpanish(request);
  return actionQuestion.test(text) || actionImperative.test(text) || cliticQuestion.test(text);
}

const ES_ACK =
  /^(?:entendid[oa]|comprendid[oa]|recibid[oa]|de acuerdo|vale|perfecto|claro|bien|en ello estoy|estoy en ello|me encargo(?: de ello)?|manos a la obra|ahora me pongo(?: con ello)?|me pongo con ello|lo hare|lo hago|lo arreglo|lo preparo|lo reviso)(?:\s+(?:ahora(?: mismo)?|ya|enseguida|de inmediato))?$/u;
const ES_LEAD = String.raw`(?:\b(?:ahora(?:\s+mismo)?|seguidamente|a\s+continuacion|primero|entonces|bien|entendido|de\s+acuerdo|vale|perfecto|claro|recibido)\b[,:]?\s+)*`;
const WORK_FUTURE = [
  "hare",
  "arreglare",
  "reparare",
  "corregire",
  "solucionare",
  "resolvere",
  "aplicare",
  "ejecutare",
  "comprobare",
  "verificare",
  "probare",
  "actualizare",
  "editare",
  "escribire",
  "creare",
  "anadire",
  "instalare",
  "abrire",
  "leere",
  "buscare",
  "investigare",
  "revisare",
  "analizare",
  "consultare",
  "configurare",
  "descargare",
  "compilare",
  "implementare",
  "generare",
  "guardare",
  "preparare",
  "terminare",
  "finalizare",
  "continuare",
  "empezare",
  "iniciare",
  "reiniciare",
  "enviare",
  "modificare",
  "cambiare",
  "movere",
  "renombrare",
  "organizare",
  "eliminare",
  "borrare",
  "completare",
].join("|");
const WORK_GERUND = [
  "haciendo",
  "arreglando",
  "reparando",
  "corrigiendo",
  "solucionando",
  "resolviendo",
  "aplicando",
  "ejecutando",
  "comprobando",
  "verificando",
  "probando",
  "actualizando",
  "editando",
  "escribiendo",
  "creando",
  "anadiendo",
  "instalando",
  "abriendo",
  "leyendo",
  "buscando",
  "investigando",
  "revisando",
  "analizando",
  "consultando",
  "configurando",
  "descargando",
  "compilando",
  "implementando",
  "generando",
  "guardando",
  "preparando",
  "terminando",
  "finalizando",
  "continuando",
  "empezando",
  "iniciando",
  "reiniciando",
  "enviando",
  "modificando",
  "cambiando",
  "moviendo",
  "renombrando",
  "organizando",
  "eliminando",
  "borrando",
  "completando",
  "trabajando",
].join("|");
const PROMISE = new RegExp(
  String.raw`^${ES_LEAD}(?:yo\s+)?(?:(?:voy\s+a|procedo\s+a|me\s+pongo\s+a|me\s+encargo\s+de)\s+(?:ahora\s+)?${infinitive}|(?:(?:lo|la|los|las|te|le|se|me|nos)\s+){0,2}(?:${WORK_FUTURE})${WORD_END}|(?:estoy\s+)(?:ahora\s+)?(?:${WORK_GERUND})${CLITICS}${WORD_END}|(?:(?:lo|la|los|las|te|le|se|me|nos)\s+){1,2}(?:hago|arreglo|reparo|corrijo|aplico|ejecuto|compruebo|verifico|reviso|preparo|guardo|envio|modifico|termino|completo)${WORD_END})`,
  "u",
);
const REPORTS_BACK_ES =
  /\s+y\s+(?:(?:te|le)\s+)?(?:aviso|avisare|informo|informare|cuento|contare)(?:\s+cuando\s+(?:termine|acabe|este\s+hecho))?\s*[.!]?$/u;
const WAIT_OR_FUTURE =
  /(?:^|[^\p{L}])(?:manana|mas tarde|la proxima (?:semana|vez)|cuando (?:me|tu|ustedes?|pueda|tenga|termine|acabe|este)|si (?:me|tu|quieres|prefieres|puedes|te parece)|en (?:unos? |unas? |\d+\s*)(?:minutos?|horas?|dias?)|tras tu|despues de tu|hasta que|a la espera de|pendiente de tu|tu (?:aprobacion|confirmacion|autorizacion|permiso|respuesta)|esperare|no voy a|no lo hare)(?!\p{L})/u;
const ES_WAIT =
  /(?:^|[^\p{L}])(?:me quedo|quedo|estare)\s+(?:a la espera|esperando)|(?:^|[^\p{L}])(?:esperare|voy a esperar|espero|necesito|hace falta)\s+(?:a que |que |tu\s+)(?:me\s+)?(?:autorices|confirmes|apruebes|respondas|indiques|inicies sesion|aceptes|permiso|confirmacion|aprobacion|autorizacion|respuesta|credenciales)|(?:^|[^\p{L}])(?:cuando|hasta que)\s+(?:me\s+)?(?:autorices|confirmes|apruebes|respondas|inicies sesion)|(?:^|[^\p{L}])(?:confirma(?:me)?|autoriza(?:me)?|aprueba(?:lo)?|inicia sesion)\s+(?:primero|antes|para poder|por favor)(?!\p{L})/u;
export function spanishWaitsForUser(answer: string): boolean {
  return ES_WAIT.test(plainSpanish(answer));
}

export function spanishAcknowledgement(clause: string): boolean {
  return ES_ACK.test(plainSpanish(clause));
}
export function spanishAcknowledgesOnly(clause: string): boolean {
  const text = plainSpanish(clause).replace(REPORTS_BACK_ES, "");
  if (ES_ACK.test(text)) return true;
  return (
    PROMISE.test(text) &&
    !WAIT_OR_FUTURE.test(text) &&
    !/(?:\by\b|\bpero\b)\s+(?:ya\s+)?(?:he|hemos|se ha|esta|estan)\b/u.test(text)
  );
}

// An admission must reference an unfinished action rather than a finding
// ("no he encontrado errores") or an intentional choice ("no hice cambios").
const ES_DONE_VERBS =
  "hecho|arreglado|reparado|corregido|solucionado|resuelto|aplicado|ejecutado|comprobado|verificado|probado|actualizado|editado|escrito|creado|anadido|instalado|abierto|leido|configurado|descargado|compilado|implementado|generado|guardado|preparado|terminado|finalizado|iniciado|enviado|modificado|cambiado|movido|renombrado|organizado|eliminado|borrado|completado";
const ES_ADMISSION = new RegExp(
  String.raw`(?:^|[^\p{L}])(?:(?:aun|todavia)\s+no\s+(?:(?:lo|la|los|las)\s+)?(?:he|hemos|se\s+ha|se\s+han|esta|estan)\s+(?:${ES_DONE_VERBS})${WORD_END}|no\s+(?:(?:lo|la|los|las)\s+)?(?:he|hemos|se\s+ha|se\s+han|esta|estan)\s+(?:${ES_DONE_VERBS})${WORD_END}[^.!?\n]{0,100}\b(?:aun|todavia)${WORD_END}|(?:queda(?:n)?|est[a-z]n?)\s+pendiente(?:s)?\s+(?:de\s+)?${infinitive}|(?:falta(?:n)?|queda(?:n)?\s+por)\s+${infinitive})`,
  "u",
);
// A failed attempt can end with an explicit unfinished deliverable rather than
// a promise. Restrict this to named work, not generic pending status reports.
const ES_PENDING_ACTION =
  /(?:^|[^\p{L}])(?:la|el)\s+(?:correccion|reparacion|arreglo|implementacion|instalacion|exportacion|modificacion|actualizacion|entrega)\s+(?:sigue|continua|queda)\s+pendiente(?!\p{L})/u;
const INTENTIONAL_NO_WORK =
  /(?:porque|ya que|puesto que)\s+(?:no (?:era|es|son|hacia falta|hace falta|conviene|necesario)|no hay (?:cambios|errores)|no se necesita)|(?:no (?:hace|hacia) falta|no (?:es|era) necesario)\s+(?:hacer|aplicar|cambiar|modificar|repetir)/u;
export function spanishLeavesWorkUndone(answer: string): boolean {
  const text = plainSpanish(answer);
  if (spanishWaitsForUser(text) || INTENTIONAL_NO_WORK.test(text)) return false;
  const clauses = text
    .split(/(?<=[.!?;])\s+|\n+|[,;]\s+(?=(?:pero|ahora|seguidamente|a continuacion)\b)/u)
    .map((clause) => clause.replace(/^(?:pero|y)\s+|^[-+]\s+/u, "").trim());
  return clauses.some((raw) => {
    const clause = raw.replace(REPORTS_BACK_ES, "");
    return (
      !WAIT_OR_FUTURE.test(clause) &&
      (PROMISE.test(clause) || ES_ADMISSION.test(clause) || ES_PENDING_ACTION.test(clause))
    );
  });
}
