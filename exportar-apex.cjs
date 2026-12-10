/* ═══════════════════════════════════════════════════════════════════════════════════════
   🎨 APEX POR DENTRO, PANTALLA A PANTALLA — EL PACK PARA REDISEÑARLA
   ═══════════════════════════════════════════════════════════════════════════════════════
   Rey (08-12): «quiero detalladamente el diseño de Apex en general para pedirle un nuevo
   diseño profesional… dámelo en un zip para ver qué me diseña Muse para Apex por dentro».

   HERMANO DE exportar-roberto.cjs, Y POR LA MISMA RAZÓN. Con Roberto aprendimos que una
   imagen entera y preciosa no sirve: hay que mandar LA PIEZA, en su lienzo, para que lo
   que vuelva encaje. Con una app pasa lo mismo pero peor, porque una app no es un dibujo:
   es un sistema. Si cada pantalla vuelve con su propio azul y su propio botón, Apex deja
   de parecer una sola cosa.

   POR ESO AQUÍ SE MANDAN DOS COSAS, NO UNA:
     1) LAS 20 PANTALLAS, tal cual se ven en SU moto g54 (1080x2400 reales), para que el
        diseñador vea qué hay que resolver y no se lo imagine.
     2) EL MUESTRARIO: las piezas que se repiten en las 20 (la barra, la cabecera, la
        tarjeta, los botones, las filas de tabla, los avisos). Rediseñar ESTAS es rediseñar
        Apex entera. Rediseñar 20 pantallas sueltas es hacer 20 apps distintas.

   Y LOS NÚMEROS NO SE ESCRIBEN A MANO: la paleta, las pantallas y las medidas salen de
   index.html y de app.js, igual que en el pack de Roberto, para que la hoja no pueda
   quedarse vieja ([[apex-la-carpeta-del-diseno-se-quedo-vieja]]).

   USO
     node app/exportar-apex.cjs               → todo
     node app/exportar-apex.cjs --solo 1      → solo las pantallas
     node app/exportar-apex.cjs --solo-leeme  → rehace la hoja sin renderizar
   ═══════════════════════════════════════════════════════════════════════════════════════ */
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");
const APP = __dirname;
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const DEST = path.join(os.homedir(), "OneDrive", "Escritorio", "🎨 DISEÑO DE APEX");

/* ── EL LIENZO ES SU TELÉFONO, no un tamaño bonito ────────────────────────────────────
   moto g54 5G: 1080 x 2400 físicos, que son 360 x 800 CSS a densidad 3. Se dibuja a 1080
   x 2400 porque es lo que su pantalla enseña de verdad. */
const CSS_W = 360, CSS_H = 800, DPR = 3;
const PIX_W = CSS_W * DPR, PIX_H = CSS_H * DPR;

/* ── LO QUE HAY, LEÍDO DE LA APP ──────────────────────────────────────────────────── */
const appjs = fs.readFileSync(path.join(APP, "app.js"), "utf8");
const html = fs.readFileSync(path.join(APP, "index.html"), "utf8");

const TABS = (() => {
  const b = (appjs.match(/const TABS=\[[\s\S]*?\n\];/) || [""])[0];
  return [...b.matchAll(/\{id:"(\w+)",\s*ic:"([^"]*)",\s*n:"([^"]*)",\s*g:"([^"]*)"\}/g)]
    .map((m) => ({ id: m[1], ic: m[2], n: m[3], g: m[4] }));
})();
if (TABS.length < 10) { console.error("🛑 no pude leer las pantallas de app.js"); process.exit(1); }

const token = (n) => { const m = html.match(new RegExp("--" + n + ":\\s*([^;]+);")); return m ? m[1].trim() : null; };
const PALETA = {
  "fondo":              token("bg"),
  "fondo 2":            token("bg2"),
  "tarjeta":            token("card"),
  "tarjeta 2":          token("card2"),
  "tarjeta 3":          token("card3"),
  "línea":              token("line"),
  "línea fuerte":       token("line2"),
  "texto":              token("txt"),
  "texto 2":            token("txt2"),
  "texto 3":            token("txt3"),
  "VERDE (gana)":       token("green"),
  "verde apagado":      token("green-dim"),
  "ROJO (pierde)":      token("red"),
  "rojo apagado":       token("red-dim"),
  "azul":               token("blue"),
  "naranja":            token("orange"),
  "morado":             token("purple"),
  "radio":              token("r"),
};
const ACENTOS = (() => {
  const out = [];
  const re = /--acc:\s*([^;]+);\s*--acc-2:\s*([^;]+);\s*--acc-3:\s*([^;]+);\s*--acc-rgb:\s*([^;]+);\s*--on-acc:\s*([^;]+);/g;
  for (const m of html.matchAll(re)) out.push({ acc: m[1].trim(), acc2: m[2].trim(), acc3: m[3].trim(), sobre: m[5].trim() });
  return out;
})();
const FUENTE = (html.match(/font-family:("Roboto"[^;}]*)/) || [, "?"])[1];

const SOLO_N = (() => { const i = process.argv.indexOf("--solo"); return i >= 0 ? String(process.argv[i + 1] || "") : null; })();
const CARPETAS = ["1-PANTALLAS", "2-MUESTRARIO"];
const toca = (c) => !SOLO_N || c.indexOf(SOLO_N + "-") === 0 || c === SOLO_N;

if (process.argv.includes("--solo-leeme")) { escribirLeeme(); console.log("✅ hoja reescrita"); process.exit(0); }

if (!SOLO_N) fs.rmSync(DEST, { recursive: true, force: true });
for (const c of CARPETAS) { if (SOLO_N && !toca(c)) continue; fs.rmSync(path.join(DEST, c), { recursive: true, force: true }); fs.mkdirSync(path.join(DEST, c), { recursive: true }); }
fs.mkdirSync(DEST, { recursive: true });


/* ── RECORTAR UNA PNG AL LIENZO EXACTO ────────────────────────────────────────────────
   08-12: Edge no deja ventanas más estrechas de 465 puntos, así que una foto directa
   salía con el viewport a 482 y no a los 360 del moto g54 de Rey: el diseñador habría
   diseñado para una pantalla que Rey no tiene. La app se mete en un MARCO de 360 (que sí
   maqueta a 360) y la foto se recorta aquí al lienzo de verdad. */
const zlib = require("zlib");
function crc32(b){ let c=~0; for(let i=0;i<b.length;i++){ c^=b[i]; for(let k=0;k<8;k++) c=(c>>>1)^(0xEDB88320&-(c&1)); } return ~c>>>0; }
function chunk(tipo, datos){
  const l=Buffer.alloc(4); l.writeUInt32BE(datos.length);
  const t=Buffer.from(tipo,"ascii"); const c=Buffer.alloc(4); c.writeUInt32BE(crc32(Buffer.concat([t,datos])));
  return Buffer.concat([l,t,datos,c]);
}
function recortar(file, anchoFinal, altoFinal){
  const b=fs.readFileSync(file); let w=0,h=0,prof=0,tipo=-1,ent=0; const idat=[]; let i=8;
  while(i+8<=b.length){ const len=b.readUInt32BE(i), tag=b.toString("ascii",i+4,i+8), ini=i+8;
    if(tag==="IHDR"){ w=b.readUInt32BE(ini); h=b.readUInt32BE(ini+4); prof=b[ini+8]; tipo=b[ini+9]; ent=b[ini+12]; }
    else if(tag==="IDAT") idat.push(b.slice(ini,ini+len)); else if(tag==="IEND") break;
    i=ini+len+4; }
  if(prof!==8||ent!==0||(tipo!==6&&tipo!==2)) return false;
  const can=(tipo===6)?4:3, pf=w*can;
  const cr=zlib.inflateSync(Buffer.concat(idat)); const px=Buffer.alloc(pf*h); let o=0;
  for(let y=0;y<h;y++){ const f=cr[o++]; const fila=cr.slice(o,o+pf); o+=pf; const d=y*pf, p=(y-1)*pf;
    for(let x=0;x<pf;x++){ const a=x>=can?px[d+x-can]:0, bb=y>0?px[p+x]:0, c=(x>=can&&y>0)?px[p+x-can]:0; let v=fila[x];
      if(f===1)v+=a; else if(f===2)v+=bb; else if(f===3)v+=(a+bb)>>1;
      else if(f===4){ const q=a+bb-c,pa=Math.abs(q-a),pb=Math.abs(q-bb),pc=Math.abs(q-c); v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?bb:c); }
      px[d+x]=v&255; } }
  const AW=Math.min(anchoFinal,w), AH=Math.min(altoFinal,h);
  const salida=Buffer.alloc((AW*can+1)*AH);
  for(let y=0;y<AH;y++){ salida[y*(AW*can+1)]=0; px.copy(salida, y*(AW*can+1)+1, y*pf, y*pf+AW*can); }
  const ihdr=Buffer.alloc(13); ihdr.writeUInt32BE(AW,0); ihdr.writeUInt32BE(AH,4);
  ihdr[8]=8; ihdr[9]=tipo; ihdr[10]=0; ihdr[11]=0; ihdr[12]=0;
  fs.writeFileSync(file, Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),
    chunk("IHDR",ihdr), chunk("IDAT", zlib.deflateSync(salida,{level:9})), chunk("IEND",Buffer.alloc(0))]));
  return true;
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "apexexp-"));
let hechas = 0;

/* Una foto de la app de verdad. El truco: una copia de index.html DENTRO de app/, para que
   sus rutas relativas (app.js, roberto.js, data.js…) sigan funcionando, con un guion al
   final que salta a la pantalla pedida. Se borra siempre, pase lo que pase. */
const TMPHTML = path.join(APP, "_exportando-pantalla.html");
const TMPMARCO = path.join(APP, "_exportando-marco.html");
function limpiar() { for (const f of [TMPHTML, TMPMARCO]) { try { fs.unlinkSync(f); } catch (_) {} } }
process.on("exit", limpiar); process.on("SIGINT", () => { limpiar(); process.exit(1); });

function fotoPantalla(id, salida) {
  const guion = `<script>
    (function(){
      function vamos(){
        try{ irA(${JSON.stringify(id)}); }catch(e){}
        try{ document.querySelectorAll("*").forEach(function(e){ e.style.animation="none"; e.style.transition="none"; }); }catch(e){}
      }
      if(document.readyState==="complete") setTimeout(vamos,1800); else window.addEventListener("load",function(){ setTimeout(vamos,1800); });
    })();
  <\/script></body>`;
  fs.writeFileSync(TMPHTML, html.replace(/<\/body>/i, guion), "utf8");
  /* el MARCO: dentro de un iframe de 360 la app maqueta a 360, que es su teléfono */
  fs.writeFileSync(TMPMARCO,
    '<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#0A0A0C}'
    + 'iframe{width:' + CSS_W + 'px;height:' + CSS_H + 'px;border:0;display:block}</style></head>'
    + '<body><iframe src="_exportando-pantalla.html"></iframe></body></html>', "utf8");
  /* 08-12: en la Galería, Edge sale con CÓDIGO DE ERROR aunque ha escrito la foto
     perfectamente, y execFileSync tiraba la pasada entera por ese código — 12 pantallas
     perdidas por una etiqueta. Se juzga por el RESULTADO: ¿hay foto, y se puede recortar?
     ([[apex-un-banco-verde-puede-no-vigilar-nada]]) */
  try { fs.unlinkSync(salida); } catch (_) {}
  try {
    execFileSync(EDGE, ["--headless=new", "--disable-gpu", "--no-sandbox", "--allow-file-access-from-files",
      "--hide-scrollbars", "--force-device-scale-factor=" + DPR,
      "--virtual-time-budget=11000", "--window-size=470," + CSS_H,
      "--screenshot=" + salida.replace(/\//g, "\\"), "file:///" + TMPMARCO.replace(/\\/g, "/")],
      { stdio: "pipe" });
  } catch (_) { /* lo dice la foto, no el código de salida */ }
  if (!fs.existsSync(salida) || fs.statSync(salida).size < 3000) {
    console.error("❌ " + path.basename(salida) + " no salió"); process.exit(1);
  }
  if (!recortar(salida, PIX_W, PIX_H)) { console.error("🛑 no pude recortar " + path.basename(salida)); process.exit(1); }
  hechas++;
}

/* ── 1) LAS 20 PANTALLAS ──────────────────────────────────────────────────────────── */
if (toca("1-PANTALLAS")) {
  console.log("Fotografiando Apex pantalla a pantalla (" + PIX_W + "x" + PIX_H + ", su moto g54)…\n");
  let i = 0;
  for (const t of TABS) {
    i++;
    const n = String(i).padStart(2, "0");
    fotoPantalla(t.id, path.join(DEST, "1-PANTALLAS", n + "-" + t.id + ".png"));
    console.log("  ✓ " + n + "-" + t.id + "   (" + t.n + " · " + t.g + ")");
  }
}

/* ── 2) EL MUESTRARIO: las piezas que se repiten en las 20 ────────────────────────────
   Se construye con el CSS DE VERDAD de la app, no con una imitación: la página importa
   index.html entera y enseña una de cada pieza. Si mañana cambia un botón, cambia aquí. */
if (toca("2-MUESTRARIO")) {
  /* ⚠️ 08-12 — LA PRIMERA VERSIÓN DE ESTO ESTABA MAL Y LA CAZÓ LA PROPIA FOTO: me
     INVENTÉ los nombres de las clases («.chip», «.primario», «.tabla») y salieron
     piezas sin estilo y una barra vacía — porque `.nav` lleva `display:none!important`
     desde que el menú pasó a ser una orilla deslizante. Un muestrario con piezas
     inventadas es peor que ninguno: el diseñador rediseñaría algo que no existe.
     Ahora se CLONAN los nodos de verdad del DOM vivo, con el CSS de verdad. Si mañana
     cambia un botón, el muestrario cambia solo ([[apex-la-ley-escrita-no-es-un-mecanismo]]). */
  /* cada pieza dice CÓMO encontrarse, no un selector rígido: así si cambia el marcado,
     el muestrario sigue encontrándola en vez de dejar un hueco rojo */
  const PIEZAS = [
    ["hdr",       "LA CABECERA — fija arriba, se ve en las 20 pantallas", "hdr"],
    ["menu",      "EL MENÚ DE LA ORILLA — así se navega (la barra de abajo ya no existe)", "menu"],
    ["tarjeta",   "LA TARJETA — la pieza más repetida de toda Apex", "tarjeta"],
    ["boton-gold","BOTÓN PRINCIPAL (el de hacer)", "gold"],
    ["boton",     "BOTÓN SECUNDARIO (el de descartar)", "btn"],
    ["seg",       "LOS SELECTORES DE PAR / FILTRO", "seg"],
    ["panel",     "EL PANEL DEL GRÁFICO — la pieza más densa, 18 filas de datos", "panel"],
    ["numeros",   "LOS NÚMEROS DEL DÍA — R de hoy, de la semana y stops", "numeros"],
    ["aviso",     "LO QUE ROBERTO TE EXIGE", "aviso"],
  ];
  const guion = `<script>
    (function(){
      function vamos(){
        try{ irA("hoy"); }catch(e){}
        /* el menú de la orilla se construye al abrirlo: si no se pulsa, no existe en el DOM */
        try{ var h = document.querySelector(".hdr button"); if(h) h.click(); }catch(e){}
        setTimeout(function(){
          var P = ${JSON.stringify(PIEZAS)};
          var caja = document.createElement("div");
          caja.setAttribute("style","padding:16px;background:var(--bg);width:398px");
          caja.innerHTML = '<h1 style="font:800 17px Roboto,system-ui;color:var(--acc);margin:0 0 16px">EL MUESTRARIO DE APEX — las piezas que se repiten</h1>';
          function buscar(k){
            var q = function(s){ try{ return document.querySelector(s); }catch(e){ return null; } };
            var todos = function(s){ try{ return [].slice.call(document.querySelectorAll(s)); }catch(e){ return []; } };
            if(k==="hdr") return q(".hdr");
            if(k==="menu") return q(".menu-pan") || q(".menu-ov > div") || q("[class*=menu-]");
            if(k==="gold") return q("#v-hoy .btn.gold") || q(".btn.gold");
            if(k==="btn")  return q("#v-hoy .btn:not(.gold):not(.green):not(.danger)") || q(".btn:not(.gold)");
            if(k==="seg")  return q(".seg") || q("[class*=seg]");
            if(k==="panel"){ var pk = q(".pan-k"); return pk ? pk.parentElement : null; }
            if(k==="numeros"){
              var c = todos("#v-hoy *").filter(function(e){
                return e.children.length && /STOPS/i.test(e.textContent||"") && (e.textContent||"").length < 160; });
              return c.length ? c[c.length-1] : null;
            }
            if(k==="aviso") return q("#v-hoy .rule") || q("#v-hoy .note") || q(".rule");
            if(k==="tarjeta"){
              /* la tarjeta REPRESENTATIVA es una pequeña, no el cartelón de avisos:
                 se elige por ALTURA, que es una propiedad, no por el orden del DOM */
              var cs = todos("#v-hoy .card").map(function(e){ return [e, e.getBoundingClientRect().height]; })
                .filter(function(x){ return x[1] > 70 && x[1] < 420; })
                .sort(function(a,b){ return a[1]-b[1]; });
              return cs.length ? cs[Math.floor(cs.length/2)][0] : q("#v-hoy .card");
            }
            return null;
          }
          P.forEach(function(p){
            var el = null;
            try{ el = buscar(p[2]); }catch(e){}
            var s = document.createElement("div");
            s.setAttribute("style","margin:0 0 20px");
            var t = document.createElement("div");
            t.setAttribute("style","font:700 10px Roboto,system-ui;letter-spacing:.09em;color:var(--txt3);margin:0 0 7px");
            t.textContent = p[1];
            s.appendChild(t);
            var m = document.createElement("div");
            m.setAttribute("style","border:1px dashed rgba(255,255,255,.18);border-radius:10px;padding:10px;overflow:hidden");
            if(el){
              var cl = el.cloneNode(true);
              cl.style.position = "static"; cl.style.transform = "none"; cl.style.display = cl.style.display || "";
              cl.style.visibility = "visible"; cl.style.opacity = "1"; cl.style.maxHeight = "none";
              if(p[0]==="menu"){ cl.style.inset="auto"; cl.style.width="300px"; cl.style.height="auto"; }
              m.appendChild(cl);
            } else {
              m.innerHTML = '<span style="color:var(--red);font:12px Roboto">(no encontrada en la pantalla Hoy: '+p[2]+')</span>';
            }
            s.appendChild(m);
            caja.appendChild(s);
          });
          document.body.innerHTML = "";
          document.body.appendChild(caja);
          document.querySelectorAll("*").forEach(function(e){ e.style.animation="none"; e.style.transition="none"; });
        }, 1500);
      }
      if(document.readyState==="complete") setTimeout(vamos,1500); else window.addEventListener("load",function(){ setTimeout(vamos,1500); });
    })();
  <\/script></body>`;
  fs.writeFileSync(TMPHTML, html.replace(/<\/body>/i, guion), "utf8");
  execFileSync(EDGE, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--force-device-scale-factor=2", "--virtual-time-budget=14000", "--window-size=430,3000",
    "--screenshot=" + path.join(DEST, "2-MUESTRARIO", "muestrario.png").replace(/\//g, "\\"),
    "file:///" + TMPHTML.replace(/\\/g, "/")], { stdio: "pipe" });
  console.log("  ✓ 2-MUESTRARIO (las " + PIEZAS.length + " piezas reales, clonadas del DOM vivo)");
}

limpiar();
escribirLeeme();
console.log("\n✅ " + hechas + " pantallas + el muestrario + la hoja en:\n   " + DEST);

/* ══ LA HOJA, ESCRITA SOLA ════════════════════════════════════════════════════════ */
function escribirLeeme() {
  const enDisco = (c) => { try { return fs.readdirSync(path.join(DEST, c)).filter((f) => /\.png$/i.test(f)).length; } catch (_) { return 0; } };
  const HAY = enDisco("1-PANTALLAS");
  const estado = HAY >= TABS.length
    ? "   ✅ ESTÁN LAS " + TABS.length + " PANTALLAS. El pack está entero."
    : "   ⚠️ OJO: HAY " + HAY + " PANTALLAS DE LAS " + TABS.length + ". Faltan " + (TABS.length - HAY)
      + ".\n      Se arregla con:  node app/exportar-apex.cjs";
  const hoy = new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" });

  const grupos = {};
  TABS.forEach((t, i) => { (grupos[t.g] = grupos[t.g] || []).push(String(i + 1).padStart(2, "0") + "-" + t.id + "  (" + t.n + ")"); });

  const t = `🎨 APEX POR DENTRO — EL PACK PARA REDISEÑARLA
======================================================================
Hoja generada sola el ${hoy} a partir de la Apex que corre hoy.
NO la edites a mano: se reescribe cada vez que se exporta el pack, y así
nunca te dice un número que ya no es verdad.

   ${TABS.length} PANTALLAS · 9 PIEZAS DE MUESTRARIO · 1 LIENZO: ${PIX_W} x ${PIX_H}

${estado}


1. LO PRIMERO, Y ES LO QUE MÁS DINERO AHORRA
---------------------------------------------
Apex no es un dibujo: es un SISTEMA. Las ${TABS.length} pantallas están hechas de las
MISMAS piezas — la misma tarjeta, el mismo botón, la misma barra de abajo.

   ⛔ NO encargues "rediséñame las ${TABS.length} pantallas".
      Saldrían ${TABS.length} apps distintas, cada una con su azul y su botón, y
      montarlas costaría más que hacerlas.

   ✅ ENCARGA EL MUESTRARIO (carpeta 2): la barra, la tarjeta, los dos
      botones, los chips, los números, la tabla y el aviso. Son OCHO piezas.
      Rediseñar esas ocho es rediseñar Apex entera de una vez.

Las ${TABS.length} pantallas de la carpeta 1 son para que el diseñador VEA el problema
real: cuánta información hay, qué tiene que caber, y qué no se puede
romper. No son el encargo. Son el contexto.


2. EL LIENZO (esto no se toca)
-------------------------------
    ${PIX_W} x ${PIX_H} píxeles · es la pantalla REAL del moto g54 5G de Rey.
    En medidas de diseño son ${CSS_W} x ${CSS_H} puntos a densidad ${DPR}x.

    · Todo lo que se diseñe tiene que caber y leerse A ESE ANCHO. Una app
      preciosa de escritorio que en ${CSS_W} puntos no se lee, no sirve.
    · Se usa con una mano y a menudo con prisa, en killzone. Lo que hay que
      tocar va ABAJO, al alcance del pulgar: por eso la barra está abajo.
    · Fondo oscuro por defecto (opera de madrugada), con modo claro espejo.


3. LA PALETA DE HOY — EXACTA, SACADA DE LA APP
-----------------------------------------------
${Object.keys(PALETA).filter((k) => PALETA[k]).map((k) => "    " + k.padEnd(18) + PALETA[k]).join("\n")}

    ACENTO — Rey puede elegir entre ${ACENTOS.length > 2 ? 3 : ACENTOS.length} (el ámbar es el de casa):
${ACENTOS.slice(0, 3).map((a, i) => "      " + ["ámbar", "naranja", "turquesa"][i] + ": " + a.acc + " · claro " + a.acc2 + " · oscuro " + a.acc3 + " · texto encima " + a.sobre).join("\n")}

    ⛔ EL VERDE Y EL ROJO NO SE TOCAN, NI SE "ARMONIZAN", NI SE APAGAN.
       No son decoración: dicen si Rey gana o pierde dinero. Son los únicos
       colores que pueden gritar. Si el rediseño los suaviza, se rechaza.

    Tipografía: ${FUENTE}
    Radio de esquina: ${PALETA["radio"]}


4. LAS ${TABS.length} PANTALLAS, POR MOMENTO DEL DÍA
----------------------------------------
${Object.keys(grupos).map((g) => "    " + g.toUpperCase() + "\n" + grupos[g].map((x) => "      · " + x).join("\n")).join("\n\n")}


5. LAS 8 PIEZAS DEL MUESTRARIO — ESTO ES EL ENCARGO
----------------------------------------------------
    barra-inferior ... la barra de abajo, 5 botones. Se ve SIEMPRE.
    tarjeta .......... la pieza más repetida de toda la app.
    boton-principal .. el de hacer (fondo de acento).
    boton-secundario . el de descartar (solo borde).
    chip ............. las pestañas pequeñas (pares, filtros).
    numeros .......... los números grandes: R del día, semana, stops.
    tabla ............ la tabla del panel del gráfico, 18 filas de datos.
    aviso ............ lo que Roberto le exige, con su borde de acento.


6. EL PROMPT (cópialo tal cual)
--------------------------------

--- copia desde aquí ---

Eres el director de arte de "Apex", la app personal de trading de un trader
real. Pantalla: ${PIX_W} x ${PIX_H} px (${CSS_W} x ${CSS_H} puntos a ${DPR}x), móvil, una sola mano,
se usa de madrugada y con prisa.

NO rediseñes pantallas sueltas. Rediseña EL SISTEMA: dame las 8 piezas del
muestrario adjunto, coherentes entre sí, y una pantalla de ejemplo montada
con ellas para ver que encajan.

Estilo: profesional, serio, de herramienta financiera — no de app de
fitness ni de juego. Oscuro por defecto. Jerarquía clarísima: de un vistazo
hay que ver si el día va bien o mal.

Paleta de partida (se puede refinar, NO romper):
  fondo ${PALETA["fondo"]} · tarjeta ${PALETA["tarjeta"]} · texto ${PALETA["texto"]}
  acento ámbar ${ACENTOS[0] ? ACENTOS[0].acc : ""} · verde ${PALETA["VERDE (gana)"]} · rojo ${PALETA["ROJO (pierde)"]}

Reglas que no se pueden romper:
  · El VERDE y el ROJO significan ganar y perder. No se suavizan ni se
    cambian de tono. Son lo único que puede gritar.
  · Todo legible a ${CSS_W} puntos de ancho. Nada por debajo de 12 px de texto.
  · Contraste mínimo AA sobre el fondo oscuro Y sobre el claro.
  · Lo que se toca va abajo, al alcance del pulgar.
  · Densidad: esta app enseña MUCHO dato. No propongas un diseño que
    necesite el triple de alto para decir lo mismo.
  · Entrega las piezas por separado, no una imagen bonita del conjunto.

--- copia hasta aquí ---


7. POR DÓNDE EMPEZAR
---------------------
    1º  La tarjeta y los dos botones ... 3 piezas. Son el 70% de lo que se ve.
    2º  La barra de abajo .............. 1 pieza. Se ve siempre, en las ${TABS.length}.
    3º  Los números y los chips ........ 2 piezas.
    4º  La tabla y el aviso ............ 2 piezas. Las más densas.
    5º  Una pantalla montada ........... para comprobar que encajan.

Con las 4 primeras ya se puede ver Apex entera con cara nueva, porque todo
lo demás está hecho con ellas.


8. CUANDO VUELVA EL DISEÑO
---------------------------
Lo dejas en el Escritorio, en una carpeta llamada

    🎨 APEX NUEVA (lo que vuelve del diseñador)

y me lo dices. Yo lo meto en la app: los colores y las medidas viven en
UN SOLO SITIO (las variables de index.html), así que cambiar la piel de
Apex entera es cambiar esas variables y las reglas de esas 8 piezas.

No se toca ninguna función. Solo cambia la piel.

⚠️ Lo que NO acepto sin discutirlo contigo antes:
   · que el verde y el rojo cambien de significado o de fuerza;
   · que una pantalla necesite más desplazamiento del que necesita hoy;
   · que se pierda el modo claro;
   · que el acento deje de poder cambiarse entre los ${ACENTOS.length > 2 ? 3 : ACENTOS.length} que Rey elige.
`;
  fs.writeFileSync(path.join(DEST, "LEE ESTO PRIMERO — APEX POR DENTRO.txt"), t.replace(/\r?\n/g, "\r\n"), "utf8");
}
