/* ============================================================
   CRT ELITE v2 — DATOS
   Todo el contenido del plan operativo de Rey.
   ============================================================ */

const APP_VERSION = "7.378";

/* --- CHECKLIST OPERATIVO (4 bloques) --- */
const CHECKLIST = [
  { id:"pre", icon:"🛡️", title:"Pre-mercado", red:true, items:[
    { id:"p1", t:"Estado mental OK (sin prisa, sin revancha)", key:true },
    { id:"p2", t:"Bias semanal revisado", key:true },
    { id:"p3", t:"Calendario económico revisado (noticias rojas marcadas)", key:true },
    { id:"p4", t:"Estoy dentro de ventana horaria válida", key:true }
  ]},
  { id:"macro", icon:"🧭", title:"Análisis macro → micro", items:[
    { id:"m1", t:"Daily: bias definido + liquidez pendiente anotada" },
    { id:"m2", t:"H4: zona identificada + mínimo 2/3 confluencias" },
    { id:"m3", t:"Precio NO está en tierra de nadie (40−60%)" },
    { id:"m4", t:"1H/M15: SWEEP confirmado con mecha", key:true },
    { id:"m5", t:"Clasificación: A+ o B (si es C o menor, no opero)", key:true }
  ]},
  { id:"exec", icon:"🎯", title:"Ejecución (M5/M3)", items:[
    { id:"e1", t:"Precio reaccionó en FVG u OB de entrada" },
    { id:"e2", t:"Vela de confirmación cerrada (no entro en el toque)", key:true },
    { id:"e3", t:"SL definido detrás de estructura", key:true },
    { id:"e4", t:"TP1/TP2/TP3 definidos según setup" },
    { id:"e5", t:"Lotaje calculado para riesgo 0.5%", key:true },
    { id:"e6", t:"Va a favor del bias semanal", key:true }
  ]},
  { id:"gest", icon:"📊", title:"Gestión y cierre", items:[
    { id:"g1", t:"SL movido a BE en 1:1" },
    { id:"g2", t:"Parciales aplicados según tabla del setup" },
    { id:"g3", t:"Trade registrado en el diario" },
    { id:"g4", t:"¿Seguí el plan 100%? Marcado honestamente" }
  ]}
];

/* --- LAS 5 CONFLUENCIAS --- */
const CONFLUENCIAS = [
  { id:"c1", t:"SWEEP de liquidez", extra:"(mecha, no cierre)", sub:"La trampa ya se liquidó", ob:true },
  { id:"c2", t:"MSS", extra:"— cambio de estructura interno", sub:"Rompió el último BOS en tu dirección" },
  { id:"c3", t:"DISPLACEMENT", extra:"— vela impulsiva ≥ 20 pips", sub:"Intención institucional, cierre en el extremo" },
  { id:"c4", t:"REACCIÓN", extra:"en zona (OB / FVG / Breaker)", sub:"Entras en zona válida, no en el aire" },
  { id:"c5", t:"VOLUMEN / MOMENTUM", extra:"creciente", sub:"El impulso tiene fuerza detrás" }
];

/* --- REGLAS INVIOLABLES --- */
const REGLAS = [
  "Sin sweep = sin setup. No importan las demás confluencias.",
  "Solo opero A+ y B bajo las condiciones actuales de la cuenta.",
  "Mínimo 3 confluencias macro (Daily+H4) + 4 micro (M15+M5).",
  "Precio en 40−60% (tierra de nadie) = esperar siempre.",
  "Riesgo fijo 0.5% por trade. Nunca lo subo para recuperar.",
  "El cupo de operaciones del día es el de MI CONFIG del panel 🤖 (config viva — ella manda, no un número en piedra). Al llegar al cupo, cierro plataforma.",
  "2 Stop Loss en el día = cierre total hasta mañana.",
  "Semana −3% = solo A+. Semana −5% = pausa hasta el lunes.",
  "Solo opero dentro de las ventanas horarias definidas.",
  "El SL va donde la estructura lo invalida, no donde aguanta el bolsillo.",
  "Entro en la confirmación, jamás en el toque sin confirmar.",
  "No opero en los minutos alrededor de una noticia roja que marca MI CONFIG del panel 🤖 (config viva; hoy ±15).",
  "El bias semanal manda sobre el diario.",
  "Registro cada trade en el diario al cerrarlo, sin excepción.",
  "Si dudo, no entro. La duda ya es una respuesta: NO."
];

/* --- VENTANAS (hora NY) --- */
/* v6.15 (27-08): ventanas ALINEADAS con la killzone REAL del indicador (NY 07:30−12:30,
   la que Rey amplió) — antes el cartel decía "Fuera de ventana" a las 11:49 NY mientras
   el indicador y el Ejecutor seguían activos. Una sola verdad de horarios. */
const VENTANAS = [
  /* 🌙 12-12 — PRE-LONDRES: LA VENTANA DONDE REY GANA DE VERDAD Y QUE NO EXISTIA.
     Medido hoy en sus 135 posiciones cerradas de MT5 (analisis/mt5-135-cerradas-hasta-11-12-2026.json):
     sus 4 mejores operaciones recientes — +379,48 USD, el grueso de todo noviembre y
     diciembre — caen en 01:00–02:00 de Nueva York, y ese tramo NO estaba en esta lista.
     Londres empezaba a las 02:00, así que la app le decía «fuera de ventana» a la hora en
     que mejor opera, su PC se despierta a las 03:00 de su reloj (= 01:00 NY) para una
     ventana que su propio sistema no reconocía, y el desplegable de la ficha no tenía
     dónde registrarlo. Rey, hoy: «áhí fue donde comenzó el inicio de aprovechar las caídas
     del mercado», «operar todo el recorrido de la vela del día a favor de ella».
     ⚠️ Y LO DIJO EL MISMO: «puede que no sea siempre así y a esa hora pero me tengo que
     adaptar al mercado». Por eso entra como las demás: con hora EDITABLE desde el panel
     ⏰ Ventanas (los overrides de app.js la pisan igual que a Londres o a Asia). No es una
     hora fija, es el sitio donde hoy aparecen sus oportunidades. */
  { n:"Pre-Londres",    sub:"el recorrido del día", h:"1:00−2:00 AM", s:1, e:2, cls:"ok", v:"Pre-Londres" },
  { n:"Londres",         sub:"",              h:"2:00−5:00 AM",   s:2,    e:5,    cls:"ok",  v:"Londres" },
  { n:"Pre-NY Kill Zone",sub:"mejor ventana", h:"7:30−9:30 AM",   s:7.5,  e:9.5,  cls:"hl",  v:"Pre-NY Kill Zone" },
  { n:"NY Apertura",     sub:"",              h:"9:30−12:30 PM",  s:9.5,  e:12.5, cls:"ok",  v:"NY Apertura" },
  { n:"NY Lunch",        sub:"trampas",       h:"12:30−1:30 PM",  s:12.5, e:13.5, cls:"bad", bad:true },
  /* 🌏 10-11: ASIA DEJA DE SER RUIDO Y PASA A SER LA TERCERA KILLZONE. Decisión de Rey
     del 09-11, medida el 10-11 en el laboratorio sobre 45 días y 3 pares: +57 entradas de
     grado A+/B, de 3,11 a 4,38 al día. Esta fila manda en TODA la app y también en el
     dossier de Roberto, que saca de aquí lo operable y lo prohibido (app.js, _iaConoc).
     Es 20:00-00:00 hora de NUEVA YORK = 22:00-02:00 del reloj de Rey. */
  { n:"Asiática",        sub:"3ª killzone",   h:"8:00 PM−12:00 AM", s:20, e:24, cls:"ok", v:"Asia" },
  { n:"Viernes tarde",   sub:"solo gestión",  h:"tras 12 PM",     s:null, e:null, cls:"bad", bad:true }
];

const VENTANAS_DIARIO = ["Pre-Londres","Pre-NY Kill Zone","NY Apertura","Londres","Asia","Fuera de ventana"];   /* 🌏 10-11: Asia · 🌙 12-12: Pre-Londres, o no podría registrar una ficha en la ventana donde más gana */

/* ═══════════════════════════════════════════════════════════════════════════════════
   🚪 v7.335 (09-12-2026) — LOS CAMPOS DE UNA FICHA QUE SOLO ADMITEN CIERTOS VALORES
   ═══════════════════════════════════════════════════════════════════════════════════
   Rey, hoy: «datos mal registrados en Apex es métrica engañosa… datos que él tiene a la
   mano… y no se rectifica él mismo: si no estoy pendiente y me doy cuenta, se queda así».
   SU FICHA DEL 09-12, LEÍDA DE SU TELÉFONO, tenía CUATRO campos con basura dentro, y los
   cuatro salían del panel de su indicador copiado tal cual:
       ventana: "activa"                      ← del panel «KZ: ✅activa»
       momento: "Swp▫️ MSS✅ Zna▫️"            ← del panel «F3: …»
       bias:    "BAJISTA  estructural H415M…" ← del panel «Sesgo: 🔴 BAJISTA»
       poi:     "FVG"                          ← clavado a mano, con el panel diciendo «sin setup»
   Los dos del medio son los que más duelen: `momento` es el campo que mide su fuga de
   entrar en el toque, y `bias` el que dice si operó CONTRA el sesgo (aquí sí: el panel
   decía bajista y él compró). Con una frase dentro, esos dos campos no miden nada.
   ESTA TABLA ES LA PUERTA: lo que no esté en su lista no entra en la ficha. Y vive aquí,
   con las demás listas de su sistema, para que no haya dos vocabularios
   ([[apex-tres-sitios-decian-cuando-acaba-el-dia]]).
   ⚠️ `res` admite los DOS vocabularios que su sistema usa de verdad: la pantalla escribe
   Win/Loss/BE y la mano de Roberto escribe Ganado/Perdido/BE. Eso es un cajón partido que
   hay que unificar, pero NO a costa de reescribirle el historial sin su palabra: por ahora
   se aceptan los dos y queda apuntado.
   ═══════════════════════════════════════════════════════════════════════════════════ */
const FICHA_LISTAS = {
  setup:   ["A+","B","C"],
  res:     ["Win","Loss","BE","Ganado","Perdido","Abierta"],
  momento: ["En confirmación","En el toque","Anticipé"],
  bias:    ["A favor","En contra"],
  ventana: VENTANAS_DIARIO,
  zona:    ["Discount","Premium","Tierra de nadie"],
  poi:     ["FVG","Order Block","Breaker","Otro"],
};

/* 🚪 POR DÓNDE SALIÓ LA OPERACIÓN (v7.245, 09-10)
   ═══════════════════════════════════════════════════════════════════════════════════════
   Rey, 09-10: «dice NINGUNA SALIÓ POR TP y eso está mal, TODAS mis ganadoras salieron en TP
   gestionando los parciales».
   Hasta hoy el campo `motivo` solo lo escribía el Ejecutor. Con el Ejecutor apagado y Rey
   registrando a mano, ese campo estaba SIEMPRE vacío → todas sus operaciones caían en
   «sin dato» y la tarjeta del Diario le decía que ninguna llegó al objetivo.
   ⚠️ EL TEXTO DE CADA UNA NO ES DECORACIÓN. El clasificador de salidas (app.js, PUERTAS)
   reconoce la puerta buscando palabras DENTRO de este texto, y revisa en orden: TP, SL,
   tiempo, BE, parcial, manual. Por eso:
     · el de TP dice «TP» y el de SL dice «SL»;
     · el de break-even NO puede decir «TP» ni «stop», o se contaría en otra puerta;
     · el de tiempo lleva la palabra «tiempo»;
     · el de a-mano lleva «a mano».
   Si se cambia un texto aquí, hay que comprobar contra PUERTAS. El banco
   `test-por-donde-salio-cada-una.cjs` lo vigila ejecutando el clasificador de verdad. */
const SALIDAS_DIARIO = [
  { v:"",                                  t:"— no lo sé / no lo digo —" },
  { v:"🎯 TP — llegó al objetivo",          t:"🎯 TP — llegó al objetivo" },
  { v:"❌ SL — tocó el stop",               t:"❌ SL — tocó el stop" },
  { v:"🛡️ Break-even — salí sin perder",   t:"🛡️ Break-even — salí sin perder" },
  { v:"✋ La cerré a mano por criterio",    t:"✋ La cerré a mano por criterio" },
  { v:"⏱ Por tiempo — acabó la ventana",   t:"⏱ Por tiempo — acabó la ventana" },
];

/* ══════════════════════════════════════════════════════════════════════════════════════
   🌍 CATALOGO DE INSTRUMENTOS — «mi sistema debe funcionar en cualquier par y mercado»
   --------------------------------------------------------------------------------------
   15-11. Los 96 instrumentos de SU PROPIA CUENTA (FundedNext-Server 2, login 13679261),
   leidos del terminal MT5 con MetaTrader5.symbol_info(). NO son numeros mios.

   LA LEY, verificada contra order_calc_profit() del terminal en los 43 instrumentos que
   cotizan en USD, con CERO desviaciones:

        $/pip por lote  =  pip * contrato  /  (unidades de la moneda cotizada por 1 USD)

   y cuando la moneda cotizada ES el dolar, el divisor es 1: no hace falta ni el precio.

   POR QUE ESTO EXISTE: antes `pipSize()` era `/JPY/ ? 0.01 : 0.0001` y `pipValueUSD()`
   devolvia 10 para todo lo que no fuera USD/XXX. Medido el 15-11 contra su broker:
     · los cruces de yen (AUD/JPY, EUR/JPY, GBP/JPY) salian a $10 valiendo $6,26  → +60%
     · el oro salia a $10 valiendo $1,00                                          → +900%
   Un lotaje mal por +900% no canta: da un numero plausible y equivocado.

   p = pip (la unidad en la que EL habla de ese mercado)   k = contrato (1 lote)
   b = moneda base   q = moneda cotizada   d = decimales del precio   c = clase
   NADA DE ESTO ES FIJO: se edita aqui, y `pipValueUSD` acepta su valor a mano siempre.
   ══════════════════════════════════════════════════════════════════════════════════════ */
const INSTRUMENTOS = {
  /* ── FOREX (48) ── */
  "AUDCAD": { n:"AUD/CAD", c:"forex", p:0.0001, k:100000, b:"AUD", q:"CAD", d:5 },
  "AUDCHF": { n:"AUD/CHF", c:"forex", p:0.0001, k:100000, b:"AUD", q:"CHF", d:5 },
  "AUDJPY": { n:"AUD/JPY", c:"forex", p:0.01, k:100000, b:"AUD", q:"JPY", d:3 },
  "AUDNZD": { n:"AUD/NZD", c:"forex", p:0.0001, k:100000, b:"AUD", q:"NZD", d:5 },
  "AUDSGD": { n:"AUD/SGD", c:"forex", p:0.0001, k:100000, b:"AUD", q:"SGD", d:5 },
  "AUDUSD": { n:"AUD/USD", c:"forex", p:0.0001, k:100000, b:"AUD", q:"USD", d:5 },
  "CADCHF": { n:"CAD/CHF", c:"forex", p:0.0001, k:100000, b:"CAD", q:"CHF", d:5 },
  "CADJPY": { n:"CAD/JPY", c:"forex", p:0.01, k:100000, b:"CAD", q:"JPY", d:3 },
  "CHFJPY": { n:"CHF/JPY", c:"forex", p:0.01, k:100000, b:"CHF", q:"JPY", d:3 },
  "EURAUD": { n:"EUR/AUD", c:"forex", p:0.0001, k:100000, b:"EUR", q:"AUD", d:5 },
  "EURCAD": { n:"EUR/CAD", c:"forex", p:0.0001, k:100000, b:"EUR", q:"CAD", d:5 },
  "EURCHF": { n:"EUR/CHF", c:"forex", p:0.0001, k:100000, b:"EUR", q:"CHF", d:5 },
  "EURGBP": { n:"EUR/GBP", c:"forex", p:0.0001, k:100000, b:"EUR", q:"GBP", d:5 },
  "EURHKD": { n:"EUR/HKD", c:"forex", p:0.0001, k:100000, b:"EUR", q:"HKD", d:5 },
  "EURHUF": { n:"EUR/HUF", c:"forex", p:0.01, k:100000, b:"EUR", q:"HUF", d:3 },
  "EURJPY": { n:"EUR/JPY", c:"forex", p:0.01, k:100000, b:"EUR", q:"JPY", d:3 },
  "EURNOK": { n:"EUR/NOK", c:"forex", p:0.0001, k:100000, b:"EUR", q:"NOK", d:5 },
  "EURNZD": { n:"EUR/NZD", c:"forex", p:0.0001, k:100000, b:"EUR", q:"NZD", d:5 },
  "EURSGD": { n:"EUR/SGD", c:"forex", p:0.0001, k:100000, b:"EUR", q:"SGD", d:5 },
  "EURUSD": { n:"EUR/USD", c:"forex", p:0.0001, k:100000, b:"EUR", q:"USD", d:5 },
  "GBPAUD": { n:"GBP/AUD", c:"forex", p:0.0001, k:100000, b:"GBP", q:"AUD", d:5 },
  "GBPCAD": { n:"GBP/CAD", c:"forex", p:0.0001, k:100000, b:"GBP", q:"CAD", d:5 },
  "GBPCHF": { n:"GBP/CHF", c:"forex", p:0.0001, k:100000, b:"GBP", q:"CHF", d:5 },
  "GBPJPY": { n:"GBP/JPY", c:"forex", p:0.01, k:100000, b:"GBP", q:"JPY", d:3 },
  "GBPNZD": { n:"GBP/NZD", c:"forex", p:0.0001, k:100000, b:"GBP", q:"NZD", d:5 },
  "GBPSGD": { n:"GBP/SGD", c:"forex", p:0.0001, k:100000, b:"GBP", q:"SGD", d:5 },
  "GBPUSD": { n:"GBP/USD", c:"forex", p:0.0001, k:100000, b:"GBP", q:"USD", d:5 },
  "MXNJPY": { n:"MXN/JPY", c:"forex", p:0.01, k:100000, b:"MXN", q:"JPY", d:3 },
  "NOKJPY": { n:"NOK/JPY", c:"forex", p:0.01, k:100000, b:"NOK", q:"JPY", d:3 },
  "NZDCAD": { n:"NZD/CAD", c:"forex", p:0.0001, k:100000, b:"NZD", q:"CAD", d:5 },
  "NZDCHF": { n:"NZD/CHF", c:"forex", p:0.0001, k:100000, b:"NZD", q:"CHF", d:5 },
  "NZDJPY": { n:"NZD/JPY", c:"forex", p:0.01, k:100000, b:"NZD", q:"JPY", d:3 },
  "NZDSGD": { n:"NZD/SGD", c:"forex", p:0.0001, k:100000, b:"NZD", q:"SGD", d:5 },
  "NZDUSD": { n:"NZD/USD", c:"forex", p:0.0001, k:100000, b:"NZD", q:"USD", d:5 },
  "SGDJPY": { n:"SGD/JPY", c:"forex", p:0.01, k:100000, b:"SGD", q:"JPY", d:3 },
  "USDCAD": { n:"USD/CAD", c:"forex", p:0.0001, k:100000, b:"USD", q:"CAD", d:5 },
  "USDCHF": { n:"USD/CHF", c:"forex", p:0.0001, k:100000, b:"USD", q:"CHF", d:5 },
  "USDCNH": { n:"USD/CNH", c:"forex", p:0.0001, k:100000, b:"USD", q:"CNH", d:5 },
  "USDDKK": { n:"USD/DKK", c:"forex", p:0.0001, k:100000, b:"USD", q:"DKK", d:5 },
  "USDHKD": { n:"USD/HKD", c:"forex", p:0.0001, k:100000, b:"USD", q:"HKD", d:5 },
  "USDHUF": { n:"USD/HUF", c:"forex", p:0.01, k:100000, b:"USD", q:"HUF", d:3 },
  "USDJPY": { n:"USD/JPY", c:"forex", p:0.01, k:100000, b:"USD", q:"JPY", d:3 },
  "USDMXN": { n:"USD/MXN", c:"forex", p:0.0001, k:100000, b:"USD", q:"MXN", d:5 },
  "USDNOK": { n:"USD/NOK", c:"forex", p:0.0001, k:100000, b:"USD", q:"NOK", d:5 },
  "USDSEK": { n:"USD/SEK", c:"forex", p:0.0001, k:100000, b:"USD", q:"SEK", d:5 },
  "USDSGD": { n:"USD/SGD", c:"forex", p:0.0001, k:100000, b:"USD", q:"SGD", d:5 },
  "USDZAR": { n:"USD/ZAR", c:"forex", p:0.0001, k:100000, b:"USD", q:"ZAR", d:5 },
  "ZARJPY": { n:"ZAR/JPY", c:"forex", p:0.01, k:100000, b:"ZAR", q:"JPY", d:3 },
  /* ── METALES (3) ── */
  "XAGUSD": { n:"XAG/USD", c:"metal", p:0.01, k:5000, b:"USD", q:"USD", d:3 },
  "XAUUSD": { n:"XAU/USD", c:"metal", p:0.1, k:100, b:"USD", q:"USD", d:2 },
  "XPTUSD": { n:"XPT/USD", c:"metal", p:0.1, k:100, b:"USD", q:"USD", d:2 },
  /* ── ENERGIA (2) ── */
  "UKOUSD": { n:"UKO/USD", c:"materia", p:0.01, k:100, b:"USD", q:"USD", d:3 },
  "USOUSD": { n:"USO/USD", c:"materia", p:0.01, k:100, b:"USD", q:"USD", d:3 },
  /* ── INDICES (14) ── */
  "AUS200": { n:"AUS200", c:"indice", p:1, k:10, b:"USD", q:"AUD", d:2 },
  "EUSTX50": { n:"EUSTX50", c:"indice", p:1, k:10, b:"USD", q:"EUR", d:2 },
  "FRA40": { n:"FRA40", c:"indice", p:1, k:10, b:"USD", q:"EUR", d:2 },
  "GER30": { n:"GER30", c:"indice", p:1, k:10, b:"USD", q:"EUR", d:2 },
  "HK50": { n:"HK50", c:"indice", p:1, k:10, b:"USD", q:"HKD", d:2 },
  "JP225": { n:"JP225", c:"indice", p:1, k:10, b:"USD", q:"JPY", d:0 },
  "NDX100": { n:"NDX100", c:"indice", p:1, k:10, b:"USD", q:"USD", d:2 },
  "NTH25": { n:"NTH25", c:"indice", p:1, k:10, b:"USD", q:"EUR", d:2 },
  "SPX500": { n:"SPX500", c:"indice", p:1, k:10, b:"USD", q:"USD", d:2 },
  "SWI20": { n:"SWI20", c:"indice", p:1, k:10, b:"USD", q:"CHF", d:2 },
  "UK100": { n:"UK100", c:"indice", p:1, k:10, b:"USD", q:"GBP", d:2 },
  "US2000": { n:"US2000", c:"indice", p:1, k:10, b:"USD", q:"USD", d:1 },
  "US30": { n:"US30", c:"indice", p:1, k:10, b:"USD", q:"USD", d:2 },
  "VIX": { n:"VIX", c:"indice", p:1, k:10, b:"USD", q:"USD", d:1 },
  /* ── CRIPTO (9) ── */
  "ADAUSD": { n:"ADA/USD", c:"cripto", p:1, k:100, b:"USD", q:"USD", d:4 },
  "BTCUSD": { n:"BTC/USD", c:"cripto", p:1, k:1, b:"USD", q:"USD", d:2 },
  "DOGUSD": { n:"DOG/USD", c:"cripto", p:1, k:1000, b:"USD", q:"USD", d:5 },
  "ETHUSD": { n:"ETH/USD", c:"cripto", p:1, k:1, b:"USD", q:"USD", d:2 },
  "LNKUSD": { n:"LNK/USD", c:"cripto", p:1, k:100, b:"USD", q:"USD", d:3 },
  "LTCUSD": { n:"LTC/USD", c:"cripto", p:1, k:1, b:"USD", q:"USD", d:2 },
  "XLMUSD": { n:"XLM/USD", c:"cripto", p:1, k:100, b:"USD", q:"USD", d:5 },
  "XMRUSD": { n:"XMR/USD", c:"cripto", p:1, k:1, b:"USD", q:"USD", d:2 },
  "XRPUSD": { n:"XRP/USD", c:"cripto", p:1, k:100, b:"USD", q:"USD", d:4 },
  /* ── ACCIONES (20) ── */
  "AAPL": { n:"AAPL", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "ADS": { n:"ADS", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "AMD": { n:"AMD", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "AMZN": { n:"AMZN", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "BABA": { n:"BABA", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "BAYN": { n:"BAYN", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "BMW": { n:"BMW", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "GOOG": { n:"GOOG", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "INTC": { n:"INTC", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "KO": { n:"KO", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "MBG": { n:"MBG", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "MC": { n:"MC", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "META": { n:"META", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "MSFT": { n:"MSFT", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "NFLX": { n:"NFLX", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "NKE": { n:"NKE", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "NVDA": { n:"NVDA", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "SPCX": { n:"SPCX", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "TSLA": { n:"TSLA", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
  "VOW3": { n:"VOW3", c:"accion", p:0.01, k:1, b:"USD", q:"USD", d:2 },
};

/* Unidades de cada moneda por 1 USD, leidas del broker el 15-11. Solo hacen falta para los
   instrumentos que NO cotizan en dolares (los cruces, el DAX, el Nikkei, el FTSE...).
   Son una REFERENCIA: si cambia la tasa, el $/pip de esos cambia un poco. Para exactitud
   esta el campo «Valor pip $» a mano, que manda sobre todo esto. */
const TASAS_POR_USD = {
  AUD: 1.477258,
  CAD: 1.42664,
  CHF: 0.83838,
  CNH: 6.67456,
  DKK: 6.78176,
  EUR: 0.907334,
  GBP: 0.757203,
  HKD: 7.84485,
  HUF: 330.791,
  JPY: 159.669,
  MXN: 18.5293,
  NOK: 9.55824,
  NZD: 1.81143,
  SEK: 10.06383,
  SGD: 1.28759,
  ZAR: 16.91929,
};

/* --- PARES PARA LA CALCULADORA DE LOTAJE ---
   15-11: deja de ser una lista de 11 pares de forex escrita a mano y SALE DEL CATALOGO,
   que son los 96 instrumentos de su cuenta. El orden lo pone `#cPar`, que agrupa por
   mercado y pone SUS PARES delante. "Otro" se queda al final: con 96 no deberia hacer
   falta, pero quitarselo seria decidir por el ([[apex-cualquier-par-y-cualquier-mercado]]). */
const PARES_CALC = Object.keys(INSTRUMENTOS).map(function(s){ return INSTRUMENTOS[s].n; }).concat(["Otro"]);

/* --- EJECUCIÓN / GATILLO (v3.1) --- */
/* Momento de entrada: mide directamente el punto débil del timing prematuro */
const MOMENTOS     = ["En confirmación","En el toque","Anticipé"];
/* Formación exacta que disparó la entrada (distinta del POI/zona) */
const DISPARADORES = ["FVG 50%","Order Block","Envolvente/BOS","Pinbar/rechazo","CHoCH M1","Otro"];
/* Temporalidad donde se ejecutó el gatillo fino */
const GATILLO_TF   = ["5M","3M","1M"];
/* Filtro de noticias alrededor de la entrada */
const NOTICIA_OPC  = ["Limpio","Noticia cerca"];

/* --- PARCIALES --- */
const PARCIALES = [
  { k:"A+ 1:1", v:"SL a Break Even",                    c:"green" },
  { k:"A+ 1:2", v:"Cerrar 30%",                         c:"green" },
  { k:"A+ 1:3", v:"Cerrar 40% + trail 30% con estructura", c:"green" },
  { k:"B 1:1",  v:"SL a Break Even",                    c:"blue" },
  { k:"B 1:2",  v:"Cerrar 50%",                         c:"blue" },
  { k:"B 1:3",  v:"Cerrar 30% + trail 20% con estructura", c:"blue" }
];

/* --- RIESGO POR SETUP --- */
const RIESGO_SETUP = [
  { c:"A+",    conf:"5/5", r:"Riesgo 0.5%",  rr:"RR 1:4+", act:"operar",    cls:"ok" },
  { c:"B",     conf:"4/5", r:"Riesgo 0.5%",  rr:"RR 1:3",  act:"operar",    cls:"ok" },
  { c:"C",     conf:"3/5", r:"Riesgo 0.25%", rr:"RR 1:2",  act:"solo demo", cls:"bad" },
  { c:"< 3/5", conf:"",    r:"",             rr:"",        act:"No operar", cls:"bad" }
];

/* --- MANTRAS --- */
const MANTRAS = [
  "No opero rupturas… opero liquidez mitigada con estructura confirmada.",
  "Estar fuera del mercado también es una posición ganadora.",
  "Mi problema no es la dirección, es el cuándo. Espero la confirmación.",
  "Un trade saltándome reglas me cuesta más que cualquier pérdida."
];

/* --- MAPA DE TEMPORALIDADES --- */
const TEMPORALIDADES = [
  { tf:"Daily",     col:"purple", t:"Dirección (bias)",  d:"Hacia dónde voy. Sin cambio de estructura aquí." },
  { tf:"H4",        col:"blue",   t:"El DÓNDE",          d:"¿Hay zona válida? Mín. 2/3 confluencias. Portero para bajar." },
  { tf:"1H · 15M",  col:"gold",   t:"El CUÁNDO",         d:"Sweep + <b>MSS aquí</b> + confluencias. Valida el setup (A+/B/C)." },
  { tf:"5M · 3M",   col:"green",  t:"El punto EXACTO",   d:"Solo gatillo: FVG/OB + vela de confirmación. Aquí NO se valida." }
];

/* --- RUTINA PASO A PASO --- */
const RUTINA = [
  { n:"0", t:"Pre-mercado", s:"Sin gráfico aún", items:[
    "<b>Estado mental:</b> ¿dormí bien? ¿alterado, con prisa o con necesidad de recuperar? Si enciende alarma, hoy no opero.",
    "<b>Bias semanal:</b> lo leo. El semanal manda sobre el diario.",
    "<b>Calendario:</b> ¿noticia roja hoy? Marco horas NY.",
    "<b>Ventana:</b> ¿la sesión entra en ventana válida? Si no, cierro y vuelvo cuando toque."
  ]},
  { n:"1", t:"Dirección", s:"Temporalidad: DAILY · Objetivo: definir el BIAS (hacia dónde voy)" },
  { n:"2", t:"Zonas institucionales", s:"Temporalidad: H4 · Objetivo: ¿hay una zona VÁLIDA donde esperar? (el DÓNDE)" },
  { n:"3", t:"Validación + estructura", s:"Temporalidad: 1H y 15M · Objetivo: ¿ya cayó la trampa? (el CUÁNDO)" },
  { n:"4", t:"Ejecución", s:"Temporalidad: 5M y 3M · Objetivo: el punto EXACTO de entrada" },
  { n:"5", t:"Gestión y cierre", s:"Sobre la operación abierta" }
];

/* --- COMPORTAMIENTO POR DÍA --- */
const DIAS = [
  { d:"Lunes",     e:"Sweep falso del finde / rango asiático", a:"No entrar a lo primero" },
  { d:"Martes",    e:"Inicio del movimiento real",             a:"Mejor día de entrada a favor del bias" },
  { d:"Miércoles", e:"Continuación / extensión",               a:"2ª oportunidad si no entraste martes" },
  { d:"Jueves",    e:"Extensión a TP o reversión",             a:"Gestionar; cuidado con agotamiento" },
  { d:"Viernes",   e:"Cierre institucional y trampas",         a:"Solo gestión, nada nuevo tras 12 PM" }
];

/* --- PLAN COMPLETO (acordeón) --- */
const PLAN = [
{ n:"0", t:"Propósito y filosofía", html:`
<p>Este plan existe por una sola razón: convertir tu estrategia CRT Elite en un proceso repetible que ejecutes igual cada día, sin que las emociones decidan por ti. Ya sabes leer el gráfico. El problema que identificaste tú mismo es la disciplina antes del gráfico: entrar antes de tiempo, saltarte filtros, operar fuera de ventana.</p>
<ul>
<li><b>Qué soy:</b> operador de liquidez. Espero que el precio barra liquidez y confirme estructura. No persigo rupturas ni adivino.</li>
<li><b>Qué NO soy:</b> un apostador que necesita estar en el mercado. Estar fuera también es una posición.</li>
<li><b>Mi ventaja:</b> paciencia + selección. Opero pocas veces, pero solo cuando todo se alinea (A+ y B).</li>
<li><b>Mi mayor enemigo:</b> el timing prematuro. Mi dirección suele ser correcta; mi error es entrar ANTES de que la trampa se liquide.</li>
</ul>`},

{ n:"1", t:"Objetivos y métricas", html:`
<h4>Objetivo macro</h4>
<p>Pasar el desafío de 6K y proteger la cuenta fondeada de 6K, construyendo un historial de consistencia que justifique escalar a capital mayor. La meta NO es ganar rápido; es no romper reglas durante un periodo largo.</p>
<h4>Objetivos de proceso (lo que sí controlo)</h4>
<div class="tw"><table class="tbl">
<tr><th>Métrica</th><th>Meta</th><th>Por qué</th></tr>
<tr><td>Adherencia al checklist</td><td>100%</td><td>Un trade fuera de checklist contamina toda la estadística</td></tr>
<tr><td>Trades fuera de ventana</td><td>0</td><td>El error más caro y el más evitable</td></tr>
<tr><td>Límite diario (2 trades)</td><td>100% días</td><td>Evita el revenge trading</td></tr>
<tr><td>Diario actualizado</td><td>Cada trade</td><td>Sin datos no hay diagnóstico</td></tr>
<tr><td>Setups C tomados</td><td>0</td><td>Solo A+ y B mientras la cuenta esté en construcción</td></tr>
</table></div>
<h4>Objetivos de resultado (consecuencia, no foco)</h4>
<div class="tw"><table class="tbl">
<tr><th>KPI</th><th>Referencia</th></tr>
<tr><td>Win rate</td><td>≥ 45% (con RR alto es suficiente)</td></tr>
<tr><td>Profit factor</td><td>≥ 1.5</td></tr>
<tr><td>Expectancy por trade</td><td>Positiva y estable</td></tr>
<tr><td>Riesgo por trade</td><td>0.5% fijo</td></tr>
<tr><td>Drawdown máximo</td><td>Detener en −3% semana / −5% pausa total</td></tr>
</table></div>
<p style="color:var(--gold);font-size:13.5px">La pestaña <b>Análisis</b> calcula todos estos KPIs automáticamente con tus trades registrados.</p>`},

{ n:"2", t:"Gestión de riesgo", html:`
<div class="quote red"><b>El riesgo se define ANTES de entrar, nunca durante.</b> Si no sé cuánto pierdo si me equivoco, no entro.</div>
<h4>2.1 Riesgo por operación</h4>
<div class="tw"><table class="tbl">
<tr><th>Clase</th><th>Conf.</th><th>Riesgo</th><th>RR</th><th>¿Operar?</th></tr>
<tr><td style="color:var(--green)">A+</td><td>5/5</td><td>0.5%</td><td>1:4+</td><td class="pos">SÍ</td></tr>
<tr><td style="color:var(--blue)">B</td><td>4/5</td><td>0.5%</td><td>1:3</td><td style="color:var(--blue);font-weight:700">SÍ</td></tr>
<tr><td style="color:var(--orange)">C</td><td>3/5</td><td>0.25%</td><td>1:2</td><td class="neg">NO (demo)</td></tr>
<tr><td style="color:var(--red)">&lt;3/5</td><td>—</td><td>—</td><td>—</td><td class="neg">NO OPERAR</td></tr>
</table></div>
<p><i>Bajo las condiciones actuales tu regla es solo A+ y B. El setup C queda documentado pero reservado para demo o más adelante.</i></p>
<h4>2.2 Límites diarios y semanales (inviolables)</h4>
<div class="tw"><table class="tbl">
<tr><th>Disparador</th><th>Acción obligatoria</th></tr>
<tr><td>2 operaciones en el día</td><td>Se cierra la plataforma hasta mañana, gane o pierda</td></tr>
<tr><td>2 Stop Loss en el día</td><td>Cierre total inmediato. Prohibido abrir gráficos operativos</td></tr>
<tr><td>Semana en −3%</td><td>Solo setups A+ el resto de la semana</td></tr>
<tr><td>Semana en −5%</td><td>Pausa total hasta el lunes siguiente. Sin excepciones</td></tr>
</table></div>
<h4>2.3 Cálculo de lotaje (sin atajos)</h4>
<ol>
<li>Define el riesgo en dinero: balance × 0.5% (ej. 6.000 × 0.005 = 30 USD).</li>
<li>Mide la distancia del SL en pips (desde la entrada hasta detrás de la estructura).</li>
<li>Lotaje = Riesgo en dinero ÷ (pips de SL × valor del pip por lote).</li>
<li>Si el SL es tan amplio que el lotaje queda ridículo, el setup no vale: NO fuerces la entrada.</li>
</ol>
<div class="quote"><b>Regla de oro del SL:</b> el Stop Loss va donde la estructura lo invalida, NO donde tu bolsillo aguanta. Si no te gusta la distancia, reduce lotaje — nunca acerques el stop.</div>
<h4>2.4 Gestión de parciales por setup</h4>
<div class="tw"><table class="tbl">
<tr><th>Nivel</th><th>A+ (5/5)</th><th>B (4/5)</th></tr>
<tr><td>1:1</td><td>SL a Break Even</td><td>SL a Break Even</td></tr>
<tr><td>1:2</td><td>Cerrar 30%</td><td>Cerrar 50%</td></tr>
<tr><td>1:3</td><td>Cerrar 40% + trail 30%</td><td>Cerrar 30% + trail 20%</td></tr>
<tr><td>Trail</td><td colspan="2">Detrás de cada nuevo OB/FVG a favor</td></tr>
</table></div>
<p><i>Trailing con estructura, nunca ATR fijo. En NY el trail es más agresivo; en Londres más amplio.</i></p>`},

{ n:"3", t:"Definición del setup", html:`
<h4>3.1 La regla de oro absoluta</h4>
<div class="quote red"><b>SIN SWEEP = SIN SETUP.</b> No importa cuántas otras confluencias haya. Si el precio no barrió liquidez con mecha (no con cierre), no hay operación. Punto.</div>
<h4>3.2 Las 5 confluencias</h4>
<div class="tw"><table class="tbl">
<tr><th>#</th><th>Confluencia</th><th>Qué confirma</th></tr>
<tr><td>1</td><td>SWEEP (mecha, no cierre)</td><td>La trampa ya se liquidó — obligatoria</td></tr>
<tr><td>2</td><td>MSS (cambio estructura)</td><td>Rompió el último BOS en tu dirección</td></tr>
<tr><td>3</td><td>DISPLACEMENT (≥20 pips)</td><td>Intención institucional, cierre en el extremo</td></tr>
<tr><td>4</td><td>REACCIÓN en zona</td><td>OB/FVG/Breaker — entras en zona válida</td></tr>
<tr><td>5</td><td>VOLUMEN/MOMENTUM</td><td>El impulso tiene fuerza detrás</td></tr>
</table></div>
<h4>3.3 Zonas de valor</h4>
<ul>
<li><b style="color:var(--red)">PREMIUM</b> (50−100%): zona de VENTAS.</li>
<li><b style="color:var(--green)">DISCOUNT</b> (0−50%): zona de COMPRAS.</li>
<li><b style="color:var(--orange)">TIERRA DE NADIE</b> (40−60%): NO ENTRAR. Aquí se pierde más dinero por impaciencia.</li>
</ul>
<h4>3.4 Mínimos para entrar</h4>
<p>Necesitas mínimo 3 confluencias macro (Daily + H4) + 4 micro (M15 + M5). Si no llegas a ese mínimo, el setup no existe para ti hoy.</p>`},

{ n:"4", t:"Rutina paso a paso", html:`
<p>Tu secuencia operativa. En orden, sin saltar pasos. El gráfico se limpia al bajar de temporalidad: solo dejas las zonas donde el precio debe reaccionar.</p>
<div class="quote"><b>Mapa de temporalidades — cada una tiene UN objetivo:</b></div>
<div class="tw"><table class="tbl">
<tr><th>TF</th><th>Objetivo real</th></tr>
<tr><td>Daily</td><td>Dirección / bias. Hacia dónde voy. Sin cambio de estructura aquí.</td></tr>
<tr><td>H4</td><td>El DÓNDE. ¿Hay zona válida? Mín. 2/3 confluencias. Es el portero para bajar.</td></tr>
<tr><td>1H · 15M</td><td>El CUÁNDO. Sweep + <b>MSS aquí</b> + confluencias. Valida el setup (A+/B/C).</td></tr>
<tr><td>5M · 3M</td><td>El punto EXACTO de entrada. Solo gatillo. Aquí NO se valida el setup.</td></tr>
</table></div>
<div class="quote red"><b>El cambio de estructura (MSS) que valida el setup se produce en 1H/15M, nunca en 5M.</b> En M5 hay ruido y MSS falsos a cada rato. El M5 es solo el gatillo de entrada, no la validación.</div>
<h4>FASE 0 — Pre-mercado (sin gráfico aún)</h4>
<ol>
<li><b>Estado mental:</b> ¿dormí bien? ¿alterado, con prisa o con necesidad de recuperar? Si enciende alarma, hoy no opero.</li>
<li><b>Bias semanal:</b> lo leo. El semanal manda sobre el diario.</li>
<li><b>Calendario económico:</b> ¿noticia roja hoy (NFP, CPI, FOMC, tasas)? Marco horas NY y ajusto.</li>
<li><b>Ventana horaria:</b> ¿la sesión entra en ventana válida? Si no, cierro y vuelvo cuando toque.</li>
</ol>
<h4>FASE 1 — Dirección · Temporalidad: DAILY</h4>
<p><b>Objetivo:</b> definir el bias, hacia dónde voy. El Daily solo da dirección, no gatillo. Aquí NO hay cambio de estructura.</p>
<ul>
<li>Marco PDH/PDL, PWH/PWL, Equal Highs/Lows.</li>
<li><b>Bias:</b> falta liquidez arriba → alcista; abajo → bajista; ambos intactos → rango (esperar).</li>
<li>Anoto bias + liquidez pendiente con precios exactos.</li>
</ul>
<h4>FASE 2 — Zonas institucionales · Temporalidad: H4</h4>
<p><b>Objetivo: el DÓNDE.</b> En H4 no busco entrada todavía. Solo respondo: ¿hay una zona válida donde tenga sentido esperar al precio? Si no la hay, no bajo de temporalidad.</p>
<ul>
<li>Marco máximo 3 elementos: 50% del rango, FVG sin mitigar más cercano, OB institucional, Breaker.</li>
<li><b>Las 3 confluencias H4 (necesito mín. 2 de 3):</b></li>
<li>· <b>FVG sin mitigar:</b> desequilibrio que dejó un movimiento institucional. Sin mitigar, actúa como imán.</li>
<li>· <b>OB institucional alineado:</b> la huella de dónde entraron los grandes. Debe apuntar en mi dirección y estar en zona correcta.</li>
<li>· <b>Breaker (opcional):</b> un OB que falló y ahora actúa al revés. Confirma cambio de manos. No siempre está.</li>
<li>Confirmo zona: <b>Premium</b> (50−100%, ventas) / <b>Discount</b> (0−50%, compras) / <b>Tierra de nadie</b> (40−60%, NO bajar).</li>
<li><b>Filtro portero:</b> sin 2 de 3 confluencias en zona correcta, NO bajo a 1H. Me quedo fuera.</li>
</ul>
<h4>FASE 3 — Validación + estructura · Temporalidad: 1H y 15M</h4>
<p><b>Objetivo: el CUÁNDO.</b> Ya pasé el portero de H4. Aquí confirmo que el precio está haciendo lo que esperaba en esa zona. Es el permiso real para bajar a M5.</p>
<ul>
<li><b>1º el SWEEP (no negociable):</b> el precio barrió liquidez con MECHA, no con cierre. Si el cuerpo de la vela cierra más allá del nivel, es ruptura, no sweep. Sin sweep me detengo aquí (R1).</li>
<li><b>2º el MSS — el cambio de estructura va AQUÍ, en 1H/15M:</b> el precio rompe el último BOS en mi dirección. Esto confirma que el barrido no fue casualidad, sino el inicio del giro. Es el MSS que cuenta para la clasificación.</li>
<li>Marco swings relevantes (máx 3), Equal Highs/Lows, stop hunts recientes.</li>
<li>Recorro las 5 confluencias y clasifico: A+ (5/5) / B (4/5) / C (3/5) / NO OPERAR (&lt;3).</li>
<li><b>Clave:</b> el MSS que valida es el de 15M/1H. NO el de 5M. En el gráfico chico hay microrrupturas constantes que son ruido, no setup.</li>
</ul>
<h4>FASE 4 — Ejecución · Temporalidad: 5M y 3M</h4>
<p><b>Objetivo: el punto EXACTO de entrada.</b> En M5 NO valido el setup (eso ya quedó en Fase 3). Aquí solo busco el gatillo fino dentro de la zona ya validada.</p>
<ol>
<li>Precio toca el FVG o el OB de entrada.</li>
<li>Se forma vela de rechazo (pinbar o engulfing que forme order block).</li>
<li>La vela siguiente cierra más allá del 50% de la vela de rechazo.</li>
<li>ENTRO al cierre de esa vela de confirmación. SL detrás de la estructura M5, TP1/TP2/TP3 según setup.</li>
</ol>
<div class="quote"><b>Antídoto contra el timing prematuro:</b> no entro en el toque de la zona. Entro en la CONFIRMACIÓN. El toque sin confirmación es la trampa que me ha costado dinero. La microestructura de M5 es el gatillo, no la validación.</div>
<h4>FASE 5 — Gestión y cierre</h4>
<ul>
<li>Aplico parciales según la tabla de la sección 2.4. No improviso salidas.</li>
<li>Muevo SL a BE en 1:1. A partir de ahí, el peor caso es no perder.</li>
<li>Registro el trade en el diario INMEDIATAMENTE al cerrar.</li>
</ul>`},

{ n:"5", t:"Ventanas y días", html:`
<h4>5.1 Solo opero en estas ventanas (hora NY)</h4>
<div class="tw"><table class="tbl">
<tr><th>Ventana</th><th>Horario NY</th><th>Notas</th></tr>
<tr><td>Londres</td><td>2:00−5:00 AM</td><td>Válida</td></tr>
<tr><td>Pre-NY Kill Zone</td><td>7:30−9:30 AM</td><td style="color:var(--gold);font-weight:700">MEJOR VENTANA</td></tr>
<tr><td>NY Apertura</td><td>9:30−11:30 AM</td><td>Válida</td></tr>
<tr><td>Asia</td><td>8:00 PM−12:00 AM</td><td>Válida desde el 10-11 (22:00−02:00 en tu reloj)</td></tr>
</table></div>
<h4>5.2 Prohibido operar</h4>
<div class="tw"><table class="tbl">
<tr><th>Periodo</th><th>Por qué</th></tr>
<tr><td>NY Lunch (11:30−1:30 NY)</td><td>Trampas frecuentes</td></tr>
<tr><td>Viernes tras 12 PM NY</td><td>Cierre institucional, solo gestión</td></tr>
</table></div>
<div class="quote"><b>Huso horario (Timbó, UTC−3):</b> Brasil no tiene horario de verano. El offset con NY cambia cuando EE.UU. ajusta su reloj (1er domingo de noviembre). En verano de NY el offset es +1h. Reajusta tus alarmas Toki entonces.</div>
<h4>5.3 Comportamiento esperado por día</h4>
<div class="tw"><table class="tbl">
<tr><th>Día</th><th>Qué esperar</th><th>Acción</th></tr>
<tr><td>Lunes</td><td>Sweep falso del finde / rango asiático</td><td>No entrar a lo primero</td></tr>
<tr><td>Martes</td><td>Inicio del movimiento real</td><td>Mejor día de entrada a favor del bias</td></tr>
<tr><td>Miércoles</td><td>Continuación / extensión</td><td>2ª oportunidad si no entraste martes</td></tr>
<tr><td>Jueves</td><td>Extensión a TP o reversión</td><td>Gestionar; cuidado con agotamiento</td></tr>
<tr><td>Viernes</td><td>Cierre institucional y trampas</td><td>Solo gestión, nada nuevo tras 12 PM</td></tr>
</table></div>`},

{ n:"6", t:"Diario de trading", html:`
<p>El diario no es opcional. Es la herramienta que diagnostica por qué la cuenta se estanca. Lo llenas en la pestaña <b>Diario</b> inmediatamente al cerrar cada trade, y la pestaña <b>Análisis</b> calcula sola tus métricas.</p>
<h4>6.1 Qué registra cada trade</h4>
<div class="tw"><table class="tbl">
<tr><th>Campo</th><th>Ejemplo</th></tr>
<tr><td>Fecha / hora NY</td><td>Mar 17 jun, 8:10 AM</td></tr>
<tr><td>Par</td><td>EUR/USD</td></tr>
<tr><td>Bias semanal / dirección</td><td>Compras / Alcista</td></tr>
<tr><td>Clasificación setup</td><td>A+ (5/5)</td></tr>
<tr><td>Confluencias presentes</td><td>Sweep, MSS, Displacement, FVG, Momentum</td></tr>
<tr><td>Ventana horaria</td><td>Pre-NY Kill Zone</td></tr>
<tr><td>Entrada / SL / TP</td><td>1.0850 / 1.0840 / 1.0890</td></tr>
<tr><td>Resultado (R)</td><td>+2.0R</td></tr>
<tr><td>MAE / MFE</td><td>−0.4R / +2.8R</td></tr>
<tr><td>¿Seguí el plan 100%?</td><td>SÍ / NO + qué rompí</td></tr>
<tr><td>Estado emocional</td><td>Tranquilo / ansioso / con prisa</td></tr>
</table></div>
<h4>6.2 Ritmo de revisión</h4>
<ul>
<li><b>Cada 10 trades o cada viernes:</b> abres <b>Análisis</b> y lees el diagnóstico completo.</li>
<li><b>Pregunta clave:</b> ¿mis pérdidas vienen de mala lectura o de romper reglas? Casi siempre es lo segundo — la tabla de "Plan roto" te lo confirma.</li>
<li><b>Pregunta de timing:</b> en los trades perdedores, ¿la dirección era correcta pero entré antes de la liquidación de la trampa? El MAE te da la respuesta numérica.</li>
</ul>`},

{ n:"7", t:"Reglas inviolables", html:`
<div class="quote red">Si rompo CUALQUIERA de estas reglas, el trade está mal aunque gane dinero. Un trade ganador con regla rota es un trade perdedor disfrazado: refuerza el mal hábito que me arruina a largo plazo.</div>
<div class="tw"><table class="tbl" id="planReglas"></table></div>`},

{ n:"8", t:"Disciplina y psicología", html:`
<p>Esta sección ataca directamente lo que te golpea: las reglas y la disciplina antes del gráfico. La técnica ya la tienes; aquí blindas la ejecución.</p>
<h4>8.1 Semáforo pre-trade (antes de CADA entrada)</h4>
<div class="tw"><table class="tbl">
<tr><th>Pregunta</th><th>Si es NO / dudosa</th></tr>
<tr><td>¿Estoy dentro de ventana horaria?</td><td class="neg">NO opero</td></tr>
<tr><td>¿Hubo sweep confirmado con mecha?</td><td class="neg">NO opero</td></tr>
<tr><td>¿El setup es A+ o B?</td><td class="neg">NO opero</td></tr>
<tr><td>¿Va a favor del bias semanal?</td><td class="neg">NO opero</td></tr>
<tr><td>¿Tengo SL y TP definidos ANTES?</td><td class="neg">NO opero</td></tr>
<tr><td>¿Estoy tranquilo, sin prisa ni revancha?</td><td class="neg">Cierro y vuelvo mañana</td></tr>
</table></div>
<h4>8.2 Disparadores de parada (STOP)</h4>
<ul>
<li>Sensación de querer recuperar una pérdida → cierro plataforma.</li>
<li>Empiezo a buscar setups en temporalidades raras o pares que no opero → STOP.</li>
<li>Subo el lotaje "solo esta vez" → señal de descontrol, STOP.</li>
<li>Llevo mucho tiempo mirando el gráfico sin setup y siento ansiedad → me alejo.</li>
</ul>
<h4>8.3 Ritual de cierre del día</h4>
<ol>
<li>Anoto el/los trade(s) del día en el diario.</li>
<li>Marco honestamente si seguí el plan al 100%.</li>
<li>Una frase de aprendizaje del día (qué hice bien, qué corrijo).</li>
<li>Cierro la plataforma. El día operativo terminó.</li>
</ol>
<h4>8.4 Mantras anti-error</h4>
<div id="planMantras"></div>`},

{ n:"9", t:"Checklist imprimible", html:`
<p><i>No entras a ningún trade sin marcar todas las casillas.</i></p>
<div id="planChecklist"></div>
<div class="quote" style="text-align:center">La semana se gana el domingo. El que planifica domina; el que improvisa, paga.</div>`}
];

/* ============================================================
   🧭 PLAN DE ARRANQUE — las 6 fases para empezar a trabajar con Roberto.
   No es un texto: es el estado real de Rey. La app comprueba sola las señales
   de avance y Roberto lee este mismo plan en cada conversación, así los tres
   (Rey, Apex y Roberto) van SIEMPRE por el mismo punto.
   Cada fase: pasos que Rey marca + una SEÑAL que la app verifica sola.
   ============================================================ */
const PLAN_FASES = [
  {
    id:"f0", n:"00", t:"Encender el sistema", cuando:"Hoy · unos 20 minutos",
    idea:"Todo lo que sigue depende de que esto quede bien hecho.",
    pasos:[
      {id:"f0p1", t:"Subir el worker a Cloudflare y pulsar Deploy"},
      {id:"f0p2", t:"Subir el contenido del ZIP de la app a GitHub"},
      {id:"f0p3", t:"Cerrar Apex del todo y volver a abrirla (debe decir la versión nueva)"},
      {id:"f0p4", t:"Comprobar que abre en 🎯 HOY con la hora de Brasil y Nueva York"},
      {id:"f0p5", t:"Encender el PC y el Puente"},
      {id:"f0p6", t:"Comprobar que TradingView tiene las alarmas activas en tus pares"}
    ],
    señal:"Apex abre en 🎯 HOY, se conecta con la nube y ves los chips nuevos en el chat.",
    auto:"nube"
  },
  {
    id:"f1", n:"01", t:"Solo hablar", cuando:"Días 1 a 3 · sin operar",
    idea:"Que Roberto te conozca y que tú aprendas a preguntarle. Aquí no se opera.",
    pasos:[
      {id:"f1p1", t:"Abrir 🎯 HOY cada mañana antes que nada"},
      {id:"f1p2", t:"Pedir el 🌅 Parte del día y leerlo entero"},
      {id:"f1p3", t:"Corregir a Roberto en el momento si dice algo mal"},
      {id:"f1p4", t:"Contarle quién eres: qué te cuesta, cuándo te precipitas, qué quieres conseguir"},
      {id:"f1p5", t:"Revisar 🧠 Mi memoria y borrar lo que no sea cierto"}
    ],
    señal:"Roberto tiene al menos 6 recuerdos tuyos repartidos en 2 temas o más.",
    auto:"memoria", min:6, minTemas:2
  },
  {
    id:"f2", n:"02", t:"Alimentarlo", cuando:"Días 4 a 7 · sigues sin operar",
    idea:"Darle la teoría. Esta fase convierte a Roberto en TU mentor y no en un asistente genérico.",
    pasos:[
      {id:"f2p1", t:"Pasarle tus documentos de CRT, SMC e ICT (📎 en el chat)"},
      {id:"f2p2", t:"Pasarle enlaces de clases, artículos o reglas de firmas"},
      {id:"f2p3", t:"Discutir con él lo que te proponga que choque con tu forma de operar"},
      {id:"f2p4", t:"Usar el chip 📸 Estudia mis capturas al menos una vez"}
    ],
    señal:"Le has pasado material y su memoria ya tiene 4 o más recuerdos de estrategia o visuales.",
    auto:"nutrido", min:4
  },
  {
    id:"f3", n:"03", t:"Operar en demo, con él al lado", cuando:"Semanas 2 y 3 · dinero de práctica",
    idea:"Construir el hábito. La misma disciplina que en real, pero sin el miedo.",
    pasos:[
      {id:"f3p1", t:"Cada mañana: 🎯 HOY + checklist + parte del día"},
      {id:"f3p2", t:"Pedir ✅ GO/NO-GO antes de CADA entrada, sin excepción"},
      {id:"f3p3", t:"Registrar cada trade en el Diario al cerrarlo, con su captura"},
      {id:"f3p4", t:"Pedir el 📆 Análisis del día al cerrar la jornada"},
      {id:"f3p5", t:"Los domingos: leer su 🎓 informe y pedir el 🗓️ Análisis semanal"}
    ],
    señal:"14 días seguidos sin romper ni una regla operando EN VIVO (máx. 2 trades/día y nunca 2 SL en el mismo día), con al menos 10 trades en vivo registrados. El BACKTEST no cuenta aquí: es tu gimnasio, practica sin límite.",
    auto:"disciplina", dias:14, minTrades:10
  },
  {
    id:"f4", n:"04", t:"Dinero real, una sola cuenta", cuando:"Semana 4 en adelante",
    idea:"Una cuenta. Nada más. Ahora el Guardián de Riesgo trabaja de verdad.",
    pasos:[
      {id:"f4p1", t:"Registrar la cuenta en 🏦 Cuentas con su drawdown diario y máximo reales"},
      {id:"f4p2", t:"Mirar el bloque de riesgo en 🎯 HOY antes de cada sesión"},
      {id:"f4p3", t:"Si Roberto te frena, pararte y discutirlo después en frío"},
      {id:"f4p4", t:"Avisarle cuando cobres un payout para que lo registre"}
    ],
    señal:"Un mes natural completo operando en real con las reglas intactas.",
    auto:"mesreal"
  },
  {
    id:"f5", n:"05", t:"Escalar", cuando:"Mes 2 en adelante",
    idea:"Ya no es aprender: es hacer crecer un negocio que funciona.",
    pasos:[
      {id:"f5p1", t:"Sacar el 📄 Informe mensual y guardarlo en el Drive"},
      {id:"f5p2", t:"Comentar el informe con Roberto y comparar con el mes anterior"},
      {id:"f5p3", t:"Añadir cuentas de una en una, nunca varias a la vez"},
      {id:"f5p4", t:"Añadir pares de uno en uno, con sus alarmas del indicador"},
      {id:"f5p5", t:"Hacer el respaldo a Drive cada vez que la app te lo recuerde"}
    ],
    señal:"Esta fase no se termina: se repite cada mes.",
    auto:"ninguna"
  }
];
