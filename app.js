
"use strict";

/* ============================================================
   DATOS — Método ARCHI (Drénou, 2023, Guía CNPF-IDF)
   ============================================================ */

/* prox: la guía no la incluye y se usa la clave de una especie próxima (guía, p. 5) */
const SPECIES = [
  {g:"Frondosas con clave ARCHI", items:[
    {n:"Plátano de sombra", sci:"Platanus × hispanica", t:"feuillu", dup:true, key:"platane"},
    {n:"Encina", sci:"Quercus ilex", t:"feuillu", dup:true, key:"chenes"},
    {n:"Alcornoque", sci:"Quercus suber", t:"feuillu", dup:true, key:"chenes", dehesa:true},
    {n:"Roble común / carballo", sci:"Quercus robur", t:"feuillu", dup:true, key:"chenes"},
    {n:"Roble albar", sci:"Quercus petraea", t:"feuillu", dup:true, key:"chenes"},
    {n:"Roble pubescente", sci:"Quercus pubescens", t:"feuillu", dup:true, key:"chenes"},
    {n:"Haya", sci:"Fagus sylvatica", t:"feuillu", dup:true, key:"chenes"},
    {n:"Castaño", sci:"Castanea sativa", t:"feuillu", dup:true, key:"chataignier"},
  ]},
  {g:"Coníferas con clave ARCHI", items:[
    {n:"Pino marítimo / resinero", sci:"Pinus pinaster", t:"conifere", dup:false, ded:true, key:"pins"},
    {n:"Pino silvestre", sci:"Pinus sylvestris", t:"conifere", dup:false, ded:true, key:"pins"},
    {n:"Pino laricio / salgareño", sci:"Pinus nigra", t:"conifere", dup:false, ded:true, key:"pins"},
    {n:"Pino negro", sci:"Pinus uncinata", t:"conifere", dup:false, ded:true, key:"pins"},
    {n:"Cedro del Atlas", sci:"Cedrus atlantica", t:"conifere", dup:true, key:"cedre"},
    {n:"Abeto blanco", sci:"Abies alba", t:"conifere", dup:false, key:"sapin"},
    {n:"Abeto Douglas", sci:"Pseudotsuga menziesii", t:"conifere", dup:false, key:"douglas"},
    {n:"Pícea / abeto rojo", sci:"Picea abies", t:"conifere", dup:false, key:"epicea"},
  ]},
  {g:"Con la clave de una especie próxima", items:[
    {n:"Melojo / rebollo", sci:"Quercus pyrenaica", t:"feuillu", dup:true, key:"chenes", prox:true},
    {n:"Quejigo", sci:"Quercus faginea", t:"feuillu", dup:true, key:"chenes", prox:true},
    {n:"Roble americano", sci:"Quercus rubra", t:"feuillu", dup:true, key:"chenes", prox:true},
    {n:"Pino carrasco", sci:"Pinus halepensis", t:"conifere", dup:false, ded:true, key:"pins", prox:true},
    {n:"Pino piñonero", sci:"Pinus pinea", t:"conifere", dup:false, ded:true, key:"pins", prox:true},
    {n:"Pino canario", sci:"Pinus canariensis", t:"conifere", dup:false, ded:true, key:"pins", prox:true},
    {n:"Pino (otro)", sci:"Pinus spp.", t:"conifere", dup:false, ded:true, key:"pins", prox:true},
    {n:"Cedro del Líbano", sci:"Cedrus libani", t:"conifere", dup:true, key:"cedre", prox:true},
    {n:"Cedro del Himalaya / deodar", sci:"Cedrus deodara", t:"conifere", dup:true, key:"cedre", prox:true},
    {n:"Pinsapo", sci:"Abies pinsapo", t:"conifere", dup:false, key:"sapin", prox:true},
  ]},
  {g:"Otras, sin clave", items:[
    {n:"Otra frondosa (modelo de Troll: tilo, almez, olmo…)", sci:"varias", t:"feuillu", dup:true, troll:true},
    {n:"Otra frondosa", sci:"—", t:"feuillu", dup:true},
    {n:"Otra conífera", sci:"—", t:"conifere", dup:false},
  ]}
];
const NO_SP={n:'',sci:'',t:'feuillu',dup:true,none:true};

const QOPTS = {
  forma:[
    {v:"natural", l:"Natural / libre"},
    {v:"semilibre", l:"Semilibre"},
    {v:"arquitecturada", l:"Arquitecturada", s:"cabeza de gato, topiaria"},
    {v:"desmochada", l:"Desmochada", s:"étêtée"},
  ],
  vivo:[{v:"si",l:"Sí"},{v:"no",l:"No"}],
  racines:[{v:"si",l:"Sí → Colonia"},{v:"no",l:"No"}],
  contorno_feuillu:[
    {v:"piram", l:"Piramidal", s:"joven"},
    {v:"redon", l:"Redondeado", s:"adulto"},
    {v:"colif", l:"Coliflor", s:"maduro"},
    {v:"disloc", l:"Disgregado", s:"senescente"},
  ],
  contorno_conifere:[
    {v:"piram", l:"Piramidal", s:"joven"},
    {v:"redon", l:"Cúpula / domo", s:"adulto"},
    {v:"colif", l:"Meseta en cepillo", s:"maduro"},
    {v:"disloc", l:"Meseta aplanada", s:"senescente"},
  ],
  fourches:[{v:"0",l:"0"},{v:"1-4",l:"1 – 4"},{v:"5-10",l:"5 – 10"},{v:">10",l:"> 10"}],
  branchesVert:[{v:"si",l:"Sí, verticales y rectas"},{v:"no",l:"No, arqueadas"}],
  arcures:[
    {v:"ausentes",l:"Ausentes"},
    {v:"bajas",l:"En ramas bajas"},
    {v:"generalizadas",l:"Hasta la cima"},
  ],
  desviacion:[
    {v:"no",l:"Sin desviación", s:"arquitectura conforme"},
    {v:"leve",l:"Leve", s:"< 25 %"},
    {v:"moderada",l:"Moderada", s:"25 – 75 %"},
    {v:"severa",l:"Severa", s:"≥ 75 %"},
  ],
  ramif:[
    {v:"normal",l:"Normal"},
    {v:"local",l:"Empobrecida en unas pocas"},
    {v:"generalizada",l:"Empobrecida en general"},
  ],
  suppl:[
    {v:"ninguno",l:"Ninguno o casi"},
    {v:"orto_plagio",l:"Ortótropos y/o plagiótropos con ramificación normal"},
    {v:"ageotropos",l:"Mayoría agéotropos (finos, en ramillete)"},
  ],
  estructura:[
    {v:"no",l:"Presentes pero no jerarquizados"},
    {v:"reemplazo",l:"Reemplazan/restauran la copa de origen (retorno a la normalidad)"},
    {v:"segundo",l:"Forman una 2ª copa estructurada, descendida bajo la copa de origen"},
  ],
  compartim:[{v:"no",l:"No"},{v:"si",l:"Sí (parte alta decae, baja normal)"}],
};

const STATES = {
  sano:{code:"Sa", name:"Sano", color:"var(--sano)", hex:"#2E7D46",
    def:"Árbol con una arquitectura conforme a su estadio de desarrollo.",
    evol:"Evolución natural a través de los estadios de desarrollo. Mantenga la observación periódica.",
    rec:["Sin intervención justificada por motivos de vitalidad.","Gestión de rutina y seguimiento."]},
  estresado:{code:"S", name:"Estresado", color:"var(--estresado)", hex:"#CE8A1E",
    def:"La arquitectura se aparta de la norma sin que pueda pronunciarse sobre su futuro (restauración o degradación).",
    evol:"Situación de espera: puede evolucionar hacia la resiliencia o hacia el decaimiento. Requiere re-evaluación en 2–3 años.",
    rec:["Re-evaluar ARCHI en 2–3 años para conocer la trayectoria.","Investigar causas con diagnósticos complementarios.","Evitar intervenciones que aumenten el estrés."]},
  resiliente:{code:"R", name:"Resiliente", color:"var(--resiliente)", hex:"#1C8A99",
    def:"La arquitectura muestra una dinámica de retorno a la normalidad tras haber sufrido contingencias, mediante suplentes jerarquizados.",
    evol:"Trayectoria favorable de restauración. Un único suplente ortótropo puede bastar para restaurar la integridad del árbol.",
    rec:["Favorecer y proteger los suplentes ortótropos (restauradores).","Evitar podas que eliminen las reiteraciones útiles.","Acompañar la restauración natural."]},
  descenso:{code:"D", name:"Descenso de cima", color:"var(--descenso)", hex:"#6E59A6",
    def:"Construcción de una segunda copa a partir de suplentes bajo la copa de origen.",
    evol:"Forma de resiliencia: el árbol reanuda un desarrollo normal a menor altura. Suele acompañar a la transición de ambiente forestal a abierto.",
    rec:["Acompañar la bajada de copa preservando la 2ª copa.","Valorar adaptación del entorno y de las cargas mecánicas.","Reducción gradual si hay objetivos de seguridad."]},
  repli:{code:"Rp", name:"Repliegue", color:"var(--repli)", hex:"#A06A2C",
    def:"Arquitectura compartimentada: la parte alta decae y la baja sigue desarrollándose con normalidad, sin producir suplentes.",
    evol:"Evolución lenta y compartimentada. La parte baja viable puede persistir largo tiempo.",
    rec:["Seguimiento de la parte alta decadente (riesgo de caída de ramas).","Valorar gestión de tocones y madera muerta.","Diagnóstico complementario de las zonas activas."]},
  irreversible:{code:"I", name:"Decaimiento irreversible", color:"var(--irreversible)", hex:"#B23A2E",
    def:"Arquitectura degradada que ha alcanzado un punto de no retorno: ramificación empobrecida generalizada y suplentes ausentes o mayoritariamente agéotropos.",
    evol:"Sin retorno a la normalidad. La duración de vida depende de la evolución de las condiciones ambientales.",
    rec:["Priorizar el análisis de riesgos y la seguridad del entorno.","Valorar conservación como hábitat (dendromicrohábitats) si el contexto lo permite.","Planificar sustitución si hay personas o bienes expuestos."]},
  senescente:{code:"Sn", name:"Senescente", color:"var(--senescente)", hex:"#5C6B7A",
    def:"Árbol en su fase final de desarrollo natural; la mortalidad observada corresponde al envejecimiento, no a un estrés.",
    evol:"Envejecimiento natural. No debe confundirse con un decaimiento prematuro.",
    rec:["Gestión patrimonial y de hábitat (árbol-hábitat).","Análisis de riesgos proporcionado a los usos.","Conservación de microhábitats cuando sea compatible."]},
  muerto:{code:"M", name:"Muerto", color:"var(--muerto)", hex:"#33312D",
    def:"Árbol dominante o codominante no vivo.",
    evol:"—",
    rec:["Valorar como madera muerta / hábitat según el contexto.","Análisis de riesgos y retirada si procede."]},
  colonia:{code:"C", name:"Colonia", color:"var(--colonia)", hex:"#3E6E9E",
    def:"El árbol debe considerarse una colonia de individuos (raíces internas/externas); cada uno requiere un diagnóstico separado.",
    evol:"Potencialmente perenne mediante reiteración. Diagnostique cada individuo de la colonia por separado.",
    rec:["Diagnosticar cada eje/individuo de la colonia por separado.","Valorar el conjunto como estructura potencialmente longeva."]},
};

const STAGES = {
  joven:{name:"Joven", pref:"J"}, adulto:{name:"Adulto", pref:"A"},
  maduro:{name:"Maduro", pref:"A"}, senescente:{name:"Senescente", pref:""},
};

const DMA = [
  {zone:"Copa (houppier)", items:[
    {n:"Contorno de la copa", fr:"Contour du houppier", c:"#2E7D46",
     d:"El contorno evoluciona con la ontogénesis: piramidal (joven) → redondeado (adulto) → coliflor (maduro) → disgregado (senescente) en frondosas; piramidal → domo → meseta en cepillo → meseta aplanada en pinos y cedros.",
     b:"En especies que no duplican su arquitectura (piceas, abetos, secuoyas) el contorno varía poco a lo largo de la vida.",
     stages:["joven","adulto","maduro","senescente"]},
    {n:"Nº de horquillas maestras sucesivas", fr:"Nombre de fourches maîtresses", c:"#2E7D46",
     d:"Las horquillas maestras endógenas se forman cuando la copa se construye por duplicación del tronco. Umbrales: 0 (joven), 1–4 (adulto), 5–10 (maduro), >10 (senescente).",
     b:"Cuente a lo largo de varias ramas maestras y compare con árboles vecinos para descartar horquillas accidentales.",
     stages:["joven","adulto","maduro","senescente"]},
    {n:"Fructificación", fr:"Fructification", c:"#2E7D46",
     d:"Anecdótica en jóvenes, en retiro de la zona vegetativa en adultos, invade la copa en maduros y se rarifica en senescentes. Precoz en suplentes agéotropos.",
     b:"Los decaimientos irreversibles, con fuerte población de agéotropos, suelen ir asociados a fructificación abundante.",
     stages:["adulto","maduro"]},
    {n:"Mortalidad anormal", fr:"Mortalité anormale", c:"#CE8A1E",
     d:"Mortalidad cuya causa no es ni la competencia por la luz ni el envejecimiento natural, observada en la copa fuera de competencia.",
     b:"Una fuerte mortalidad anormal no implica siempre decaimiento irreversible; este se reconoce sobre todo por la ramificación empobrecida generalizada y los suplentes agéotropos.",
     stages:["estresado","resiliente"], physio:true},
    {n:"Desviación horizontal del tronco", fr:"Déviation horizontale du tronc", c:"#CE8A1E",
     d:"Inducida por condiciones desfavorables (falta de luz, trasplante difícil, compactación, viento unidireccional). Situación de espera, reversible si un suplente ortótropo o un eje desdiferenciado releva el tronco.",
     b:"No confundir con una reorientación fototrópica pasajera ni con las copas en meseta de pinos y cedros.",
     stages:["estresado"], physio:true},
  ]},
  {zone:"Ramas (branches)", items:[
    {n:"Ramas verticales y rectilíneas", fr:"Branches verticales et rectilignes", c:"#2E7D46",
     d:"Ramas somitales verticales y rectas → dinámica de crecimiento en altura (adulto). En caso contrario → maduro o senescente.",
     b:"Cruzar con el nº de horquillas maestras confirma el diagnóstico ontogénico. Inoperante en formas desmochadas o arquitecturadas.",
     stages:["adulto"]},
    {n:"Arcures", fr:"Arcures", c:"#2E7D46",
     d:"Sistemas de ejes naturalmente curvados hacia abajo y superpuestos. Aparecen primero en ramas bajas (maduro) y se generalizan hasta la cima (senescente).",
     b:"Las arcures viven mucho tiempo; protegen el tronco del sol y, en algunas especies, pueden acodar al alcanzar el suelo.",
     stages:["maduro","senescente"]},
    {n:"Ramificación normal / empobrecida", fr:"Ramification normale et appauvrie", c:"#CE8A1E",
     d:"Empobrecida: eje principal portando directamente ramillas cortas sin ramillas intermedias, o ejes largos no ramificados, o pérdida de dominancia apical.",
     b:"No aparece tras una perturbación leve aislada: refleja una modificación fisiológica profunda de los meristemos. En senescentes la ramificación es naturalmente empobrecida.",
     stages:["sano","estresado","resiliente","descenso","repli","irreversible"], physio:true},
    {n:"Duplicación de ramas", fr:"Duplication de branches", c:"#2E7D46",
     d:"Como el tronco pero en plano horizontal/oblicuo, las ramas duplican su arquitectura formando horquillas horizontales para densificar el follaje.",
     b:"En jóvenes frondosas, cuanto más cerca del tronco están las duplicaciones, más inminente es la formación de una horquilla maestra vertical. Útil para podas de formación.",
     stages:["adulto","maduro"]},
    {n:"Draperies (cortinas de ramillas)", fr:"Draperies", c:"#2E7D46",
     d:"Conjuntos de generaciones sucesivas de ramillas que se renuevan a lo largo de una rama. Ausentes en la flecha (demasiado joven) y en ramas bajas viejas.",
     b:"En un individuo sano la densidad es tal que el follaje impide ver casi todo el tronco. Presentes en Abies, Picea, Pseudotsuga, Sequoia, Taxus, Tsuga.",
     stages:["adulto","maduro"]},
  ]},
  {zone:"Árbol entero (réitération)", items:[
    {n:"Suplentes ortótropos", fr:"Suppléants orthotropes", c:"#1C8A99",
     d:"Reiteraciones de crecimiento vertical y simetría radial, gran diámetro y fuerte crecimiento inicial. Corteza joven, base a menudo engrosada.",
     b:"Restauración fisiológica, refuerzo mecánico, reiteración arquitectónica: aun escasos, son determinantes para la resiliencia y la esperanza de vida.",
     stages:["resiliente","descenso"], physio:true},
    {n:"Suplentes plagiótropos", fr:"Suppléants plagiotropes", c:"#1C8A99",
     d:"Simetría bilateral y dirección de crecimiento horizontal a oblicua. Su función principal es reiterar la arquitectura de ramas o ramillas.",
     b:"Pueden aparecer en cualquier lugar del árbol. En coníferas con draperies nacen en la cara superior de las ramas.",
     stages:["resiliente","descenso"], physio:true},
    {n:"Suplentes agéotropos", fr:"Suppléants agéotropes", c:"#B23A2E",
     d:"Sin simetría ni dirección de crecimiento privilegiada. Ejes finos, poco ramificados, floración precoz, dispuestos en ramillete.",
     b:"Importa más la calidad que la cantidad: cubierto de agéotropos, un árbol corre el riesgo de bascular hacia el decaimiento irreversible.",
     stages:["irreversible"], physio:true},
    {n:"Segunda copa", fr:"Deuxième houppier", c:"#6E59A6",
     d:"Construcción de una copa nueva bajo la copa de origen o encajada en ella, que acaba muriendo. Frecuente al pasar de ambiente forestal a medio abierto.",
     b:"Para que se desarrolle, los suplentes deben jerarquizarse. Suele conducir a una descenso de cima. Es una forma de resiliencia.",
     stages:["descenso","resiliente"], physio:true},
    {n:"Raíces internas", fr:"Racines internes", c:"#3E6E9E",
     d:"Raíces nacidas por encima del suelo en microsuelos de la copa (mantillo entre horquillas, fisuras) y cavidades. Aparecen a menudo en la base de suplentes.",
     b:"Pueden anastomosarse dentro de un tronco hueco y dar un nuevo «tronco»: el árbol evoluciona hacia una colonia potencialmente inmortal.",
     stages:["sano","resiliente","descenso"], physio:true},
  ]},
  {zone:"Ejes (axes)", items:[
    {n:"Dominancia apical", fr:"Dominance apicale", c:"#2E7D46",
     d:"Fenómeno por el que un eje principal inhibe sus yemas laterales o crece más que sus ramillas; por extensión, entre ejes próximos.",
     b:"Las dominancias apicales fuertes corresponden a organizaciones jerárquicas. Fuerte sobre los suplentes en árboles resilientes.",
     stages:["adulto","resiliente"]},
    {n:"Policiclismo", fr:"Polycyclisme", c:"#2E7D46",
     d:"Proceso por el que un eje produce varios brotes en el mismo año. Generalmente solo un anillo por año; cicatrices de escamas más numerosas entre años que dentro de una estación.",
     b:"Su desaparición es un carácter de vejez. Generalmente solo el brote de primavera es sexuado.",
     stages:["joven","adulto"]},
    {n:"Ramificación inmediata", fr:"Ramification immédiate", c:"#2E7D46",
     d:"Ramificación simultánea al alargamiento del eje (no diferida desde una yema invernal); la ramilla carece de cicatrices de escamas en su base.",
     b:"Expresión de fuerte vigor. Frecuente en el tronco de jóvenes y en el eje principal de suplentes ortótropos y plagiótropos.",
     stages:["joven","resiliente"]},
    {n:"Ejes desdiferenciados", fr:"Axes dédifférenciés", c:"#1C8A99",
     d:"Ejes que cambian de morfología y función (p. ej. una rama plagiótropa que se convierte en estructura ortótropa, o un braquiblasto en macroblasto).",
     b:"En especies incapaces de producir suplentes (muchos pinos), la desdiferenciación de ejes permite relevar las partes rotas, podadas o decadentes.",
     stages:["resiliente","descenso"], physio:true},
    {n:"Ejes en cordel (ficelles)", fr:"Axes en ficelles", c:"#5C6B7A",
     d:"Ejes flexuosos y blandos, de diámetro pequeño y constante, sin ramificación ni fructificación, con brotes anuales muy cortos. Pueden ser muy viejos.",
     b:"Típicos de las copas en meseta aplanada de los pinos senescentes. En frondosas maduras (plátano, castaño de Indias) las arcures tienden a evolucionar hacia ejes en cordel.",
     stages:["maduro","senescente"]},
  ]},
];

const PRINCIPLES = [
  ["1","Los estados de un árbol siguen una dinámica cíclica","ARCHI estudia las posibilidades de reversibilidad de los decaimientos: las distintas estrategias de retorno a la normalidad. Lo irreversible aparece cuando el árbol sale del ciclo de resiliencias."],
  ["2","La arquitectura se descompone en dos imágenes superpuestas","La imagen nº 1 (tronco, ramas, ramillas) explica cómo se construye y resiste; la imagen nº 2 (suplentes, rodetes, raíces internas) cómo reacciona y muestra resiliencia. De ahí el diagnóstico doble: ontogénico + fisiológico."],
  ["3","El razonamiento sigue la lógica vegetal","Primero se buscan las desviaciones respecto a la arquitectura normal y, si las hay, se investigan los procesos de reacción y restauración. No se trata de puntuar y promediar singularidades."],
  ["4","Tiene en cuenta las especificidades botánicas","Dos rejillas (una para frondosas, otra para coníferas) no bastan. Cada especie o grupo próximo presenta especificidades morfológicas y de resiliencia que ARCHI trata por separado."],
  ["5","Se proponen claves de determinación","Las claves específicas guían a los observadores y homogeneízan los resultados de los diagnósticos."],
];

const REFS = [
  "Drénou C., 2023 — Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI. Éditions CNPF-IDF, Paris, 64 p.",
  "Drénou C., 2021 — La taille des arbres d'ornement. Architecture, anatomie, techniques. 2ª ed. CNPF-IDF, Paris, 320 p.",
  "Drénou C., 2019 — Face aux arbres, apprendre à les observer pour les comprendre. Ulmer, Paris, 184 p.",
  "Drénou C., Restrepo D., Slater D., 2020 — Demystifying Tree Forks: Vices and Virtues of Forks in Arboriculture. Journal of Botanical Research 3(1), 100–113.",
  "Drénou C., 2025 — The ARCHI method, a key to understanding trees. Forêt & Innovation 12, 10–24.",
  "Lebourgeois F., Drénou C., Bouvier M., Lemaire J., 2015 — Caractérisation de la croissance des chênaies pédonculées atlantiques dépérissantes : effets des sécheresses et relation avec l'architecture des houppiers. Revue Forestière Française LXVII(4), 333–351.",
  "Larrieu L., Courbaud B., Drénou C. et al., 2022 — Key factors determining the presence of Tree-related Microhabitats. Forest Ecology and Management 515, 120235.",
  "Bütler R., Lachat T., Krumm F., Kraus D., Larrieu L., 2020 — Guide de poche des dendromicrohabitats. WSL, Birmensdorf, 59 p.",
  "Otto H.-J., 1998 — Écologie forestière. CNPF-IDF, Paris, 397 p.",
];

/* ============================================================
   ESTADO
   ============================================================ */
const ANS = {};        // respuestas
let lastResult = null; // último diagnóstico
let fotoList = [];   // dataURLs de las fotos (máx. 4)
let lastGeo = null;  // {lat, lon} de la última geolocalización
let editingId = null; // id del registro reabierto (para corregir en vez de duplicar)
const FOTO_MAX = 4;
function renderFotoGallery(){
  const g=document.getElementById('fotoGallery'); if(!g) return;
  g.innerHTML = fotoList.map((f,i)=>`<div class="foto-thumb">${isRef(f)?`<span class="foto-na">${t('photo_missing')}</span>`:`<img src="${f}" alt="">`}<button type="button" class="foto-del" data-i="${i}" aria-label="${t('det_delete')}">×</button></div>`).join('');
  g.querySelectorAll('.foto-del').forEach(b=>{ b.onclick=()=>{ if(!confirm(t('confirm_photo'))) return; fotoList.splice(+b.dataset.i,1); dirty=true; renderFotoGallery(); }; });
}

function currentSpecies(){
  const v=document.getElementById('f-especie').value;
  for(const grp of SPECIES) for(const it of grp.items) if(it.sci+'|'+it.n===v) return it;
  return NO_SP;
}

/* ============================================================
   LÓGICA DE DIAGNÓSTICO (doble imagen)
   ============================================================ */




/* ============================================================
   RENDER — chips & formulario
   ============================================================ */
function renderChips(container, qkey, opts){
  container.innerHTML='';
  opts.forEach(o=>{
    const b=document.createElement('button');
    b.type='button'; b.className='chip'; b.setAttribute('aria-pressed', ANS[qkey]===o.v?'true':'false');
    b.innerHTML = o.s ? `${o.l}<small>${o.s}</small>` : o.l;
    b.onclick=()=>{
      ANS[qkey]=o.v;
      [...container.children].forEach(c=>c.setAttribute('aria-pressed','false'));
      b.setAttribute('aria-pressed','true');
      onAnswer();
    };
    container.appendChild(b);
  });
}

function refreshContornoOpts(){
  const sp=currentSpecies();
  const c=document.querySelector('[data-q="contorno"]');
  const qf=(typeof qoptsFor==='function')?qoptsFor:(k=>QOPTS[k]);
  renderChips(c,'contorno', sp.t==='conifere'?qf('contorno_conifere'):qf('contorno_feuillu'));
}

function renderAllChips(){
  const qf=(typeof qoptsFor==='function')?qoptsFor:(k=>QOPTS[k]);
  document.querySelectorAll('[data-q]').forEach(el=>{
    const key=el.dataset.q;
    if(key==='contorno') return; // gestionado aparte
    if(QOPTS[key]) renderChips(el,key,qf(key));
  });
  refreshContornoOpts();
}

function onAnswer(){
  const stEl=document.getElementById('stage-infer'), stg=inferStage();
  if(stg) stEl.innerHTML=`${t('stage_inferred')} <b>${stageTr(STAGES[stg].name)}</b>. ${t('stage_adjust')}`;
  else stEl.textContent=t('stage_prompt');
  layoutEval(); updatePreview();
}

function updatePreview(){
  const pv=document.getElementById('preview'), sp=currentSpecies();
  const ready=!sp.none&&!sp.na&&(!keyForSpecies(sp)||schemaOpen)&&!schemaMissing().length;
  pv.classList.toggle('hidden',!ready); if(!ready) return;
  const r=computeDiagnosis();
  pv.style.background=r.st.hex;
  document.getElementById('pvCode').textContent=r.code;
  document.getElementById('pvName').textContent=stTr(r.stateKey).name;
  document.getElementById('pvSub').textContent=t('hyp')+(r.stageName!=='—'?' · '+stageTr(r.stageName):'');
}

/* ============================================================
   RENDER — resultado
   ============================================================ */
function trajectorySVG(recs){
  // recs en orden cronológico (antiguo -> nuevo)
  const order=['sano','estresado','resiliente','descenso','irreversible','repli'];
  const lab={sano:'Sano',estresado:'Estres.',resiliente:'Resil.',descenso:'Descenso',irreversible:'Irrev.',repli:'Repli.'};
  const cx=115,cy=98,R=66,n=order.length;
  const rs=(typeof recState==='function')?recState:(r=>r.stateKey);
  const P=k=>{ const i=order.indexOf(k); if(i<0) return null; const a=(-90+i*360/n)*Math.PI/180; return [cx+R*Math.cos(a), cy+R*Math.sin(a)]; };
  let base='', path='', marks='', labels='';
  order.forEach((k,i)=>{ const p=P(k); const col=STATES[k].hex;
    base+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="9" fill="${col}" opacity=".22"/>`;
    const a=(-90+i*360/n)*Math.PI/180;
    const lx=cx+(R+16)*Math.cos(a), ly=cy+(R+16)*Math.sin(a);
    const anc=Math.cos(a)>.3?'start':(Math.cos(a)<-.3?'end':'middle');
    labels+=`<text x="${lx.toFixed(1)}" y="${(ly+3).toFixed(1)}" text-anchor="${anc}" font-size="8.5" fill="#7A856E" font-weight="600">${lab[k]}</text>`;
  });
  const pts=recs.map(rs).map(k=>P(k)).filter(Boolean);
  if(pts.length>=2){ path=`<polyline points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="none" stroke="#46543F" stroke-width="2" stroke-dasharray="1 0" marker-end="url(#tarr)"/>`; }
  recs.forEach((r,idx)=>{ const k=rs(r); const p=P(k); if(!p) return; const col=STATES[k]?STATES[k].hex:'#46543F';
    marks+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="8.5" fill="${col}"/><text x="${p[0].toFixed(1)}" y="${(p[1]+3).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">${idx+1}</text>`;
  });
  const ring=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#CBD3BF" stroke-width="1.5" stroke-dasharray="3 5"/>`;
  return `<svg viewBox="0 0 230 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trayectoria en el ciclo ARCHI"><defs><marker id="tarr" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="#46543F"/></marker></defs>${ring}${base}${labels}${path}${marks}</svg>`;
}

function cycleSVG(activeKey){
  const order=[["sano","Sano"],["estresado","Estresado"],["resiliente","Resiliente"],["descenso","Descenso"],["irreversible","Irrevers."],["repli","Repliegue"]];
  const cx=150,cy=130,R=92, n=order.length;
  let segs='', labels='', dots='';
  order.forEach(([k,lab],i)=>{
    const a=(-90 + i*360/n)*Math.PI/180;
    const x=cx+R*Math.cos(a), y=cy+R*Math.sin(a);
    const active = k===activeKey;
    const col=STATES[k].hex;
    dots+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${active?17:11}" fill="${col}" opacity="${active?1:.32}"/>`;
    if(active) dots+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="none" stroke="${col}" stroke-width="2" opacity=".5"/>`;
    const lx=cx+(R+ (Math.abs(Math.cos(a))>.5? 30:24))*Math.cos(a);
    const ly=cy+(R+22)*Math.sin(a);
    const anchor = Math.cos(a)>.3?'start':(Math.cos(a)<-.3?'end':'middle');
    labels+=`<text class="cyc-label" x="${lx.toFixed(1)}" y="${(ly+3).toFixed(1)}" text-anchor="${anchor}" fill="${active?col:'#7A856E'}" font-weight="${active?700:600}">${lab}</text>`;
  });
  // anillo del ciclo
  const ring=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#CBD3BF" stroke-width="2" stroke-dasharray="3 5"/>`;
  // flecha ontogénica
  return `<svg viewBox="0 0 300 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ciclo de estados ARCHI">
    ${ring}${dots}${labels}
    <text x="${cx}" y="${cy-4}" text-anchor="middle" font-family="var(--mono)" font-size="11" fill="#7A856E" letter-spacing="1">CICLO</text>
    <text x="${cx}" y="${cy+11}" text-anchor="middle" font-family="var(--mono)" font-size="11" fill="#7A856E" letter-spacing="1">ARCHI</text>
  </svg>`;
}

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function renderResult(){
  const r=lastResult;
  const c=document.getElementById('resultContent');
  document.getElementById('resultEmpty').classList.toggle('hidden', !!r);
  c.classList.toggle('hidden', !r);
  if(!r) return;
  const sp=currentSpecies();
  const observed = r.clave?[]:collectObserved(ANS,sp);
  const st = stTr(r.stateKey);
  const stg = stageTr(r.stageName);
  const lkR=(typeof linkifyGloss==='function')?linkifyGloss:(x=>x);
  c.innerHTML = `
    <div class="rcard">
      <div class="rcard-top" style="background:linear-gradient(140deg, ${r.st.hex}, ${shade(r.st.hex,-18)})">
        <div class="stage-tag">${r.clave?'':t('hyp')+' · '}${r.stageName!=='—'? t('r_stage')+' · '+esc(stg) : t('r_diag')}</div>
        <div class="rcode">${esc(r.code)}</div>
        <div class="rname">${esc(st.name)}</div>
        <div class="rsub">${esc(sp.n)}${sp.sci&&sp.sci!=='—'?' · <i>'+esc(sp.sci)+'</i>':''}</div>
      </div>
      <div class="rcard-body">
        ${(r.stateKey!=='muerto'&&r.stateKey!=='colonia')?`<div class="cycle-wrap">${cycleSVG(r.stateKey==='senescente'?'sano':r.stateKey)}</div>`:''}
        <div class="rblock"><h3>${t('r_def')}</h3><p>${lkR(esc(st.def))}</p></div>
        <div class="rblock"><h3>${t('r_evol')}</h3><p>${lkR(esc(st.evol))}</p></div>
        <div class="rblock"><h3>${t('r_rec')}</h3><ul>${st.rec.map(x=>`<li>${lkR(esc(x))}</li>`).join('')}</ul></div>
        ${observed.length?`<div class="rblock"><h3>${t('r_obs')}</h3><dl class="kv">${observed.map(o=>`<dt>${esc(o[0])}</dt><dd>${esc(o[1])}</dd>`).join('')}</dl></div>`:''}
        ${pathHTML(r.clave,true)}
        <div class="rblock"><h3>${t('r_via')}</h3><p>${esc(viaText(r.clave,sp.n))}</p></div>
      </div>
    </div>
    ${isOld(r)?`<p class="note warn">${esc(t('old_note'))}</p>`:''}
    ${!r.clave&&!isOld(r)&&keyForSpecies(sp)?`<p class="note">${esc(t('has_key_note'))}</p>`:''}

    ${sp.nk?`<p class="note"><b>${t('nonkey_warn')}</b> ${esc(sp.nkAnalog||'')}. ${t('nonkey_caution')}</p>`:''}
    <div class="actions-row">
      <button class="btn dark" id="pdfBtn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>
        ${t('btn_pdf')}
      </button>
      <button class="btn ghost" id="wordBtn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13l1.5 5 1.5-4 1.5 4 1.5-5"/></svg>
        ${t('btn_word')}
      </button>
      <button class="btn ghost" id="saveBtn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>
        ${t(editingId?'eb_save':'btn_save')}
      </button>
    </div>
    <p class="note warn">${t('safety_note')}</p>
  `;
  document.getElementById('pdfBtn').onclick=generatePDF;
  document.getElementById('wordBtn').onclick=wordExport;
  document.getElementById('saveBtn').onclick=saveFromUI;
  c.querySelectorAll('[data-step]').forEach(b=>{ b.onclick=()=>openKey(r.clave.k,r.clave.p.slice(0,+b.dataset.step),r.clave.p); });
  c.querySelectorAll('.gloss-link').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); if(typeof showGloss==='function') showGloss(+b.dataset.g); }; });
}

function collectObserved(ans, sp){
  ans=ans||ANS; sp=sp||currentSpecies();
  const con=sp&&sp.t==='conifere', out=[];
  [['forma'],['contorno',con?'contorno_conifere':'contorno_feuillu'],['fourches'],['branchesVert'],['arcures'],['desviacion'],['ramif'],['suppl'],['estructura'],['compartim'],['racines']].forEach(([k,o])=>{
    if(ans[k]==null) return;
    const x=qoptsFor(o||k).find(y=>y.v===ans[k]); if(x) out.push([qLabel(k), x.l+(x.s?' ('+x.s+')':'')]);
  });
  return out;
}

/* utilidad: oscurecer/aclarar hex */
function shade(hex,p){
  const n=parseInt(hex.slice(1),16);
  let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
  r=Math.max(0,Math.min(255,r+p)); g=Math.max(0,Math.min(255,g+p)); b=Math.max(0,Math.min(255,b+p));
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}

/* ============================================================
   RENDER — biblioteca DMA, principios, refs
   ============================================================ */
function renderDMA(filter=''){
  const cont=document.getElementById('dmaList'); cont.innerHTML='';
  const f=filter.trim().toLowerCase();
  const trIt=(typeof dmaTr==='function')?dmaTr:(x=>x);
  const trZone=(typeof dmaZone==='function')?dmaZone:(z=>z);
  const stg=(typeof stageTr==='function')?stageTr:(x=>x);
  const stS=(typeof stTr==='function')?stTr:(k=>STATES[k]);
  DMA.forEach(group=>{
    const trItems=group.items.map(it=>({raw:it, tr:trIt(it)}));
    const items=trItems.filter(o=> !f || ((o.tr.n+o.raw.fr+o.tr.d+o.raw.n).toLowerCase().includes(f)));
    if(!items.length) return;
    const h=document.createElement('div'); h.className='dma-group-h'; h.textContent=trZone(group.zone); cont.appendChild(h);
    items.forEach(o=>{
      const it=o.raw, tit=o.tr;
      const tags = it.stages.map(s=>{
        const isP = it.physio;
        const col = isP ? (STATES[s]?STATES[s].hex:'#2E7D46') : '#2E7D46';
        const name = isP ? (stS(s)?stS(s).name:s) : (STAGES[s]?stg(STAGES[s].name):s);
        return `<span class="tag" style="background:${col}1f; color:${shade(col,-30)}">${name}</span>`;
      }).join('');
      const d=document.createElement('details'); d.className='dma';
      const lk=(typeof linkifyGloss==='function')?linkifyGloss:(x=>x);
      d.innerHTML=`
        <summary>
          <span class="dot" style="background:${it.c}"></span>
          <span class="dma-t"><b>${tit.n}</b><span>${it.fr}</span></span>
          <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
        </summary>
        <div class="dma-body">
          <p>${lk(tit.d)}</p>
          <div class="dma-bon">${lk(tit.b)}</div>
          <div class="dma-tags">${tags}</div>
        </div>`;
      cont.appendChild(d);
    });
  });
  cont.querySelectorAll('.gloss-link').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); e.preventDefault(); if(typeof showGloss==='function') showGloss(+b.dataset.g); }; });
  if(!cont.children.length) cont.innerHTML='<p class="muted" style="font-size:13px; text-align:center; padding:20px">'+((typeof t==='function')?t('no_match'):'Sin coincidencias.')+'</p>';
}

function renderStatic(){
  const P = (typeof principleItems==='function')?principleItems():PRINCIPLES;
  document.getElementById('principlesList').innerHTML = P.map(p=>
    `<div class="principle"><div class="pn">${p[0]}</div><div><b>${p[1]}</b><span>${p[2]}</span></div></div>`).join('');
  document.getElementById('refsList').innerHTML = REFS.map(r=>`<li>${r}</li>`).join('');
}

/* ============================================================
   ESPECIES select
   ============================================================ */
function renderSpecies(){
  const sel=document.getElementById('f-especie'), was=sel.value; sel.innerHTML='';
  { const o=document.createElement('option'); o.value=''; o.textContent=t('sp_pick'); sel.appendChild(o); }
  SPECIES.forEach(grp=>{
    const og=document.createElement('optgroup'); og.label=grp.g;
    grp.items.forEach(it=>{
      const o=document.createElement('option'); o.value=it.sci+'|'+it.n;
      o.textContent= it.sci&&it.sci!=='—' ? `${it.n} · ${it.sci}` : it.n;
      og.appendChild(o);
    });
    sel.appendChild(og);
  });
  sel.value=was;
  sel.onchange=()=>{
    const sp=currentSpecies();
    if(lastResult&&(sp.na||sp.none||(lastResult.clave&&lastResult.clave.k!==sp.key)||(!lastResult.clave&&!isOld(lastResult)))){ lastResult=null; renderResult(); toast(t('sp_changed')); }
    schemaOpen=false; delete ANS.contorno; refreshContornoOpts(); onAnswer(); refreshSpeciesContext();
  };
}

/* ============================================================
   NAVEGACIÓN
   ============================================================ */
function go(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  const el=document.getElementById('view-'+view); if(el) el.classList.add('active');
  const HUBVIEWS=['about','guide','gloss','models','nonkey','data','resources'];
  const activeTab = HUBVIEWS.indexOf(view)>=0 ? 'more' : view;
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active', t.dataset.view===activeTab));
  if(typeof hideGloss==='function') hideGloss();
  if(view==='data'){ renderDataStats(); renderSpace(); }
  if(view==='resources' && typeof renderResources==='function') renderResources();
  window.scrollTo({top:0,behavior:'instant'});
}
document.querySelectorAll('.tab').forEach(t=> t.onclick=()=>go(t.dataset.view));
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-go]'); if(b) go(b.dataset.go); });

document.getElementById('diagBtn').onclick=()=>runSchema();
document.getElementById('pvGo').onclick=()=>runSchema();

document.getElementById('newBtn').onclick=()=>{
  if(dirty&&!confirm(t('confirm_new'))) return;
  resetEvalForm();
  go('eval'); toast(t('new_eval'));
};

/* ============================================================
   GPS, foto, fecha
   ============================================================ */
document.getElementById('gpsBtn').onclick=()=>{
  if(!navigator.geolocation){ toast('Geolocalización no disponible'); return; }
  toast('Obteniendo posición…');
  navigator.geolocation.getCurrentPosition(pos=>{
    const {latitude,longitude}=pos.coords;
    lastGeo={lat:latitude, lon:longitude};
    const f=document.getElementById('f-local');
    const coords=`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
    const base=f.value.replace(/\s*\(?-?\d{1,3}\.\d{5}, -?\d{1,3}\.\d{5}\)?/g,'').trim();   // una segunda lectura sustituye a la primera
    f.value = base ? base+' ('+coords+')' : coords; dirty=true;
    toast('Coordenadas añadidas');
  }, ()=> toast('No se pudo obtener la ubicación'), {enableHighAccuracy:true, timeout:8000});
};

document.getElementById('f-foto').onchange=e=>{
  const files=Array.from(e.target.files||[]); if(!files.length) return;
  files.forEach(file=>{
    if(fotoList.length>=FOTO_MAX) return;
    const reader=new FileReader();
    reader.onload=ev=>{
      const img=new Image();
      img.onload=()=>{
        if(fotoList.length>=FOTO_MAX){ toast('Máximo '+FOTO_MAX+' fotos'); return; }
        const max=900, sc=Math.min(1,max/Math.max(img.width,img.height));
        const cv=document.createElement('canvas');
        cv.width=img.width*sc; cv.height=img.height*sc;
        cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
        fotoList.push(cv.toDataURL('image/jpeg',0.72)); dirty=true;   // redibujar la foto elimina sus metadatos (GPS, móvil)
        renderFotoGallery();
      };
      img.src=ev.target.result;
    };
    reader.readAsDataURL(file);
  });
  e.target.value=null;
};

function setToday(){ document.getElementById('f-fecha').value=hoy(); }

/* ============================================================
   ALMACENAMIENTO (localStorage, con degradación segura)
   ============================================================ */

function saveAssessment(){
  if(!lastResult) return false;
  if(currentSpecies().none){ toast(t('sp_need')); return false; }
  const r=formRecord(), was=editingId&&getStore().find(x=>x.id===editingId);
  // volver a guardar lo mismo (o corregir el mismo árbol del mismo día) actualiza la ficha en vez de duplicarla
  const same=lastSaved&&(!dirty||(r.etiqueta&&lastSaved.tag===r.etiqueta&&lastSaved.sp===r.especie&&lastSaved.fecha===r.fecha));
  r.id=editingId||(same?lastSaved.id:Date.now()); r.mod=Date.now();
  if(was&&!r.sci) r.sci=was.sci;
  const write=x=>setStore([x].concat(getStore().filter(y=>y.id!==r.id)));
  const full=write(r);
  if(!full&&!write(Object.assign({},r,{fotos:[]}))){ toast(t('t_nosave')); return false; }
  lastSaved={id:r.id,tag:r.etiqueta,sp:r.especie,fecha:r.fecha}; editingId=null; dirty=false;
  toast(t(full?'t_saved':'t_nospace')); renderHistory(); layoutEval(); maybeBackupReminder();
  return true;
}
/* botón Guardar: al editar, pide confirmación y vuelve a la ficha */
function saveFromUI(){
  if(!lastResult){ toast(t('need_diag')); return; }
  const id=editingId; if(id&&!confirm(t('confirm_save_edit'))) return;
  if(!saveAssessment()) return;
  if(id){ resetEvalForm(); go('history'); viewRecord(id); } else renderResult();
}

function generateBatchPDF(){
  if(!window.jspdf){ toast('Generador PDF no disponible'); return; }
  const recs=(typeof filteredRecords==='function')?filteredRecords():getStore();
  if(!recs.length){ toast(t('batch_none')); return; }
  const doc=pdfDoc();
  const W=210, M=16; const hexToRgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  recs.forEach((r,idx)=>{
    if(idx>0) doc.addPage();
    let y=16;
    const stk=recState(r); const s=stTr(stk)||{name:r.name,hex:r.hex,def:'',evol:'',rec:[]};
    const col=s.hex||r.hex||'#46543F'; const [cr,cg,cb]=hexToRgb(col);
    doc.setFillColor(22,34,26); doc.rect(0,0,W,26,'F');
    doc.setTextColor(234,240,226); doc.setFont('times','bold'); doc.setFontSize(15); doc.text('ARCHI · '+(r.code||''), M, 13);
    doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(157,185,159);
    doc.text((r.especie||'')+(r.etiqueta?' · '+r.etiqueta:''), M, 20);
    doc.setFontSize(7.5); doc.setTextColor(150,158,140); doc.text((idx+1)+' / '+recs.length, W-M, 20, {align:'right'});
    y=34;
    doc.setFillColor(cr,cg,cb); doc.roundedRect(M,y,W-2*M,16,2,2,'F');
    doc.setTextColor(255,255,255); doc.setFont('times','bold'); doc.setFontSize(14); doc.text(String(s.name||r.name||''), M+5, y+10);
    doc.setFont('helvetica','normal'); doc.setFontSize(9);
    if(r.stage&&r.stage!=='—') doc.text(t('r_stage')+': '+stageTr(r.stage), W-M-5, y+10, {align:'right'});
    y+=22;
    const para=(hh,txt)=>{ if(!txt)return; doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110); doc.text(hh.toUpperCase(),M,y); y+=4.5; doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(40,50,40); doc.splitTextToSize(txt,W-2*M).forEach(l=>{doc.text(l,M,y);y+=4.8;}); y+=3; };
    para(t('r_def'), s.def); para(t('r_evol'), s.evol);
    if(s.rec&&s.rec.length){ doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110); doc.text(t('r_rec').toUpperCase(),M,y); y+=4.5; doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(40,50,40); s.rec.forEach(x=>{ doc.splitTextToSize('•  '+x, W-2*M).forEach(l=>{doc.text(l,M,y);y+=4.8;}); }); y+=3; }
    doc.setDrawColor(203,211,191); doc.line(M,y,W-M,y); y+=6;
    metaRows(r).slice(1).concat([[t('r_via'),viaText(r.clave,r.especie)],[t('r_obsfield'),r.obs]]).filter(x=>x[1]).forEach(f=>{ doc.setFontSize(9.5); doc.setFont('helvetica','bold'); doc.setTextColor(90,103,80); doc.text(f[0]+':', M, y); doc.setFont('helvetica','normal'); doc.setTextColor(40,50,40); doc.splitTextToSize(String(f[1]),W-2*M-46).forEach(l=>{ if(y>280){doc.addPage();y=20;} doc.text(l, M+46, y); y+=4.8; }); y+=1; });
    if(isOld(r)){ y+=1; doc.setTextColor(150,50,40); doc.setFontSize(8.6); doc.splitTextToSize(t('old_note'),W-2*M).forEach(l=>{ if(y>280){doc.addPage();y=20;} doc.text(l,M,y); y+=4.2; }); y+=2; }
    const fl=fotosDe(r); if(fl.length&&y>225){ doc.addPage(); y=20; }
    if(fl.length){ y+=2; const cw=(W-2*M-4)/2; let c2=0, rowH=0; fl.slice(0,4).forEach(f=>{ try{ const pr=doc.getImageProperties(f); const ih=Math.min(46,cw*pr.height/pr.width); const iw=ih*pr.width/pr.height; if(y+ih>272)return; const x=M+c2*(cw+4); doc.addImage(f,'JPEG',x,y,Math.min(cw,iw),ih); rowH=Math.max(rowH,ih); c2++; if(c2===2){c2=0;y+=rowH+4;rowH=0;} }catch(e){} }); if(c2===1)y+=rowH+4; }
    doc.setFontSize(6.6); doc.setTextColor(150,158,140);
    doc.text('App no oficial · metodología ARCHI (© C. Drénou / CNPF-IDF), todos los derechos reservados al autor. Drénou C., 2023, CNPF-IDF, 64 p.', M, 292);
  });
  doc.save('ARCHI_informes_'+hoy()+'.pdf');
  toast(t('t_word').replace('Word','PDF'));
}
function generateInventoryPDF(){
  if(!window.jspdf){ toast('Generador PDF no disponible'); return; }
  const doc=pdfDoc();
  const W=210, M=16; let y=16;
  const recs=(typeof filteredRecords==='function')?filteredRecords():getStore();
  const st=inventoryStats(recs);
  const fa=(typeof histFilterActive==='function')?histFilterActive():'';
  const hexToRgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  doc.setFillColor(22,34,26); doc.rect(0,0,W,30,'F');
  doc.setTextColor(234,240,226); doc.setFont('times','bold'); doc.setFontSize(17);
  doc.text('ARCHI · '+t('inv_pdf_title'), M, 14);
  doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(157,185,159);
  doc.text('Sylvestris Environmental Solutions · '+new Date().toLocaleDateString(), M, 21);
  doc.setFontSize(8); doc.text(t('inv_total_line').replace('{n}', st.total), M, 26.5);
  y=42;
  if(fa){ doc.setFont('helvetica','italic'); doc.setFontSize(8.5); doc.setTextColor(120,133,110); doc.text('Filtros: '+fa, M, y); y+=7; }
  const drawPie=(cx,cy,r,slices)=>{
    const total=slices.reduce((s,x)=>s+x.value,0)||1;
    let a0=-Math.PI/2;
    slices.forEach(sl=>{
      const a1=a0+(sl.value/total)*2*Math.PI;
      const [rr,gg,bb]=sl.color; doc.setFillColor(rr,gg,bb);
      const steps=Math.max(2,Math.ceil((a1-a0)/(Math.PI/24)));
      for(let i=0;i<steps;i++){
        const t0=a0+(a1-a0)*i/steps, t1=a0+(a1-a0)*(i+1)/steps;
        doc.triangle(cx,cy, cx+r*Math.cos(t0),cy+r*Math.sin(t0), cx+r*Math.cos(t1),cy+r*Math.sin(t1), 'F');
      }
      a0=a1;
    });
    doc.setDrawColor(255,255,255); doc.setLineWidth(.4); doc.circle(cx,cy,r,'S'); doc.setLineWidth(.2);
  };
  const stateSlices=Object.keys(st.byState).sort((a,b)=>st.byState[b]-st.byState[a]).map(k=>{ const s=stTr(k); return {value:st.byState[k], color:s&&s.hex?hexToRgb(s.hex):[70,84,63]}; });
  if(stateSlices.length){ drawPie(M+18, y+16, 15, stateSlices); y+=38; }

  const table=(title, obj, nameFn, colorFn)=>{
    doc.setFont('helvetica','bold'); doc.setFontSize(9); doc.setTextColor(120,133,110);
    doc.text(title.toUpperCase(), M, y); y+=6;
    const keys=Object.keys(obj).sort((a,b)=>obj[b]-obj[a]);
    const max=Math.max(1,...keys.map(k=>obj[k]));
    doc.setFont('helvetica','normal'); doc.setFontSize(10.5);
    keys.forEach(k=>{
      const col=colorFn?colorFn(k):[70,84,63]; const [r,g,b]=col;
      doc.setFillColor(r,g,b); doc.roundedRect(M,y-3.4,4,4,.6,.6,'F');
      doc.setTextColor(40,50,40); doc.text(nameFn(k), M+7, y);
      const bw=90*(obj[k]/max);
      doc.setFillColor(r,g,b); doc.roundedRect(M+80,y-3.2,bw,3.6,.8,.8,'F');
      doc.setTextColor(40,50,40); doc.setFont('helvetica','bold'); doc.text(String(obj[k]), M+80+bw+3, y); doc.setFont('helvetica','normal');
      y+=7.5;
    });
    y+=5;
  };
  table(t('inv_col_state'), st.byState, k=>{ const s=stTr(k); return (s&&s.name)||k; }, k=>{ const s=stTr(k); return s&&s.hex?hexToRgb(s.hex):[70,84,63]; });
  table(t('inv_col_stage'), st.byStage, k=> (typeof stageTr==='function'?stageTr(k):k), null);
  // nota de seguridad
  const sn=t('safety_note'); const wl=doc.splitTextToSize(sn, W-2*M-8); const bh=wl.length*4.3+8;
  doc.setFillColor(251,243,227); doc.setDrawColor(226,201,138); doc.setLineWidth(.3);
  doc.roundedRect(M,y,W-2*M,bh,2,2,'FD');
  doc.setFont('helvetica','normal'); doc.setFontSize(8.6); doc.setTextColor(120,90,20);
  let yy=y+6; wl.forEach(l=>{ doc.text(l,M+4,yy); yy+=4.3; }); y+=bh+8;
  doc.setFontSize(7); doc.setTextColor(150,158,140);
  doc.text('App no oficial · metodología ARCHI (© C. Drénou / CNPF-IDF), todos los derechos reservados al autor. Drénou C., 2023, CNPF-IDF, 64 p.', M, 290);
  doc.save('ARCHI_inventario_'+hoy()+'.pdf');
  toast(t('t_word').replace('Word','PDF'));
}

function currentHistFilter(){
  const g=id=>{ const e=document.getElementById(id); return e?e.value:''; };
  return { q:(g('histSearch')||'').trim().toLowerCase(), state:g('histState'), from:g('histFrom'), to:g('histTo') };
}
function filteredRecords(){
  const f=currentHistFilter();
  return getStore().filter(r=>{
    const okS = !f.state || (f.state==='__old'?isOld(r):recState(r)===f.state);
    const okFrom = !f.from || (r.fecha && r.fecha>=f.from);
    const okTo = !f.to || (r.fecha && r.fecha<=f.to);
    const hay=(r.especie+' '+(r.etiqueta||'')+' '+(r.local||'')+' '+(r.name||'')+' '+(r.fecha||'')).toLowerCase();
    return okS && okFrom && okTo && (!f.q || hay.indexOf(f.q)>=0);
  });
}
function histFilterActive(){
  const f=currentHistFilter(); const parts=[];
  if(f.q) parts.push('«'+f.q+'»');
  if(f.state){ const s=f.state==='__old'?{name:t('old_flag')}:stTr(f.state); parts.push((s&&s.name)||f.state); }
  if(f.from||f.to) parts.push((f.from||'…')+' → '+(f.to||'…'));
  return parts.join(' · ');
}

/* ---- comparar dos árboles ---- */
function treeGroups(){
  const g=Object.create(null), order=[];
  getStore().forEach(r=>{ const k=(r.etiqueta||'').trim(); if(!k) return; if(!g[k]){g[k]=[];order.push(k);} g[k].push(r); });
  return {g, order};
}
function openCompare(){ populateCompareSelects(); document.getElementById('cmpSheet').classList.remove('hidden'); document.body.style.overflow='hidden'; renderCompare(); }
function closeCompare(){ document.getElementById('cmpSheet').classList.add('hidden'); document.body.style.overflow=''; }
function populateCompareSelects(){
  const {order}=treeGroups();
  const opts='<option value="">—</option>'+order.map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('');
  ['cmpA','cmpB'].forEach((id,i)=>{ const s=document.getElementById(id); if(!s) return; const cur=s.value; s.innerHTML=opts; s.value=cur||(order[i]||''); });
}
function cmpCard(etq){
  if(!etq) return `<div class="cmp-col cmp-empty">—</div>`;
  const {g}=treeGroups();
  const recs=(g[etq]||[]).slice().sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||'')||(a.id||0)-(b.id||0));
  if(!recs.length) return `<div class="cmp-col cmp-empty">—</div>`;
  const last=recs[recs.length-1]; const s=stTr(recState(last)); const col=(s&&s.hex)||last.hex||'#46543F';
  const time=recs.map(r=>`<div class="ht-node"><span class="ht-date">${esc(r.fecha||'—')}</span><span class="ht-code" style="background:${r.hex||'#46543F'}">${esc(r.code)}</span></div>`).join('<span class="ht-sep">→</span>');
  const cyc=recs.filter(r=>['sano','estresado','resiliente','descenso','irreversible','repli'].indexOf(recState(r))>=0);
  const traj=(cyc.length>=2 && typeof trajectorySVG==='function')?`<div class="hg-traj">${trajectorySVG(recs)}</div>`:'';
  return `<div class="cmp-col">
    <div class="cmp-head" style="background:${col}"><b>${esc(etq)}</b><span>${esc(recs[0].especie)}</span></div>
    <div class="cmp-last"><span class="hist-code" style="background:${col}">${esc(last.code)}</span> <span>${esc((s&&s.name)||last.name)}${last.stage&&last.stage!=='—'?' · '+esc(stageTr(last.stage)):''}</span></div>
    <div class="cmp-n">${recs.length} · ${esc(last.fecha||'')}</div>
    <div class="hg-time">${time}</div>
    ${traj}
  </div>`;
}
function renderCompare(){
  const gv=id=>{ const e=document.getElementById(id); return e?e.value:''; };
  const out=document.getElementById('cmpResult'); if(!out) return;
  const a=gv('cmpA'), b=gv('cmpB');
  if(!a && !b){ out.innerHTML='<p class="muted" style="text-align:center;font-size:13px;padding:14px">'+t('compare_pick')+'</p>'; return; }
  out.innerHTML=`<div class="cmp-grid">${cmpCard(a)}${cmpCard(b)}</div>`;
}
function renderInventory(){
  const el=document.getElementById('invSummary'); if(!el||typeof inventoryStats!=='function') return;
  const st=inventoryStats(filteredRecords());
  if(!st.total){ el.innerHTML=''; return; }
  const chips=Object.keys(st.byState).sort((a,b)=>st.byState[b]-st.byState[a]).map(k=>{
    const s=stTr(k); const col=(s&&s.hex)||'#46543F'; const nm=(s&&s.name)||k;
    return `<span class="inv-chip" style="background:${col}22;color:${shade(col,-34)};border:1px solid ${col}66"><b>${st.byState[k]}</b> ${nm}</span>`;
  }).join('');
  const fa=histFilterActive();
  el.innerHTML=`<div class="inv-total"><b>${st.total}</b> ${t('inv_total')}${fa?` <span class="inv-filter">· ${esc(fa)}</span>`:''}</div><div class="inv-chips">${chips}</div>`;
}
function populateStateFilter(){
  const sel=document.getElementById('histState'); if(!sel) return;
  const cur=sel.value;
  const states=['sano','estresado','resiliente','descenso','repli','irreversible','senescente','muerto','colonia'];
  sel.innerHTML=`<option value="">${t('all_states')}</option>`+states.map(k=>{ const s=stTr(k); return `<option value="${k}">${(s&&s.name)||k}</option>`; }).join('')+(getStore().some(isOld)?`<option value="__old">⚠ ${t('old_flag')}</option>`:'');
  sel.value=cur; if(sel.selectedIndex<0) sel.value='';
}
function renderHistory(){
  const cont=document.getElementById('histList'); const all=getStore();
  const T_=(typeof t==='function')?t:(k=>k);
  const sgt=(typeof stageTr==='function')?stageTr:(x=>x);
  renderInventory(); populateStateFilter();
  if(!all.length){ cont.innerHTML='<p class="muted" style="font-size:13px">'+T_('hist_empty')+'</p>'; return; }
  const arr=filteredRecords();
  if(!arr.length){ cont.innerHTML='<p class="muted" style="font-size:13px; text-align:center; padding:16px">'+T_('no_match')+'</p>'; return; }
  const groups=Object.create(null), order=[];
  arr.forEach(r=>{ const k=(r.etiqueta||'').trim()||'\u0000'; if(!groups[k]){groups[k]=[];order.push(k);} groups[k].push(r); });
  const itemHTML=r=>{
    const fl=fotosDe(r), first=fl[0], nfotos=fl.length;
    const thumb = first ? `<div class="hist-thumb"><img src="${first}" alt="">${nfotos>1?`<span class="hist-nfoto">${nfotos}</span>`:''}</div>` : '';
    return `<div class="hist-item">
      ${thumb}
      <span class="hist-code" style="background:${r.hex||'#46543F'}">${esc(r.code)}</span>
      <div class="hist-meta">
        <b>${esc(r.especie)}</b>
        <span>${esc(stTr(r.stateKey).name)}${r.stage!=='—'?' · '+esc(sgt(r.stage)):''}${r.fecha?' · '+esc(r.fecha):''}${r.local?' · '+esc(r.local):''}</span>
        ${isOld(r)?`<em class="old-flag">${esc(t('old_flag'))}</em>`:''}
      </div>
      <button class="hist-reopen" data-id="${r.id}" aria-label="${t('det_edit')}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/></svg>
      </button>
      <button class="hist-del" data-id="${r.id}" aria-label="${t('det_delete')}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
      </button>
    </div>`;
  };
  let html='';
  order.forEach(k=>{
    const recs=groups[k].slice().sort((a,b)=>(b.id||0)-(a.id||0));
    const tagged=k!=='\u0000';
    const title = tagged ? esc(k) : T_('untagged');
    html+=`<div class="hist-group"><div class="hg-h"><b>${title}</b><span>${esc(recs[0].especie)} · ${recs.length}</span></div>`;
    if(tagged && recs.length>=2){
      const chron=recs.slice().sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||'')||(a.id||0)-(b.id||0));
      html+=`<div class="hg-time"><span class="ht-lbl">${T_('timeline')}</span>`+chron.map(r=>
        `<div class="ht-node"><span class="ht-date">${esc(r.fecha||'—')}</span><span class="ht-code" style="background:${r.hex||'#46543F'}">${esc(r.code)}</span></div>`
      ).join('<span class="ht-sep">→</span>')+`</div>`;
      const cyc=chron.filter(r=>['sano','estresado','resiliente','descenso','irreversible','repli'].indexOf(recState(r))>=0);
      if(cyc.length>=2 && typeof trajectorySVG==='function'){
        html+=`<div class="hg-traj">${trajectorySVG(chron)}</div>`;
      }
    }
    recs.forEach(r=>{ html+=itemHTML(r); });
    html+='</div>';
  });
  cont.innerHTML=html;
  cont.querySelectorAll('.hist-del').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); const id=Number(b.dataset.id); if(!confirm(t('confirm_del'))) return; setStore(getStore().filter(x=>x.id!==id)); renderHistory(); if(typeof renderInicio==='function') renderInicio(); }; });
  cont.querySelectorAll('.hist-reopen').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); const id=Number(b.dataset.id); if(typeof dirty!=='undefined' && dirty){ if(!confirm(t('confirm_reopen_dirty'))) return; } else if(!confirm(t('confirm_edit'))) return; reopenRecord(id); }; });
  cont.querySelectorAll('.hist-item').forEach(it=>{ it.onclick=(e)=>{ if(e.target.closest('.hist-del,.hist-reopen')) return; const idb=it.querySelector('[data-id]'); if(idb && typeof viewRecord==='function') viewRecord(Number(idb.dataset.id)); }; });
  cont.style.cursor='default';
}

/* ============================================================
   PDF
   ============================================================ */
function generatePDF(){
  if(!window.jspdf){ toast('Generador PDF no disponible'); return; }
  const doc=pdfDoc();
  const W=210, M=16; let y=0;
  const r=lastResult, sp=currentSpecies(), R=formRecord();
  const _pt={
    es:{title:'Valoración de vitalidad arbórea',route_k:'clave dicotómica',route_s:'esquematización (imágenes nº 1 + nº 2)',sheet:'FICHA DEL ÁRBOL',obs:'Observaciones',dendro:'DENDROMARCADORES OBSERVADOS',via:'Diagnóstico obtenido mediante: ',lbl:['Etiqueta / nº','Localización','Perímetro (cm)','Altura (m)','Evaluador/a','Fecha']},
    en:{title:'Tree vitality assessment',route_k:'dichotomous key',route_s:'schematisation (images no. 1 + no. 2)',sheet:'TREE RECORD',obs:'Field notes',dendro:'OBSERVED DENDROMARKERS',via:'Diagnosis obtained via: ',lbl:['Tag / no.','Location','Girth (cm)','Height (m)','Assessor','Date']},
    fr:{title:"Évaluation de la vitalité de l'arbre",route_k:'clé dichotomique',route_s:'schématisation (images n° 1 + n° 2)',sheet:"FICHE DE L'ARBRE",obs:'Observations',dendro:'DENDROMARQUEURS OBSERVÉS',via:'Diagnostic obtenu par : ',lbl:['Étiquette / n°','Localisation','Circonférence (cm)','Hauteur (m)','Évaluateur','Date']},
    de:{title:'Bewertung der Baumvitalität',route_k:'dichotomer Schlüssel',route_s:'Schematisierung (Bild Nr. 1 + Nr. 2)',sheet:'BAUMPROTOKOLL',obs:'Beobachtungen',dendro:'BEOBACHTETE DENDROMARKER',via:'Diagnose ermittelt über: ',lbl:['Etikett / Nr.','Standort','Umfang (cm)','Höhe (m)','Bearbeiter','Datum']},
  };
  const PT=_pt[(typeof LANG!=='undefined')?LANG:'es']||_pt.es;
  const _st=(typeof stTr==='function')?stTr(r.stateKey):r.st;
  const _stg=(typeof stageTr==='function')?stageTr(r.stageName):r.stageName;
  const hexToRgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const [cr,cg,cb]=hexToRgb(r.st.hex);

  // cabecera
  doc.setFillColor(22,34,26); doc.rect(0,0,W,30,'F');
  doc.setTextColor(234,240,226); doc.setFont('times','bold'); doc.setFontSize(18);
  doc.text(PT.title, M, 14);
  doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(157,185,159);
  doc.text('Método ARCHI (Drénou, CNPF-IDF) · '+(r.clave?PT.route_k:PT.route_s), M, 21);
  doc.setFontSize(8); doc.text('Sylvestris Environmental Solutions · módulo de campo', M, 26.5);
  y=38;

  // bloque resultado
  doc.setFillColor(cr,cg,cb); doc.roundedRect(M,y,W-2*M,30,3,3,'F');
  doc.setTextColor(255,255,255);
  doc.setFont('courier','bold'); doc.setFontSize(30); doc.text(r.code, M+8, y+20);
  doc.setFont('times','bold'); doc.setFontSize(17); doc.text(_st.name, M+42, y+15);
  doc.setFont('helvetica','normal'); doc.setFontSize(10);
  doc.text((r.stageName!=='—'?(t('r_stage')+': '+_stg+'  ·  '):'')+sp.n, M+42, y+22);
  if(sp.sci&&sp.sci!=='—'){ doc.setFont('times','italic'); doc.setFontSize(9.5); doc.text(sp.sci, M+42, y+27.5); }
  y+=38;

  // vía de diagnóstico (clave) y aviso de especie no contemplada
  doc.setFont('helvetica','italic'); doc.setFontSize(8.5); doc.setTextColor(90,103,80);
  doc.splitTextToSize(PT.via+viaText(r.clave,sp.n), W-2*M).forEach(l=>{ doc.text(l,M,y); y+=4.4; }); y+=2;
  if(isOld(r)){ doc.setTextColor(150,50,40); doc.splitTextToSize(t('old_note'),W-2*M).forEach(l=>{ doc.text(l,M,y); y+=4.4; }); y+=3; }
  if(sp.nk){
    doc.setFillColor(251,243,227); doc.setDrawColor(226,201,138); doc.setLineWidth(.3);
    const wtxt='AVISO — Especie no contemplada por una clave ARCHI específica. Diagnóstico realizado por esquematización general. Vía/especie-tipo orientativa: '+(sp.nkAnalog||'esquematización')+'. Interprétese con cautela.';
    const wl=doc.splitTextToSize(wtxt, W-2*M-8);
    const bh=wl.length*4.2+8;
    doc.roundedRect(M,y,W-2*M,bh,2,2,'FD');
    doc.setFont('helvetica','normal'); doc.setFontSize(8.2); doc.setTextColor(120,90,20);
    let yy=y+6; wl.forEach(l=>{ doc.text(l,M+4,yy); yy+=4.2; });
    y+=bh+5;
  }

  doc.setTextColor(30,40,30);
  const para=(title,text)=>{
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110);
    doc.text(title.toUpperCase(), M, y); y+=4.5;
    doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(40,50,40);
    const lines=doc.splitTextToSize(text, W-2*M);
    lines.forEach(l=>{ checkY(40); doc.text(l,M,y); y+=5; });
    y+=3.5;
  };
  function checkY(margin){ if(y>297-margin){ doc.addPage(); y=20; } }

  para(t('r_def'), _st.def);
  para(t('r_evol'), _st.evol);

  // orientaciones (lista)
  doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110);
  doc.text(t('r_rec').toUpperCase(), M, y); y+=4.5;
  doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(40,50,40);
  _st.rec.forEach(rec=>{
    const lines=doc.splitTextToSize('•  '+rec, W-2*M-2);
    lines.forEach((l,i)=>{ checkY(40); doc.text(l, M+(i?3:0), y); y+=5; });
  });
  y+=4;

  // ficha del árbol
  checkY(60);
  doc.setDrawColor(203,211,191); doc.setLineWidth(.3); doc.line(M,y,W-M,y); y+=6;
  doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110);
  doc.text(PT.sheet, M, y); y+=5.5;
  doc.setFontSize(9.5);
  const line=(k,v)=>{ doc.setFont('helvetica','bold'); doc.setTextColor(90,103,80); checkY(30); doc.text(k+':',M,y); doc.setFont('helvetica','normal'); doc.setTextColor(40,50,40); doc.splitTextToSize(v,W-2*M-46).forEach(l=>{ checkY(25); doc.text(l,M+46,y); y+=4.9; }); y+=.8; };
  metaRows(R).forEach(f=>line(f[0],f[1])); if(R.obs) line(PT.obs,R.obs);
  y+=3;

  // observaciones registradas (DMA)
  const observed=r.clave?pathRows(r.clave):collectObserved(ANS,sp);
  if(observed.length){
    checkY(50);
    doc.setDrawColor(203,211,191); doc.line(M,y,W-M,y); y+=6;
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110);
    doc.text(r.clave?t('r_path').toUpperCase():PT.dendro, M, y); y+=5.5;
    doc.setFontSize(9.5);
    observed.forEach((o,i)=>{
      const wl=doc.splitTextToSize((r.clave?(i+1)+'. ':'')+o[0]+(r.clave?'':':'), W-2*M-34), wr=doc.splitTextToSize(o[1], r.clave?30:W-2*M-70);
      if(r.clave){ checkY(24+wl.length*4.6); doc.setFont('helvetica','normal'); doc.setTextColor(40,50,40); wl.forEach((l,j)=>doc.text(l,M,y+j*4.6)); doc.setFont('helvetica','bold'); wr.forEach((l,j)=>doc.text(l,W-M,y+j*4.6,{align:'right'})); y+=Math.max(wl.length,wr.length)*4.6+1.4; }
      else { doc.setFont('helvetica','bold'); doc.setTextColor(90,103,80); const kl=doc.splitTextToSize(o[0]+':',66); checkY(24+Math.max(kl.length,wr.length)*4.6); kl.forEach((l,j)=>doc.text(l,M,y+j*4.6)); doc.setFont('helvetica','normal'); doc.setTextColor(40,50,40); wr.forEach((l,j)=>doc.text(l,M+70,y+j*4.6)); y+=Math.max(kl.length,wr.length)*4.6+1.4; }
    });
    y+=3;
  }

  // fotos
  const _fotos=fotosDe(R);
  if(_fotos.length){
    checkY(70);
    doc.setDrawColor(203,211,191); doc.line(M,y,W-M,y); y+=6;
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110);
    doc.text((t('data_stat_photos')+' ('+_fotos.length+')').toUpperCase(), M, y); y+=5;
    const gap=4, cw=(W-2*M-gap)/2;
    let col=0, rowH=0;
    _fotos.forEach(f=>{
      try{
        const props=doc.getImageProperties(f);
        const ih=Math.min(60, cw*props.height/props.width);
        const iw=ih*props.width/props.height;
        if(col===0) checkY(ih+8);
        const x=M+col*(cw+gap);
        doc.addImage(f,'JPEG', x, y, Math.min(cw,iw), ih);
        rowH=Math.max(rowH,ih);
        col++; if(col===2){ col=0; y+=rowH+gap; rowH=0; }
      }catch(e){}
    });
    if(col===1){ y+=rowH+gap; }
    y+=2;
  }

  // referencias
  doc.addPage(); y=20;
  // nota de seguridad (destacada, traducida)
  checkY(30);
  { const sn=(typeof t==='function')?t('safety_note'):'';
    const wl=doc.splitTextToSize(sn, W-2*M-8);
    const bh=wl.length*4.3+8;
    doc.setFillColor(251,243,227); doc.setDrawColor(226,201,138); doc.setLineWidth(.3);
    doc.roundedRect(M,y,W-2*M,bh,2,2,'FD');
    doc.setFont('helvetica','normal'); doc.setFontSize(8.6); doc.setTextColor(120,90,20);
    let yy=y+6; wl.forEach(l=>{ doc.text(l,M+4,yy); yy+=4.3; });
    y+=bh+7;
  }

  doc.setFont('times','bold'); doc.setFontSize(14); doc.setTextColor(22,34,26);
  doc.text('Referencias bibliográficas', M, y); y+=8;
  doc.setFont('helvetica','normal'); doc.setFontSize(8.5); doc.setTextColor(50,60,48);
  REFS.forEach(ref=>{
    const lines=doc.splitTextToSize(ref, W-2*M-3);
    lines.forEach((l,i)=>{ checkY(20); doc.text(l, M+(i?3:0), y); y+=4.6; });
    y+=2;
  });
  y+=4;
  doc.setDrawColor(203,211,191); doc.line(M,y,W-M,y); y+=6;
  doc.setFont('helvetica','italic'); doc.setFontSize(8); doc.setTextColor(110,120,100);
  const disc='Aviso: ARCHI es un método de diagnóstico visual de la vitalidad y de la reversibilidad del decaimiento; no determina las causas ni evalúa la estabilidad mecánica. Aplicable a sujetos dominantes o codominantes con buena visibilidad de la copa. Resultado dependiente de la lectura del observador; se recomienda formación ARCHI (CNPF-IDF). Método ARCHI © Christophe Drénou / CNPF-IDF — cnpf.fr/archi.';
  doc.splitTextToSize(disc, W-2*M).forEach(l=>{ doc.text(l,M,y); y+=4; });

  // pie de página en todas
  const pages=doc.getNumberOfPages();
  for(let i=1;i<=pages;i++){
    doc.setPage(i);
    doc.setFont('helvetica','normal'); doc.setFontSize(7.5); doc.setTextColor(150,158,140);
    doc.text('Informe ARCHI · Sylvestris Environmental Solutions', M, 290);
    doc.text(`${i} / ${pages}`, W-M, 290, {align:'right'});
    doc.setFontSize(6.3); doc.setTextColor(170,176,160);
    doc.text('App no oficial · trabaja con la metodología ARCHI (© C. Drénou / CNPF-IDF); todos los derechos reservados al autor.', M, 293.5);
  }

  const fname=reportName(R,'pdf');
  doc.save(fname);
  toast('Informe PDF generado');
}

/* ============================================================
   TOAST
   ============================================================ */
let toastT;
function toast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),2200);
}

/* ============================================================
   INIT
   ============================================================ */
/* EXTRA */
/* ============================================================
   SES · EXTRA — idioma (ES/EN/FR/DE), copia de seguridad,
   registro fotográfico, alto contraste, exportar a Word.
   ============================================================ */
const LANGS = ['es','en','fr','de'];
let LANG = (()=>{ try{ const l=localStorage.getItem('archi_lang'); return LANGS.includes(l)?l:'es'; }catch(e){ return 'es'; } })();

/* ---------- Diccionario de interfaz ---------- */
const T = {
  es:{
    brand_sub:"Vitalidad y resiliencia de los árboles",
    tab_history:"Historial", tab_more:"Más", about_legal:"Acerca de y avisos", hub_method:"Principios, cómo usar y referencias", hub_models:"Modelos de Hallé, Oldeman y Tomlinson", hub_nonkey:"Mapeo a especie-tipo", hub_legal:"Autoría, aviso legal y seguridad", hist_sub:"Agrupadas por árbol. Con la misma etiqueta en fechas distintas verás su seguimiento en el tiempo.", wel_profile:"Tu nombre / organización (opcional)", wel_accept:"Entrar",
    tab_eval:"Evaluar", tab_result:"Resultado", tab_dma:"DMA", tab_about:"Método",
    new_eval:"Nuevo diagnóstico", settings:"Ajustes",
    set_lang:"Idioma", set_contrast:"Alto contraste (sol directo)",
    set_backup:"Copia de seguridad", set_export:"Exportar historial", set_export_csv:"Exportar CSV", set_import:"Importar historial",
    set_note:"El historial y la copia se guardan solo en este dispositivo.",
    set_scope:"Interfaz, resultados y guía disponibles en 4 idiomas. Las claves dicotómicas y el glosario DMA se muestran en su forma original (español + francés oficial).",
    result_empty:"Aún no hay diagnóstico.",
    result_empty2:"Complete la evaluación y calcule el diagnóstico.",
    r_diag:"Diagnóstico", r_stage:"Estadio",
    r_def:"Definición", r_evol:"Evolución previsible", r_rec:"Orientaciones de gestión",
    r_obs:"Observaciones registradas", r_via:"Vía de diagnóstico",
    via_key:"Clave dicotómica", via_schema:"Esquematización por las dos imágenes superpuestas (imágenes nº 1 + nº 2).",
    via_cond:"(adaptación condensada)",
    nonkey_warn:"Especie no contemplada por una clave ARCHI específica. Diagnóstico por esquematización general. Vía/especie-tipo orientativa:",
    nonkey_caution:"Interprétese con cautela.",
    btn_pdf:"Informe PDF", btn_word:"Exportar Word", btn_save:"Guardar",
    howto_title:"Cómo usar", nonkey_title:"Especies sin clave", principles_title:"Principios",
    legal_title:"Aviso legal", refs_title:"Referencias",
    hist_empty:"No hay diagnósticos guardados en este dispositivo.", untagged:"Sin etiqueta", timeline:"Seguimiento:", ph_hist_search:"Buscar especie, etiqueta, lugar…", all_states:"Todos los estados", inv_total:"árboles", inv_export:"Exportar resumen", inv_pdf:"Resumen PDF", export_gps:"Exportar GPS", export_kml:"Exportar KML", set_share:"Compartir copia", compare:"Comparar árboles", compare_pick:"Elige dos árboles para compararlos.", batch_pdf:"Informes PDF (lote)", batch_none:"No hay diagnósticos que exportar.", backup_reminder:"Consejo: haz una copia de seguridad de vez en cuando (Ajustes → Compartir/Exportar copia) para no perder tus datos si cambias de dispositivo.", bn_ok:"Entendido", date_from:"Desde", date_to:"Hasta", reopened:"Evaluación reabierta", no_geo:"No hay coordenadas guardadas", inv_pdf_title:"Resumen de inventario", inv_total_line:"Total: {n} árboles evaluados", inv_col_state:"Por estado", inv_col_stage:"Por estadio",
    t_saved:"Diagnóstico guardado", t_nosave:"No se pudo guardar en este dispositivo",
    t_nospace:"Guardada sin la foto (almacenamiento lleno)",
    t_exported:"Historial exportado", t_imported:"Historial importado",
    t_impfail:"Archivo no válido", t_word:"Documento Word generado", t_lang:"Idioma cambiado",
  },
  en:{
    brand_sub:"Tree vitality and resilience",
    tab_history:"History", tab_more:"More", about_legal:"About & notices", hub_method:"Principles, how-to and references", hub_models:"Hallé, Oldeman & Tomlinson models", hub_nonkey:"Mapping to model species", hub_legal:"Authorship, legal notice and safety", hist_sub:"Grouped by tree. Using the same tag on different dates shows its follow-up over time.", wel_profile:"Your name / organisation (optional)", wel_accept:"Enter",
    tab_eval:"Assess", tab_result:"Result", tab_dma:"Glossary", tab_about:"Method",
    new_eval:"New assessment", settings:"Settings",
    set_lang:"Language", set_contrast:"High contrast (direct sun)",
    set_backup:"Backup", set_export:"Export history", set_export_csv:"Export CSV", set_import:"Import history",
    set_note:"History and backups are stored only on this device.",
    set_scope:"Interface, results and guidance available in 4 languages. The dichotomous keys and the DMA glossary are shown in their original form (Spanish + official French).",
    result_empty:"No diagnosis yet.",
    result_empty2:"Complete the assessment and compute the diagnosis.",
    r_diag:"Diagnosis", r_stage:"Stage",
    r_def:"Definition", r_evol:"Likely evolution", r_rec:"Management guidance",
    r_obs:"Recorded observations", r_via:"Diagnostic route",
    via_key:"Dichotomous key", via_schema:"Schematisation from the two superimposed images (images no. 1 + no. 2).",
    via_cond:"(condensed adaptation)",
    nonkey_warn:"Species without a specific ARCHI key. Diagnosed by general schematisation. Suggested route/model species:",
    nonkey_caution:"Interpret with caution.",
    btn_pdf:"PDF report", btn_word:"Export Word", btn_save:"Save",
    howto_title:"How to use", nonkey_title:"Species without a key", principles_title:"Principles",
    legal_title:"Legal notice", refs_title:"References",
    hist_empty:"No assessments saved on this device.", untagged:"Untagged", timeline:"Follow-up:", ph_hist_search:"Search species, tag, place…", all_states:"All states", inv_total:"trees", inv_export:"Export summary", inv_pdf:"Summary PDF", export_gps:"Export GPS", export_kml:"Export KML", set_share:"Share backup", compare:"Compare trees", compare_pick:"Pick two trees to compare them.", batch_pdf:"PDF reports (batch)", batch_none:"No assessments to export.", backup_reminder:"Tip: make a backup now and then (Settings → Share/Export backup) so you don\u0027t lose your data if you change device.", bn_ok:"Got it", date_from:"From", date_to:"To", reopened:"Assessment reopened", no_geo:"No saved coordinates", inv_pdf_title:"Inventory summary", inv_total_line:"Total: {n} trees assessed", inv_col_state:"By state", inv_col_stage:"By stage",
    t_saved:"Assessment saved", t_nosave:"Could not save on this device",
    t_nospace:"Saved without the photo (storage full)",
    t_exported:"History exported", t_imported:"History imported",
    t_impfail:"Invalid file", t_word:"Word document generated", t_lang:"Language changed",
  },
  fr:{
    brand_sub:"Vitalité et résilience des arbres",
    tab_history:"Historique", tab_more:"Plus", about_legal:"À propos et mentions", hub_method:"Principes, prise en main et références", hub_models:"Modèles de Hallé, Oldeman & Tomlinson", hub_nonkey:"Correspondance espèce-type", hub_legal:"Auteur, mentions légales et sécurité", hist_sub:"Regroupées par arbre. Avec la même étiquette à des dates différentes, vous verrez son suivi dans le temps.", wel_profile:"Votre nom / organisation (facultatif)", wel_accept:"Entrer",
    tab_eval:"Évaluer", tab_result:"Résultat", tab_dma:"Glossaire", tab_about:"Méthode",
    new_eval:"Nouvelle évaluation", settings:"Réglages",
    set_lang:"Langue", set_contrast:"Contraste élevé (plein soleil)",
    set_backup:"Sauvegarde", set_export:"Exporter l'historique", set_export_csv:"Exporter CSV", set_import:"Importer l'historique",
    set_note:"L'historique et la sauvegarde ne sont conservés que sur cet appareil.",
    set_scope:"Interface, résultats et guide disponibles en 4 langues. Les clés dichotomiques et le glossaire DMA sont présentés dans leur forme d'origine (espagnol + français officiel).",
    result_empty:"Pas encore de diagnostic.",
    result_empty2:"Complétez l'évaluation puis calculez le diagnostic.",
    r_diag:"Diagnostic", r_stage:"Stade",
    r_def:"Définition", r_evol:"Évolution prévisible", r_rec:"Orientations de gestion",
    r_obs:"Observations enregistrées", r_via:"Voie de diagnostic",
    via_key:"Clé dichotomique", via_schema:"Schématisation par les deux images superposées (images n° 1 + n° 2).",
    via_cond:"(adaptation condensée)",
    nonkey_warn:"Espèce sans clé ARCHI spécifique. Diagnostic par schématisation générale. Voie/espèce-type conseillée :",
    nonkey_caution:"À interpréter avec prudence.",
    btn_pdf:"Rapport PDF", btn_word:"Exporter Word", btn_save:"Enregistrer",
    howto_title:"Comment l'utiliser", nonkey_title:"Espèces sans clé", principles_title:"Principes",
    legal_title:"Mentions légales", refs_title:"Références",
    hist_empty:"Aucune évaluation enregistrée sur cet appareil.", untagged:"Sans étiquette", timeline:"Suivi :", ph_hist_search:"Rechercher espèce, étiquette, lieu…", all_states:"Tous les états", inv_total:"arbres", inv_export:"Exporter le résumé", inv_pdf:"Résumé PDF", export_gps:"Exporter GPS", export_kml:"Exporter KML", set_share:"Partager la sauvegarde", compare:"Comparer des arbres", compare_pick:"Choisissez deux arbres à comparer.", batch_pdf:"Rapports PDF (lot)", batch_none:"Aucune évaluation à exporter.", backup_reminder:"Conseil : faites une sauvegarde de temps en temps (Réglages → Partager/Exporter la sauvegarde) pour ne pas perdre vos données en cas de changement d\u0027appareil.", bn_ok:"Compris", date_from:"Du", date_to:"Au", reopened:"Évaluation rouverte", no_geo:"Aucune coordonnée enregistrée", inv_pdf_title:"Résumé d\u0027inventaire", inv_total_line:"Total : {n} arbres évalués", inv_col_state:"Par état", inv_col_stage:"Par stade",
    t_saved:"Évaluation enregistrée", t_nosave:"Impossible d'enregistrer sur cet appareil",
    t_nospace:"Enregistrée sans la photo (stockage plein)",
    t_exported:"Historique exporté", t_imported:"Historique importé",
    t_impfail:"Fichier non valide", t_word:"Document Word généré", t_lang:"Langue changée",
  },
  de:{
    brand_sub:"Vitalität und Resilienz der Bäume",
    tab_history:"Verlauf", tab_more:"Mehr", about_legal:"Über & Hinweise", hub_method:"Prinzipien, Anwendung und Literatur", hub_models:"Modelle von Hallé, Oldeman & Tomlinson", hub_nonkey:"Zuordnung zur Typart", hub_legal:"Autor, rechtlicher Hinweis und Sicherheit", hist_sub:"Nach Baum gruppiert. Gleiches Etikett an verschiedenen Daten zeigt den Verlauf über die Zeit.", wel_profile:"Ihr Name / Organisation (optional)", wel_accept:"Eintreten",
    tab_eval:"Bewerten", tab_result:"Ergebnis", tab_dma:"Glossar", tab_about:"Methode",
    new_eval:"Neue Bewertung", settings:"Einstellungen",
    set_lang:"Sprache", set_contrast:"Hoher Kontrast (direkte Sonne)",
    set_backup:"Sicherung", set_export:"Verlauf exportieren", set_export_csv:"CSV exportieren", set_import:"Verlauf importieren",
    set_note:"Verlauf und Sicherung werden nur auf diesem Gerät gespeichert.",
    set_scope:"Oberfläche, Ergebnisse und Anleitung in 4 Sprachen. Die dichotomen Schlüssel und das DMA-Glossar erscheinen in ihrer Originalform (Spanisch + offizielles Französisch).",
    result_empty:"Noch keine Diagnose.",
    result_empty2:"Bewertung abschließen und Diagnose berechnen.",
    r_diag:"Diagnose", r_stage:"Stadium",
    r_def:"Definition", r_evol:"Voraussichtliche Entwicklung", r_rec:"Pflegehinweise",
    r_obs:"Erfasste Beobachtungen", r_via:"Diagnoseweg",
    via_key:"Dichotomer Schlüssel", via_schema:"Schematisierung durch die zwei überlagerten Bilder (Bild Nr. 1 + Nr. 2).",
    via_cond:"(verdichtete Anpassung)",
    nonkey_warn:"Art ohne eigenen ARCHI-Schlüssel. Diagnose durch allgemeine Schematisierung. Empfohlener Weg/Typart:",
    nonkey_caution:"Mit Vorsicht auslegen.",
    btn_pdf:"PDF-Bericht", btn_word:"Word exportieren", btn_save:"Speichern",
    howto_title:"Anwendung", nonkey_title:"Arten ohne Schlüssel", principles_title:"Prinzipien",
    legal_title:"Rechtlicher Hinweis", refs_title:"Literatur",
    hist_empty:"Keine Bewertungen auf diesem Gerät gespeichert.", untagged:"Ohne Etikett", timeline:"Verlauf:", ph_hist_search:"Art, Etikett, Ort suchen…", all_states:"Alle Zustände", inv_total:"Bäume", inv_export:"Zusammenfassung exportieren", inv_pdf:"Zusammenfassung PDF", export_gps:"GPS exportieren", export_kml:"KML exportieren", set_share:"Sicherung teilen", compare:"Bäume vergleichen", compare_pick:"Zwei Bäume zum Vergleichen wählen.", batch_pdf:"PDF-Berichte (Stapel)", batch_none:"Keine Bewertungen zum Exportieren.", backup_reminder:"Tipp: Machen Sie ab und zu eine Sicherung (Einstellungen → Sicherung teilen/exportieren), um bei einem Gerätewechsel keine Daten zu verlieren.", bn_ok:"Verstanden", date_from:"Von", date_to:"Bis", reopened:"Bewertung wieder geöffnet", no_geo:"Keine gespeicherten Koordinaten", inv_pdf_title:"Inventar-Zusammenfassung", inv_total_line:"Gesamt: {n} bewertete Bäume", inv_col_state:"Nach Zustand", inv_col_stage:"Nach Stadium",
    t_saved:"Bewertung gespeichert", t_nosave:"Speichern auf diesem Gerät nicht möglich",
    t_nospace:"Ohne Foto gespeichert (Speicher voll)",
    t_exported:"Verlauf exportiert", t_imported:"Verlauf importiert",
    t_impfail:"Ungültige Datei", t_word:"Word-Dokument erstellt", t_lang:"Sprache geändert",
  },
};
function t(k){ return (T[LANG]&&T[LANG][k]!=null)?T[LANG][k]:(T.es[k]!=null?T.es[k]:k); }

/* ---------- Traducción del contenido diagnóstico (estados) ---------- */
const STATE_TR = {
  en:{
    sano:{name:"Healthy", def:"Tree with an architecture consistent with its developmental stage.",
      evol:"Natural progression through the developmental stages. Keep periodic observation.",
      rec:["No intervention justified on vitality grounds.","Routine management and monitoring."]},
    estresado:{name:"Stressed", def:"The architecture departs from the norm without allowing a verdict on its future (restoration or decline).",
      evol:"A wait-and-see state: it may move toward resilience or toward decline. Re-assess in 2–3 years.",
      rec:["Re-assess with ARCHI in 2–3 years to establish the trajectory.","Investigate causes with complementary diagnostics.","Avoid interventions that increase stress."]},
    resiliente:{name:"Resilient", def:"The architecture shows a dynamic of return to normality after contingencies, through hierarchical reiterations (suppléants).",
      evol:"Favourable restoration trajectory. A single orthotropic suppléant can suffice to restore the tree's integrity.",
      rec:["Favour and protect orthotropic (restoring) suppléants.","Avoid pruning that removes useful reiterations.","Support natural restoration."]},
    descenso:{name:"Crown retreat", def:"Building of a second crown from suppléants below the original crown.",
      evol:"A form of resilience: the tree resumes normal development at a lower height. Often accompanies the shift from forest to open conditions.",
      rec:["Support the crown descent, preserving the second crown.","Consider adapting the surroundings and mechanical loads.","Gradual reduction where safety targets exist."]},
    repli:{name:"Retrenchment", def:"Compartmented architecture: the upper part declines while the lower part keeps developing normally, without producing suppléants.",
      evol:"Slow, compartmented evolution. The viable lower part may persist for a long time.",
      rec:["Monitor the declining upper part (risk of limb failure).","Assess management of snags and deadwood.","Complementary diagnosis of the active zones."]},
    irreversible:{name:"Irreversible decline", def:"Degraded architecture past a point of no return: generalised impoverished branching and suppléants absent or mostly ageotropic.",
      evol:"No return to normality. Life span depends on how environmental conditions evolve.",
      rec:["Prioritise risk assessment and site safety.","Consider conservation as habitat (tree microhabitats) where the context allows.","Plan replacement where there are targets at stake."]},
    senescente:{name:"Senescent", def:"Tree in its final natural developmental phase; the mortality observed reflects ageing, not stress.",
      evol:"Natural ageing. Not to be confused with premature decline.",
      rec:["Heritage and habitat management (habitat tree).","Risk assessment proportionate to use.","Preserve microhabitats where compatible."]},
    muerto:{name:"Dead", def:"Dominant or co-dominant tree that is not alive.", evol:"—",
      rec:["Assess as deadwood / habitat depending on context.","Risk assessment and removal if appropriate."]},
    colonia:{name:"Colony", def:"The tree should be treated as a colony of individuals (internal/external roots); each requires a separate diagnosis.",
      evol:"Potentially perennial through reiteration. Diagnose each individual of the colony separately.",
      rec:["Diagnose each axis/individual of the colony separately.","Consider the whole as a potentially long-lived structure."]},
  },
  fr:{
    sano:{name:"Sain", def:"Arbre dont l'architecture est conforme à son stade de développement.",
      evol:"Évolution naturelle à travers les stades de développement. Maintenir l'observation périodique.",
      rec:["Aucune intervention justifiée pour des motifs de vitalité.","Gestion de routine et suivi."]},
    estresado:{name:"Stressé", def:"L'architecture s'écarte de la norme sans que l'on puisse se prononcer sur son avenir (restauration ou dégradation).",
      evol:"Situation d'attente : peut évoluer vers la résilience ou le dépérissement. Réévaluer dans 2–3 ans.",
      rec:["Réévaluer avec ARCHI dans 2–3 ans pour connaître la trajectoire.","Rechercher les causes par des diagnostics complémentaires.","Éviter les interventions qui augmentent le stress."]},
    resiliente:{name:"Résilient", def:"L'architecture montre une dynamique de retour à la normale après contingences, via des suppléants hiérarchisés.",
      evol:"Trajectoire favorable de restauration. Un seul suppléant orthotrope peut suffire à restaurer l'intégrité de l'arbre.",
      rec:["Favoriser et protéger les suppléants orthotropes (restaurateurs).","Éviter les tailles supprimant les réitérations utiles.","Accompagner la restauration naturelle."]},
    descenso:{name:"Descente de cime", def:"Construction d'un deuxième houppier à partir de suppléants sous le houppier d'origine.",
      evol:"Forme de résilience : l'arbre reprend un développement normal plus bas. Accompagne souvent le passage du milieu forestier au milieu ouvert.",
      rec:["Accompagner la descente de cime en préservant le 2e houppier.","Évaluer l'adaptation de l'environnement et des charges mécaniques.","Réduction progressive en cas d'enjeux de sécurité."]},
    repli:{name:"Repli", def:"Architecture compartimentée : la partie haute dépérit et la partie basse continue de se développer normalement, sans produire de suppléants.",
      evol:"Évolution lente et compartimentée. La partie basse viable peut persister longtemps.",
      rec:["Suivi de la partie haute dépérissante (risque de chute de branches).","Évaluer la gestion des chicots et du bois mort.","Diagnostic complémentaire des zones actives."]},
    irreversible:{name:"Dépérissement irréversible", def:"Architecture dégradée ayant atteint un point de non-retour : ramification appauvrie généralisée et suppléants absents ou majoritairement agéotropes.",
      evol:"Pas de retour à la normale. La durée de vie dépend de l'évolution des conditions environnementales.",
      rec:["Prioriser l'analyse de risques et la sécurité du site.","Envisager la conservation comme habitat (dendromicrohabitats) si le contexte le permet.","Planifier le remplacement en cas d'enjeux."]},
    senescente:{name:"Sénescent", def:"Arbre dans sa phase finale de développement naturel ; la mortalité observée correspond au vieillissement, non à un stress.",
      evol:"Vieillissement naturel. À ne pas confondre avec un dépérissement prématuré.",
      rec:["Gestion patrimoniale et d'habitat (arbre-habitat).","Analyse de risques proportionnée aux usages.","Conservation des microhabitats quand c'est compatible."]},
    muerto:{name:"Mort", def:"Arbre dominant ou co-dominant non vivant.", evol:"—",
      rec:["Évaluer comme bois mort / habitat selon le contexte.","Analyse de risques et retrait si nécessaire."]},
    colonia:{name:"Colonie", def:"L'arbre doit être considéré comme une colonie d'individus (racines internes/externes) ; chacun requiert un diagnostic séparé.",
      evol:"Potentiellement pérenne par réitération. Diagnostiquer chaque individu de la colonie séparément.",
      rec:["Diagnostiquer chaque axe/individu de la colonie séparément.","Considérer l'ensemble comme une structure potentiellement longévive."]},
  },
  de:{
    sano:{name:"Gesund", def:"Baum mit einer Architektur, die seinem Entwicklungsstadium entspricht.",
      evol:"Natürliche Entwicklung durch die Entwicklungsstadien. Regelmäßige Beobachtung beibehalten.",
      rec:["Keine aus Vitalitätsgründen gerechtfertigte Maßnahme.","Routinepflege und Monitoring."]},
    estresado:{name:"Gestresst", def:"Die Architektur weicht von der Norm ab, ohne dass sich die Zukunft (Erholung oder Verfall) beurteilen lässt.",
      evol:"Abwartende Situation: kann sich zur Resilienz oder zum Verfall entwickeln. In 2–3 Jahren neu bewerten.",
      rec:["In 2–3 Jahren mit ARCHI neu bewerten, um den Verlauf zu klären.","Ursachen mit ergänzenden Diagnosen untersuchen.","Maßnahmen vermeiden, die den Stress erhöhen."]},
    resiliente:{name:"Resilient", def:"Die Architektur zeigt eine Rückkehr zur Normalität nach Störungen, über hierarchisierte Reiterationen (Suppléants).",
      evol:"Günstiger Erholungsverlauf. Ein einziger orthotroper Suppléant kann genügen, die Integrität des Baumes wiederherzustellen.",
      rec:["Orthotrope (erneuernde) Suppléants fördern und schützen.","Schnitt vermeiden, der nützliche Reiterationen entfernt.","Die natürliche Erholung begleiten."]},
    descenso:{name:"Kronenrückzug (Absenkung)", def:"Aufbau einer zweiten Krone aus Suppléants unterhalb der ursprünglichen Krone.",
      evol:"Eine Form der Resilienz: Der Baum entwickelt sich in geringerer Höhe normal weiter. Begleitet oft den Übergang vom Wald ins Offene.",
      rec:["Die Kronenabsenkung begleiten und die zweite Krone erhalten.","Anpassung des Umfelds und der mechanischen Lasten prüfen.","Schrittweise Reduktion bei Sicherheitszielen."]},
    repli:{name:"Rückzug (Kompartimentierung)", def:"Kompartimentierte Architektur: Der obere Teil verfällt, der untere entwickelt sich normal weiter, ohne Suppléants zu bilden.",
      evol:"Langsame, kompartimentierte Entwicklung. Der vitale untere Teil kann lange bestehen.",
      rec:["Den verfallenden oberen Teil überwachen (Astbruchrisiko).","Umgang mit Stummeln und Totholz bewerten.","Ergänzende Diagnose der aktiven Zonen."]},
    irreversible:{name:"Irreversibler Verfall", def:"Degradierte Architektur jenseits des Punktes ohne Wiederkehr: allgemein verarmte Verzweigung, Suppléants fehlend oder überwiegend ageotrop.",
      evol:"Keine Rückkehr zur Normalität. Die Lebensdauer hängt von der Entwicklung der Umweltbedingungen ab.",
      rec:["Risikoanalyse und Standortsicherheit priorisieren.","Erhalt als Habitat (Baummikrohabitate) prüfen, wo möglich.","Ersatz planen, wo Schutzziele bestehen."]},
    senescente:{name:"Seneszent", def:"Baum in seiner letzten natürlichen Entwicklungsphase; die beobachtete Mortalität entspricht der Alterung, nicht Stress.",
      evol:"Natürliche Alterung. Nicht mit vorzeitigem Verfall zu verwechseln.",
      rec:["Erhalt- und Habitatpflege (Habitatbaum).","Nutzungsgerechte Risikoanalyse.","Mikrohabitate erhalten, wo vereinbar."]},
    muerto:{name:"Tot", def:"Dominanter oder ko-dominanter, nicht lebender Baum.", evol:"—",
      rec:["Je nach Kontext als Totholz / Habitat bewerten.","Risikoanalyse und ggf. Entfernung."]},
    colonia:{name:"Kolonie", def:"Der Baum ist als Kolonie von Individuen zu betrachten (innere/äußere Wurzeln); jedes braucht eine eigene Diagnose.",
      evol:"Durch Reiteration potenziell ausdauernd. Jedes Individuum der Kolonie einzeln diagnostizieren.",
      rec:["Jede Achse/jedes Individuum der Kolonie einzeln diagnostizieren.","Das Ganze als potenziell langlebige Struktur betrachten."]},
  },
};
function stTr(key){
  const base=STATES[key];
  if(LANG==='es'||!STATE_TR[LANG]||!STATE_TR[LANG][key]) return base;
  return Object.assign({}, base, STATE_TR[LANG][key]);
}
const STAGE_TR = {
  en:{Joven:"Young",Adulto:"Adult",Maduro:"Mature",Senescente:"Senescent","Adulto/Maduro":"Adult/Mature","Forma arquitecturada":"Architected form","Forma desmochada":"Pollarded form","Forma delaissée":"Neglected form"},
  fr:{Joven:"Jeune",Adulto:"Adulte",Maduro:"Mûr",Senescente:"Sénescent","Adulto/Maduro":"Adulte/Mûr","Forma arquitecturada":"Forme architecturée","Forma desmochada":"Forme étêtée","Forma delaissée":"Forme délaissée"},
  de:{Joven:"Jung",Adulto:"Adult",Maduro:"Reif",Senescente:"Seneszent","Adulto/Maduro":"Adult/Reif","Forma arquitecturada":"Architekturierte Form","Forma desmochada":"Gekappte Form","Forma delaissée":"Vernachlässigte Form"},
};
function stageTr(name){ if(!name||name==='—'||LANG==='es') return name; return (STAGE_TR[LANG]&&STAGE_TR[LANG][name])||name; }

/* ---------- HOWTO / PRINCIPLES / LEGAL traducidos ---------- */
const HOWTO_TR = {
  en:[["Dominant or co-dominant only","The key applies only to dominant or co-dominant trees with a well-visible crown. Unusable in rain, fog, snow on the branches or heavy mistletoe."],
      ["Distance ≈ tree height","Stand at roughly the tree's height and walk around it to pick the best angle. In dense stands, add partial views; on slopes, stand upslope."],
      ["Season","Any season; on deciduous trees, winter avoids foliage obstruction. After a recent disturbance (thinning, fire, liana removal…), wait 2–3 years before the first reading."],
      ["Two images","Image no. 1 (trunk, main branches, arcures, branching, abnormal mortality) = how it is built. Image no. 2 (suppléants, burrs, internal roots) = how it reacts. ARCHI crosses both: stage + state."],
      ["What ARCHI does and doesn't do","It informs on vitality and the reversibility of decline. It does not determine causes nor assess mechanical stability: for safety issues, combine with risk analysis, biomechanics and cause diagnosis."],
      ["Useful gear","10×42 binoculars, a camera (repeat the same framing for monitoring) and working in pairs (safety and shared judgement)."]],
  fr:[["Uniquement dominants ou co-dominants","La clé ne s'applique qu'aux arbres dominants ou co-dominants dont le houppier est bien visible. Inutilisable sous la pluie, le brouillard, la neige sur les branches ou un fort gui."],
      ["Distance ≈ hauteur de l'arbre","Placez-vous à une distance environ égale à la hauteur de l'arbre et contournez-le pour choisir le meilleur angle. En peuplement dense, additionnez des vues partielles ; en pente, placez-vous en amont."],
      ["Saison","En toute saison ; sur les feuillus, l'hiver évite la gêne du feuillage. Après une perturbation récente (éclaircie, feu, retrait de liane…), attendez 2–3 ans avant la première notation."],
      ["Double image","Image n° 1 (tronc, branches maîtresses, arcures, ramification, mortalité anormale) = comment il se construit. Image n° 2 (suppléants, bourrelets, racines internes) = comment il réagit. ARCHI croise les deux : stade + état."],
      ["Ce que ARCHI donne et ne donne pas","Il oriente sur la vitalité et la réversibilité du dépérissement. Il ne détermine pas les causes et n'évalue pas la stabilité mécanique : pour la sécurité, associez analyse de risques, biomécanique et diagnostic des causes."],
      ["Matériel utile","Jumelles 10×42, un appareil photo (répéter le même cadrage pour le suivi) et le travail en binôme (sécurité et échange d'appréciations)."]],
  de:[["Nur herrschende oder mitherrschende Bäume","Der Schlüssel gilt nur für herrschende oder mitherrschende Bäume mit gut sichtbarer Krone. Unbrauchbar bei Regen, Nebel, Schnee auf den Ästen oder starker Mistel."],
      ["Abstand ≈ Baumhöhe","Stellen Sie sich etwa in Baumhöhe auf und umrunden Sie den Baum, um den besten Blickwinkel zu wählen. In dichten Beständen Teilansichten addieren; am Hang oberhalb stehen."],
      ["Jahreszeit","Zu jeder Jahreszeit; bei Laubbäumen vermeidet der Winter die Sichtbehinderung durch Laub. Nach einer jüngsten Störung (Durchforstung, Feuer, Lianenentfernung…) 2–3 Jahre bis zur ersten Ansprache warten."],
      ["Zwei Bilder","Bild Nr. 1 (Stamm, Starkäste, Arcures, Verzweigung, abnorme Mortalität) = wie er sich aufbaut. Bild Nr. 2 (Suppléants, Wülste, innere Wurzeln) = wie er reagiert. ARCHI kreuzt beide: Stadium + Zustand."],
      ["Was ARCHI leistet und nicht leistet","Es informiert über Vitalität und Umkehrbarkeit des Verfalls. Es bestimmt keine Ursachen und bewertet keine mechanische Standsicherheit: bei Sicherheitsfragen mit Risikoanalyse, Biomechanik und Ursachendiagnose kombinieren."],
      ["Nützliche Ausrüstung","Fernglas 10×42, Kamera (gleicher Bildausschnitt fürs Monitoring) und Arbeit zu zweit (Sicherheit und Austausch der Einschätzungen)."]],
};
function howtoItems(){ return LANG==='es'?HOWTO:(HOWTO_TR[LANG]||HOWTO); }

const PRINCIPLES_TR = {
  en:[["1","A tree's states follow a cyclic dynamic","ARCHI studies the reversibility of declines: the strategies of return to normality. The irreversible appears when the tree leaves the cycle of resiliences."],
      ["2","Architecture splits into two superimposed images","Image no. 1 (trunk, branches, twigs) explains how it builds and resists; image no. 2 (suppléants, burrs, internal roots) how it reacts and shows resilience. Hence the double diagnosis: ontogenic + physiological."],
      ["3","The reasoning follows plant logic","First look for deviations from the normal architecture and, if present, investigate the reaction and restoration processes. It is not about scoring and averaging singularities."],
      ["4","It accounts for botanical specificities","Two grids (one for broadleaves, one for conifers) are not enough. Each species or close group has morphological and resilience specificities that ARCHI treats separately."],
      ["5","Determination keys are provided","Species-specific keys guide observers and harmonise diagnostic results."]],
  fr:[["1","Les états d'un arbre suivent une dynamique cyclique","ARCHI étudie la réversibilité des dépérissements : les stratégies de retour à la normale. L'irréversible apparaît quand l'arbre sort du cycle des résiliences."],
      ["2","L'architecture se décompose en deux images superposées","L'image n° 1 (tronc, branches, ramilles) explique comment il se construit et résiste ; l'image n° 2 (suppléants, bourrelets, racines internes) comment il réagit et montre sa résilience. D'où le double diagnostic : ontogénique + physiologique."],
      ["3","Le raisonnement suit la logique végétale","On cherche d'abord les écarts à l'architecture normale puis, s'il y en a, on étudie les processus de réaction et de restauration. Il ne s'agit pas de noter et de moyenner des singularités."],
      ["4","Il tient compte des spécificités botaniques","Deux grilles (une feuillus, une conifères) ne suffisent pas. Chaque espèce ou groupe proche présente des spécificités morphologiques et de résilience qu'ARCHI traite séparément."],
      ["5","Des clés de détermination sont proposées","Les clés spécifiques guident les observateurs et homogénéisent les résultats des diagnostics."]],
  de:[["1","Die Zustände eines Baumes folgen einer zyklischen Dynamik","ARCHI untersucht die Umkehrbarkeit von Verfällen: die Strategien der Rückkehr zur Normalität. Das Irreversible tritt auf, wenn der Baum den Zyklus der Resilienzen verlässt."],
      ["2","Die Architektur zerfällt in zwei überlagerte Bilder","Bild Nr. 1 (Stamm, Äste, Zweige) erklärt, wie er sich aufbaut und widersteht; Bild Nr. 2 (Suppléants, Wülste, innere Wurzeln), wie er reagiert und Resilienz zeigt. Daher die doppelte Diagnose: ontogenetisch + physiologisch."],
      ["3","Die Argumentation folgt der pflanzlichen Logik","Zuerst werden Abweichungen von der normalen Architektur gesucht und, falls vorhanden, die Reaktions- und Erneuerungsprozesse untersucht. Es geht nicht um das Bewerten und Mitteln von Einzelheiten."],
      ["4","Sie berücksichtigt botanische Besonderheiten","Zwei Raster (eins für Laub-, eins für Nadelbäume) genügen nicht. Jede Art oder nahe Gruppe hat morphologische und Resilienz-Besonderheiten, die ARCHI getrennt behandelt."],
      ["5","Es werden Bestimmungsschlüssel angeboten","Artspezifische Schlüssel leiten die Beobachter und vereinheitlichen die Diagnoseergebnisse."]],
};
function principleItems(){ return LANG==='es'?PRINCIPLES:(PRINCIPLES_TR[LANG]||PRINCIPLES); }

const LEGAL_TR = {
  es:["Aplicación <b>no oficial</b>. No está desarrollada, avalada ni respaldada por Christophe Drénou ni por el CNPF-IDF. Es una herramienta de apoyo que <b>trabaja con la metodología ARCHI</b> para uso profesional de campo. Todos los derechos del método ARCHI, de sus claves y de sus ilustraciones originales quedan <b>reservados a su autor</b> (© Christophe Drénou / CNPF-IDF). Los emblemas y textos de esta app son originales y no reproducen material del autor.",
    "Referencia: Drénou C., 2023 — <i>Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI</i>. CNPF-IDF, 64 p. (cnpf.fr/archi)."],
  en:["<b>Unofficial</b> app. Not developed, endorsed or supported by Christophe Drénou or the CNPF-IDF. It is a support tool that <b>works with the ARCHI methodology</b> for professional field use. All rights to the ARCHI method, its keys and its original illustrations remain <b>reserved to their author</b> (© Christophe Drénou / CNPF-IDF). This app's emblems and texts are original and do not reproduce the author's material.",
    "Reference: Drénou C., 2023 — <i>Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI</i>. CNPF-IDF, 64 p. (cnpf.fr/archi)."],
  fr:["Application <b>non officielle</b>. Non développée, ni avalisée, ni soutenue par Christophe Drénou ou le CNPF-IDF. C'est un outil d'appui qui <b>travaille avec la méthode ARCHI</b> pour un usage professionnel de terrain. Tous les droits de la méthode ARCHI, de ses clés et de ses illustrations originales restent <b>réservés à leur auteur</b> (© Christophe Drénou / CNPF-IDF). Les emblèmes et textes de cette app sont originaux et ne reproduisent pas le matériel de l'auteur.",
    "Référence : Drénou C., 2023 — <i>Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI</i>. CNPF-IDF, 64 p. (cnpf.fr/archi)."],
  de:["<b>Inoffizielle</b> App. Weder von Christophe Drénou noch vom CNPF-IDF entwickelt, unterstützt oder befürwortet. Ein Hilfswerkzeug, das <b>mit der ARCHI-Methode arbeitet</b>, für den professionellen Feldeinsatz. Alle Rechte an der ARCHI-Methode, ihren Schlüsseln und ihren Originalillustrationen bleiben <b>ihrem Autor vorbehalten</b> (© Christophe Drénou / CNPF-IDF). Embleme und Texte dieser App sind original und geben kein Material des Autors wieder.",
    "Quelle: Drénou C., 2023 — <i>Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI</i>. CNPF-IDF, 64 S. (cnpf.fr/archi)."],
};
function legalLines(){ return LEGAL_TR[LANG]||LEGAL_TR.es; }

/* ============================================================
   APLICAR IDIOMA
   ============================================================ */
function applyLang(lang, silent){
  if(LANGS.includes(lang)) LANG=lang;
  try{ localStorage.setItem('archi_lang', LANG); }catch(e){}
  document.documentElement.lang=LANG;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); const v=t(k); if(v!=null) el.textContent=v; });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{ const k=el.getAttribute('data-i18n-html'); const v=t(k); if(v!=null) el.innerHTML=v; });
  document.querySelectorAll('[data-i18n-ttl]').forEach(el=>{ const k=el.getAttribute('data-i18n-ttl'); const v=t(k); if(v!=null){ el.title=v; el.setAttribute('aria-label',v);} });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{ const k=el.getAttribute('data-i18n-ph'); const v=t(k); if(v!=null) el.setAttribute('placeholder',v); });
  // regenerar contenidos dinámicos
  if(typeof renderHowto==='function') renderHowto();
  if(typeof renderStatic==='function') renderStatic();
  if(typeof renderLegal==='function') renderLegal();
  if(typeof renderHistory==='function') renderHistory();
  if(typeof lastResult!=='undefined' && lastResult && typeof renderResult==='function') renderResult();
  const rE=document.getElementById('resultEmpty');
  if(rE){ const p=rE.querySelector('p'); if(p) p.innerHTML=t('result_empty')+'<br>'+t('result_empty2'); }
  const sel=document.getElementById('langSel'); if(sel) sel.value=LANG;
  if(typeof onLangChange==='function') onLangChange();
  if(!silent && typeof toast==='function') toast(t('t_lang'));
}

/* ============================================================
   AJUSTES (idioma, contraste, copia de seguridad)
   ============================================================ */
function openSettings(){ document.getElementById('setSheet').classList.remove('hidden'); document.body.style.overflow='hidden'; }
function closeSettings(){ document.getElementById('setSheet').classList.add('hidden'); document.body.style.overflow=''; }

function setContrast(on, persist){
  document.body.classList.toggle('hc', !!on);
  if(persist!==false){ try{ localStorage.setItem('archi_hc', on?'1':'0'); }catch(e){} }
  const c=document.getElementById('hcToggle'); if(c) c.checked=!!on;
}

/* ---- copia de seguridad ---- */
async function backupJSON(){
  await photosReady;
  const items=getStore().map(r=>Object.assign({},r,{fotos:fotosDe(r)}));
  return JSON.stringify({ app:'ARCHI-SES', kind:'history', version:2, exported:new Date().toISOString(), items });
}
async function exportHistory(){
  download(await backupJSON(),'application/json','ARCHI_historial_'+hoy()+'.json');
  markBackup(); toast(t('t_exported'));
}
/* deriva la clave de estado a partir del código ARCHI (para históricos y filtros) */
function stateFromCode(code){
  if(!code) return null;
  let c=String(code).replace(/\d+$/,'');
  if(c==='M'||c==='Mn'||c==='Mp') return 'muerto';
  if(c==='C') return 'colonia';
  if(c==='Sn'||/Sn$/.test(c)) return 'senescente';
  c=c.replace(/^(Fa|Fe|Fd|A|J)/,'');
  if(c==='Sa') return 'sano';
  if(c==='Rp') return 'repli';
  if(c==='S') return 'estresado';
  if(c==='R') return 'resiliente';
  if(c==='D') return 'descenso';
  if(c==='I') return 'irreversible';
  return null;
}
function recState(r){ return r.stateKey || stateFromCode(r.code); }

/* resumen de inventario (recuento por estado y estadio) */
function inventoryStats(recs){
  const arr=recs||(typeof filteredRecords==='function'?filteredRecords():getStore());
  const byState=Object.create(null), byStage=Object.create(null);
  arr.forEach(r=>{ const s=recState(r)||'—'; byState[s]=(byState[s]||0)+1;
    const g=(r.stage&&r.stage!=='—')?r.stage:'—'; byStage[g]=(byStage[g]||0)+1; });
  return {total:arr.length, byState, byStage};
}
/* comparte la copia .json con la hoja nativa del sistema (móvil); si no, descarga */
async function shareHistory(){
  const json=await backupJSON();
  try{
    if(navigator.canShare){
      const file=new File([json], 'ARCHI_historial_'+hoy()+'.json', {type:'application/json'});
      if(navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:'Copia ARCHI'}); markBackup(); return; }
    }
  }catch(e){ if(e && e.name==='AbortError') return; }
  exportHistory(); // reserva: descarga el archivo
}

/* exporta las coordenadas GPS a KML (Google Earth) */
function exportKML(){
  const arr=getStore(); const pts=[];
  const e2=x=>esc(String(x==null?'':x).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,''));
  arr.forEach(r=>{
    const g=r.geo||geoFromText(r.local); if(!g) return;
    const s=stTr(recState(r));
    const desc=(r.especie||'')+' · '+(r.code||'')+' · '+((s&&s.name)||'')+(r.stage&&r.stage!=='—'?' · '+r.stage:'')+(r.fecha?' · '+r.fecha:'');
    pts.push(`<Placemark><name>${e2(r.etiqueta||r.especie||'árbol')}</name><description>${e2(desc)}</description><Point><coordinates>${g.lon},${g.lat},0</coordinates></Point></Placemark>`);
  });
  if(!pts.length){ toast(t('no_geo')); return; }
  const kml=`<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>ARCHI</name>${pts.join('')}</Document></kml>`;
  const blob=new Blob([kml],{type:'application/vnd.google-earth.kml+xml'});
  download(blob,'','ARCHI_arboles_'+hoy()+'.kml');
  toast(t('t_exported'));
}
function exportGeoJSON(){
  const arr=getStore(); const feats=[];
  arr.forEach(r=>{
    const g=r.geo||geoFromText(r.local); if(!g) return;
    const s=stTr(recState(r));
    feats.push({type:'Feature', geometry:{type:'Point', coordinates:[g.lon, g.lat]},
      properties:{etiqueta:r.etiqueta||'', especie:r.especie||'', codigo:r.code||'',
        cientifico:r.sci, estado:(s&&s.name)||recState(r)||'', estadio:r.stage||'', fecha:r.fecha||'', perimetro_cm:r.perim, altura_m:r.altura, evaluador:r.evaluador, observaciones:r.obs, por_revisar:isOld(r)}});
  });
  if(!feats.length){ toast(t('no_geo')); return; }
  const fc={type:'FeatureCollection', name:'ARCHI', features:feats};
  const blob=new Blob([JSON.stringify(fc,null,2)],{type:'application/geo+json'});
  download(blob,'','ARCHI_arboles_'+hoy()+'.geojson');
  toast(t('t_exported'));
}
function exportInventoryCSV(){
  const st=inventoryStats();
  const nm=k=>{ const s=stTr(k); return s&&s.name?s.name:k; };
  const lines=[];
  lines.push('Resumen de inventario;'+hoy());
  const fa=(typeof histFilterActive==='function')?histFilterActive():'';
  if(fa) lines.push('Filtros;'+csvCell(fa));
  lines.push('Total;'+st.total);
  lines.push('');
  lines.push('Estado;N');
  Object.keys(st.byState).forEach(k=>lines.push(csvCell(nm(k))+';'+st.byState[k]));
  lines.push('');
  lines.push('Estadio;N');
  Object.keys(st.byStage).forEach(k=>lines.push(csvCell(stageTr(k))+';'+st.byStage[k]));
  const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
  download(blob,'','ARCHI_inventario_'+hoy()+'.csv');
  toast(t('t_exported'));
}
function exportHistoryCSV(){
  const rows=getStore();
  const head=['fecha','etiqueta','especie','nombre_cientifico','codigo','estado','estadio','localizacion','latitud','longitud','perimetro_cm','altura_m','evaluador','via','observaciones','respuestas','fotos','por_revisar'];
  const lines=[head.join(';')];
  rows.forEach(r=>{ const g=r.geo||geoFromText(r.local)||{}, sp=spByName(r.especie);
    const resp=(r.clave?pathRows(r.clave):collectObserved(r.ans,sp)).map(x=>x[0]+' '+x[1]).join(' | ');
    lines.push([r.fecha,r.etiqueta,r.especie,r.sci,r.code,stTr(r.stateKey).name,stageTr(r.stage),r.local,g.lat,g.lon,r.perim,r.altura,r.evaluador,isOld(r)&&!r.clave?'':viaText(r.clave,r.especie),r.obs,resp,r.fotos.length,isOld(r)?'sí':'no'].map(csvCell).join(';')); });
  const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
  download(blob,'','ARCHI_historial_'+hoy()+'.csv');
  toast(t('t_exported'));
}

/* ============================================================
   EXPORTAR A WORD (.doc HTML, se abre en Word/LibreOffice)
   ============================================================ */
function wordExport(){
  const r=lastResult; if(!r){ toast(t('result_empty')); return; }
  const sp=currentSpecies(); const st=stTr(r.stateKey);
  const R=formRecord(), rows=[[t('r_stage'),stageTr(r.stageName)]].concat(metaRows(R)), esc2=esc;
  const obs=r.clave?pathRows(r.clave):collectObserved(ANS,sp);
  const foto=fotosDe(R).length?'<p>'+fotosDe(R).map(f=>`<img src="${f}" style="max-width:300px;margin:4px"/>`).join('')+'</p>':'';
  const html=
`<!DOCTYPE html><html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'><head><meta charset="utf-8">
<title>ARCHI ${esc2(r.code)}</title></head><body style="font-family:Calibri,Arial,sans-serif;color:#20281f">
<h1 style="color:#2b3a2b;margin:0 0 2px">ARCHI · ${esc2(r.code)} — ${esc2(st.name)}</h1>
<p style="color:#6a7a5a;margin:0 0 12px">${r.clave?t('r_diag'):t('hyp')} · ${esc2(viaText(r.clave,sp.n))}</p>
${isOld(r)?`<p style="color:#96322a"><b>${esc2(t('old_note'))}</b></p>`:''}
<table cellpadding="5" style="border-collapse:collapse;margin-bottom:14px">
${rows.map(x=>`<tr><td style="border:1px solid #cbd3c0;background:#eef2e6"><b>${esc2(x[0])}</b></td><td style="border:1px solid #cbd3c0">${esc2(x[1])}</td></tr>`).join('')}
</table>
${R.obs?`<h3 style="color:#2b3a2b;margin:10px 0 3px">${t('r_obsfield')}</h3><p>${esc2(R.obs).replace(/\n/g,'<br>')}</p>`:''}
${foto}
<h3 style="color:#2b3a2b;margin:10px 0 3px">${t('r_def')}</h3><p>${esc2(st.def)}</p>
<h3 style="color:#2b3a2b;margin:10px 0 3px">${t('r_evol')}</h3><p>${esc2(st.evol)}</p>
<h3 style="color:#2b3a2b;margin:10px 0 3px">${t('r_rec')}</h3><ul>${(st.rec||[]).map(x=>`<li>${esc2(x)}</li>`).join('')}</ul>
${obs.length?`<h3 style="color:#2b3a2b;margin:10px 0 3px">${t(r.clave?'r_path':'r_obs')}</h3><ol>${obs.map(x=>`<li>${esc2(x[0])} <b>${esc2(x[1])}</b></li>`).join('')}</ol>`:''}
${sp.nk?`<p style="background:#fbf3e3;border:1px solid #e2c98a;padding:8px"><b>⚠ </b>${t('nonkey_warn')} ${esc2(sp.nkAnalog||'')}. ${t('nonkey_caution')}</p>`:''}
<p style="background:#fbf3e3;border:1px solid #e2c98a;padding:8px"><b>⚠ </b>${esc2(t('safety_note'))}</p>
<hr><p style="font-size:9pt;color:#8a917f">Sylvestris Environmental Solutions · ${t('legal_title')}: app no oficial · metodología ARCHI (© C. Drénou / CNPF-IDF), todos los derechos reservados al autor. Drénou C., 2023, CNPF-IDF, 64 p.</p>
</body></html>`;
  download('\ufeff'+html,'application/msword',reportName(R,'doc'));
  toast(t('t_word'));
}

/* Render del aviso legal (idioma) */
function renderLegal(){
  const el=document.getElementById('legalBody'); if(!el) return;
  el.innerHTML=legalLines().map(p=>`<p class="sec-sub" style="line-height:1.55">${p}</p>`).join('');
}

/* Pantalla de bienvenida / avisos + perfil local (sin cuenta ni servidor) */
function openWelcome(){
  const w=document.getElementById('welcome'); if(!w) return;
  const s=document.getElementById('welSafety'); if(s) s.textContent=t('safety_note');
  const n=document.getElementById('welName'); if(n){ try{ n.value=localStorage.getItem('archi_profile')||''; }catch(e){} }
  renderLegal();
  w.classList.remove('hidden'); document.body.style.overflow='hidden';
}
function closeWelcome(){
  const n=document.getElementById('welName');
  if(n){ try{ localStorage.setItem('archi_profile', (n.value||'').trim()); }catch(e){}
    const ev=document.getElementById('f-evaluador'); if(ev && !ev.value && n.value) ev.value=n.value.trim();
  }
  try{ localStorage.setItem('archi_seen','1'); }catch(e){}
  const w=document.getElementById('welcome'); if(w) w.classList.add('hidden'); document.body.style.overflow='';
}
function applyProfile(){
  try{ const p=localStorage.getItem('archi_profile'); const ev=document.getElementById('f-evaluador'); if(p && ev && !ev.value) ev.value=p; }catch(e){}
}
/* recordatorio de copia de seguridad (una sola vez, tras el primer guardado) */
function maybeBackupReminder(){
  try{ if(localStorage.getItem('archi_saved_once')==='1') return; localStorage.setItem('archi_saved_once','1'); }catch(e){ return; }
  const el=document.getElementById('backupNote'); if(!el) return;
  const tx=el.querySelector('.bn-txt'); if(tx) tx.textContent=t('backup_reminder');
  el.classList.remove('hidden');
}
function hideBackupNote(){ const el=document.getElementById('backupNote'); if(el) el.classList.add('hidden'); }

/* I18N-2 */
/* ============================================================
   SES · I18N-2 — traducción del formulario y los chips,
   sección de MODELOS ARQUITECTURALES (esquemas originales) y
   pestaña GUÍA (paso a paso de la app). ES/EN/FR/DE.
   ============================================================ */

/* ---- ampliar el diccionario de interfaz T (definido en extra.js) ---- */
Object.assign(T.es,{
  tab_guide:"Guía",
  sec_ident:"Identificación", sec_ident_sub:"Datos del árbol y del emplazamiento que encabezarán el informe.",
  lbl_species:"Especie", lbl_perim:"Perímetro (cm)", lbl_altura:"Altura aprox. (m)",
  lbl_etiqueta:"Nº / etiqueta del árbol", lbl_local:"Localización", lbl_evaluador:"Evaluador/a",
  lbl_fecha:"Fecha", lbl_foto:"Fotografía de la copa", foto_opt:"(opcional)", lbl_obs:"Observaciones de campo",
  ph_perim:"p. ej. 180", ph_altura:"p. ej. 14", ph_etiqueta:"p. ej. AL-042", ph_local:"Calle, parque, UG…",
  ph_evaluador:"Nombre", ph_obs:"Síntomas visibles, contexto, perturbaciones recientes…", ph_dma:"Buscar marcador…",
  sec_filter:"Filtro inicial", sec_filter_sub:"Condiciones de aplicabilidad y vitalidad básica.",
  q_alive:"¿Árbol vivo?", q_roots:"¿Presencia de raíces internas?",
  roots_help:"Raíces nacidas por encima del suelo en microsuelos de la copa o cavidades. Pueden dar origen a una <b>colonia</b> de individuos.",
  sec_img1:"Imagen nº 1 · Estadio", sec_img1_sub:"Cómo se ha construido el árbol (diagnóstico ontogénico): tronco, horquillas y ramas de origen.",
  q_contour:"Contorno de la copa", q_fourches:"Nº de horquillas maestras sucesivas",
  fourches_help:"Cuente las horquillas <b>endógenas</b> sucesivas a lo largo de varias ramas maestras (no las accidentales).",
  q_vert:"Ramas somitales (de la cima): ¿verticales y rectilíneas?",
  vert_help:"Verticales y rectas → dinámica de crecimiento en altura (adulto). Arqueadas → maduro o senescente.",
  q_arcures:"Arcures (sistemas de ejes arqueados hacia abajo)",
  stage_prompt:"Complete los campos para inferir el estadio.",
  stage_inferred:"Estadio inferido:", stage_adjust:"Puede ajustar las observaciones si no coincide con su lectura de campo.",
  filtro_inicial:"Filtro inicial",
  sec_img2:"Imagen nº 2 · Estado", sec_img2_sub:"Cómo reacciona el árbol (diagnóstico fisiológico): desviaciones, ramificación y reiteraciones (suplentes).",
  q_desv:"Desviación / mortalidad anormal de la arquitectura",
  desv_help:"En la <b>mitad superior de la copa de origen, fuera de competencia</b>. Excluya la mortalidad por sombreado o por vejez natural.",
  q_ramif:"Ramificación de las ramas de la cima",
  method_title:"El método ARCHI", dma_title:"Dendromarcadores (DMA)",
  dma_sub:"Las firmas arquitectónicas de la guía ARCHI. Toque cada una para ver descripción y valor diagnóstico.",
  saved_title:"Diagnósticos guardados",
  key_ov_title:"Clave dicotómica ARCHI", key_step:"Paso", key_close:"Cerrar", key_back:"Atrás",
  key_card_official:"Clave dicotómica oficial reconstruida de Drénou (2023).",
  key_card_cond:"Clave de conífera (adaptación condensada de la clave oficial; las matizaciones por tipo de brotes anuales están en la guía).",
  key_start:"Iniciar clave guiada",
  na_txt:"ARCHI no es aplicable a esta especie.",
  analog_nokey:"Sin clave ARCHI para esta especie.", analog_route:"Especie-tipo / vía recomendada:",
  models_title:"Modelos arquitecturales", models_sub:"Los principales modelos de Hallé, Oldeman & Tomlinson presentes en el arbolado templado y ornamental. Esquemas originales (no reproducen ilustraciones del autor).",
  guide_title:"Cómo usar la app", guide_sub:"Guía paso a paso para una evaluación de campo completa.", gloss_title:"Glosario ARCHI", gloss_tab:"Glosario", models_tab:"Modelos", gloss_sub:"Términos clave del método y de la arquitectura de los árboles.", no_match:"Sin coincidencias.", safety_note:"Seguridad: ARCHI valora la vitalidad y la reversibilidad del decaimiento, no la estabilidad mecánica ni las causas. Para árboles con diana (personas o bienes), combine siempre con un análisis de riesgos y una evaluación biomecánica. Resultado sujeto a la lectura del observador; se recomienda formación ARCHI (CNPF-IDF).",
  nonkey_action:"Vía oficial: complete las imágenes nº 1 y nº 2 abajo y pulse «Calcular por esquematización».", go_schema:"Ir a la esquematización", form_conduc:"Forma de conducción", form_help:"La guía ARCHI solo se aplica a sujetos <b>dominantes o codominantes</b> y con buena visibilidad de la copa.",
})
Object.assign(T.en,{
  tab_guide:"Guide",
  sec_ident:"Identification", sec_ident_sub:"Tree and site data that will head the report.",
  lbl_species:"Species", lbl_perim:"Girth (cm)", lbl_altura:"Approx. height (m)",
  lbl_etiqueta:"Tree no. / tag", lbl_local:"Location", lbl_evaluador:"Assessor",
  lbl_fecha:"Date", lbl_foto:"Crown photograph", foto_opt:"(optional)", lbl_obs:"Field notes",
  ph_perim:"e.g. 180", ph_altura:"e.g. 14", ph_etiqueta:"e.g. AL-042", ph_local:"Street, park, plot…",
  ph_evaluador:"Name", ph_obs:"Visible symptoms, context, recent disturbances…", ph_dma:"Search marker…",
  sec_filter:"Initial filter", sec_filter_sub:"Applicability conditions and basic vitality.",
  q_alive:"Is the tree alive?", q_roots:"Internal roots present?",
  roots_help:"Roots born above ground in crown micro-soils or cavities. They may give rise to a <b>colony</b> of individuals.",
  sec_img1:"Image no. 1 · Stage", sec_img1_sub:"How the tree was built (ontogenic diagnosis): trunk, forks and original branches.",
  q_contour:"Crown outline", q_fourches:"No. of successive main forks",
  fourches_help:"Count the successive <b>endogenous</b> forks along several main branches (not accidental ones).",
  q_vert:"Summit branches: vertical and straight?",
  vert_help:"Vertical and straight → height-growth dynamic (adult). Arched → mature or senescent.",
  q_arcures:"Arcures (systems of downward-arching axes)",
  stage_prompt:"Complete the fields to infer the stage.",
  stage_inferred:"Inferred stage:", stage_adjust:"You can adjust the observations if it doesn't match your field reading.",
  filtro_inicial:"Initial filter",
  sec_img2:"Image no. 2 · State", sec_img2_sub:"How the tree reacts (physiological diagnosis): deviations, branching and reiterations (suppléants).",
  q_desv:"Deviation / abnormal mortality of the architecture",
  desv_help:"In the <b>upper half of the original crown, out of competition</b>. Exclude mortality from shading or natural ageing.",
  q_ramif:"Branching of the summit branches",
  method_title:"The ARCHI method", dma_title:"Dendromarkers (DMA)",
  dma_sub:"The architectural signatures of the ARCHI guide. Tap each one for description and diagnostic value.",
  saved_title:"Saved assessments",
  key_ov_title:"ARCHI dichotomous key", key_step:"Step", key_close:"Close", key_back:"Back",
  key_card_official:"Official dichotomous key reconstructed from Drénou (2023).",
  key_card_cond:"Conifer key (condensed adaptation of the official key; the refinements by annual-shoot type are in the guide).",
  key_start:"Start guided key",
  na_txt:"ARCHI is not applicable to this species.",
  analog_nokey:"No ARCHI key for this species.", analog_route:"Model species / recommended route:",
  models_title:"Architectural models", models_sub:"The main models of Hallé, Oldeman & Tomlinson found in temperate and ornamental trees. Original schematics (they do not reproduce the author's illustrations).",
  guide_title:"How to use the app", guide_sub:"Step-by-step guide for a complete field assessment.", gloss_title:"ARCHI glossary", gloss_tab:"Glossary", models_tab:"Models", gloss_sub:"Key terms of the method and of tree architecture.", no_match:"No matches.", safety_note:"Safety: ARCHI assesses vitality and the reversibility of decline, not mechanical stability or causes. For trees with a target (people or property), always combine with a risk assessment and a biomechanical evaluation. Result subject to the observer\u0027s reading; ARCHI training (CNPF-IDF) is recommended.",
  nonkey_action:"Official route: complete images no. 1 and no. 2 below and tap \u00abCompute by schematisation\u00bb.", go_schema:"Go to schematisation", form_conduc:"Training form", form_help:"The ARCHI guide only applies to <b>dominant or co-dominant</b> trees with a well-visible crown.",
})
Object.assign(T.fr,{
  tab_guide:"Guide",
  sec_ident:"Identification", sec_ident_sub:"Données de l'arbre et du site qui figureront en tête du rapport.",
  lbl_species:"Espèce", lbl_perim:"Circonférence (cm)", lbl_altura:"Hauteur approx. (m)",
  lbl_etiqueta:"N° / étiquette de l'arbre", lbl_local:"Localisation", lbl_evaluador:"Évaluateur",
  lbl_fecha:"Date", lbl_foto:"Photographie du houppier", foto_opt:"(facultatif)", lbl_obs:"Observations de terrain",
  ph_perim:"p. ex. 180", ph_altura:"p. ex. 14", ph_etiqueta:"p. ex. AL-042", ph_local:"Rue, parc, parcelle…",
  ph_evaluador:"Nom", ph_obs:"Symptômes visibles, contexte, perturbations récentes…", ph_dma:"Rechercher un marqueur…",
  sec_filter:"Filtre initial", sec_filter_sub:"Conditions d'applicabilité et vitalité de base.",
  q_alive:"Arbre vivant ?", q_roots:"Présence de racines internes ?",
  roots_help:"Racines nées au-dessus du sol dans des micro-sols du houppier ou des cavités. Elles peuvent donner une <b>colonie</b> d'individus.",
  sec_img1:"Image n° 1 · Stade", sec_img1_sub:"Comment l'arbre s'est construit (diagnostic ontogénique) : tronc, fourches et branches d'origine.",
  q_contour:"Contour du houppier", q_fourches:"Nombre de fourches maîtresses successives",
  fourches_help:"Comptez les fourches <b>endogènes</b> successives le long de plusieurs branches maîtresses (pas les accidentelles).",
  q_vert:"Branches sommitales : verticales et rectilignes ?",
  vert_help:"Verticales et droites → dynamique de croissance en hauteur (adulte). Arquées → mûr ou sénescent.",
  q_arcures:"Arcures (systèmes d'axes arqués vers le bas)",
  stage_prompt:"Complétez les champs pour déduire le stade.",
  stage_inferred:"Stade déduit :", stage_adjust:"Vous pouvez ajuster les observations si cela ne correspond pas à votre lecture de terrain.",
  filtro_inicial:"Filtre initial",
  sec_img2:"Image n° 2 · État", sec_img2_sub:"Comment l'arbre réagit (diagnostic physiologique) : écarts, ramification et réitérations (suppléants).",
  q_desv:"Écart / mortalité anormale de l'architecture",
  desv_help:"Dans la <b>moitié supérieure du houppier d'origine, hors concurrence</b>. Excluez la mortalité d'ombrage ou de vieillissement naturel.",
  q_ramif:"Ramification des branches sommitales",
  method_title:"La méthode ARCHI", dma_title:"Dendromarqueurs (DMA)",
  dma_sub:"Les signatures architecturales du guide ARCHI. Touchez chacune pour la description et la valeur diagnostique.",
  saved_title:"Évaluations enregistrées",
  key_ov_title:"Clé dichotomique ARCHI", key_step:"Étape", key_close:"Fermer", key_back:"Retour",
  key_card_official:"Clé dichotomique officielle reconstruite d'après Drénou (2023).",
  key_card_cond:"Clé de conifère (adaptation condensée de la clé officielle ; les nuances par type de pousses annuelles sont dans le guide).",
  key_start:"Démarrer la clé guidée",
  na_txt:"ARCHI n'est pas applicable à cette espèce.",
  analog_nokey:"Pas de clé ARCHI pour cette espèce.", analog_route:"Espèce-type / voie conseillée :",
  models_title:"Modèles architecturaux", models_sub:"Les principaux modèles de Hallé, Oldeman & Tomlinson présents chez les arbres tempérés et ornementaux. Schémas originaux (ne reproduisent pas les illustrations de l'auteur).",
  guide_title:"Comment utiliser l'app", guide_sub:"Guide pas à pas pour une évaluation de terrain complète.", gloss_title:"Glossaire ARCHI", gloss_tab:"Glossaire", models_tab:"Modèles", gloss_sub:"Termes clés de la méthode et de l'architecture des arbres.", no_match:"Aucun résultat.", safety_note:"Sécurité : ARCHI évalue la vitalité et la réversibilité du dépérissement, pas la stabilité mécanique ni les causes. Pour les arbres à enjeu (personnes ou biens), associez toujours une analyse de risques et une évaluation biomécanique. Résultat sujet à la lecture de l\u0027observateur ; la formation ARCHI (CNPF-IDF) est recommandée.",
  nonkey_action:"Voie officielle : complétez les images n° 1 et n° 2 ci-dessous et appuyez sur \u00abCalculer par schématisation\u00bb.", go_schema:"Aller à la schématisation", form_conduc:"Forme de conduite", form_help:"Le guide ARCHI ne s\u0027applique qu\u0027aux arbres <b>dominants ou co-dominants</b> au houppier bien visible.",
})
Object.assign(T.de,{
  tab_guide:"Anleitung",
  sec_ident:"Identifikation", sec_ident_sub:"Baum- und Standortdaten, die den Bericht anführen.",
  lbl_species:"Art", lbl_perim:"Umfang (cm)", lbl_altura:"Höhe ca. (m)",
  lbl_etiqueta:"Baum-Nr. / Etikett", lbl_local:"Standort", lbl_evaluador:"Bearbeiter",
  lbl_fecha:"Datum", lbl_foto:"Kronenfoto", foto_opt:"(optional)", lbl_obs:"Feldnotizen",
  ph_perim:"z. B. 180", ph_altura:"z. B. 14", ph_etiqueta:"z. B. AL-042", ph_local:"Straße, Park, Parzelle…",
  ph_evaluador:"Name", ph_obs:"Sichtbare Symptome, Kontext, jüngste Störungen…", ph_dma:"Marker suchen…",
  sec_filter:"Erstfilter", sec_filter_sub:"Anwendbarkeitsbedingungen und Grundvitalität.",
  q_alive:"Baum lebend?", q_roots:"Innere Wurzeln vorhanden?",
  roots_help:"Wurzeln, die oberhalb des Bodens in Kronen-Mikroböden oder Höhlungen entstehen. Sie können eine <b>Kolonie</b> von Individuen bilden.",
  sec_img1:"Bild Nr. 1 · Stadium", sec_img1_sub:"Wie der Baum aufgebaut wurde (ontogenetische Diagnose): Stamm, Gabelungen und Ursprungsäste.",
  q_contour:"Kronenumriss", q_fourches:"Anzahl aufeinanderfolgender Hauptgabelungen",
  fourches_help:"Zählen Sie die aufeinanderfolgenden <b>endogenen</b> Gabelungen entlang mehrerer Starkäste (nicht die zufälligen).",
  q_vert:"Gipfeläste: senkrecht und gerade?",
  vert_help:"Senkrecht und gerade → Höhenwachstum (adult). Gebogen → reif oder seneszent.",
  q_arcures:"Arcures (nach unten gebogene Achsensysteme)",
  stage_prompt:"Felder ausfüllen, um das Stadium abzuleiten.",
  stage_inferred:"Abgeleitetes Stadium:", stage_adjust:"Sie können die Beobachtungen anpassen, wenn es nicht Ihrer Feldansprache entspricht.",
  filtro_inicial:"Erstfilter",
  sec_img2:"Bild Nr. 2 · Zustand", sec_img2_sub:"Wie der Baum reagiert (physiologische Diagnose): Abweichungen, Verzweigung und Reiterationen (Suppléants).",
  q_desv:"Abweichung / abnorme Mortalität der Architektur",
  desv_help:"In der <b>oberen Hälfte der Ursprungskrone, außer Konkurrenz</b>. Mortalität durch Beschattung oder natürliche Alterung ausschließen.",
  q_ramif:"Verzweigung der Gipfeläste",
  method_title:"Die ARCHI-Methode", dma_title:"Dendromarker (DMA)",
  dma_sub:"Die architektonischen Signaturen des ARCHI-Leitfadens. Tippen Sie jede an für Beschreibung und diagnostischen Wert.",
  saved_title:"Gespeicherte Bewertungen",
  key_ov_title:"Dichotomer ARCHI-Schlüssel", key_step:"Schritt", key_close:"Schließen", key_back:"Zurück",
  key_card_official:"Offizieller dichotomer Schlüssel, rekonstruiert nach Drénou (2023).",
  key_card_cond:"Nadelbaum-Schlüssel (verdichtete Anpassung des offiziellen Schlüssels; die Feinheiten nach Jahrestrieb-Typ stehen im Leitfaden).",
  key_start:"Geführten Schlüssel starten",
  na_txt:"ARCHI ist auf diese Art nicht anwendbar.",
  analog_nokey:"Kein ARCHI-Schlüssel für diese Art.", analog_route:"Typart / empfohlener Weg:",
  models_title:"Architekturmodelle", models_sub:"Die wichtigsten Modelle von Hallé, Oldeman & Tomlinson bei Bäumen der gemäßigten Zone und Ziergehölzen. Originalschemata (geben keine Illustrationen des Autors wieder).",
  guide_title:"App-Anleitung", guide_sub:"Schritt-für-Schritt-Anleitung für eine vollständige Feldbewertung.", gloss_title:"ARCHI-Glossar", gloss_tab:"Glossar", models_tab:"Modelle", gloss_sub:"Schlüsselbegriffe der Methode und der Baumarchitektur.", no_match:"Keine Treffer.", safety_note:"Sicherheit: ARCHI bewertet Vitalität und Umkehrbarkeit des Verfalls, nicht die mechanische Standsicherheit oder die Ursachen. Bei Bäumen mit Schadenspotenzial (Personen oder Sachwerte) stets mit einer Risikoanalyse und einer biomechanischen Bewertung kombinieren. Ergebnis abhängig von der Ansprache des Beobachters; ARCHI-Schulung (CNPF-IDF) empfohlen.",
  nonkey_action:"Offizieller Weg: Bild Nr. 1 und Nr. 2 unten ausfüllen und \u00abPer Schematisierung berechnen\u00bb tippen.", go_schema:"Zur Schematisierung", form_conduc:"Erziehungsform", form_help:"Der ARCHI-Leitfaden gilt nur für <b>herrschende oder mitherrschende</b> Bäume mit gut sichtbarer Krone.",
})

/* ---- v16: claves de interfaz nuevas (modo oscuro, datos, recursos) ---- */
Object.assign(T.es,{
  badge_method:"Método ARCHI · Drénou", badge_offline:"100% offline", badge_langs:"4 idiomas",
  set_dark:"Modo oscuro", set_open_data:"Abrir centro de datos", hist_data:"Exportar / informes",
  hub_g_data:"Datos", hub_g_method:"Conocer el método", hub_g_about:"Información", hub_history:"Árboles guardados y seguimiento",
  data_title:"Centro de datos", data_sub:"Copia, importar, exportar e informes",
  data_intro:"Tus datos viven solo en este dispositivo. Haz copias, impórtalas en otro móvil y genera informes y archivos para SIG.",
  data_stat_trees:"árboles", data_stat_tags:"etiquetas", data_stat_photos:"fotos",
  data_foot:"Los informes y los resúmenes respetan los filtros activos del Historial (búsqueda, estado y fechas).",
  dg_backup:"Copia de seguridad", dg_exports:"Exportar datos", dg_reports:"Informes",
  dc_share:"Enviar por WhatsApp, correo o nube (recomendado)", dc_export:"Descarga un archivo con todo tu historial",
  dc_import:"Restaura o combina datos desde un archivo JSON", dc_csv:"Tabla para Excel / hoja de cálculo",
  dc_geojson:"Puntos para QGIS y otros SIG", dc_kml:"Puntos para Google Earth",
  dc_invpdf:"Recuento por estado y estadio, con gráfico", dc_invcsv:"Recuentos para hoja de cálculo",
  dc_batch:"Una ficha por árbol del filtro aplicado",
  imp_title:"Importar copia", imp_cancel:"Cancelar", imp_confirm:"Importar y combinar",
  imp_preview:"El archivo contiene <b>{file}</b> diagnósticos: <b>{new}</b> nuevas y <b>{dup}</b> ya presentes. Ahora tienes <b>{cur}</b>. Al combinar no se pierde nada.",
  res_title:"Recursos oficiales", res_sub:"Guía, libro y enlaces del autor",
  res_intro:"Documentos y enlaces del autor de la metodología y del CNPF. Esta app es una herramienta no oficial que aplica el método.",
  res_note_html:"<b>Sobre novedades:</b> la metodología no ha cambiado desde la guía oficial de Drénou (2023), que sigue siendo la referencia. Lo más reciente es material de difusión (ficha FOREST4EU, 2024). Solo existen 8 claves oficiales; esta app no reproduce ilustraciones con derechos del autor.",
});
Object.assign(T.en,{
  badge_method:"ARCHI method · Drénou", badge_offline:"100% offline", badge_langs:"4 languages",
  set_dark:"Dark mode", set_open_data:"Open data center", hist_data:"Export / reports",
  hub_g_data:"Data", hub_g_method:"Learn the method", hub_g_about:"Information", hub_history:"Saved trees and follow-up",
  data_title:"Data center", data_sub:"Backup, import, export and reports",
  data_intro:"Your data lives only on this device. Make backups, import them on another phone and generate reports and GIS files.",
  data_stat_trees:"trees", data_stat_tags:"tags", data_stat_photos:"photos",
  data_foot:"Reports and summaries respect the active History filters (search, state and dates).",
  dg_backup:"Backup", dg_exports:"Export data", dg_reports:"Reports",
  dc_share:"Send via WhatsApp, email or cloud (recommended)", dc_export:"Download a file with your whole history",
  dc_import:"Restore or merge data from a JSON file", dc_csv:"Table for Excel / spreadsheet",
  dc_geojson:"Points for QGIS and other GIS", dc_kml:"Points for Google Earth",
  dc_invpdf:"Count by state and stage, with chart", dc_invcsv:"Counts for a spreadsheet",
  dc_batch:"One sheet per tree in the applied filter",
  imp_title:"Import backup", imp_cancel:"Cancel", imp_confirm:"Import and merge",
  imp_preview:"The file contains <b>{file}</b> assessments: <b>{new}</b> new and <b>{dup}</b> already present. You now have <b>{cur}</b>. Merging loses nothing.",
  res_title:"Official resources", res_sub:"Guide, book and author's links",
  res_intro:"Documents and links from the method's author and the CNPF. This app is an unofficial tool that applies the method.",
  res_note_html:"<b>On updates:</b> the methodology has not changed since Drénou's official guide (2023), which remains the reference. The most recent material is outreach (FOREST4EU factsheet, 2024). Only 8 official keys exist; this app does not reproduce the author's copyrighted illustrations.",
});
Object.assign(T.fr,{
  badge_method:"Méthode ARCHI · Drénou", badge_offline:"100% hors ligne", badge_langs:"4 langues",
  set_dark:"Mode sombre", set_open_data:"Ouvrir le centre de données", hist_data:"Exporter / rapports",
  hub_g_data:"Données", hub_g_method:"Découvrir la méthode", hub_g_about:"Informations", hub_history:"Arbres enregistrés et suivi",
  data_title:"Centre de données", data_sub:"Sauvegarde, import, export et rapports",
  data_intro:"Vos données restent uniquement sur cet appareil. Faites des sauvegardes, importez-les sur un autre téléphone et générez rapports et fichiers SIG.",
  data_stat_trees:"arbres", data_stat_tags:"étiquettes", data_stat_photos:"photos",
  data_foot:"Les rapports et résumés respectent les filtres actifs de l'Historique (recherche, état et dates).",
  dg_backup:"Sauvegarde", dg_exports:"Exporter les données", dg_reports:"Rapports",
  dc_share:"Envoyer par WhatsApp, e-mail ou cloud (recommandé)", dc_export:"Téléchargez un fichier avec tout votre historique",
  dc_import:"Restaurer ou fusionner depuis un fichier JSON", dc_csv:"Tableau pour Excel / tableur",
  dc_geojson:"Points pour QGIS et autres SIG", dc_kml:"Points pour Google Earth",
  dc_invpdf:"Comptage par état et stade, avec graphique", dc_invcsv:"Comptages pour tableur",
  dc_batch:"Une fiche par arbre du filtre appliqué",
  imp_title:"Importer une sauvegarde", imp_cancel:"Annuler", imp_confirm:"Importer et fusionner",
  imp_preview:"Le fichier contient <b>{file}</b> évaluations : <b>{new}</b> nouvelles et <b>{dup}</b> déjà présentes. Vous avez maintenant <b>{cur}</b>. La fusion ne perd rien.",
  res_title:"Ressources officielles", res_sub:"Guide, livre et liens de l'auteur",
  res_intro:"Documents et liens de l'auteur de la méthode et du CNPF. Cette app est un outil non officiel qui applique la méthode.",
  res_note_html:"<b>Nouveautés :</b> la méthode n'a pas changé depuis le guide officiel de Drénou (2023), qui reste la référence. Le plus récent est de la diffusion (fiche FOREST4EU, 2024). Il n'existe que 8 clés officielles ; cette app ne reproduit pas les illustrations protégées de l'auteur.",
});
Object.assign(T.de,{
  badge_method:"ARCHI-Methode · Drénou", badge_offline:"100% offline", badge_langs:"4 Sprachen",
  set_dark:"Dunkelmodus", set_open_data:"Datenzentrum öffnen", hist_data:"Export / Berichte",
  hub_g_data:"Daten", hub_g_method:"Methode kennenlernen", hub_g_about:"Informationen", hub_history:"Gespeicherte Bäume und Verlauf",
  data_title:"Datenzentrum", data_sub:"Sicherung, Import, Export und Berichte",
  data_intro:"Ihre Daten bleiben nur auf diesem Gerät. Erstellen Sie Sicherungen, importieren Sie sie auf einem anderen Handy und erzeugen Sie Berichte und GIS-Dateien.",
  data_stat_trees:"Bäume", data_stat_tags:"Etiketten", data_stat_photos:"Fotos",
  data_foot:"Berichte und Zusammenfassungen berücksichtigen die aktiven Verlauf-Filter (Suche, Zustand und Daten).",
  dg_backup:"Sicherung", dg_exports:"Daten exportieren", dg_reports:"Berichte",
  dc_share:"Per WhatsApp, E-Mail oder Cloud senden (empfohlen)", dc_export:"Datei mit Ihrem gesamten Verlauf herunterladen",
  dc_import:"Daten aus einer JSON-Datei wiederherstellen oder zusammenführen", dc_csv:"Tabelle für Excel / Tabellenkalkulation",
  dc_geojson:"Punkte für QGIS und andere GIS", dc_kml:"Punkte für Google Earth",
  dc_invpdf:"Zählung nach Zustand und Stadium, mit Diagramm", dc_invcsv:"Zählungen für Tabellenkalkulation",
  dc_batch:"Ein Blatt pro Baum im angewendeten Filter",
  imp_title:"Sicherung importieren", imp_cancel:"Abbrechen", imp_confirm:"Importieren und zusammenführen",
  imp_preview:"Die Datei enthält <b>{file}</b> Bewertungen: <b>{new}</b> neue und <b>{dup}</b> bereits vorhanden. Sie haben jetzt <b>{cur}</b>. Beim Zusammenführen geht nichts verloren.",
  res_title:"Offizielle Ressourcen", res_sub:"Leitfaden, Buch und Links des Autors",
  res_intro:"Dokumente und Links des Methodenautors und des CNPF. Diese App ist ein inoffizielles Werkzeug, das die Methode anwendet.",
  res_note_html:"<b>Zu Neuigkeiten:</b> Die Methode hat sich seit Drénous offiziellem Leitfaden (2023) nicht geändert, der die Referenz bleibt. Das Neueste ist Öffentlichkeitsarbeit (FOREST4EU-Infoblatt, 2024). Es gibt nur 8 offizielle Schlüssel; diese App gibt keine urheberrechtlich geschützten Illustrationen des Autors wieder.",
});

/* ---- v17: Inicio, detalle, confirmaciones + renombrado a «Diagnóstico» ---- */
Object.assign(T.es,{
  new_eval:"Nuevo diagnóstico", saved_title:"Diagnósticos guardados", t_saved:"Diagnóstico guardado", reopened:"Diagnóstico reabierto",
  hist_empty:"No hay diagnósticos guardados en este dispositivo.", batch_none:"No hay diagnósticos que exportar.",
  imp_preview:"El archivo contiene <b>{file}</b> diagnósticos: <b>{new}</b> nuevos y <b>{dup}</b> ya presentes. Ahora tienes <b>{cur}</b>. Al combinar no se pierde nada.",
  home:"Inicio",
  ini_new:"Nuevo diagnóstico", ini_new_sub:"Evaluar un árbol con el método ARCHI", ini_recent:"Diagnósticos recientes",
  ini_see_all:"Ver todos", ini_shortcuts:"Accesos", ini_greeting:"Hola,", ini_welcome:"Bienvenido/a",
  ini_none:"Aún no hay diagnósticos. Empieza uno nuevo.", ini_foot:"App no oficial · metodología ARCHI © C. Drénou / CNPF-IDF",
  det_title:"Diagnóstico", det_readonly:"Ficha guardada", det_edit:"Editar", det_delete:"Eliminar",
  det_species:"Especie", det_tag:"Etiqueta", det_loc:"Localización", det_date:"Fecha",
  confirm_edit:"¿Reabrir este diagnóstico para editarlo?", confirm_del:"¿Eliminar este diagnóstico? Esta acción no se puede deshacer.",
  confirm_reopen_dirty:"Tienes un diagnóstico en curso sin guardar. Si continúas, se perderá. ¿Seguir?",
  confirm_new:"¿Iniciar un nuevo diagnóstico? Se borrarán las respuestas actuales.",
  exit_title:"Diagnóstico sin guardar", exit_msg:"Tienes un diagnóstico sin guardar. ¿Qué quieres hacer?",
  exit_msg_nodiag:"Tienes datos sin guardar que se perderán. ¿Qué quieres hacer?",
  exit_save:"Guardar y volver al inicio", exit_discard:"Salir sin guardar", exit_cancel:"Cancelar",
});
Object.assign(T.en,{
  new_eval:"New diagnosis", saved_title:"Saved diagnoses", t_saved:"Diagnosis saved", reopened:"Diagnosis reopened",
  hist_empty:"No diagnoses saved on this device.", batch_none:"No diagnoses to export.",
  imp_preview:"The file contains <b>{file}</b> diagnoses: <b>{new}</b> new and <b>{dup}</b> already present. You now have <b>{cur}</b>. Merging loses nothing.",
  home:"Home",
  ini_new:"New diagnosis", ini_new_sub:"Assess a tree with the ARCHI method", ini_recent:"Recent diagnoses",
  ini_see_all:"See all", ini_shortcuts:"Shortcuts", ini_greeting:"Hello,", ini_welcome:"Welcome",
  ini_none:"No diagnoses yet. Start a new one.", ini_foot:"Unofficial app · ARCHI method © C. Drénou / CNPF-IDF",
  det_title:"Diagnosis", det_readonly:"Saved record", det_edit:"Edit", det_delete:"Delete",
  det_species:"Species", det_tag:"Tag", det_loc:"Location", det_date:"Date",
  confirm_edit:"Reopen this diagnosis to edit it?", confirm_del:"Delete this diagnosis? This cannot be undone.",
  confirm_reopen_dirty:"You have an unsaved diagnosis in progress. Continuing will discard it. Proceed?",
  confirm_new:"Start a new diagnosis? The current answers will be cleared.",
  exit_title:"Unsaved diagnosis", exit_msg:"You have an unsaved diagnosis. What would you like to do?",
  exit_msg_nodiag:"You have unsaved data that will be lost. What would you like to do?",
  exit_save:"Save and go home", exit_discard:"Leave without saving", exit_cancel:"Cancel",
});
Object.assign(T.fr,{
  new_eval:"Nouveau diagnostic", saved_title:"Diagnostics enregistrés", t_saved:"Diagnostic enregistré", reopened:"Diagnostic rouvert",
  hist_empty:"Aucun diagnostic enregistré sur cet appareil.", batch_none:"Aucun diagnostic à exporter.",
  imp_preview:"Le fichier contient <b>{file}</b> diagnostics : <b>{new}</b> nouveaux et <b>{dup}</b> déjà présents. Vous avez maintenant <b>{cur}</b>. La fusion ne perd rien.",
  home:"Accueil",
  ini_new:"Nouveau diagnostic", ini_new_sub:"Évaluer un arbre avec la méthode ARCHI", ini_recent:"Diagnostics récents",
  ini_see_all:"Voir tout", ini_shortcuts:"Accès", ini_greeting:"Bonjour,", ini_welcome:"Bienvenue",
  ini_none:"Aucun diagnostic pour l'instant. Commencez-en un.", ini_foot:"App non officielle · méthode ARCHI © C. Drénou / CNPF-IDF",
  det_title:"Diagnostic", det_readonly:"Fiche enregistrée", det_edit:"Modifier", det_delete:"Supprimer",
  det_species:"Espèce", det_tag:"Étiquette", det_loc:"Localisation", det_date:"Date",
  confirm_edit:"Rouvrir ce diagnostic pour le modifier ?", confirm_del:"Supprimer ce diagnostic ? Action irréversible.",
  confirm_reopen_dirty:"Un diagnostic en cours n'est pas enregistré. Continuer le supprimera. Poursuivre ?",
  confirm_new:"Commencer un nouveau diagnostic ? Les réponses actuelles seront effacées.",
  exit_title:"Diagnostic non enregistré", exit_msg:"Vous avez un diagnostic non enregistré. Que voulez-vous faire ?",
  exit_msg_nodiag:"Des données non enregistrées seront perdues. Que voulez-vous faire ?",
  exit_save:"Enregistrer et revenir à l'accueil", exit_discard:"Quitter sans enregistrer", exit_cancel:"Annuler",
});
Object.assign(T.de,{
  new_eval:"Neue Diagnose", saved_title:"Gespeicherte Diagnosen", t_saved:"Diagnose gespeichert", reopened:"Diagnose wieder geöffnet",
  hist_empty:"Keine Diagnosen auf diesem Gerät gespeichert.", batch_none:"Keine Diagnosen zum Exportieren.",
  imp_preview:"Die Datei enthält <b>{file}</b> Diagnosen: <b>{new}</b> neue und <b>{dup}</b> bereits vorhanden. Sie haben jetzt <b>{cur}</b>. Beim Zusammenführen geht nichts verloren.",
  home:"Start",
  ini_new:"Neue Diagnose", ini_new_sub:"Einen Baum mit der ARCHI-Methode bewerten", ini_recent:"Letzte Diagnosen",
  ini_see_all:"Alle ansehen", ini_shortcuts:"Zugänge", ini_greeting:"Hallo,", ini_welcome:"Willkommen",
  ini_none:"Noch keine Diagnosen. Starten Sie eine neue.", ini_foot:"Inoffizielle App · ARCHI-Methode © C. Drénou / CNPF-IDF",
  det_title:"Diagnose", det_readonly:"Gespeicherter Datensatz", det_edit:"Bearbeiten", det_delete:"Löschen",
  det_species:"Art", det_tag:"Etikett", det_loc:"Standort", det_date:"Datum",
  confirm_edit:"Diese Diagnose zum Bearbeiten erneut öffnen?", confirm_del:"Diese Diagnose löschen? Kann nicht rückgängig gemacht werden.",
  confirm_reopen_dirty:"Es gibt eine nicht gespeicherte Diagnose. Fortfahren verwirft sie. Weiter?",
  confirm_new:"Neue Diagnose starten? Die aktuellen Antworten werden gelöscht.",
  exit_title:"Nicht gespeicherte Diagnose", exit_msg:"Sie haben eine nicht gespeicherte Diagnose. Was möchten Sie tun?",
  exit_msg_nodiag:"Nicht gespeicherte Daten gehen verloren. Was möchten Sie tun?",
  exit_save:"Speichern und zum Start", exit_discard:"Ohne Speichern verlassen", exit_cancel:"Abbrechen",
});

/* ---- v18: textos del perfil editable ---- */
Object.assign(T.es,{ prof_title:"Tu perfil", prof_edit:"Editar nombre / organización", prof_save:"Guardar", prof_saved:"Perfil guardado", greet_tap:"Toca para añadir tu nombre o empresa",
  prof_help:"Tu nombre o el de tu organización aparecerá en el saludo del inicio y se usará por defecto como evaluador/a en los informes. Se guarda solo en este dispositivo." });
Object.assign(T.en,{ prof_title:"Your profile", prof_edit:"Edit name / organisation", prof_save:"Save", prof_saved:"Profile saved", greet_tap:"Tap to add your name or organisation",
  prof_help:"Your name or your organisation's will appear in the home greeting and be used by default as the assessor in reports. Stored only on this device." });
Object.assign(T.fr,{ prof_title:"Votre profil", prof_edit:"Modifier le nom / l'organisation", prof_save:"Enregistrer", prof_saved:"Profil enregistré", greet_tap:"Touchez pour ajouter votre nom ou organisation",
  prof_help:"Votre nom ou celui de votre organisation apparaîtra dans le message d'accueil et sera utilisé par défaut comme évaluateur dans les rapports. Conservé uniquement sur cet appareil." });
Object.assign(T.de,{ prof_title:"Ihr Profil", prof_edit:"Name / Organisation bearbeiten", prof_save:"Speichern", prof_saved:"Profil gespeichert", greet_tap:"Tippen, um Ihren Namen oder Ihre Organisation hinzuzufügen",
  prof_help:"Ihr Name oder der Ihrer Organisation erscheint in der Startbegrüßung und wird in Berichten standardmäßig als Bewerter verwendet. Nur auf diesem Gerät gespeichert." });

/* ---- v19 ---- */
Object.assign(T.es,{ inv_total:"diagnósticos", hist_sub:"Agrupados por árbol. Con la misma etiqueta en fechas distintas verás su seguimiento en el tiempo.", set_scope:"Interfaz, claves, glosario y resultados en 4 idiomas. En las claves se muestra además el texto en francés de la guía." });
Object.assign(T.en,{ inv_total:"diagnoses", set_scope:"Interface, keys, glossary and results in 4 languages. The keys also show the French text of the guide." });
Object.assign(T.fr,{ inv_total:"diagnostics", hist_sub:"Regroupés par arbre. Avec la même étiquette à des dates différentes, vous verrez son suivi dans le temps.", set_scope:"Interface, clés, glossaire et résultats en 4 langues. Les clés affichent aussi le texte français du guide." });
Object.assign(T.de,{ inv_total:"Diagnosen", set_scope:"Oberfläche, Schlüssel, Glossar und Ergebnisse in 4 Sprachen. Die Schlüssel zeigen zusätzlich den französischen Text des Leitfadens." });
Object.assign(T.es,{ data_stat_trees:"diagnósticos", res_note_html:"<b>Qué hay de nuevo</b> (web del CNPF, consultada el 28-12-2026): la guía de Drénou (2023) sigue siendo la referencia y ahora se descarga gratis. Las 8 claves están también en PDF sueltos (archivos de marzo de 2025; el cedro, de julio), y el n.º 12 de <i>Forêt &amp; Innovation</i> (2025) dedica su dosier a ARCHI. Las claves de esta app son una reconstrucción a partir de la guía: si algo no coincide, vale el PDF oficial. Los enlaces necesitan conexión." });
Object.assign(T.en,{ data_stat_trees:"diagnoses", res_note_html:"<b>What's new</b> (CNPF website, checked 28 Dec 2026): Drénou's guide (2023) is still the reference and is now a free download. The 8 keys are also available as separate PDFs (files dated March 2025; cedar, July), and issue 12 of <i>Forêt &amp; Innovation</i> (2025) devotes its feature to ARCHI. The keys in this app are a reconstruction from the guide: if anything differs, the official PDF prevails. Links need a connection." });
Object.assign(T.fr,{ data_stat_trees:"diagnostics", res_note_html:"<b>Nouveautés</b> (site du CNPF, consulté le 28/12/2026) : le guide de Drénou (2023) reste la référence et se télécharge désormais gratuitement. Les 8 clés existent aussi en PDF séparés (fichiers de mars 2025 ; le cèdre, de juillet), et le n° 12 de <i>Forêt &amp; Innovation</i> (2025) consacre son dossier à ARCHI. Les clés de cette app sont une reconstruction à partir du guide : en cas d'écart, le PDF officiel fait foi. Les liens nécessitent une connexion." });
Object.assign(T.de,{ data_stat_trees:"Diagnosen", res_note_html:"<b>Neuigkeiten</b> (CNPF-Website, abgerufen am 28.12.2026): Drénous Leitfaden (2023) bleibt die Referenz und ist jetzt kostenlos herunterladbar. Die 8 Schlüssel gibt es auch als einzelne PDFs (Dateien von März 2025; Zeder: Juli), und Heft 12 von <i>Forêt &amp; Innovation</i> (2025) widmet ARCHI sein Dossier. Die Schlüssel dieser App sind eine Rekonstruktion nach dem Leitfaden: Bei Abweichungen gilt das offizielle PDF. Die Links benötigen eine Verbindung." });

/* ---- traducción de los chips (QOPTS) ---- */
const QOPTS_TR = {
  en:{
    forma:["Natural / free","Semi-free",["Architected","cat's-head, topiary"],["Pollarded","étêtée"]],
    vivo:["Yes","No"], racines:["Yes → Colony","No"],
    contorno_feuillu:[["Pyramidal","young"],["Rounded","adult"],["Cauliflower","mature"],["Disrupted","senescent"]],
    contorno_conifere:[["Pyramidal","young"],["Dome","adult"],["Brush plateau","mature"],["Flat plateau","senescent"]],
    fourches:["0","1 – 4","5 – 10","> 10"],
    branchesVert:["Yes, vertical and straight","No, arched"],
    arcures:["Absent","On low branches","Up to the top"],
    desviacion:[["None","architecture consistent"],["Slight","< 25 %"],["Moderate","25 – 75 %"],["Severe","≥ 75 %"]],
    ramif:["Normal","Impoverished in a few","Generally impoverished"],
    suppl:["None or almost","Orthotropic and/or plagiotropic with normal branching","Mostly ageotropic (slender, tufted)"],
    estructura:["Present but not hierarchical","Replacing/restoring the original crown (return to normality)","Forming a structured 2nd crown, descended below the original crown"],
    compartim:["No","Yes (upper part declines, lower normal)"],
  },
  fr:{
    forma:["Naturelle / libre","Semi-libre",["Architecturée","tête de chat, topiaire"],["Étêtée","étêtée"]],
    vivo:["Oui","Non"], racines:["Oui → Colonie","Non"],
    contorno_feuillu:[["Pyramidal","jeune"],["Arrondi","adulte"],["Chou-fleur","mûr"],["Disloqué","sénescent"]],
    contorno_conifere:[["Pyramidal","jeune"],["Dôme","adulte"],["Plateau en brosse","mûr"],["Plateau aplati","sénescent"]],
    fourches:["0","1 – 4","5 – 10","> 10"],
    branchesVert:["Oui, verticales et droites","Non, arquées"],
    arcures:["Absentes","Sur branches basses","Jusqu'à la cime"],
    desviacion:[["Aucun","architecture conforme"],["Léger","< 25 %"],["Modéré","25 – 75 %"],["Sévère","≥ 75 %"]],
    ramif:["Normale","Appauvrie sur quelques-unes","Appauvrie généralisée"],
    suppl:["Aucun ou presque","Orthotropes et/ou plagiotropes à ramification normale","Majorité agéotropes (grêles, en bouquet)"],
    estructura:["Présents mais non hiérarchisés","Remplacent/restaurent le houppier d'origine (retour à la normale)","Forment un 2e houppier structuré, descendu sous le houppier d'origine"],
    compartim:["Non","Oui (partie haute dépérit, basse normale)"],
  },
  de:{
    forma:["Natürlich / frei","Halbfrei",["Architekturiert","Katzenkopf, Formschnitt"],["Gekappt","étêtée"]],
    vivo:["Ja","Nein"], racines:["Ja → Kolonie","Nein"],
    contorno_feuillu:[["Pyramidal","jung"],["Rundlich","adult"],["Blumenkohl","reif"],["Aufgelöst","seneszent"]],
    contorno_conifere:[["Pyramidal","jung"],["Kuppel","adult"],["Bürstenplateau","reif"],["Flaches Plateau","seneszent"]],
    fourches:["0","1 – 4","5 – 10","> 10"],
    branchesVert:["Ja, senkrecht und gerade","Nein, gebogen"],
    arcures:["Fehlen","An unteren Ästen","Bis zum Gipfel"],
    desviacion:[["Keine","Architektur konform"],["Gering","< 25 %"],["Mäßig","25 – 75 %"],["Stark","≥ 75 %"]],
    ramif:["Normal","Vereinzelt verarmt","Allgemein verarmt"],
    suppl:["Keine oder fast keine","Orthotrop und/oder plagiotrop mit normaler Verzweigung","Überwiegend ageotrop (dünn, büschelig)"],
    estructura:["Vorhanden, aber nicht hierarchisiert","Ersetzen/erneuern die Ursprungskrone (Rückkehr zur Normalität)","Bilden eine strukturierte 2. Krone, abgesenkt unter der Ursprungskrone"],
    compartim:["Nein","Ja (oberer Teil verfällt, unterer normal)"],
  },
};
/* devuelve las opciones (l/s) traducidas para un data-q, respetando el orden de QOPTS */
function qoptsFor(qkey){
  const base=QOPTS[qkey]||[];
  if(LANG==='es'||!QOPTS_TR[LANG]||!QOPTS_TR[LANG][qkey]) return base;
  const tr=QOPTS_TR[LANG][qkey];
  return base.map((o,i)=>{
    const x=tr[i];
    if(Array.isArray(x)) return Object.assign({}, o, {l:x[0], s:x[1]});
    return Object.assign({}, o, {l:x, s:(o.s?o.s:undefined)});
  });
}

/* ============================================================
   MODELOS ARQUITECTURALES (esquemas SVG originales)
   Ref.: Hallé, Oldeman & Tomlinson 1978; Barthélémy & Caraglio 2007; Drénou 2019.
   ============================================================ */
/* ============================================================
   MODELOS ARQUITECTURALES (descripción rigurosa, sin diagramas:
   no se reproducen ilustraciones del autor ni se inventan esquemas).
   Ref.: Hallé, Oldeman & Tomlinson 1978; Barthélémy & Caraglio 2007; Drénou 2019.
   ============================================================ */
const MODELS = [
  {id:"rauh", ini:"R",
   name:{es:"Rauh",en:"Rauh",fr:"Rauh",de:"Rauh"},
   tag:{es:"Tronco monopódico rítmico; ramas ortótropas como el tronco",en:"Rhythmic monopodial trunk; orthotropic branches like the trunk",fr:"Tronc monopodial rythmique ; branches orthotropes comme le tronc",de:"Rhythmischer monopodialer Stamm; orthotrope Äste wie der Stamm"},
   char:{es:"Crecimiento monopódico · ramificación rítmica (pisos) · ejes todos ortótropos · ramas equivalentes al tronco (pueden reiterarlo) · floración lateral.",en:"Monopodial growth · rhythmic branching (tiers) · all axes orthotropic · branches equivalent to the trunk (can reiterate it) · lateral flowering.",fr:"Croissance monopodiale · ramification rythmique (étages) · axes tous orthotropes · branches équivalentes au tronc (peuvent le réitérer) · floraison latérale.",de:"Monopodiales Wachstum · rhythmische Verzweigung (Stockwerke) · alle Achsen orthotrop · Äste dem Stamm gleichwertig (können ihn reiterieren) · seitliche Blüte."},
   desc:{es:"Uno de los modelos más frecuentes en zona templada. El tronco crece a ritmo y produce pisos de ramas ortótropas que repiten su organización.",en:"One of the most common temperate models. The trunk grows rhythmically and produces tiers of orthotropic branches that repeat its organisation.",fr:"L'un des modèles les plus fréquents en zone tempérée. Le tronc croît par rythme et produit des étages de branches orthotropes qui répètent son organisation.",de:"Eines der häufigsten Modelle der gemäßigten Zone. Der Stamm wächst rhythmisch und bildet Stockwerke orthotroper Äste, die seine Organisation wiederholen."},
   ex:{es:"Robles (Quercus), fresno, pinos, cedro, encina",en:"Oaks (Quercus), ash, pines, cedar, holm oak",fr:"Chênes (Quercus), frêne, pins, cèdre, chêne vert",de:"Eichen (Quercus), Esche, Kiefern, Zeder, Steineiche"}},
  {id:"attims", ini:"A",
   name:{es:"Attims",en:"Attims",fr:"Attims",de:"Attims"},
   tag:{es:"Como Rauh pero ramificación continua (sin pisos)",en:"Like Rauh but continuous branching (no tiers)",fr:"Comme Rauh mais ramification continue (sans étages)",de:"Wie Rauh, aber kontinuierliche Verzweigung (ohne Stockwerke)"},
   char:{es:"Crecimiento monopódico continuo · ramificación continua · ejes todos ortótropos · ramas equivalentes al tronco.",en:"Continuous monopodial growth · continuous branching · all axes orthotropic · branches equivalent to the trunk.",fr:"Croissance monopodiale continue · ramification continue · axes tous orthotropes · branches équivalentes au tronc.",de:"Kontinuierliches monopodiales Wachstum · kontinuierliche Verzweigung · alle Achsen orthotrop · Äste dem Stamm gleichwertig."},
   desc:{es:"Variante continua de Rauh: misma lógica de ejes ortótropos equivalentes, pero sin la ritmicidad en pisos.",en:"Continuous variant of Rauh: same logic of equivalent orthotropic axes, but without the tiered rhythm.",fr:"Variante continue de Rauh : même logique d'axes orthotropes équivalents, mais sans la rythmicité en étages.",de:"Kontinuierliche Variante von Rauh: gleiche Logik gleichwertiger orthotroper Achsen, aber ohne Stockwerk-Rhythmik."},
   ex:{es:"Acebo, algunos enebros y cipreses",en:"Holly, some junipers and cypresses",fr:"Houx, certains genévriers et cyprès",de:"Stechpalme, einige Wacholder und Zypressen"}},
  {id:"massart", ini:"M",
   name:{es:"Massart",en:"Massart",fr:"Massart",de:"Massart"},
   tag:{es:"Tronco monopódico rítmico; ramas plagiótropas (planas)",en:"Rhythmic monopodial trunk; plagiotropic (flat) branches",fr:"Tronc monopodial rythmique ; branches plagiotropes (planes)",de:"Rhythmischer monopodialer Stamm; plagiotrope (flache) Äste"},
   char:{es:"Crecimiento monopódico rítmico · tronco ortótropo · ramas plagiótropas con simetría bilateral · silueta cónica regular.",en:"Rhythmic monopodial growth · orthotropic trunk · plagiotropic, bilaterally symmetric branches · regular conical outline.",fr:"Croissance monopodiale rythmique · tronc orthotrope · branches plagiotropes à symétrie bilatérale · silhouette conique régulière.",de:"Rhythmisches monopodiales Wachstum · orthotroper Stamm · plagiotrope, bilateralsymmetrische Äste · regelmäßiger kegelförmiger Umriss."},
   desc:{es:"Diferenciación clara entre tronco (ortótropo) y ramas (plagiótropas), en pisos. Típico de coníferas jóvenes.",en:"Clear differentiation between trunk (orthotropic) and branches (plagiotropic), in tiers. Typical of young conifers.",fr:"Différenciation nette entre tronc (orthotrope) et branches (plagiotropes), en étages. Typique des jeunes conifères.",de:"Klare Differenzierung zwischen Stamm (orthotrop) und Ästen (plagiotrop), in Stockwerken. Typisch für junge Nadelbäume."},
   ex:{es:"Abeto (Abies), pinsapo, Araucaria, jóvenes de muchas coníferas",en:"Silver fir (Abies), Spanish fir, Araucaria, young stages of many conifers",fr:"Sapin (Abies), sapin d'Espagne, Araucaria, jeunes de nombreux conifères",de:"Tanne (Abies), Spanische Tanne, Araukarie, Jungstadien vieler Nadelbäume"}},
  {id:"roux", ini:"Ro",
   name:{es:"Roux",en:"Roux",fr:"Roux",de:"Roux"},
   tag:{es:"Tronco monopódico continuo; ramas plagiótropas",en:"Continuous monopodial trunk; plagiotropic branches",fr:"Tronc monopodial continu ; branches plagiotropes",de:"Kontinuierlicher monopodialer Stamm; plagiotrope Äste"},
   char:{es:"Crecimiento monopódico continuo · tronco ortótropo · ramas plagiótropas en espiral o difusas · como Massart pero sin pisos.",en:"Continuous monopodial growth · orthotropic trunk · spiral or diffuse plagiotropic branches · like Massart but without tiers.",fr:"Croissance monopodiale continue · tronc orthotrope · branches plagiotropes en spirale ou diffuses · comme Massart mais sans étages.",de:"Kontinuierliches monopodiales Wachstum · orthotroper Stamm · spiralige oder diffuse plagiotrope Äste · wie Massart, aber ohne Stockwerke."},
   desc:{es:"Tronco de crecimiento continuo con ramas plagiótropas repartidas de forma difusa o en espiral.",en:"Continuously growing trunk with plagiotropic branches diffusely or spirally distributed.",fr:"Tronc à croissance continue avec branches plagiotropes réparties de façon diffuse ou en spirale.",de:"Kontinuierlich wachsender Stamm mit diffus oder spiralig verteilten plagiotropen Ästen."},
   ex:{es:"Cafeto; algunos Prunus y formas juveniles",en:"Coffee; some Prunus and juvenile forms",fr:"Caféier ; certains Prunus et formes juvéniles",de:"Kaffee; einige Prunus und Jugendformen"}},
  {id:"scarrone", ini:"S",
   name:{es:"Scarrone",en:"Scarrone",fr:"Scarrone",de:"Scarrone"},
   tag:{es:"Tronco monopódico; copa simpódica de ejes ortótropos",en:"Monopodial trunk; sympodial crown of orthotropic axes",fr:"Tronc monopodial ; houppier sympodial d'axes orthotropes",de:"Monopodialer Stamm; sympodiale Krone aus orthotropen Achsen"},
   char:{es:"Tronco monopódico rítmico · ortótropo · copa simpódica (horquillas por sustitución) de ejes ortótropos · floración terminal.",en:"Rhythmic monopodial trunk · orthotropic · sympodial crown (substitution forks) of orthotropic axes · terminal flowering.",fr:"Tronc monopodial rythmique · orthotrope · houppier sympodial (fourches par substitution) d'axes orthotropes · floraison terminale.",de:"Rhythmischer monopodialer Stamm · orthotrop · sympodiale Krone (Substitutionsgabelungen) aus orthotropen Achsen · endständige Blüte."},
   desc:{es:"El tronco es monopódico, pero la copa se organiza por horquillas sucesivas (simpodio) de ejes ortótropos.",en:"The trunk is monopodial, but the crown is organised by successive forks (sympodium) of orthotropic axes.",fr:"Le tronc est monopodial, mais le houppier s'organise par fourches successives (sympode) d'axes orthotropes.",de:"Der Stamm ist monopodial, die Krone jedoch durch aufeinanderfolgende Gabelungen (Sympodium) orthotroper Achsen organisiert."},
   ex:{es:"Nogal (Juglans), muchos cítricos",en:"Walnut (Juglans), many citrus",fr:"Noyer (Juglans), nombreux agrumes",de:"Walnuss (Juglans), viele Zitruspflanzen"}},
  {id:"leeuwenberg", ini:"L",
   name:{es:"Leeuwenberg",en:"Leeuwenberg",fr:"Leeuwenberg",de:"Leeuwenberg"},
   tag:{es:"Simpodio: cada eje termina y se releva por varios",en:"Sympodium: each axis ends and is relayed by several",fr:"Sympode : chaque axe se termine et est relayé par plusieurs",de:"Sympodium: jede Achse endet und wird durch mehrere ersetzt"},
   char:{es:"Crecimiento simpódico · módulos ortótropos equivalentes · cada eje termina (a menudo en flor) y se releva por varios ejes hijos · porte en candelabro.",en:"Sympodial growth · equivalent orthotropic modules · each axis ends (often in flower) and is relayed by several daughter axes · candelabra habit.",fr:"Croissance sympodiale · modules orthotropes équivalents · chaque axe se termine (souvent en fleur) et est relayé par plusieurs axes-fils · port en candélabre.",de:"Sympodiales Wachstum · gleichwertige orthotrope Module · jede Achse endet (oft mit Blüte) und wird durch mehrere Tochterachsen ersetzt · kandelaberförmiger Wuchs."},
   desc:{es:"Sucesión de módulos ortótropos equivalentes; tras cada parada, varios relevos de igual rango.",en:"Succession of equivalent orthotropic modules; after each stop, several relays of equal rank.",fr:"Succession de modules orthotropes équivalents ; après chaque arrêt, plusieurs relais de même rang.",de:"Folge gleichwertiger orthotroper Module; nach jedem Stopp mehrere gleichrangige Relais."},
   ex:{es:"Adelfa, muchos arbustos; algunos ornamentales",en:"Oleander, many shrubs; some ornamentals",fr:"Laurier-rose, nombreux arbustes ; certains ornementaux",de:"Oleander, viele Sträucher; einige Ziergehölze"}},
  {id:"champagnat", ini:"C",
   name:{es:"Champagnat",en:"Champagnat",fr:"Champagnat",de:"Champagnat"},
   tag:{es:"Ejes mixtos que se arquean por su propio peso",en:"Mixed axes that arch under their own weight",fr:"Axes mixtes s'arquant sous leur propre poids",de:"Gemischte Achsen, die sich unter ihrem Gewicht biegen"},
   char:{es:"Ejes mixtos (ortótropos que se vuelven plagiótropos) · crecimiento continuo · se curvan por su peso (arcures) · reiteración desde la convexidad del arco.",en:"Mixed axes (orthotropic becoming plagiotropic) · continuous growth · bend under their weight (arcures) · reiteration from the convex side of the arch.",fr:"Axes mixtes (orthotropes devenant plagiotropes) · croissance continue · se courbent sous leur poids (arcures) · réitération depuis le côté convexe de l'arc.",de:"Gemischte Achsen (orthotrop, dann plagiotrop) · kontinuierliches Wachstum · biegen sich unter ihrem Gewicht (Arcures) · Reiteration von der konvexen Bogenseite."},
   desc:{es:"Modelo clave para entender las arcures del método ARCHI: los ejes se arquean y reiteran desde la parte alta del arco.",en:"A key model for understanding ARCHI's arcures: axes arch over and reiterate from the top of the arch.",fr:"Modèle clé pour comprendre les arcures de la méthode ARCHI : les axes s'arquent et se réitèrent depuis le haut de l'arc.",de:"Schlüsselmodell zum Verständnis der Arcures der ARCHI-Methode: Achsen biegen sich und reiterieren vom Bogenscheitel."},
   ex:{es:"Formas lloronas; muchas frondosas muestran arcures de tipo Champagnat al madurar",en:"Weeping forms; many broadleaves show Champagnat-type arcures at maturity",fr:"Formes pleureuses ; de nombreux feuillus montrent des arcures de type Champagnat en vieillissant",de:"Hängeformen; viele Laubbäume zeigen bei der Reife Arcures vom Champagnat-Typ"}},
  {id:"troll", ini:"T",
   name:{es:"Troll",en:"Troll",fr:"Troll",de:"Troll"},
   tag:{es:"Ejes plagiótropos apilados; el tronco se edifica a posteriori",en:"Stacked plagiotropic axes; trunk built a posteriori",fr:"Axes plagiotropes empilés ; tronc édifié a posteriori",de:"Gestapelte plagiotrope Achsen; Stamm nachträglich aufgebaut"},
   char:{es:"Todos los ejes inicialmente plagiótropos · el tronco se edifica por apilamiento y enderezamiento de sus bases · muy frecuente en frondosas templadas.",en:"All axes initially plagiotropic · the trunk is built by stacking and straightening their bases · very common in temperate broadleaves.",fr:"Tous les axes d'abord plagiotropes · le tronc s'édifie par empilement et redressement de leurs bases · très fréquent chez les feuillus tempérés.",de:"Alle Achsen zunächst plagiotrop · der Stamm entsteht durch Stapelung und Aufrichtung ihrer Basen · sehr häufig bei Laubbäumen der gemäßigten Zone."},
   desc:{es:"Importante en arbolado urbano: en ARCHI, la reiteración de estas especies se lee con «suplentes verticales».",en:"Important in urban trees: in ARCHI, reiteration of these species is read with 'suppléants verticaux'.",fr:"Important pour l'arbre urbain : en ARCHI, la réitération de ces espèces se lit avec des « suppléants verticaux ».",de:"Wichtig bei Stadtbäumen: In ARCHI wird die Reiteration dieser Arten mit „suppléants verticaux“ gelesen."},
   ex:{es:"Haya, olmo, tilo, sófora, almez, carpe",en:"Beech, elm, lime, pagoda tree, hackberry, hornbeam",fr:"Hêtre, orme, tilleul, sophora, micocoulier, charme",de:"Buche, Ulme, Linde, Schnurbaum, Zürgelbaum, Hainbuche"}},
  {id:"koriba", ini:"K",
   name:{es:"Koriba",en:"Koriba",fr:"Koriba",de:"Koriba"},
   tag:{es:"Simpodio con un relevo dominante (jerarquía desigual)",en:"Sympodium with one dominant relay (unequal hierarchy)",fr:"Sympode avec un relais dominant (hiérarchie inégale)",de:"Sympodium mit einem dominanten Relais (ungleiche Hierarchie)"},
   char:{es:"Crecimiento simpódico · tras cada parada, uno de los relevos se impone y reconstituye el eje principal · los demás forman ramas.",en:"Sympodial growth · after each stop, one relay dominates and rebuilds the main axis · the others form branches.",fr:"Croissance sympodiale · après chaque arrêt, un relais s'impose et reconstitue l'axe principal · les autres forment des branches.",de:"Sympodiales Wachstum · nach jedem Stopp setzt sich ein Relais durch und bildet die Hauptachse neu · die übrigen bilden Äste."},
   desc:{es:"Como Leeuwenberg pero con jerarquía: un relevo dominante mantiene la ilusión de un tronco.",en:"Like Leeuwenberg but hierarchical: one dominant relay maintains the illusion of a trunk.",fr:"Comme Leeuwenberg mais hiérarchisé : un relais dominant entretient l'illusion d'un tronc.",de:"Wie Leeuwenberg, aber hierarchisch: ein dominantes Relais erhält die Illusion eines Stammes."},
   ex:{es:"Algunas especies ornamentales de ramificación simpódica",en:"Some sympodially branching ornamentals",fr:"Certaines espèces ornementales à ramification sympodiale",de:"Einige sympodial verzweigende Ziergehölze"}},
];
function mLang(o,f){ return (o[f]&&o[f][LANG])||o[f].es; }
function renderModels(){
  const el=document.getElementById('modelsList'); if(!el) return;
  const lblChar={es:'Caracteres',en:'Characters',fr:'Caractères',de:'Merkmale'}[LANG]||'Caracteres';
  const lblEx={es:'Ejemplos',en:'Examples',fr:'Exemples',de:'Beispiele'}[LANG]||'Ejemplos';
  el.innerHTML = MODELS.map(m=>`
    <details class="dma">
      <summary>
        <span class="model-ini">${m.ini}</span>
        <span class="dma-t"><b>${mLang(m,'name')}</b><span>${mLang(m,'tag')}</span></span>
        <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </summary>
      <div class="dma-body">
        <p><b>${lblChar}:</b> ${mLang(m,'char')}</p>
        <p>${mLang(m,'desc')}</p>
        <div class="dma-bon"><b>${lblEx}:</b> ${mLang(m,'ex')}</div>
      </div>
    </details>`).join('');
}

/* ============================================================
   GUÍA DE USO DE LA APP (paso a paso)
   ============================================================ */
const APPHOWTO = [
  {t:{es:"1 · Identifica el árbol",en:"1 · Identify the tree",fr:"1 · Identifiez l'arbre",de:"1 · Baum identifizieren"},
   b:{es:"En «Evaluar», elige la especie. Si tiene clave ARCHI oficial verás la tarjeta para iniciar la clave guiada; si no, se usará la esquematización. Rellena etiqueta, localización (botón GPS), evaluador y fecha, y haz una foto de la copa.",en:"In 'Assess', pick the species. If it has an official ARCHI key you'll see the card to start the guided key; otherwise schematisation is used. Fill in tag, location (GPS button), assessor and date, and take a crown photo.",fr:"Dans « Évaluer », choisissez l'espèce. Si elle a une clé ARCHI officielle, la carte pour démarrer la clé guidée apparaît ; sinon la schématisation est utilisée. Renseignez l'étiquette, la localisation (bouton GPS), l'évaluateur et la date, et photographiez le houppier.",de:"In „Bewerten“ die Art wählen. Bei offiziellem ARCHI-Schlüssel erscheint die Karte zum Start des geführten Schlüssels; sonst wird die Schematisierung genutzt. Etikett, Standort (GPS-Taste), Bearbeiter und Datum eintragen und die Krone fotografieren."}},
  {t:{es:"2 · Colócate bien",en:"2 · Position yourself well",fr:"2 · Placez-vous bien",de:"2 · Richtig positionieren"},
   b:{es:"Solo árboles dominantes o codominantes. Sitúate a una distancia ≈ la altura del árbol y rodéalo. Evita lluvia, niebla o mucho muérdago. Tras una perturbación reciente, espera 2-3 años.",en:"Dominant or co-dominant trees only. Stand at ≈ the tree's height and walk around it. Avoid rain, fog or heavy mistletoe. After a recent disturbance, wait 2-3 years.",fr:"Seulement des arbres dominants ou co-dominants. Placez-vous à ≈ la hauteur de l'arbre et contournez-le. Évitez pluie, brouillard ou fort gui. Après une perturbation récente, attendez 2-3 ans.",de:"Nur herrschende oder mitherrschende Bäume. Im Abstand ≈ Baumhöhe aufstellen und umrunden. Regen, Nebel oder starke Mistel meiden. Nach jüngster Störung 2-3 Jahre warten."}},
  {t:{es:"3 · Filtro inicial",en:"3 · Initial filter",fr:"3 · Filtre initial",de:"3 · Erstfilter"},
   b:{es:"Las claves empiezan preguntando si el árbol está vivo y, en frondosas, si hay raíces internas: en ese caso es una colonia y cada individuo se diagnostica por separado. Las palmeras y otras especies sin arquitectura quedan excluidas automáticamente.",en:"Keys start by asking whether the tree is alive and, for broadleaves, whether there are internal roots: if so it is a colony and each individual is diagnosed separately. Palms and other species without architecture are excluded automatically.",fr:"Les clés commencent par demander si l'arbre est vivant et, chez les feuillus, s'il a des racines internes : c'est alors une colonie et chaque individu se diagnostique à part. Les palmiers et autres espèces sans architecture sont exclus automatiquement.",de:"Die Schlüssel fragen zuerst, ob der Baum lebt, und bei Laubbäumen, ob innere Wurzeln vorhanden sind: dann ist es eine Kolonie und jedes Individuum wird einzeln diagnostiziert. Palmen und andere Arten ohne Architektur werden automatisch ausgeschlossen."}},
  {t:{es:"4 · Imagen nº 1 — Estadio",en:"4 · Image no. 1 — Stage",fr:"4 · Image n° 1 — Stade",de:"4 · Bild Nr. 1 — Stadium"},
   b:{es:"Cómo se construyó el árbol: contorno de la copa, nº de horquillas maestras, ramas verticales o arqueadas y arcures. La app infiere el estadio (joven, adulto, maduro, senescente).",en:"How the tree was built: crown outline, number of main forks, vertical or arched branches and arcures. The app infers the stage (young, adult, mature, senescent).",fr:"Comment l'arbre s'est construit : contour du houppier, nombre de fourches maîtresses, branches verticales ou arquées et arcures. L'app déduit le stade (jeune, adulte, mûr, sénescent).",de:"Wie der Baum aufgebaut wurde: Kronenumriss, Anzahl Hauptgabelungen, senkrechte oder gebogene Äste und Arcures. Die App leitet das Stadium ab (jung, adult, reif, seneszent)."}},
  {t:{es:"5 · Imagen nº 2 — Estado",en:"5 · Image no. 2 — State",fr:"5 · Image n° 2 — État",de:"5 · Bild Nr. 2 — Zustand"},
   b:{es:"Cómo reacciona: desviación/mortalidad anormal (fuera de competencia), ramificación normal o empobrecida, y suplentes (ortótropos, plagiótropos o agéotropos) y su organización.",en:"How it reacts: deviation/abnormal mortality (out of competition), normal or impoverished branching, and suppléants (orthotropic, plagiotropic or ageotropic) and their organisation.",fr:"Comment il réagit : écart/mortalité anormale (hors concurrence), ramification normale ou appauvrie, et suppléants (orthotropes, plagiotropes ou agéotropes) et leur organisation.",de:"Wie er reagiert: Abweichung/abnorme Mortalität (außer Konkurrenz), normale oder verarmte Verzweigung und Suppléants (orthotrop, plagiotrop oder ageotrop) und deren Organisation."}},
  {t:{es:"6 · Clave o esquematización",en:"6 · Key or schematisation",fr:"6 · Clé ou schématisation",de:"6 · Schlüssel oder Schematisierung"},
   b:{es:"Si la especie tiene clave, pulsa «Iniciar clave guiada» y responde una pregunta por pantalla. Si no, pulsa «Calcular por esquematización». En ambos casos obtienes el código ARCHI y el estado.",en:"If the species has a key, tap 'Start guided key' and answer one question per screen. Otherwise tap 'Compute by schematisation'. Either way you get the ARCHI code and state.",fr:"Si l'espèce a une clé, appuyez sur « Démarrer la clé guidée » et répondez à une question par écran. Sinon, « Calculer par schématisation ». Dans les deux cas vous obtenez le code ARCHI et l'état.",de:"Bei vorhandenem Schlüssel „Geführten Schlüssel starten“ tippen und je Bildschirm eine Frage beantworten. Sonst „Per Schematisierung berechnen“. In beiden Fällen erhalten Sie den ARCHI-Code und den Zustand."}},
  {t:{es:"7 · Resultado e informe",en:"7 · Result and report",fr:"7 · Résultat et rapport",de:"7 · Ergebnis und Bericht"},
   b:{es:"En «Resultado» verás el diagnóstico con definición, evolución previsible y orientaciones de gestión. Exporta a PDF o Word, y pulsa «Guardar» para conservarlo en el historial.",en:"In 'Result' you'll see the diagnosis with definition, likely evolution and management guidance. Export to PDF or Word, and tap 'Save' to keep it in the history.",fr:"Dans « Résultat », le diagnostic avec définition, évolution prévisible et orientations de gestion. Exportez en PDF ou Word, et « Enregistrer » pour le conserver dans l'historique.",de:"In „Ergebnis“ sehen Sie die Diagnose mit Definition, voraussichtlicher Entwicklung und Pflegehinweisen. Als PDF oder Word exportieren und „Speichern“, um sie im Verlauf zu behalten."}},
  {t:{es:"8 · Seguimiento y copia",en:"8 · Monitoring and backup",fr:"8 · Suivi et sauvegarde",de:"8 · Monitoring und Sicherung"},
   b:{es:"Para el seguimiento temporal, guarda diagnósticos sucesivos del mismo árbol (misma etiqueta) con su foto. En Ajustes puedes cambiar de idioma, activar el alto contraste y exportar/importar el historial.",en:"For temporal monitoring, save successive assessments of the same tree (same tag) with its photo. In Settings you can switch language, enable high contrast and export/import the history.",fr:"Pour le suivi temporel, enregistrez des évaluations successives du même arbre (même étiquette) avec sa photo. Dans les Réglages : langue, contraste élevé, export/import de l'historique.",de:"Für das zeitliche Monitoring aufeinanderfolgende Bewertungen desselben Baumes (gleiches Etikett) mit Foto speichern. In den Einstellungen: Sprache, hoher Kontrast, Verlauf exportieren/importieren."}},
  {t:{es:"9 · Historial: buscar, reabrir y exportar",en:"9 · History: search, reopen and export",fr:"9 · Historique : rechercher, rouvrir et exporter",de:"9 · Verlauf: suchen, wieder öffnen und exportieren"},
   b:{es:"En «Historial» filtras por especie, estado o fechas, ves el resumen por estado y la trayectoria de cada árbol en el ciclo. El botón «reabrir» (↺) carga una ficha para corregirla o continuar el seguimiento. Puedes exportar el resumen (CSV/PDF) y las coordenadas GPS a GeoJSON para QGIS.",en:"In 'History' you filter by species, state or dates, see the summary by state and each tree's trajectory in the cycle. The 'reopen' (↺) button loads a record to correct it or continue the follow-up. You can export the summary (CSV/PDF) and the GPS coordinates to GeoJSON for QGIS.",fr:"Dans « Historique », filtrez par espèce, état ou dates, voyez le résumé par état et la trajectoire de chaque arbre dans le cycle. Le bouton « rouvrir » (↺) charge une fiche pour la corriger ou poursuivre le suivi. Vous pouvez exporter le résumé (CSV/PDF) et les coordonnées GPS en GeoJSON pour QGIS.",de:"Im „Verlauf“ filtern Sie nach Art, Zustand oder Datum, sehen die Zusammenfassung nach Zustand und die Bahn jedes Baumes im Zyklus. Die Taste „wieder öffnen“ (↺) lädt einen Datensatz zum Korrigieren oder Fortsetzen. Sie können die Zusammenfassung (CSV/PDF) und die GPS-Koordinaten als GeoJSON für QGIS exportieren."}},
  {t:{es:"10 · Copia de seguridad (sencillo)",en:"10 · Backup (made simple)",fr:"10 · Sauvegarde (en simple)",de:"10 · Sicherung (einfach)"},
   b:{es:"Tus datos viven solo en este dispositivo. Para no perderlos: en Ajustes pulsa «Exportar historial»; se descarga UN archivo .json (una copia de seguridad). Guárdalo donde quieras (correo, nube, memoria). Para recuperarlo en este u otro dispositivo, pulsa «Importar historial» y elige ese mismo archivo .json. No hay que subir nada a ningún servidor.",en:"Your data lives only on this device. To avoid losing it: in Settings tap 'Export history'; ONE .json file is downloaded (a backup). Keep it wherever you like (email, cloud, USB). To restore it on this or another device, tap 'Import history' and pick that same .json file. Nothing is uploaded to any server.",fr:"Vos données ne vivent que sur cet appareil. Pour ne pas les perdre : dans Réglages, appuyez sur « Exporter l'historique » ; UN fichier .json est téléchargé (une sauvegarde). Conservez-le où vous voulez (mail, cloud, clé USB). Pour le restaurer ici ou sur un autre appareil, appuyez sur « Importer l'historique » et choisissez ce même fichier .json. Rien n'est envoyé sur un serveur.",de:"Ihre Daten liegen nur auf diesem Gerät. Um sie nicht zu verlieren: in den Einstellungen „Verlauf exportieren“ tippen; EINE .json-Datei wird heruntergeladen (eine Sicherung). Bewahren Sie sie beliebig auf (E-Mail, Cloud, USB). Zum Wiederherstellen hier oder auf einem anderen Gerät „Verlauf importieren“ tippen und dieselbe .json-Datei wählen. Es wird nichts auf einen Server hochgeladen."}},
];
function renderAppHowto(){
  const el=document.getElementById('appHowtoList'); if(!el) return;
  el.innerHTML = APPHOWTO.map(s=>`<div class="principle"><div class="pn">›</div><div><b>${(s.t[LANG]||s.t.es)}</b><span>${(s.b[LANG]||s.b.es)}</span></div></div>`).join('');
}

/* ---- hook llamado desde applyLang (extra.js) ---- */
function onLangChange(){
  if(typeof renderAllChips==='function') renderAllChips();
  if(typeof refreshSpeciesContext==='function') refreshSpeciesContext();
  if(typeof renderDMA==='function') renderDMA(document.getElementById('dmaSearch')?document.getElementById('dmaSearch').value:'');
  renderModels(); renderAppHowto();
  if(typeof renderGloss==='function') renderGloss();
  if(typeof onAnswer==='function') onAnswer();
  if(typeof renderResources==='function') renderResources();
  if(typeof renderDataStats==='function') renderDataStats();
  // rótulos del overlay de clave
  const kt=document.getElementById('keyOvTitle'); if(kt) kt.textContent=t('key_ov_title');
}

/* I18N-3 */
/* ============================================================
   SES · I18N-3 — traducción del glosario DMA y de las claves
   (preguntas, opciones, ayudas) a EN/FR/DE, y GLOSARIO ARCHI.
   Traducciones técnicas de trabajo; el francés de las claves es el
   texto oficial (Drénou 2023) y se mantiene visible.
   ============================================================ */

/* ---------- Zonas y fichas DMA (clave = término francés, único) ---------- */
const DMA_ZONE_TR = {
  en:{"Copa (houppier)":"Crown (houppier)","Ramas (branches)":"Branches","Árbol entero (réitération)":"Whole tree (reiteration)","Ejes (axes)":"Axes"},
  fr:{"Copa (houppier)":"Houppier","Ramas (branches)":"Branches","Árbol entero (réitération)":"Arbre entier (réitération)","Ejes (axes)":"Axes"},
  de:{"Copa (houppier)":"Krone (Houppier)","Ramas (branches)":"Äste","Árbol entero (réitération)":"Ganzer Baum (Reiteration)","Ejes (axes)":"Achsen"},
};
const DMA_TR = {
 en:{
  "Contour du houppier":{n:"Crown outline",d:"The outline evolves with ontogeny: pyramidal (young) → rounded (adult) → cauliflower (mature) → disrupted (senescent) in broadleaves; pyramidal → dome → brush plateau → flat plateau in pines and cedars.",b:"In species that do not duplicate their architecture (spruces, firs, sequoias) the outline changes little over life."},
  "Nombre de fourches maîtresses":{n:"No. of successive main forks",d:"Endogenous main forks form as the crown is built by trunk duplication. Thresholds: 0 (young), 1–4 (adult), 5–10 (mature), >10 (senescent).",b:"Count along several main branches and compare with neighbouring trees to rule out accidental forks."},
  "Fructification":{n:"Fruiting",d:"Anecdotal in young trees, withdrawing from the vegetative zone in adults, invading the crown in mature trees and thinning out in senescent ones. Early on ageotropic suppléants.",b:"Irreversible declines, with a strong population of ageotropes, are usually associated with abundant fruiting."},
  "Mortalité anormale":{n:"Abnormal mortality",d:"Mortality whose cause is neither competition for light nor natural ageing, observed in the crown out of competition.",b:"Strong abnormal mortality does not always mean irreversible decline; the latter is recognised mainly by generalised impoverished branching and ageotropic suppléants."},
  "Déviation horizontale du tronc":{n:"Horizontal trunk deviation",d:"Induced by unfavourable conditions (lack of light, difficult transplant, compaction, one-way wind). A wait-and-see state, reversible if an orthotropic suppléant or a dedifferentiated axis relays the trunk.",b:"Do not confuse with a passing phototropic reorientation or with the plateau crowns of pines and cedars."},
  "Branches verticales et rectilignes":{n:"Vertical, straight branches",d:"Vertical, straight summit branches → height-growth dynamic (adult). Otherwise → mature or senescent.",b:"Cross-checking with the number of main forks confirms the ontogenic diagnosis. Inoperative on pollarded or architected forms."},
  "Arcures":{n:"Arcures",d:"Systems of naturally downward-curved, superimposed axes. They appear first on low branches (mature) and become generalised up to the top (senescent).",b:"Arcures are long-lived; they shade the trunk and, in some species, may layer when they reach the ground."},
  "Ramification normale et appauvrie":{n:"Normal / impoverished branching",d:"Impoverished: a main axis bearing short twigs directly without intermediate twigs, or long unbranched axes, or loss of apical dominance.",b:"It does not appear after a mild isolated disturbance: it reflects a deep physiological change of the meristems. In senescent trees branching is naturally impoverished."},
  "Duplication de branches":{n:"Branch duplication",d:"Like the trunk but in a horizontal/oblique plane, branches duplicate their architecture forming horizontal forks to densify the foliage.",b:"In young broadleaves, the closer to the trunk the duplications are, the more imminent a vertical main fork. Useful for formative pruning."},
  "Draperies":{n:"Draperies (twig curtains)",d:"Sets of successive generations of twigs renewed along a branch. Absent on the leader (too young) and on old low branches.",b:"In a healthy tree the density is such that the foliage hides almost the whole trunk. Present in Abies, Picea, Pseudotsuga, Sequoia, Taxus, Tsuga."},
  "Suppléants orthotropes":{n:"Orthotropic suppléants",d:"Reiterations with vertical growth and radial symmetry, large diameter and strong initial growth. Young bark, often thickened base.",b:"Physiological restoration, mechanical reinforcement, architectural reiteration: even if few, they are decisive for resilience and life expectancy."},
  "Suppléants plagiotropes":{n:"Plagiotropic suppléants",d:"Bilateral symmetry and horizontal-to-oblique growth direction. Their main role is to reiterate the architecture of branches or twigs.",b:"They can appear anywhere on the tree. In conifers with draperies they arise on the upper side of the branches."},
  "Suppléants agéotropes":{n:"Ageotropic suppléants",d:"No symmetry or privileged growth direction. Slender, sparsely branched axes, early flowering, arranged in tufts.",b:"Quality matters more than quantity: covered in ageotropes, a tree risks tipping into irreversible decline."},
  "Deuxième houppier":{n:"Second crown",d:"Building of a new crown below or nested within the original crown, which eventually dies. Frequent when moving from forest to open conditions.",b:"For it to develop, the suppléants must become hierarchical. It usually leads to crown retreat. It is a form of resilience."},
  "Racines internes":{n:"Internal roots",d:"Roots born above ground in crown micro-soils (humus between forks, fissures) and cavities. They often appear at the base of suppléants.",b:"They may anastomose inside a hollow trunk and form a new 'trunk': the tree evolves towards a potentially immortal colony."},
  "Dominance apicale":{n:"Apical dominance",d:"The phenomenon by which a main axis inhibits its lateral buds or grows more than its twigs; by extension, between neighbouring axes.",b:"Strong apical dominances correspond to hierarchical organisations. Strong over the suppléants in resilient trees."},
  "Polycyclisme":{n:"Polycyclism",d:"A process by which an axis produces several flushes in the same year. Usually only one ring per year; bud-scale scars more numerous between years than within a season.",b:"Its disappearance is a sign of ageing. Usually only the spring flush is reproductive."},
  "Ramification immédiate":{n:"Immediate branching",d:"Branching simultaneous with axis elongation (not delayed from a winter bud); the twig lacks bud-scale scars at its base.",b:"An expression of strong vigour. Frequent on the trunk of young trees and on the main axis of orthotropic and plagiotropic suppléants."},
  "Axes dédifférenciés":{n:"Dedifferentiated axes",d:"Axes that change morphology and function (e.g. a plagiotropic branch becoming an orthotropic structure, or a short shoot becoming a long shoot).",b:"In species unable to produce suppléants (many pines), axis dedifferentiation allows relaying broken, pruned or declining parts."},
  "Axes en ficelles":{n:"String-like axes",d:"Flexuous, soft axes of small, constant diameter, without branching or fruiting, with very short annual shoots. They can be very old.",b:"Typical of the flat-plateau crowns of senescent pines. In mature broadleaves (plane, horse chestnut) arcures tend to evolve into string-like axes."},
 },
 fr:{
  "Contour du houppier":{n:"Contour du houppier",d:"Le contour évolue avec l'ontogenèse : pyramidal (jeune) → arrondi (adulte) → chou-fleur (mûr) → disloqué (sénescent) chez les feuillus ; pyramidal → dôme → plateau en brosse → plateau aplati chez les pins et cèdres.",b:"Chez les espèces qui ne dupliquent pas leur architecture (épicéas, sapins, séquoias) le contour varie peu au cours de la vie."},
  "Nombre de fourches maîtresses":{n:"Nombre de fourches maîtresses",d:"Les fourches maîtresses endogènes se forment quand le houppier se construit par duplication du tronc. Seuils : 0 (jeune), 1–4 (adulte), 5–10 (mûr), >10 (sénescent).",b:"Comptez le long de plusieurs branches maîtresses et comparez aux arbres voisins pour écarter les fourches accidentelles."},
  "Fructification":{n:"Fructification",d:"Anecdotique chez les jeunes, en retrait de la zone végétative chez les adultes, envahit le houppier chez les mûrs et se raréfie chez les sénescents. Précoce sur les suppléants agéotropes.",b:"Les dépérissements irréversibles, à forte population d'agéotropes, s'associent souvent à une fructification abondante."},
  "Mortalité anormale":{n:"Mortalité anormale",d:"Mortalité dont la cause n'est ni la concurrence pour la lumière ni le vieillissement naturel, observée dans le houppier hors concurrence.",b:"Une forte mortalité anormale n'implique pas toujours un dépérissement irréversible ; celui-ci se reconnaît surtout à la ramification appauvrie généralisée et aux suppléants agéotropes."},
  "Déviation horizontale du tronc":{n:"Déviation horizontale du tronc",d:"Induite par des conditions défavorables (manque de lumière, transplantation difficile, tassement, vent unidirectionnel). Situation d'attente, réversible si un suppléant orthotrope ou un axe dédifférencié relaie le tronc.",b:"Ne pas confondre avec une réorientation phototropique passagère ni avec les houppiers en plateau des pins et cèdres."},
  "Branches verticales et rectilignes":{n:"Branches verticales et rectilignes",d:"Branches sommitales verticales et droites → dynamique de croissance en hauteur (adulte). Sinon → mûr ou sénescent.",b:"Le croisement avec le nombre de fourches maîtresses confirme le diagnostic ontogénique. Inopérant sur les formes étêtées ou architecturées."},
  "Arcures":{n:"Arcures",d:"Systèmes d'axes naturellement courbés vers le bas et superposés. Ils apparaissent d'abord sur les branches basses (mûr) et se généralisent jusqu'à la cime (sénescent).",b:"Les arcures vivent longtemps ; elles protègent le tronc du soleil et, chez certaines espèces, peuvent marcotter en atteignant le sol."},
  "Ramification normale et appauvrie":{n:"Ramification normale et appauvrie",d:"Appauvrie : axe principal portant directement des ramilles courtes sans ramilles intermédiaires, ou axes longs non ramifiés, ou perte de dominance apicale.",b:"Elle n'apparaît pas après une perturbation légère isolée : elle traduit une modification physiologique profonde des méristèmes. Chez les sénescents la ramification est naturellement appauvrie."},
  "Duplication de branches":{n:"Duplication de branches",d:"Comme le tronc mais dans un plan horizontal/oblique, les branches dupliquent leur architecture en formant des fourches horizontales pour densifier le feuillage.",b:"Chez les jeunes feuillus, plus les duplications sont proches du tronc, plus la formation d'une fourche maîtresse verticale est imminente. Utile pour la taille de formation."},
  "Draperies":{n:"Draperies",d:"Ensembles de générations successives de ramilles renouvelées le long d'une branche. Absentes sur la flèche (trop jeune) et sur les vieilles branches basses.",b:"Chez un sujet sain la densité est telle que le feuillage empêche de voir presque tout le tronc. Présentes chez Abies, Picea, Pseudotsuga, Sequoia, Taxus, Tsuga."},
  "Suppléants orthotropes":{n:"Suppléants orthotropes",d:"Réitérations à croissance verticale et symétrie radiale, grand diamètre et forte croissance initiale. Écorce jeune, base souvent renflée.",b:"Restauration physiologique, renfort mécanique, réitération architecturale : même peu nombreux, ils sont déterminants pour la résilience et l'espérance de vie."},
  "Suppléants plagiotropes":{n:"Suppléants plagiotropes",d:"Symétrie bilatérale et direction de croissance horizontale à oblique. Leur rôle principal est de réitérer l'architecture des branches ou des ramilles.",b:"Ils peuvent apparaître partout sur l'arbre. Chez les conifères à draperies ils naissent sur la face supérieure des branches."},
  "Suppléants agéotropes":{n:"Suppléants agéotropes",d:"Sans symétrie ni direction de croissance privilégiée. Axes grêles, peu ramifiés, floraison précoce, disposés en bouquet.",b:"La qualité importe plus que la quantité : couvert d'agéotropes, un arbre risque de basculer vers le dépérissement irréversible."},
  "Deuxième houppier":{n:"Deuxième houppier",d:"Construction d'un houppier neuf sous le houppier d'origine ou emboîté en lui, qui finit par mourir. Fréquent au passage du milieu forestier au milieu ouvert.",b:"Pour se développer, les suppléants doivent se hiérarchiser. Conduit souvent à une descente de cime. C'est une forme de résilience."},
  "Racines internes":{n:"Racines internes",d:"Racines nées au-dessus du sol dans des micro-sols du houppier (humus entre fourches, fissures) et cavités. Apparaissent souvent à la base des suppléants.",b:"Elles peuvent s'anastomoser dans un tronc creux et donner un nouveau « tronc » : l'arbre évolue vers une colonie potentiellement immortelle."},
  "Dominance apicale":{n:"Dominance apicale",d:"Phénomène par lequel un axe principal inhibe ses bourgeons latéraux ou croît plus que ses ramilles ; par extension, entre axes voisins.",b:"Les fortes dominances apicales correspondent à des organisations hiérarchisées. Forte sur les suppléants chez les arbres résilients."},
  "Polycyclisme":{n:"Polycyclisme",d:"Processus par lequel un axe produit plusieurs pousses la même année. Généralement un seul cerne par an ; cicatrices d'écailles plus nombreuses entre années qu'au sein d'une saison.",b:"Sa disparition est un caractère de vieillesse. Généralement seule la pousse de printemps est sexuée."},
  "Ramification immédiate":{n:"Ramification immédiate",d:"Ramification simultanée à l'allongement de l'axe (non différée depuis un bourgeon d'hiver) ; la ramille n'a pas de cicatrices d'écailles à sa base.",b:"Expression d'une forte vigueur. Fréquente sur le tronc des jeunes et sur l'axe principal des suppléants orthotropes et plagiotropes."},
  "Axes dédifférenciés":{n:"Axes dédifférenciés",d:"Axes qui changent de morphologie et de fonction (p. ex. une branche plagiotrope devenant structure orthotrope, ou un brachyblaste en macroblaste).",b:"Chez les espèces incapables de produire des suppléants (nombreux pins), la dédifférenciation des axes permet de relayer les parties cassées, taillées ou dépérissantes."},
  "Axes en ficelles":{n:"Axes en ficelles",d:"Axes flexueux et mous, de petit diamètre constant, sans ramification ni fructification, à pousses annuelles très courtes. Ils peuvent être très vieux.",b:"Typiques des houppiers en plateau aplati des pins sénescents. Chez les feuillus mûrs (platane, marronnier) les arcures tendent à évoluer en axes en ficelles."},
 },
 de:{
  "Contour du houppier":{n:"Kronenumriss",d:"Der Umriss entwickelt sich mit der Ontogenese: pyramidal (jung) → rundlich (adult) → blumenkohlartig (reif) → aufgelöst (seneszent) bei Laubbäumen; pyramidal → Kuppel → Bürstenplateau → flaches Plateau bei Kiefern und Zedern.",b:"Bei Arten, die ihre Architektur nicht duplizieren (Fichten, Tannen, Sequoien), ändert sich der Umriss im Leben kaum."},
  "Nombre de fourches maîtresses":{n:"Anzahl Hauptgabelungen",d:"Endogene Hauptgabelungen entstehen, wenn die Krone durch Stammduplikation aufgebaut wird. Schwellen: 0 (jung), 1–4 (adult), 5–10 (reif), >10 (seneszent).",b:"Entlang mehrerer Starkäste zählen und mit Nachbarbäumen vergleichen, um zufällige Gabelungen auszuschließen."},
  "Fructification":{n:"Fruchtbildung",d:"Bei jungen Bäumen anekdotisch, bei adulten aus der Vegetationszone zurückweichend, bei reifen die Krone einnehmend, bei seneszenten sich verringernd. Früh an ageotropen Suppléants.",b:"Irreversible Verfälle mit starker Ageotropen-Population gehen oft mit reicher Fruchtbildung einher."},
  "Mortalité anormale":{n:"Abnorme Mortalität",d:"Mortalität, deren Ursache weder Lichtkonkurrenz noch natürliche Alterung ist, beobachtet in der Krone außer Konkurrenz.",b:"Starke abnorme Mortalität bedeutet nicht immer irreversiblen Verfall; dieser zeigt sich vor allem durch allgemein verarmte Verzweigung und ageotrope Suppléants."},
  "Déviation horizontale du tronc":{n:"Horizontale Stammabweichung",d:"Durch ungünstige Bedingungen ausgelöst (Lichtmangel, schwierige Verpflanzung, Verdichtung, einseitiger Wind). Abwartende Lage, umkehrbar, wenn ein orthotroper Suppléant oder eine dedifferenzierte Achse den Stamm ersetzt.",b:"Nicht mit einer vorübergehenden phototropen Neuausrichtung oder den Plateaukronen von Kiefern und Zedern verwechseln."},
  "Branches verticales et rectilignes":{n:"Senkrechte, gerade Äste",d:"Senkrechte, gerade Gipfeläste → Höhenwachstum (adult). Sonst → reif oder seneszent.",b:"Der Abgleich mit der Zahl der Hauptgabelungen bestätigt die ontogenetische Diagnose. Bei gekappten oder architekturierten Formen unwirksam."},
  "Arcures":{n:"Arcures",d:"Systeme natürlich nach unten gebogener, übereinanderliegender Achsen. Sie erscheinen zuerst an unteren Ästen (reif) und breiten sich bis zum Gipfel aus (seneszent).",b:"Arcures leben lange; sie beschatten den Stamm und können bei manchen Arten beim Bodenkontakt absenken."},
  "Ramification normale et appauvrie":{n:"Normale / verarmte Verzweigung",d:"Verarmt: Hauptachse trägt direkt kurze Zweige ohne Zwischenzweige, oder lange unverzweigte Achsen, oder Verlust der Apikaldominanz.",b:"Sie tritt nicht nach einer leichten Einzelstörung auf: sie spiegelt eine tiefe physiologische Änderung der Meristeme wider. Bei seneszenten Bäumen ist die Verzweigung natürlich verarmt."},
  "Duplication de branches":{n:"Astduplikation",d:"Wie der Stamm, aber in horizontaler/schräger Ebene duplizieren die Äste ihre Architektur und bilden horizontale Gabelungen, um das Laub zu verdichten.",b:"Bei jungen Laubbäumen: je näher die Duplikationen am Stamm, desto unmittelbarer bevorsteht eine senkrechte Hauptgabelung. Nützlich für den Erziehungsschnitt."},
  "Draperies":{n:"Draperien (Zweigvorhänge)",d:"Gruppen aufeinanderfolgender Zweiggenerationen, die entlang eines Astes erneuert werden. Fehlen am Leittrieb (zu jung) und an alten unteren Ästen.",b:"Bei einem gesunden Baum ist die Dichte so hoch, dass das Laub fast den ganzen Stamm verdeckt. Vorhanden bei Abies, Picea, Pseudotsuga, Sequoia, Taxus, Tsuga."},
  "Suppléants orthotropes":{n:"Orthotrope Suppléants",d:"Reiterationen mit senkrechtem Wachstum und Radialsymmetrie, großem Durchmesser und starkem Anfangswachstum. Junge Rinde, oft verdickte Basis.",b:"Physiologische Erneuerung, mechanische Verstärkung, architektonische Reiteration: selbst wenige sind entscheidend für Resilienz und Lebenserwartung."},
  "Suppléants plagiotropes":{n:"Plagiotrope Suppléants",d:"Bilaterale Symmetrie und horizontale bis schräge Wuchsrichtung. Ihre Hauptrolle ist die Reiteration der Ast- oder Zweigarchitektur.",b:"Sie können überall am Baum auftreten. Bei Nadelbäumen mit Draperien entstehen sie an der Oberseite der Äste."},
  "Suppléants agéotropes":{n:"Ageotrope Suppléants",d:"Ohne Symmetrie oder bevorzugte Wuchsrichtung. Dünne, kaum verzweigte Achsen, frühe Blüte, büschelig angeordnet.",b:"Qualität zählt mehr als Quantität: mit Ageotropen bedeckt, droht ein Baum in den irreversiblen Verfall zu kippen."},
  "Deuxième houppier":{n:"Zweite Krone",d:"Aufbau einer neuen Krone unter oder eingebettet in die Ursprungskrone, die schließlich abstirbt. Häufig beim Übergang vom Wald ins Offene.",b:"Zur Entwicklung müssen sich die Suppléants hierarchisieren. Führt meist zum Kronenrückzug. Eine Form der Resilienz."},
  "Racines internes":{n:"Innere Wurzeln",d:"Wurzeln, die oberhalb des Bodens in Kronen-Mikroböden (Humus zwischen Gabelungen, Spalten) und Höhlungen entstehen. Oft an der Basis von Suppléants.",b:"Sie können in einem hohlen Stamm anastomosieren und einen neuen „Stamm“ bilden: der Baum entwickelt sich zu einer potenziell unsterblichen Kolonie."},
  "Dominance apicale":{n:"Apikaldominanz",d:"Phänomen, bei dem eine Hauptachse ihre Seitenknospen hemmt oder stärker wächst als ihre Zweige; im weiteren Sinne zwischen benachbarten Achsen.",b:"Starke Apikaldominanzen entsprechen hierarchischen Organisationen. Stark über den Suppléants bei resilienten Bäumen."},
  "Polycyclisme":{n:"Polyzyklismus",d:"Prozess, bei dem eine Achse mehrere Triebe im selben Jahr bildet. Meist nur ein Jahrring; Knospenschuppen-Narben zwischen Jahren zahlreicher als innerhalb einer Saison.",b:"Sein Verschwinden ist ein Alterungsmerkmal. Meist ist nur der Frühjahrstrieb geschlechtlich."},
  "Ramification immédiate":{n:"Sofortige Verzweigung",d:"Verzweigung gleichzeitig mit der Achsenstreckung (nicht aus einer Winterknospe verzögert); der Zweig hat an seiner Basis keine Knospenschuppen-Narben.",b:"Ausdruck starker Vitalität. Häufig am Stamm junger Bäume und an der Hauptachse orthotroper und plagiotroper Suppléants."},
  "Axes dédifférenciés":{n:"Dedifferenzierte Achsen",d:"Achsen, die Morphologie und Funktion wechseln (z. B. ein plagiotroper Ast wird orthotrope Struktur, oder ein Kurztrieb wird Langtrieb).",b:"Bei Arten, die keine Suppléants bilden können (viele Kiefern), erlaubt die Achsen-Dedifferenzierung, gebrochene, geschnittene oder verfallende Teile zu ersetzen."},
  "Axes en ficelles":{n:"Schnurartige Achsen",d:"Biegsame, weiche Achsen von kleinem, gleichbleibendem Durchmesser, ohne Verzweigung oder Fruchtbildung, mit sehr kurzen Jahrestrieben. Sie können sehr alt sein.",b:"Typisch für die Flachplateau-Kronen seneszenter Kiefern. Bei reifen Laubbäumen (Platane, Rosskastanie) entwickeln sich Arcures zu schnurartigen Achsen."},
 },
};
function dmaTr(it){
  if(LANG==='es'||!DMA_TR[LANG]||!DMA_TR[LANG][it.fr]) return it;
  return Object.assign({}, it, DMA_TR[LANG][it.fr]);
}
function dmaZone(z){ return (LANG==='es'||!DMA_ZONE_TR[LANG])?z:(DMA_ZONE_TR[LANG][z]||z); }

/* ============================================================
   GLOSARIO ARCHI (términos clave)  ES/EN/FR/DE
   Ref.: Drénou 2019, 2023 ; Barthélémy & Caraglio 2007.
   ============================================================ */
const GLOSS = [
 {t:{es:"Ortótropo",en:"Orthotropic",fr:"Orthotrope",de:"Orthotrop"},
  d:{es:"Eje de crecimiento vertical y simetría radial (como el tronco).",en:"Axis with vertical growth and radial symmetry (like the trunk).",fr:"Axe à croissance verticale et symétrie radiale (comme le tronc).",de:"Achse mit senkrechtem Wachstum und Radialsymmetrie (wie der Stamm)."}},
 {t:{es:"Plagiótropo",en:"Plagiotropic",fr:"Plagiotrope",de:"Plagiotrop"},
  d:{es:"Eje de crecimiento horizontal a oblicuo y simetría bilateral (como una rama).",en:"Axis with horizontal-to-oblique growth and bilateral symmetry (like a branch).",fr:"Axe à croissance horizontale à oblique et symétrie bilatérale (comme une branche).",de:"Achse mit horizontalem bis schrägem Wachstum und bilateraler Symmetrie (wie ein Ast)."}},
 {t:{es:"Agéotropo",en:"Ageotropic",fr:"Agéotrope",de:"Ageotrop"},
  d:{es:"Eje sin simetría ni dirección de crecimiento definida; fino, poco ramificado, de floración precoz. Signo de decaimiento avanzado.",en:"Axis without symmetry or defined growth direction; slender, sparsely branched, early-flowering. A sign of advanced decline.",fr:"Axe sans symétrie ni direction de croissance définie ; grêle, peu ramifié, à floraison précoce. Signe de dépérissement avancé.",de:"Achse ohne Symmetrie oder definierte Wuchsrichtung; dünn, kaum verzweigt, früh blühend. Zeichen fortgeschrittenen Verfalls."}},
 {t:{es:"Suplente (suppléant)",en:"Suppléant (reiterate)",fr:"Suppléant",de:"Suppléant (Reiterat)"},
  d:{es:"Nuevo eje (reiteración) que releva o refuerza la arquitectura tras una perturbación. Su tipo (ortótropo, plagiótropo, agéotropo) informa del estado del árbol.",en:"New axis (reiteration) that relays or reinforces the architecture after a disturbance. Its type (orthotropic, plagiotropic, ageotropic) reveals the tree's state.",fr:"Nouvel axe (réitération) qui relaie ou renforce l'architecture après une perturbation. Son type (orthotrope, plagiotrope, agéotrope) renseigne sur l'état de l'arbre.",de:"Neue Achse (Reiteration), die die Architektur nach einer Störung ersetzt oder verstärkt. Ihr Typ (orthotrop, plagiotrop, ageotrop) zeigt den Zustand des Baumes."}},
 {t:{es:"Réitération (reiteración)",en:"Reiteration",fr:"Réitération",de:"Reiteration"},
  d:{es:"Repetición total o parcial de la arquitectura elemental de la especie. Puede ser adaptativa (crecimiento) o traumática (reparación).",en:"Total or partial repetition of the species' elementary architecture. It may be adaptive (growth) or traumatic (repair).",fr:"Répétition totale ou partielle de l'architecture élémentaire de l'espèce. Elle peut être adaptative (croissance) ou traumatique (réparation).",de:"Vollständige oder teilweise Wiederholung der elementaren Architektur der Art. Sie kann adaptiv (Wachstum) oder traumatisch (Reparatur) sein."}},
 {t:{es:"Arcure (arqueada)",en:"Arcure",fr:"Arcure",de:"Arcure"},
  d:{es:"Sistema de ejes naturalmente curvados hacia abajo y superpuestos, propio de árboles maduros y senescentes.",en:"System of naturally downward-curved, superimposed axes, typical of mature and senescent trees.",fr:"Système d'axes naturellement courbés vers le bas et superposés, propre aux arbres mûrs et sénescents.",de:"System natürlich nach unten gebogener, übereinanderliegender Achsen, typisch für reife und seneszente Bäume."}},
 {t:{es:"Tocón (chicot)",en:"Snag (stub)",fr:"Chicot",de:"Stummel"},
  d:{es:"Rama rota o cortada, de más de 3 cm de diámetro, con la herida sin cerrar. Los huecos que dejan cuentan como mortalidad en las claves.",en:"Dead branch or axis end; the 'gaps' they leave are quantified to assess abnormal mortality.",fr:"Extrémité de branche ou d'axe mort ; les « vides » qu'ils laissent se quantifient pour évaluer la mortalité anormale.",de:"Totes Ast- oder Achsenende; die „Lücken“, die sie hinterlassen, werden zur Bewertung der abnormen Mortalität quantifiziert."}},
 {t:{es:"Copa de origen (houppier)",en:"Houppier (original crown)",fr:"Houppier",de:"Houppier (Ursprungskrone)"},
  d:{es:"La copa construida por la arquitectura de origen del árbol, distinta de las copas secundarias formadas por reiteración.",en:"The crown built by the tree's original architecture, distinct from secondary crowns formed by reiteration.",fr:"Le houppier construit par l'architecture d'origine de l'arbre, distinct des houppiers secondaires formés par réitération.",de:"Die von der ursprünglichen Architektur gebildete Krone, verschieden von durch Reiteration gebildeten Sekundärkronen."}},
 {t:{es:"Dominancia apical",en:"Apical dominance",fr:"Dominance apicale",de:"Apikaldominanz"},
  d:{es:"Control que ejerce un ápice sobre el crecimiento de yemas o ejes subordinados; su fuerza refleja la jerarquía y el vigor.",en:"Control an apex exerts over the growth of subordinate buds or axes; its strength reflects hierarchy and vigour.",fr:"Contrôle qu'un apex exerce sur la croissance de bourgeons ou d'axes subordonnés ; sa force reflète la hiérarchie et la vigueur.",de:"Kontrolle, die eine Spitze über das Wachstum untergeordneter Knospen oder Achsen ausübt; ihre Stärke spiegelt Hierarchie und Vitalität wider."}},
 {t:{es:"Braquiblasto / Macroblasto",en:"Short shoot / Long shoot",fr:"Brachyblaste / Macroblaste",de:"Kurztrieb / Langtrieb"},
  d:{es:"Brote anual corto (RC) frente a brote anual largo (RL); su proporción indica el vigor (pino, cedro).",en:"Short annual shoot (RC) versus long annual shoot (RL); their ratio indicates vigour (pine, cedar).",fr:"Pousse annuelle courte (RC) versus pousse annuelle longue (RL) ; leur proportion indique la vigueur (pin, cèdre).",de:"Kurzer Jahrestrieb (RC) gegenüber langem Jahrestrieb (RL); ihr Verhältnis zeigt die Vitalität (Kiefer, Zeder)."}},
 {t:{es:"Ejes desdiferenciados",en:"Dedifferentiated axes",fr:"Axes dédifférenciés",de:"Dedifferenzierte Achsen"},
  d:{es:"Ejes que cambian de morfología/función para relevar partes dañadas. Vía de resiliencia en especies que no producen suplentes (muchos pinos).",en:"Axes that change morphology/function to relay damaged parts. A resilience route in species that do not produce suppléants (many pines).",fr:"Axes qui changent de morphologie/fonction pour relayer des parties endommagées. Voie de résilience chez les espèces sans suppléants (nombreux pins).",de:"Achsen, die Morphologie/Funktion wechseln, um beschädigte Teile zu ersetzen. Resilienzweg bei Arten ohne Suppléants (viele Kiefern)."}},
 {t:{es:"Descenso de cima",en:"Crown retreat",fr:"Descente de cime",de:"Kronenrückzug"},
  d:{es:"Construcción de una segunda copa a partir de suplentes por debajo de la copa de origen; forma de resiliencia a menor altura.",en:"Building of a second crown from suppléants below the original crown; a form of resilience at a lower height.",fr:"Construction d'un deuxième houppier à partir de suppléants sous le houppier d'origine ; forme de résilience à moindre hauteur.",de:"Aufbau einer zweiten Krone aus Suppléants unter der Ursprungskrone; Form der Resilienz in geringerer Höhe."}},
 {t:{es:"Colonia",en:"Colony",fr:"Colonie",de:"Kolonie"},
  d:{es:"Árbol que, por raíces internas y reiteración, se comporta como un conjunto de individuos potencialmente perenne; cada uno requiere diagnóstico propio.",en:"A tree that, through internal roots and reiteration, behaves as a potentially perennial set of individuals; each requires its own diagnosis.",fr:"Arbre qui, par racines internes et réitération, se comporte comme un ensemble d'individus potentiellement pérenne ; chacun requiert son propre diagnostic.",de:"Baum, der durch innere Wurzeln und Reiteration als potenziell ausdauernde Gemeinschaft von Individuen wirkt; jedes braucht eine eigene Diagnose."}},
];
function renderGloss(){
  const el=document.getElementById('glossList'); if(!el) return;
  el.innerHTML = GLOSS.map(g=>`<div class="principle"><div class="pn">·</div><div><b>${g.t[LANG]||g.t.es}</b><span>${g.d[LANG]||g.d.es}</span></div></div>`).join('');
}

/* ---- enlaces a glosario dentro de las preguntas de la clave ---- */
const GLINK = [
  {re:/suplentes?|suppl[eé]ants?/i, g:3},
  {re:/ort[oó]trop\w*/i, g:0},
  {re:/plagi[oó]trop\w*/i, g:1},
  {re:/ag[eé]otrop\w*/i, g:2},
  {re:/arcures?/i, g:5},
  {re:/toc[oó]n(?:es)?|chicots?/i, g:6},
  {re:/copa de origen|houppiers?|original crown|ursprungskrone/i, g:7},
  {re:/dominancia apical|apical dominance|dominance apicale|apikaldominanz/i, g:8},
  {re:/desdifer\w*|dédifférenci\w*|dédifférenci\w*|redifferenzi\w*/i, g:10},
  {re:/r[eé]it[eé]r\w*|reiterat\w*|reiteration/i, g:4},
  {re:/colonias?|colony|colonie|kolonie/i, g:12},
];
function linkifyGloss(text){
  if(!text) return text;
  let out=text;
  GLINK.forEach(x=>{ out = out.replace(x.re, m=>'\u0001'+x.g+'\u0001'+m+'\u0002'); });
  out = out.replace(/\u0001(\d+)\u0001([^\u0002]*)\u0002/g, (m,g,txt)=>`<button type="button" class="gloss-link" data-g="${g}">${txt}</button>`);
  return out;
}
function showGloss(g){
  const pop=document.getElementById('glossPop'); if(!pop||!GLOSS[g]) return;
  const it=GLOSS[g];
  pop.innerHTML=`<div class="gp-card"><b>${it.t[LANG]||it.t.es}</b><p>${it.d[LANG]||it.d.es}</p><button class="gp-x" id="gpX">×</button></div>`;
  pop.classList.remove('hidden');
  const x=document.getElementById('gpX'); if(x) x.onclick=(e)=>{ e.stopPropagation(); hideGloss(); };
}
function hideGloss(){ const p=document.getElementById('glossPop'); if(p) p.classList.add('hidden'); }

/* ============================================================
   CLAVES ARCHI — recorrido idéntico al de las 8 claves oficiales
   Fuente contrastada el 28-12-2026, pregunta a pregunta:
   Drénou C., 2023, Évaluer la vitalité des arbres, CNPF-IDF, p. 34-61,
   y claves sueltas del CNPF (v10, marzo de 2025; cedro, julio de 2025).
   Las preguntas están redactadas con palabras propias; de la clave
   oficial solo se muestran los términos técnicos en francés y el enlace.
   ============================================================ */
const KQ = {
 alive:{es:"¿Está vivo el árbol?",en:"Is the tree alive?",fr:"L'arbre est-il en vie ?",de:"Lebt der Baum?",
  h:{es:"La clave solo vale para árboles dominantes o codominantes.",en:"The key only works for dominant or co-dominant trees.",fr:"La clé ne vaut que pour les arbres dominants ou co-dominants.",de:"Der Schlüssel gilt nur für herrschende oder mitherrschende Bäume."}},
 roots:{t:"racines internes",es:"¿Hay raíces internas en alguna parte del árbol?",en:"Are there internal roots anywhere in the tree?",fr:"Voit-on des racines internes quelque part ?",de:"Gibt es irgendwo im Baum innere Wurzeln?",
  h:{es:"Raíces nacidas por encima del suelo: en huecos, fisuras o mantillo entre horquillas.",en:"Roots born above ground: in cavities, cracks or litter between forks.",fr:"Racines nées au-dessus du sol : cavités, fissures ou humus entre fourches.",de:"Wurzeln über dem Boden: in Höhlen, Rissen oder Humus zwischen Gabeln."}},
 /* plátano: formas arquitecturadas y desmochadas */
 arch:{t:"forme architecturée",es:"¿Tiene, o ha tenido, una forma arquitecturada hecha con podas repetidas?",en:"Does it have, or has it had, an architectural form made by repeated pruning?",fr:"A-t-il, ou a-t-il eu, une forme architecturée obtenue par des tailles répétées ?",de:"Hat oder hatte er eine durch wiederholten Schnitt erzeugte Architekturform?",
  h:{es:"Cabezas de gato, bola, cortina, pérgola…",en:"Cat's heads, ball, curtain, arbour…",fr:"Têtes de chat, boule, rideau, tonnelle…",de:"Katzenköpfe, Kugel, Vorhang, Laube…"}},
 kept:{t:"forme entretenue",es:"¿Se sigue manteniendo esa forma con podas?",en:"Is that form still maintained by pruning?",fr:"Cette forme est-elle encore entretenue par la taille ?",de:"Wird diese Form noch durch Schnitt erhalten?"},
 domgr:{t:"dominance · groupes de suppléants",es:"Suplentes nacidos en los antiguos cortes: ¿unos grupos dominan ya claramente sobre otros?",en:"Suppléants arising from old cuts: do some groups already clearly dominate others?",fr:"Suppléants issus des anciennes coupes : certains groupes dominent-ils déjà nettement ?",de:"Suppléants aus alten Schnitten: dominieren einige Gruppen bereits deutlich?"},
 dens:{t:"densité des suppléants co-dominants",es:"¿La densidad de suplentes codominantes es moderada (5 por m² o menos)?",en:"Is the density of co-dominant suppléants moderate (5 per m² or fewer)?",fr:"Y a-t-il au plus 5 suppléants co-dominants par m² (densité modérée) ?",de:"Ist die Dichte mitherrschender Suppléants mäßig (höchstens 5 pro m²)?"},
 fmort:{t:"mortalité anormale",es:"Estructura principal de la copa: ¿hay mortalidad anormal?",en:"Main crown framework: is there abnormal mortality?",fr:"Dans la charpente, observe-t-on de la mortalité anormale ?",de:"Kronengerüst: gibt es abnorme Mortalität?"},
 annual:{t:"taille d'entretien annuelle",es:"¿La poda de mantenimiento es anual?",en:"Is maintenance pruning done every year?",fr:"L'entretien par la taille a-t-il lieu chaque année ?",de:"Erfolgt der Pflegeschnitt jährlich?"},
 indr:{t:"ramification normale",es:"Suplentes que brotan tras la poda: ¿tienen ramificación normal?",en:"Suppléants sprouting after pruning: is their branching normal?",fr:"Les suppléants nés après la taille se ramifient-ils normalement ?",de:"Suppléants nach dem Schnitt: ist ihre Verzweigung normal?",
  h:{es:"Responda cuando hayan pasado 2-3 años desde la última poda.",en:"Answer only 2-3 years after the last pruning.",fr:"Ne répondre que 2 à 3 ans après la dernière taille.",de:"Erst 2-3 Jahre nach dem letzten Schnitt beantworten."}},
 frelay:{t:"suppléants orthotropes, plagiotropes",es:"Zonas con mortalidad anormal: ¿las relevan suplentes ortótropos o plagiótropos con ramificación normal?",en:"Zones of abnormal mortality: are they relayed by orthotropic or plagiotropic suppléants with normal branching?",fr:"Les zones mortes sont-elles relayées par des suppléants orthotropes ou plagiotropes bien ramifiés ?",de:"Zonen abnormer Mortalität: werden sie durch ortho- oder plagiotrope Suppléants mit normaler Verzweigung ersetzt?"},
 f75:{t:"têtes de chat · chicots",es:"Cabezas de gato o caras recortadas: ¿la mortalidad y los huecos por tocones ocupan el 75 % o más?",en:"Cat's heads or clipped faces: do mortality and gaps from stubs take up 75 % or more?",fr:"Têtes de chat ou faces taillées : mortalité et vides dus aux chicots atteignent-ils 75 % ?",de:"Katzenköpfe oder geschnittene Flächen: nehmen Mortalität und Lücken durch Stummel 75 % oder mehr ein?"},
 topped:{t:"forme étêtée",es:"¿Es un desmochado reciente, o hay un salto brusco de grosor entre los suplentes y las heridas de corte?",en:"Is it recently topped, or is there an abrupt diameter jump between suppléants and cutting wounds?",fr:"L'étêtage est-il récent, ou le diamètre change-t-il brutalement entre plaies et suppléants ?",de:"Wurde er kürzlich gekappt, oder gibt es einen abrupten Durchmessersprung zwischen Suppléants und Schnittwunden?"},
 fork:{t:"fourches maîtresses",es:"¿El tronco se divide en una o varias horquillas maestras?",en:"Does the trunk divide into one or more main forks?",fr:"Le tronc se divise-t-il en une ou plusieurs fourches maîtresses ?",de:"Teilt sich der Stamm in eine oder mehrere Hauptgabelungen?",
  h:{es:"Si no las tiene, se trata como árbol joven.",en:"If not, it is treated as a young tree.",fr:"Sinon, il est traité comme un arbre jeune.",de:"Wenn nicht, gilt er als junger Baum."}},
 erep:{t:"suppléants orthotropes et plagiotropes",es:"¿La copa de origen se está reemplazando por suplentes ortótropos y plagiótropos con ramificación normal?",en:"Is the original crown being replaced by orthotropic and plagiotropic suppléants with normal branching?",fr:"Des suppléants orthotropes et plagiotropes bien ramifiés remplacent-ils le houppier d'origine ?",de:"Wird die Ursprungskrone durch ortho- und plagiotrope Suppléants mit normaler Verzweigung ersetzt?"},
 ecrown2:{t:"2e houppier",es:"Suplentes ortótropos y plagiótropos con ramificación normal: ¿forman una segunda copa estructurada, encajada en la de origen o por debajo?",en:"Orthotropic and plagiotropic suppléants with normal branching: do they form a structured second crown, nested in the original one or below it?",fr:"Les suppléants bien ramifiés construisent-ils un second houppier, dans l'ancien ou plus bas ?",de:"Ortho- und plagiotrope Suppléants mit normaler Verzweigung: bilden sie eine strukturierte zweite Krone, in der ursprünglichen oder darunter?"},
 erecent:{t:"étêtage récent",es:"¿Se desmochó hace 1 año o menos?",en:"Was it topped 1 year ago or less?",fr:"A-t-il été étêté il y a un an au plus ?",de:"Wurde er vor höchstens 1 Jahr gekappt?"},
 /* comunes a frondosas */
 abs:{t:"suppléants absents",es:"Árbol entero: ¿no hay suplentes, o casi no hay?",en:"Whole tree: are suppléants absent or almost absent?",fr:"Sur l'ensemble de l'arbre, manque-t-il (presque) tout suppléant ?",de:"Ganzer Baum: fehlen Suppléants ganz oder fast ganz?"},
 s25:{t:"plagiotropes, orthotropes · ramification normale",es:"Espacio que ocupan los suplentes: ¿más del 25 % son plagiótropos y ortótropos con ramificación normal?",en:"Space taken up by suppléants: are more than 25 % plagiotropic and orthotropic with normal branching?",fr:"Parmi les suppléants, les plagiotropes et orthotropes bien ramifiés dépassent-ils 25 % de l'espace ?",de:"Von Suppléants eingenommener Raum: sind mehr als 25 % plagio- und orthotrop mit normaler Verzweigung?",
  h:{es:"Si la mayoría son ageótropos (finos, en ramillete, sin dirección), responda «No».",en:"If most are ageotropic (thin, tufted, without direction), answer 'No'.",fr:"Si la plupart sont agéotropes (grêles, en bouquet), répondre « Non ».",de:"Wenn die meisten ageotrop sind (dünn, büschelig, richtungslos), „Nein“ wählen."}},
 crown2:{t:"2e houppier",es:"¿Se está formando una segunda copa estructurada, encajada en la de origen o por debajo de ella?",en:"Is a structured second crown forming, nested in the original one or below it?",fr:"Un second houppier structuré se construit-il, dans l'ancien ou plus bas ?",de:"Bildet sich eine strukturierte zweite Krone, in der ursprünglichen oder darunter?"},
 top:{t:"sommet du tronc",es:"Punta del tronco: ¿está muerta, rota o cortada?",en:"Trunk tip: is it dead, broken or cut?",fr:"La pointe du tronc est-elle morte, cassée ou coupée ?",de:"Stammspitze: ist sie tot, gebrochen oder geschnitten?"},
 mod12p:{t:"module sommital",es:"Último módulo de la punta del tronco: ¿es de tipo 1 o 2?",en:"Last module at the trunk tip: is it type 1 or 2?",fr:"Le dernier module du tronc est-il de type 1 ou 2 ?",de:"Letztes Modul der Stammspitze: ist es Typ 1 oder 2?",
  h:{es:"Plátano, en su 2.º año: 1 solo vegetativo · 2 frutos y ramas · 3 frutos y relevo de verano · 4 un fruto sin relevo · 5 masculino.",en:"Plane, 2nd year: 1 vegetative only · 2 fruits and branches · 3 fruits and summer relay · 4 one fruit, no relay · 5 male.",fr:"Platane, 2e année : 1 végétatif · 2 fruits et rameaux · 3 fruits et relais estival · 4 un fruit, pas de relais · 5 mâle.",de:"Platane, 2. Jahr: 1 nur vegetativ · 2 Früchte und Äste · 3 Früchte und Sommertrieb · 4 eine Frucht ohne Folgetrieb · 5 männlich."}},
 mod12c:{t:"module sommital",es:"Último módulo de la punta del tronco: ¿es de tipo 1 o 2?",en:"Last module at the trunk tip: is it type 1 or 2?",fr:"Le dernier module du tronc est-il de type 1 ou 2 ?",de:"Letztes Modul der Stammspitze: ist es Typ 1 oder 2?",
  h:{es:"Castaño, en su 2.º año: 1 solo vegetativo · 2 castañas y ramas · 3 castañas y relevo por debajo · 4 masculino.",en:"Chestnut, 2nd year: 1 vegetative only · 2 chestnuts and branches · 3 chestnuts and relay below · 4 male.",fr:"Châtaignier, 2e année : 1 végétatif · 2 châtaignes et rameaux · 3 châtaignes et relais plus bas · 4 mâle.",de:"Kastanie, 2. Jahr: 1 nur vegetativ · 2 Kastanien und Äste · 3 Kastanien und Folgetrieb darunter · 4 männlich."}},
 nodom:{t:"dominance apicale",es:"Punta del árbol: ¿solo hay módulos de tipo 4 o 5, sin dominancia apical?",en:"Tree top: are there only type 4 or 5 modules, without apical dominance?",fr:"La cime ne porte-t-elle que des modules de type 4 ou 5, sans dominance apicale ?",de:"Baumspitze: gibt es nur Module vom Typ 4 oder 5, ohne Apikaldominanz?"},
 dom:{t:"dominance apicale",es:"Punta del árbol: ¿hay una dominancia apical clara?",en:"Tree top: is apical dominance clear?",fr:"La dominance apicale est-elle claire à la cime ?",de:"Baumspitze: ist die Apikaldominanz deutlich?"},
 tops:{t:"suppléants orthotropes",es:"Punta del tronco: ¿hay uno o más suplentes ortótropos con ramificación normal?",en:"Trunk tip: are there one or more orthotropic suppléants with normal branching?",fr:"Au moins un suppléant orthotrope bien ramifié est-il présent en haut du tronc ?",de:"Stammspitze: gibt es einen oder mehrere orthotrope Suppléants mit normaler Verzweigung?"},
 recent:{t:"mortalité ou cassure récente",es:"La muerte, la rotura o el corte del tronco, ¿ocurrió hace 1 año o menos?",en:"Did the trunk die, break or get cut 1 year ago or less?",fr:"La mort, la casse ou la coupe du tronc date-t-elle d'un an au plus ?",de:"Liegt Absterben, Bruch oder Schnitt des Stamms höchstens 1 Jahr zurück?"},
 relay:{t:"suppléants orthotropes",es:"¿Relevan al tronco uno o más suplentes ortótropos con ramificación normal?",en:"Is the trunk relayed by one or more orthotropic suppléants with normal branching?",fr:"Au moins un suppléant orthotrope bien ramifié prend-il le relais du tronc ?",de:"Wird der Stamm durch einen oder mehrere orthotrope Suppléants mit normaler Verzweigung ersetzt?"},
 vert:{t:"verticales et rectilignes",es:"Ramas de la cima de la copa de origen: ¿son verticales y rectas?",en:"Top branches of the original crown: are they vertical and straight?",fr:"Les branches de la cime d'origine montent-elles droit, à la verticale ?",de:"Obere Äste der Ursprungskrone: sind sie senkrecht und gerade?",
  h:{es:"Sirve para saber el estadio. Si no se puede ver, elija «No puedo saberlo»: se valora el estado sin precisar el estadio.",en:"This tells the stage. If it cannot be seen, choose 'Can't tell': the state is assessed without a stage.",fr:"Indique le stade. Si c'est invisible, choisir « Impossible à dire » : l'état est évalué sans stade.",de:"Zeigt das Stadium. Falls nicht sichtbar, „Nicht erkennbar“ wählen: der Zustand wird ohne Stadium bewertet."}},
 arcA:{t:"arcures affaissées",es:"Ramas de la cima: ¿forman arcures hundidas?",en:"Top branches: do they form sagging arcures?",fr:"Les branches de la cime retombent-elles en arcures affaissées ?",de:"Obere Äste: bilden sie abgesackte Arcures?",
  h:{es:"Arcures: ejes curvados hacia abajo y superpuestos. En la cima indican senescencia.",en:"Arcures: overlapping axes bent downwards. At the top they mean senescence.",fr:"Arcures : axes courbés vers le bas et superposés. À la cime, signe de sénescence.",de:"Arcures: übereinanderliegende, nach unten gebogene Achsen. Im Gipfel Zeichen der Seneszenz."}},
 arc5:{t:"arcures · modules de type 5",es:"Ramas de la cima: ¿forman arcures hechas de módulos de tipo 5 (masculinos)?",en:"Top branches: do they form arcures made of type 5 (male) modules?",fr:"À la cime, les arcures sont-elles faites de modules mâles (type 5) ?",de:"Obere Äste: bilden sie Arcures aus Modulen vom Typ 5 (männlich)?",
  h:{es:"Arcures: ejes curvados hacia abajo y superpuestos. En la cima indican senescencia.",en:"Arcures: overlapping axes bent downwards. At the top they mean senescence.",fr:"Arcures : axes courbés vers le bas et superposés. À la cime, signe de sénescence.",de:"Arcures: übereinanderliegende, nach unten gebogene Achsen. Im Gipfel Zeichen der Seneszenz."}},
 arc4:{t:"arcures · modules de type 4",es:"Ramas de la cima: ¿forman arcures hechas de módulos de tipo 4 (masculinos)?",en:"Top branches: do they form arcures made of type 4 (male) modules?",fr:"À la cime, les arcures sont-elles faites de modules mâles (type 4) ?",de:"Obere Äste: bilden sie Arcures aus Modulen vom Typ 4 (männlich)?",
  h:{es:"Arcures: ejes curvados hacia abajo y superpuestos. En la cima indican senescencia.",en:"Arcures: overlapping axes bent downwards. At the top they mean senescence.",fr:"Arcures : axes courbés vers le bas et superposés. À la cime, signe de sénescence.",de:"Arcures: übereinanderliegende, nach unten gebogene Achsen. Im Gipfel Zeichen der Seneszenz."}},
 h25:{t:"hors concurrence · vides · chicots",es:"Mitad superior de la copa de origen, sin competencia: ¿la mortalidad y los huecos por tocones ocupan el 25 % o más?",en:"Upper half of the original crown, out of competition: do mortality and gaps from stubs take up 25 % or more?",fr:"En haut du houppier d'origine, hors concurrence, mortalité et vides dus aux chicots atteignent-ils 25 % ?",de:"Obere Hälfte der Ursprungskrone, außer Konkurrenz: nehmen Mortalität und Lücken durch Stummel 25 % oder mehr ein?",
  h:{es:"No cuente lo muerto por sombra de los vecinos. Tocón: rama rota o cortada de más de 3 cm con la herida sin cerrar.",en:"Do not count what died from neighbours' shade. Stub: branch over 3 cm, broken or cut, with an open wound.",fr:"Ne pas compter ce qui est mort à l'ombre des voisins. Chicot : branche de plus de 3 cm, plaie non refermée.",de:"Durch Beschattung Abgestorbenes nicht zählen. Stummel: gebrochener oder geschnittener Ast über 3 cm mit offener Wunde."}},
 ramok:{t:"ramification normale / appauvrie",es:"Ramas de la cima: ¿tienen ramificación normal? (se toleran unas pocas empobrecidas)",en:"Top branches: is branching normal? (a few impoverished ones are tolerated)",fr:"Les branches de la cime se ramifient-elles normalement, à quelques exceptions près ?",de:"Obere Äste: ist die Verzweigung normal? (einige verarmte sind zulässig)",
  h:{es:"Empobrecida: eje con solo ramillas cortas, ejes largos sin ramificar o pérdida de dominancia apical.",en:"Impoverished: axis with only short twigs, long unbranched axes, or loss of apical dominance.",fr:"Appauvrie : axe à ramilles courtes seulement, axes longs non ramifiés ou perte de dominance apicale.",de:"Verarmt: Achse nur mit Kurztrieben, lange unverzweigte Achsen oder Verlust der Apikaldominanz."}},
 poor50:{t:"ramifications appauvries · suppléants orthotropes",es:"Ramificaciones empobrecidas: ¿más del 50 % están relevadas por suplentes ortótropos con ramificación normal?",en:"Impoverished branchings: are more than 50 % relayed by orthotropic suppléants with normal branching?",fr:"Des suppléants orthotropes bien ramifiés relaient-ils plus de la moitié des ramifications appauvries ?",de:"Verarmte Verzweigungen: werden mehr als 50 % durch orthotrope Suppléants mit normaler Verzweigung ersetzt?"},
 vol50:{t:"suppléants orthotropes · ramification normale",es:"¿Más del 50 % del volumen de la copa de origen se está reemplazando por suplentes ortótropos con ramificación normal?",en:"Is more than 50 % of the original crown volume being replaced by orthotropic suppléants with normal branching?",fr:"Des suppléants orthotropes bien ramifiés remplacent-ils plus de la moitié du houppier d'origine ?",de:"Werden mehr als 50 % des Volumens der Ursprungskrone durch orthotrope Suppléants mit normaler Verzweigung ersetzt?"},
 low50:{t:"zones dépérissantes · ramification normale",es:"Por debajo de las zonas que decaen: ¿quedan ramas de origen con al menos un 50 % de ramificación normal?",en:"Below the declining zones: are there original branches with at least 50 % normal branching?",fr:"Plus bas que les zones dépérissantes, des branches d'origine gardent-elles 50 % de ramification normale ?",de:"Unterhalb der absterbenden Zonen: gibt es Ursprungsäste mit mindestens 50 % normaler Verzweigung?"},
 /* abeto, Douglas, pícea */
 dmort:{t:"mortalité anormale · microphyllie",es:"Copa de origen, sin competencia: ¿hay mortalidad anormal, huecos por tocones, color anormal u hojas anormalmente pequeñas?",en:"Original crown, out of competition: is there abnormal mortality, gaps from stubs, abnormal colour or abnormally small needles?",fr:"Hors concurrence, voit-on mortalité anormale, vides, couleur anormale ou aiguilles trop petites ?",de:"Ursprungskrone, außer Konkurrenz: gibt es abnorme Mortalität, Lücken durch Stummel, abnorme Färbung oder abnorm kleine Nadeln?"},
 smort:{t:"mortalité anormale · coloration anormale",es:"Copa sin competencia: ¿hay mortalidad anormal o follaje de color anormal?",en:"Crown out of competition: is there abnormal mortality or abnormally coloured foliage?",fr:"Hors concurrence, voit-on de la mortalité anormale ou une couleur anormale du feuillage ?",de:"Krone außer Konkurrenz: gibt es abnorme Mortalität oder abnorm gefärbtes Laub?"},
 hide:{t:"feuillage · flèche",es:"Ramas bajo la flecha, sin competencia: ¿su follaje tapa casi todo el tronco?",en:"Branches below the leader, out of competition: does their foliage hide almost the whole trunk?",fr:"Sous la flèche, hors concurrence, le tronc est-il presque entièrement masqué par le feuillage ?",de:"Äste unter dem Leittrieb, außer Konkurrenz: verdeckt ihr Laub fast den ganzen Stamm?",
  h:{es:"Flecha: los seis últimos pisos de ramas de la cima.",en:"Leader: the six uppermost tiers of branches.",fr:"Flèche : les six étages de branches les plus hauts.",de:"Leittrieb: die sechs obersten Aststockwerke."}},
 lead:{t:"flèche",es:"Flecha: ¿está muerta, rota o cortada, con más del 75 % sin hojas o con color anormal?",en:"Leader: is it dead, broken or cut, more than 75 % defoliated, or abnormally coloured?",fr:"La flèche est-elle morte, cassée, dégarnie à plus de 75 % ou de couleur anormale ?",de:"Leittrieb: ist er tot, gebrochen oder geschnitten, zu über 75 % entnadelt oder abnorm gefärbt?",
  h:{es:"Flecha: los seis últimos pisos de ramas de la cima.",en:"Leader: the six uppermost tiers of branches.",fr:"Flèche : les six étages de branches les plus hauts.",de:"Leittrieb: die sechs obersten Aststockwerke."}},
 plag:{t:"suppléants plagiotropes",es:"Ramas y tronco sin competencia: ¿tienen suplentes plagiótropos con ramificación normal?",en:"Branches and trunk out of competition: do they bear plagiotropic suppléants with normal branching?",fr:"Hors concurrence, branches et tronc portent-ils des suppléants plagiotropes bien ramifiés ?",de:"Äste und Stamm außer Konkurrenz: tragen sie plagiotrope Suppléants mit normaler Verzweigung?"},
 many:{t:"nombreux",es:"¿Son numerosos?",en:"Are they numerous?",fr:"Y en a-t-il beaucoup ?",de:"Sind sie zahlreich?",
  h:{es:"Numerosos: en más de la mitad de las ramas y cubriendo más de un cuarto de su longitud; en el tronco, cuando lo tapan.",en:"Numerous: on more than half of the branches, covering over a quarter of their length; on the trunk, when they hide it.",fr:"Beaucoup : sur plus d'une branche sur deux et plus du quart de leur longueur ; sur le tronc, s'ils le masquent.",de:"Zahlreich: an mehr als der Hälfte der Äste und über mehr als ein Viertel ihrer Länge; am Stamm, wenn sie ihn verdecken."}},
 def75:{t:"déficit foliaire",es:"Copa entera: ¿falta el 75 % o más del follaje?",en:"Whole crown: is 75 % or more of the foliage missing?",fr:"Manque-t-il au moins 75 % du feuillage sur tout le houppier ?",de:"Ganze Krone: fehlen 75 % oder mehr des Laubs?"},
 leadrel:{t:"flèche relayée · suppléants orthotropes",es:"¿Relevan a la flecha uno o más suplentes ortótropos con ramificación normal?",en:"Is the leader relayed by one or more orthotropic suppléants with normal branching?",fr:"Au moins un suppléant orthotrope bien ramifié remplace-t-il la flèche ?",de:"Wird der Leittrieb durch einen oder mehrere orthotrope Suppléants mit normaler Verzweigung ersetzt?"},
 anyop:{t:"suppléants orthotropes ou plagiotropes",es:"Árbol entero: ¿hay suplentes ortótropos o plagiótropos con ramificación normal?",en:"Whole tree: are there orthotropic or plagiotropic suppléants with normal branching?",fr:"Trouve-t-on sur l'arbre des suppléants orthotropes ou plagiotropes bien ramifiés ?",de:"Ganzer Baum: gibt es ortho- oder plagiotrope Suppléants mit normaler Verzweigung?"},
 notch:{t:"échancrures du feuillage",es:"Copa bajo la flecha, sin competencia: ¿los entrantes del follaje llegan hasta el tronco?",en:"Crown below the leader, out of competition: do the foliage notches reach the trunk?",fr:"Sous la flèche, hors concurrence, les creux du feuillage vont-ils jusqu'au tronc ?",de:"Krone unter dem Leittrieb, außer Konkurrenz: reichen die Laubeinschnitte bis zum Stamm?"},
 twigs:{t:"rameaux",es:"Ramas sin competencia: ¿llevan ramillas en toda su longitud?",en:"Branches out of competition: do they bear twigs along their whole length?",fr:"Hors concurrence, les branches sont-elles garnies de rameaux d'un bout à l'autre ?",de:"Äste außer Konkurrenz: tragen sie Zweige auf ganzer Länge?"},
 twiglen:{t:"longueur des rameaux",es:"¿Las ramillas son más largas cuanto más cerca del tronco?",en:"Do the twigs get longer towards the trunk?",fr:"Les rameaux s'allongent-ils en se rapprochant du tronc ?",de:"Werden die Zweige zum Stamm hin länger?"},
 eplag:{t:"axes dédifférenciés · suppléants plagiotropes",es:"Esas ramas, ¿llevan ejes desdiferenciados o suplentes plagiótropos con ramificación normal?",en:"Do those branches bear dedifferentiated axes or plagiotropic suppléants with normal branching?",fr:"Ces branches ont-elles des axes dédifférenciés ou des suppléants plagiotropes bien ramifiés ?",de:"Tragen diese Äste dedifferenzierte Achsen oder plagiotrope Suppléants mit normaler Verzweigung?"},
 eleadrel:{t:"axes dédifférenciés · suppléants orthotropes",es:"¿Relevan a la flecha ejes desdiferenciados o suplentes ortótropos con ramificación normal?",en:"Is the leader relayed by dedifferentiated axes or orthotropic suppléants with normal branching?",fr:"Un axe dédifférencié ou un suppléant orthotrope bien ramifié remplace-t-il la flèche ?",de:"Wird der Leittrieb durch dedifferenzierte Achsen oder orthotrope Suppléants mit normaler Verzweigung ersetzt?"},
 eany:{t:"axes dédifférenciés · suppléants",es:"Árbol entero: ¿hay ejes desdiferenciados o suplentes (plagiótropos u ortótropos) con ramificación normal?",en:"Whole tree: are there dedifferentiated axes or suppléants (plagio- or orthotropic) with normal branching?",fr:"Trouve-t-on sur l'arbre des axes dédifférenciés ou des suppléants bien ramifiés ?",de:"Ganzer Baum: gibt es dedifferenzierte Achsen oder Suppléants (plagio- oder orthotrop) mit normaler Verzweigung?"},
 deadbr:{t:"branche entièrement morte",es:"Copa sin competencia: ¿hay al menos una rama completamente muerta?",en:"Crown out of competition: is at least one branch completely dead?",fr:"Hors concurrence, une branche au moins est-elle morte en entier ?",de:"Krone außer Konkurrenz: ist mindestens ein Ast völlig abgestorben?"},
 sop:{t:"suppléants orthotropes ou plagiotropes",es:"Ramas y tronco sin competencia: ¿tienen suplentes ortótropos o plagiótropos con ramificación normal?",en:"Branches and trunk out of competition: do they bear orthotropic or plagiotropic suppléants with normal branching?",fr:"Hors concurrence, branches et tronc portent-ils des suppléants ortho- ou plagiotropes bien ramifiés ?",de:"Äste und Stamm außer Konkurrenz: tragen sie ortho- oder plagiotrope Suppléants mit normaler Verzweigung?"},
 below:{t:"sous le houppier hors concurrence",es:"¿Los hay por debajo de la copa sin competencia?",en:"Are there any below the crown out of competition?",fr:"En trouve-t-on plus bas, dans la partie en concurrence ?",de:"Gibt es welche unterhalb der Krone außer Konkurrenz?"},
 /* pinos */
 string:{t:"plateau aplani · axes en ficelles",es:"Ramas de la cima: ¿forman una meseta aplanada hecha de ejes en cordel?",en:"Top branches: do they form a flat plateau made of string-like axes?",fr:"La cime est-elle un plateau aplani, fait d'axes en ficelles ?",de:"Obere Äste: bilden sie ein flaches Plateau aus schnurartigen Achsen?",
  h:{es:"Ejes en cordel: finos, blandos, casi sin ramificar. Es la forma del pino senescente.",en:"String-like axes: thin, limp, hardly branched. This is the senescent pine shape.",fr:"Axes en ficelles : fins, souples, presque sans rameaux. C'est la forme du pin sénescent.",de:"Schnurartige Achsen: dünn, schlaff, kaum verzweigt. So sieht eine seneszente Kiefer aus."}},
 pyr:{t:"contour du houppier",es:"Contorno de la copa de origen: ¿es piramidal?",en:"Outline of the original crown: is it pyramidal?",fr:"Le houppier d'origine a-t-il un contour en pyramide ?",de:"Umriss der Ursprungskrone: ist er pyramidal?",
  h:{es:"Piramidal: joven. Si no lo es, las preguntas siguientes distinguen adulto, maduro y senescente.",en:"Pyramidal: young. If not, the next questions separate adult, mature and senescent.",fr:"Pyramide : jeune. Sinon, la suite distingue adulte, mature et sénescent.",de:"Pyramidal: jung. Sonst unterscheiden die nächsten Fragen adult, reif und seneszent."}},
 ptop:{t:"sommet de l'arbre",es:"Punta del árbol: ¿está muerta, rota o cortada?",en:"Tree top: is it dead, broken or cut?",fr:"La pointe de l'arbre est-elle morte, cassée ou coupée ?",de:"Baumspitze: ist sie tot, gebrochen oder geschnitten?"},
 pram:{t:"ramification normale / appauvrie",es:"Copa sin competencia: ¿tiene ramificación normal?",en:"Crown out of competition: is branching normal?",fr:"Hors concurrence, la ramification est-elle normale ?",de:"Krone außer Konkurrenz: ist die Verzweigung normal?"},
 p25:{t:"mortalité · vides · chicots",es:"Copa sin competencia: ¿la mortalidad y los huecos por tocones ocupan el 25 % o más?",en:"Crown out of competition: do mortality and gaps from stubs take up 25 % or more?",fr:"Hors concurrence, mortalité et vides dus aux chicots atteignent-ils 25 % ?",de:"Krone außer Konkurrenz: nehmen Mortalität und Lücken durch Stummel 25 % oder mehr ein?"},
 p75:{t:"mortalité · vides · chicots",es:"Copa entera: ¿la mortalidad y los huecos por tocones ocupan el 75 % o más?",en:"Whole crown: do mortality and gaps from stubs take up 75 % or more?",fr:"Sur tout le houppier, mortalité et vides dus aux chicots atteignent-ils 75 % ?",de:"Ganze Krone: nehmen Mortalität und Lücken durch Stummel 75 % oder mehr ein?"},
 leaddom:{t:"flèche · dominance apicale",es:"Flecha: ¿tiene una dominancia apical clara?",en:"Leader: is its apical dominance clear?",fr:"La flèche garde-t-elle une dominance apicale claire ?",de:"Leittrieb: ist seine Apikaldominanz deutlich?"},
 ptoprel:{t:"axes dédifférenciés",es:"¿Relevan a la punta uno o más ejes desdiferenciados con ramificación normal?",en:"Is the top relayed by one or more dedifferentiated axes with normal branching?",fr:"Au moins un axe dédifférencié bien ramifié remplace-t-il la pointe ?",de:"Wird die Spitze durch eine oder mehrere dedifferenzierte Achsen mit normaler Verzweigung ersetzt?"},
 orig50:{t:"branches d'origine",es:"Copa entera: ¿quedan ramas de origen con al menos un 50 % de ramificación normal?",en:"Whole crown: are there original branches with at least 50 % normal branching?",fr:"Reste-t-il des branches d'origine gardant 50 % de ramification normale ?",de:"Ganze Krone: gibt es Ursprungsäste mit mindestens 50 % normaler Verzweigung?"},
 below25z:{t:"sous la zone morte",es:"Por debajo de la zona muerta: ¿la mortalidad y los huecos por tocones ocupan el 25 % o más?",en:"Below the dead zone: do mortality and gaps from stubs take up 25 % or more?",fr:"Plus bas que la zone morte, mortalité et vides dus aux chicots atteignent-ils 25 % ?",de:"Unterhalb der toten Zone: nehmen Mortalität und Lücken durch Stummel 25 % oder mehr ein?"},
 below25:{t:"sous les zones dépérissantes",es:"Por debajo de las zonas que decaen: ¿la mortalidad y los huecos por tocones ocupan el 25 % o más?",en:"Below the declining zones: do mortality and gaps from stubs take up 25 % or more?",fr:"Plus bas que les zones dépérissantes, mortalité et vides dus aux chicots atteignent-ils 25 % ?",de:"Unterhalb der absterbenden Zonen: nehmen Mortalität und Lücken durch Stummel 25 % oder mehr ein?"},
 brush:{t:"plateau en brosse",es:"Ramas de la cima: ¿forman una meseta en cepillo, con ejes erguidos?",en:"Top branches: do they form a brush-like plateau of upright axes?",fr:"La cime est-elle un plateau en brosse, aux axes dressés ?",de:"Obere Äste: bilden sie ein bürstenartiges Plateau aus aufrechten Achsen?",
  h:{es:"Sí: pino maduro. No (copa en cúpula): pino adulto.",en:"Yes: mature pine. No (dome-shaped crown): adult pine.",fr:"Oui : pin mature. Non (houppier en dôme) : pin adulte.",de:"Ja: reife Kiefer. Nein (Kuppelkrone): adulte Kiefer."}},
 paxes:{t:"axes morts · coloration anormale",es:"Mitad superior de la copa, sin competencia: ¿hay ejes muertos, rotos o cortados, o follaje de color anormal?",en:"Upper half of the crown, out of competition: are there dead, broken or cut axes, or abnormally coloured foliage?",fr:"En haut du houppier, hors concurrence, voit-on des axes morts, cassés, coupés ou de couleur anormale ?",de:"Obere Kronenhälfte, außer Konkurrenz: gibt es tote, gebrochene oder geschnittene Achsen oder abnorm gefärbtes Laub?"},
 pdz50:{t:"zones dépérissantes · axes dédifférenciés",es:"Zonas que decaen: ¿más del 50 % están relevadas por ejes desdiferenciados con ramificación normal?",en:"Declining zones: are more than 50 % relayed by dedifferentiated axes with normal branching?",fr:"Des axes dédifférenciés bien ramifiés relaient-ils plus de la moitié des zones dépérissantes ?",de:"Absterbende Zonen: werden mehr als 50 % durch dedifferenzierte Achsen mit normaler Verzweigung ersetzt?"},
 /* cedro */
 c25:{t:"axes morts · microphyllie",es:"Mitad superior de la copa, sin competencia: ¿los ejes muertos, huecos por tocones, color anormal u hojas pequeñas ocupan el 25 % o más?",en:"Upper half of the crown, out of competition: do dead axes, gaps from stubs, abnormal colour or small needles take up 25 % or more?",fr:"En haut du houppier, hors concurrence, axes morts, vides, couleur anormale ou petites aiguilles atteignent-ils 25 % ?",de:"Obere Kronenhälfte, außer Konkurrenz: nehmen tote Achsen, Lücken durch Stummel, abnorme Färbung oder kleine Nadeln 25 % oder mehr ein?"},
 c75:{t:"axes morts · microphyllie",es:"Copa entera: ¿los ejes muertos, huecos por tocones, color anormal u hojas pequeñas ocupan el 75 % o más?",en:"Whole crown: do dead axes, gaps from stubs, abnormal colour or small needles take up 75 % or more?",fr:"Sur tout le houppier, axes morts, vides, couleur anormale ou petites aiguilles atteignent-ils 75 % ?",de:"Ganze Krone: nehmen tote Achsen, Lücken durch Stummel, abnorme Färbung oder kleine Nadeln 75 % oder mehr ein?"},
 ord:{t:"rameaux longs, ramilles, rameaux courts",es:"¿Están todos los niveles de ramificación: tronco, ramas, ramos largos, ramillas y ramos cortos?",en:"Are all branching levels present: trunk, branches, long shoots, twigs and short shoots?",fr:"Tous les niveaux sont-ils là : tronc, branches, rameaux longs, ramilles, rameaux courts ?",de:"Sind alle Verzweigungsstufen vorhanden: Stamm, Äste, Langtriebe, Zweige und Kurztriebe?"},
 t1:{t:"pousses annuelles n et n-1",es:"Flecha o flechas: ¿los brotes de este año y del anterior son de tipo 1?",en:"Leader or leaders: are this year's and last year's shoots type 1?",fr:"Sur la ou les flèches, les pousses de l'année et de l'an passé sont-elles de type 1 ?",de:"Leittrieb(e): sind der diesjährige und der letztjährige Trieb vom Typ 1?",
  h:{es:"Tipo 1: con ramos largos inmediatos y diferidos, además de ramos cortos. Es el más vigoroso.",en:"Type 1: with immediate and delayed long shoots, plus short shoots. The most vigorous.",fr:"Type 1 : rameaux longs immédiats et différés, plus des rameaux courts. Le plus vigoureux.",de:"Typ 1: mit sofortigen und verzögerten Langtrieben sowie Kurztrieben. Der kräftigste."}},
 clow:{t:"pousses de type 1 ou 2",es:"Por debajo de la zona que decae: ¿quedan ramas de origen con al menos un 50 % de brotes de tipo 1 o 2?",en:"Below the declining zone: are there original branches with at least 50 % type 1 or 2 shoots?",fr:"Plus bas que la zone dépérissante, des branches d'origine gardent-elles 50 % de pousses de type 1 ou 2 ?",de:"Unterhalb der absterbenden Zone: gibt es Ursprungsäste mit mindestens 50 % Trieben vom Typ 1 oder 2?",
  h:{es:"Brotes de este año y del anterior. Tipo 1: ramos largos inmediatos y diferidos. Tipo 2: ramos largos solo diferidos.",en:"This year's and last year's shoots. Type 1: immediate and delayed long shoots. Type 2: delayed long shoots only.",fr:"Pousses de l'année et de l'an passé. Type 1 : rameaux longs immédiats et différés. Type 2 : différés seulement.",de:"Diesjährige und letztjährige Triebe. Typ 1: sofortige und verzögerte Langtriebe. Typ 2: nur verzögerte."}},
 t4:{t:"pousses de type 4",es:"Árbol entero: ¿los brotes de este año y del anterior son de tipo 4 (todos ramos cortos)?",en:"Whole tree: are this year's and last year's shoots type 4 (all short shoots)?",fr:"Sur tout l'arbre, les deux dernières pousses sont-elles réduites à des rameaux courts (type 4) ?",de:"Ganzer Baum: sind der diesjährige und der letztjährige Trieb vom Typ 4 (nur Kurztriebe)?"},
 cplat:{t:"plateau · branches maîtresses en fourches",es:"Ramas de la cima: ¿forman una meseta hecha de ramas maestras duplicadas en horquillas?",en:"Top branches: do they form a plateau made of main branches duplicated into forks?",fr:"La cime est-elle un plateau, bâti de branches maîtresses qui se dupliquent en fourches ?",de:"Obere Äste: bilden sie ein Plateau aus gegabelten Hauptästen?"},
 cpoor50:{t:"ramifications appauvries · suppléants",es:"Ramificaciones empobrecidas: ¿más del 50 % están relevadas por suplentes ortótropos o plagiótropos con ramificación normal?",en:"Impoverished branchings: are more than 50 % relayed by orthotropic or plagiotropic suppléants with normal branching?",fr:"Des suppléants ortho- ou plagiotropes bien ramifiés relaient-ils plus de la moitié des ramifications appauvries ?",de:"Verarmte Verzweigungen: werden mehr als 50 % durch ortho- oder plagiotrope Suppléants mit normaler Verzweigung ersetzt?"},
 cvol50:{t:"suppléants orthotropes ou plagiotropes",es:"¿Más del 50 % del volumen de la copa de origen se está reemplazando por suplentes ortótropos o plagiótropos con ramificación normal?",en:"Is more than 50 % of the original crown volume being replaced by orthotropic or plagiotropic suppléants with normal branching?",fr:"Des suppléants ortho- ou plagiotropes bien ramifiés remplacent-ils plus de la moitié du houppier d'origine ?",de:"Werden mehr als 50 % des Volumens der Ursprungskrone durch ortho- oder plagiotrope Suppléants mit normaler Verzweigung ersetzt?"},
};
const KANS = {
  y:{es:"Sí",en:"Yes",fr:"Oui",de:"Ja"}, n:{es:"No",en:"No",fr:"Non",de:"Nein"},
  u:{es:"No puedo saberlo",en:"Can't tell",fr:"Impossible à dire",de:"Nicht erkennbar"},
};
const kTx=o=>!o?'':(o[LANG]||o.es);

/* Nodo: [pregunta, destino si SÍ, destino si NO, destino si no se puede saber]
   Destino: 'nodo' · 'nodo@Estadio' · '=CÓDIGO' (resultado) */
const SP_='Sin precisar';
const adultBroadleaf=(arc,rp)=>({          // plátano 4/4 · robles y haya · castaño 2/2
  a1:['vert','a3@Adulto','a2','a3@'+SP_],
  a2:[arc,'=Sn','a3@Maduro'],
  a3:['h25','a6','a4'],
  a4:['ramok','=ASa','a5'],
  a5:['poor50','=AR1','=AS1'],
  a6:['vol50','=AR2','a7'],
  a7:['crown2','=AD',rp?'a8':'a9'],
  ...(rp?{a8:['low50','=ARp','a9']}:{}),
  a9:['abs','=AI2','a10'],
  a10:['s25','=AS2','=AI1'],
});
const youngBroadleaf=(mod,j3)=>({          // plátano 3/4 · castaño 1/2
  j1:['top','j5','j2'],
  j2:[mod,'=JSa','j3'],
  j3,
  j4:['tops','=JR1','=JS2'],
  j5:['recent','=JS3','j6'],
  j6:['relay','=JR2','j7'],
  j7:['abs','=JI2','j8'],
  j8:['s25','=JS4','=JI1'],
});
const KPDF='https://www.cnpf.fr/sites/socle/files/';
const KEYS = {
 platane:{title:{es:"Plátano común",en:"London plane",fr:"Platane commun",de:"Gewöhnliche Platane"},page:"34-41",pdf:KPDF+'2025-03/Clefs%20Guide%20ARCHI%20v10%20PLATANE.pdf',start:'n1',nodes:{
  n1:['alive','p1','=M'],
  p1:['arch','p2','p8'],
  p2:['kept','p5','p3'],
  p3:['domgr','p4','=FdS'],
  p4:['dens','a1','=FdS'],
  p5:['fmort','p7','p6'],
  p6:['annual','=FaSa','p6b'],
  p6b:['indr','=FaSa','=FaS'],
  p7:['frelay','=FaR','p7b'],
  p7b:['f75','=FaI','=FaS'],
  p8:['topped','e1','p9'],
  p9:['fork','a1','j1'],
  e1:['roots','=C','e2'],
  e2:['erep','=FeR','e3'],
  e3:['ecrown2','=FeD','e4'],
  e4:['erecent','=FeS1','e5'],
  e5:['abs','=FeI2','e6'],
  e6:['s25','=FeS2','=FeI1'],
  ...youngBroadleaf('mod12p',['nodom','j4','=JS1']), ...adultBroadleaf('arc5',false)}},
 chenes:{title:{es:"Robles y haya",en:"Oaks and beech",fr:"Chênes et hêtre",de:"Eichen und Buche"},page:"42-43",pdf:KPDF+'2025-03/Clefs%20Guide%20ARCHI%20v10%20CHENES%20HETRE.pdf',start:'n1',nodes:{
  n1:['alive','r1','=M'],
  r1:['roots','=C','a1'],
  ...adultBroadleaf('arcA',true)}},
 chataignier:{title:{es:"Castaño",en:"Sweet chestnut",fr:"Châtaignier",de:"Edelkastanie"},page:"44-47",pdf:KPDF+'2025-03/Clefs%20Guide%20ARCHI%20v10%20CHATAIGNIER.pdf',start:'n1',nodes:{
  n1:['alive','r1','=M'],
  r1:['roots','=C','p9'],
  p9:['fork','a1','j1'],
  ...youngBroadleaf('mod12c',['dom','=JS1','j4']), ...adultBroadleaf('arc4',false)}},
 cedre:{title:{es:"Cedro del Atlas",en:"Atlas cedar",fr:"Cèdre de l'Atlas",de:"Atlaszeder"},page:"48-51",pdf:KPDF+'2025-07/Clef%20ARCHI%20C%C3%A8dre-version%20guide%20de%20poche.pdf',start:'n1',nodes:{
  n1:['alive','c1','=M'],
  c1:['pyr','y1@Joven','o1','y1@'+SP_],
  y1:['c25','y5','y2'],
  y2:['ord','y3','y4'],
  y3:['t1','=JSa','=JS1'],
  y4:['tops','=JR1','=JS2'],
  y5:['vol50','=JR2','y6'],
  y6:['clow','=JRp','y7'],
  y7:['t4','=JI2','y8'],
  y8:['c75','=JI1','=JS3'],
  o1:['cplat','o2','o3@Adulto','o3@'+SP_],
  o2:['t4','=Sn','o3@Maduro'],
  o3:['c25','o6','o4'],
  o4:['ramok','=ASa','o5'],
  o5:['cpoor50','=AR1','=AS1'],
  o6:['cvol50','=AR2','o7'],
  o7:['crown2','=AD','o8'],
  o8:['clow','=ARp','o9'],
  o9:['t4','=AI2','o10'],
  o10:['c75','=AI1','=AS2']}},
 pins:{title:{es:"Pinos",en:"Pines",fr:"Pins",de:"Kiefern"},page:"52-55",pdf:KPDF+'2025-03/Clefs%20Guide%20ARCHI%20v10%20PINS.pdf',start:'n1',nodes:{
  n1:['alive','c1','m1'],
  m1:['string','=Mn','=Mp','=M'],
  c1:['pyr','y1@Joven','o1','y1@'+SP_],
  y1:['ptop','y6','y2'],
  y2:['pram','y3','y5'],
  y3:['p25','=JS2','y4'],
  y4:['leaddom','=JSa','=JS1'],
  y5:['p75','=JI1','=JS3'],
  y6:['ptoprel','=JR','y7'],
  y7:['orig50','y9','y8'],
  y8:['p75','=JI2','=JS4'],
  y9:['below25z','=JS5','=JRp'],
  o1:['string','=Sn','o2','o3@'+SP_],
  o2:['brush','o3@Maduro','o3@Adulto','o3@'+SP_],
  o3:['paxes','o7','o4'],
  o4:['pram','o5','o6'],
  o5:['p25','=AS1','=ASa'],
  o6:['p75','=AI1','=AS2'],
  o7:['pdz50','=AR','o8'],
  o8:['low50','o10','o9'],
  o9:['p75','=AI2','=AS3'],
  o10:['below25','=AS4','=ARp']}},
 sapin:{title:{es:"Abeto blanco",en:"Silver fir",fr:"Sapin pectiné",de:"Weißtanne"},page:"56-57",pdf:KPDF+'2025-03/Clefs%20Guide%20ARCHI%20v10%20SAPIN%20PECTINE.pdf',start:'n1',adult:true,nodes:{
  n1:['alive','s1@Adulto','=M'],
  s1:['smort','s3','s2'],
  s2:['hide','=ASa','s5'],
  s3:['hide','s5','s4'],
  s4:['deadbr','s8','s5'],
  s5:['sop','s6','s7'],
  s6:['many','=AR','=AS1'],
  s7:['below','=AS3','=AS2'],
  s8:['crown2','=AD','s9'],
  s9:['anyop','s10','=AI2'],
  s10:['many','=AS4','=AI1']}},
 douglas:{title:{es:"Abeto de Douglas",en:"Douglas fir",fr:"Douglas",de:"Douglasie"},page:"58-59",pdf:KPDF+'2025-03/Clefs%20Guide%20ARCHI%20v10%20DOUGLAS.pdf',start:'n1',adult:true,nodes:{
  n1:['alive','d1@Adulto','=M'],
  d1:['dmort','d3','d2'],
  d2:['hide','=ASa','d4'],
  d3:['lead','d7','d4'],
  d4:['plag','d5','d6'],
  d5:['many','=AR1','=AS1'],
  d6:['def75','=AI1','=AS2'],
  d7:['leadrel','=AR2','d8'],
  d8:['crown2','=AD','d9'],
  d9:['anyop','=AS4','d10'],
  d10:['def75','=AI2','=AS3']}},
 epicea:{title:{es:"Pícea común",en:"Norway spruce",fr:"Épicéa commun",de:"Gemeine Fichte"},page:"60-61",pdf:KPDF+'2025-03/Clefs%20Guide%20ARCHI%20v10%20EPICEA.pdf',start:'n1',adult:true,nodes:{
  n1:['alive','e1@Adulto','=M'],
  e1:['lead','e8','e2'],
  e2:['notch','e3','=ASa'],
  e3:['twigs','e4','e5'],
  e4:['twiglen','=AS2','=AS3'],
  e5:['eplag','e6','e7'],
  e6:['many','=AR1','=AS1'],
  e7:['def75','=AI1','=AS4'],
  e8:['eleadrel','=AR2','e9'],
  e9:['crown2','=AD','e10'],
  e10:['eany','=AS6','e11'],
  e11:['def75','=AI2','=AS5']}},
};
const KEY_VER=20;   // versión de la app desde la que las claves siguen las oficiales
const kIdx={y:1,n:2,u:3};
/* estadio que acompaña a un código; el prefijo A vale para adultos y maduros */
function stageOfCode(code,stage){
  if(code==='M'||code==='C') return '—';
  if(code==='Mn') return 'Muerte natural';
  if(code==='Mp') return 'Muerte prematura';
  if(code==='Sn') return 'Senescente';
  if(/^Fa/.test(code)) return 'Forma arquitecturada';
  if(/^Fe/.test(code)) return 'Forma desmochada';
  if(/^Fd/.test(code)) return 'Forma abandonada';
  return stage||(code[0]==='J'?'Joven':'Adulto');
}
/* recorre una clave con una lista de respuestas ('y','n','u'); null si no encaja */
function walkKey(keyId, answers){
  const key=KEYS[keyId]; if(!key||!Array.isArray(answers)) return null;
  let node=key.start, stage=null; const steps=[];
  for(const a of answers){
    const nd=key.nodes[node]; if(!nd||!kIdx[a]) return null;
    const to=nd[kIdx[a]]; if(!to) return null;
    steps.push({node, q:nd[0], a, stage});
    if(to[0]==='='){ const code=to.slice(1); return {steps, code, stage:stageOfCode(code,stage), done:steps.length===answers.length}; }
    const [n,s]=to.split('@'); node=n; if(s) stage=s;
  }
  return {steps, node, stage, done:false};
}
/* recorrido legible: [[pregunta, respuesta], …] en el idioma activo */
function pathRows(clave){
  const w=clave&&walkKey(clave.k,clave.p); if(!w||!w.code) return [];
  return w.steps.map(s=>[kTx(KQ[s.q]), kTx(KANS[s.a])]);
}

/* ============================================================
   ESPECIES NO CONTEMPLADAS — mapeo a especie-tipo (guide p. 5:
   usar la clave de una especie próxima por género/familia/arquitectura;
   en su defecto, esquematizar). 'na' = ARCHI no aplicable.
   ============================================================ */
const NONKEY = [
  {n:"Jacarandá", sci:"Jacaranda mimosifolia", fam:"Bignoniaceae",
   analog:"Frondosa decurrente — esquematización; orientación: clave de Plátano/Robles",
   note:"Sin clave ARCHI ni especie próxima por género/familia. Vía oficial: esquematización (imágenes nº 1 + nº 2)."},
  {n:"Naranjo amargo", sci:"Citrus aurantium", fam:"Rutaceae",
   analog:"Frondosa perennifolia — esquematización; orientación: Encina (Quercus ilex)",
   note:"Sin clave; copa densa perennifolia. Esquematizar con cautela."},
  {n:"Almez / Lironero", sci:"Celtis australis", fam:"Cannabaceae",
   analog:"Modelo de Troll — esquematización; «suplentes verticales» sustituye a «ortótropos»",
   note:"La guía cita el Micocoulier (=almez) como modelo de Troll: el tronco se edifica por apilamiento de módulos plagiótropos. Use el marcador «suplentes verticales»."},
  {n:"Olmo", sci:"Ulmus minor / U. pumila", fam:"Ulmaceae",
   analog:"Modelo de Troll — esquematización; «suplentes verticales»",
   note:"La guía cita el Orme (=olmo) como modelo de Troll. Esquematizar."},
  {n:"Tilo", sci:"Tilia spp.", fam:"Malvaceae",
   analog:"Modelo de Troll — esquematización; «suplentes verticales»",
   note:"La guía cita el Tilleul (=tilo) como modelo de Troll. Esquematizar."},
  {n:"Sófora / Acacia del Japón", sci:"Styphnolobium japonicum", fam:"Fabaceae",
   analog:"Modelo de Troll — esquematización; «suplentes verticales»",
   note:"La guía cita el Sophora como modelo de Troll. Esquematizar."},
  {n:"Castaño de Indias", sci:"Aesculus hippocastanum", fam:"Sapindaceae",
   analog:"Frondosa decurrente — esquematización; orientación: Castaño/Plátano",
   note:"La guía cita el Marronnier: las arcures tienden a evolucionar hacia ejes en cordel. Esquematizar."},
  {n:"Tipuana / Palo rosa", sci:"Tipuana tipu", fam:"Fabaceae",
   analog:"Frondosa decurrente — esquematización; orientación: Plátano/Robles",
   note:"Sin clave. Frondosa decurrente con fuerte reiteración. Esquematizar."},
  {n:"Braquiquito", sci:"Brachychiton populneus", fam:"Malvaceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Esquematizar."},
  {n:"Melia / Cinamomo", sci:"Melia azedarach", fam:"Meliaceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Esquematizar."},
  {n:"Catalpa", sci:"Catalpa bignonioides", fam:"Bignoniaceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Esquematizar."},
  {n:"Falsa acacia / Robinia", sci:"Robinia pseudoacacia", fam:"Fabaceae",
   analog:"Frondosa con reiteración fuerte — esquematización; orientación: Plátano",
   note:"Sin clave. Gran capacidad de reiteración (suplentes). Esquematizar; tendencia a colonia."},
  {n:"Acacia de tres espinas", sci:"Gleditsia triacanthos", fam:"Fabaceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Esquematizar."},
  {n:"Fresno", sci:"Fraxinus angustifolia / excelsior", fam:"Oleaceae",
   analog:"Frondosa decurrente — esquematización; orientación: Robles",
   note:"Sin clave. Esquematizar."},
  {n:"Arce", sci:"Acer spp.", fam:"Sapindaceae",
   analog:"Frondosa decurrente — esquematización; orientación: Robles",
   note:"Sin clave. Esquematizar."},
  {n:"Álamo / Chopo", sci:"Populus spp.", fam:"Salicaceae",
   analog:"Frondosa con reiteración fuerte — esquematización; orientación: Plátano",
   note:"Sin clave. Esquematizar."},
  {n:"Sauce", sci:"Salix spp.", fam:"Salicaceae",
   analog:"Frondosa con reiteración fuerte — esquematización; orientación: Plátano",
   note:"Sin clave. Esquematizar."},
  {n:"Morera", sci:"Morus spp.", fam:"Moraceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Esquematizar."},
  {n:"Ficus / Higuera de Bahía", sci:"Ficus macrophylla / F. microcarpa", fam:"Moraceae",
   analog:"Frondosa — esquematización; vigilar raíces internas/aéreas (colonia)",
   note:"Sin clave. Las raíces internas/aéreas pueden derivar en colonia. Esquematizar."},
  {n:"Olivo (ornamental)", sci:"Olea europaea", fam:"Oleaceae",
   analog:"Frondosa perennifolia — esquematización; orientación: Encina",
   note:"Sin clave. Gran longevidad y reiteración. Esquematizar."},
  {n:"Ginkgo", sci:"Ginkgo biloba", fam:"Ginkgoaceae",
   analog:"Decurrente caducifolia — esquematización; orientación: frondosa",
   note:"Gimnosperma de porte decurrente. Sin clave. Esquematizar."},
  {n:"Liquidámbar", sci:"Liquidambar styraciflua", fam:"Altingiaceae",
   analog:"Frondosa decurrente — esquematización; orientación: Robles",
   note:"Sin clave. Esquematizar."},
  {n:"Árbol del amor", sci:"Cercis siliquastrum", fam:"Fabaceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Porte tortuoso; esquematizar."},
  {n:"Júpiter / crespón", sci:"Lagerstroemia indica", fam:"Lythraceae",
   analog:"Arbolillo — esquematización", note:"Sin clave. Frecuente su desmochado; esquematizar."},
  {n:"Jabonero de China", sci:"Koelreuteria paniculata", fam:"Sapindaceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Esquematizar."},
  {n:"Paulonia", sci:"Paulownia tomentosa", fam:"Paulowniaceae",
   analog:"Frondosa con reiteración fuerte — esquematización; orientación: Plátano",
   note:"Sin clave. Crecimiento muy rápido y reiteración fuerte. Esquematizar."},
  {n:"Acacia de Constantinopla", sci:"Albizia julibrissin", fam:"Fabaceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Copa aparasolada; esquematizar."},
  {n:"Falso pimentero", sci:"Schinus molle", fam:"Anacardiaceae",
   analog:"Frondosa perennifolia llorona — esquematización", note:"Sin clave. Porte péndulo; esquematizar."},
  {n:"Aligustre del Japón", sci:"Ligustrum lucidum", fam:"Oleaceae",
   analog:"Frondosa perennifolia — esquematización; orientación: Encina",
   note:"Sin clave. Esquematizar."},
  {n:"Magnolio", sci:"Magnolia grandiflora", fam:"Magnoliaceae",
   analog:"Frondosa perennifolia — esquematización", note:"Sin clave. Esquematizar."},
  {n:"Algarrobo", sci:"Ceratonia siliqua", fam:"Fabaceae",
   analog:"Frondosa perennifolia — esquematización; orientación: Encina",
   note:"Sin clave. Esquematizar."},
  {n:"Ailanto", sci:"Ailanthus altissima", fam:"Simaroubaceae",
   analog:"Frondosa con reiteración fuerte — esquematización; orientación: Plátano",
   note:"Sin clave (especie invasora). Gran capacidad de rebrote/colonia. Esquematizar."},
  {n:"Eucalipto", sci:"Eucalyptus spp.", fam:"Myrtaceae",
   analog:"Frondosa perennifolia con reiteración fuerte — esquematización",
   note:"Sin clave. Lignotúber y reiteración marcada; vigilar tendencia a colonia. Esquematizar."},
  {n:"Grevillea", sci:"Grevillea robusta", fam:"Proteaceae",
   analog:"Frondosa — esquematización", note:"Sin clave. Esquematizar."},
  {n:"Ombú / bella sombra", sci:"Phytolacca dioica", fam:"Phytolaccaceae",
   analog:"Porte arbóreo atípico — esquematización con cautela",
   note:"Crecimiento secundario anómalo (madera blanda, no verdadera). Aplicar ARCHI con mucha cautela; interpretar solo como orientación."},
  {n:"Cipreses / Tuyas", sci:"Cupressus, Thuja, Chamaecyparis", fam:"Cupressaceae",
   analog:"Conífera monopódica — esquematización (términos de conífera); orientación: Cedro/Pinos",
   note:"Sin clave. Esquematizar con la terminología de coníferas."},
  /* No evaluables con ARCHI */
  {n:"Palmeras (Phoenix, Washingtonia, Chamaerops, Trachycarpus…)", sci:"Arecaceae",
   na:true, note:"ARCHI NO es aplicable: las palmeras son monocotiledóneas sin crecimiento secundario ni arquitectura ramificada en el sentido del método (no hay duplicación, horquillas, suplentes ni reiteración valorables)."},
  {n:"Drago, Yuca, Cica", sci:"Dracaena, Yucca, Cycas", na:true,
   note:"ARCHI NO es aplicable: porte arborescente sin la arquitectura ramificada (duplicación/reiteración) que el método analiza."},
];

/* ============================================================
   GUÍA DE USO (condiciones de observación, guide p. 4-8)
   ============================================================ */
const HOWTO = [
  ["Solo dominantes o codominantes","La clave solo se aplica a sujetos dominantes o codominantes y con buena visibilidad de la copa. Inservible con lluvia, niebla, nieve sobre las ramas o mucho muérdago."],
  ["Distancia ≈ altura del árbol","Sitúese a una distancia aproximadamente igual a la altura del árbol y rodéelo para elegir el mejor ángulo. En masas densas, sume observaciones parciales; en montaña, posición aguas arriba."],
  ["Época","En cualquier estación; en caducifolios, el invierno evita el estorbo del follaje. Tras una perturbación reciente (clareo, fuego, retirada de liana…), espere 2-3 años antes de la primera notación."],
  ["Doble imagen","Imagen nº 1 (tronco, ramas maestras, arcures, ramificación, mortalidad anormal) = cómo se construye. Imagen nº 2 (suplentes, rodetes, raíces internas) = cómo reacciona. ARCHI cruza ambas: estadio + estado."],
  ["Qué da y qué no da ARCHI","Orienta sobre la vitalidad y la reversibilidad del decaimiento. No determina las causas ni evalúa la estabilidad mecánica: cuando la seguridad esté en juego, combine con análisis de riesgos, biomecánica y diagnóstico de causas."],
  ["Material útil","Prismáticos 10×42, cámara de fotos (repetir el mismo encuadre para el seguimiento) y trabajo en binomio (seguridad e intercambio de apreciaciones)."],
];

/* ============================================================
   MOTOR — recorrido de clave (overlay guiado)
   ============================================================ */





/* ============================================================
   INTEGRACIÓN con el formulario Evaluar
   ============================================================ */

/* Inserta las especies ornamentales (sin clave) y no evaluables en el selector */
function injectNonKeySpecies(){
  const orn={g:"Ornamentales sin clave ARCHI", items:[]}, noev={g:"No evaluables con ARCHI", items:[]};
  NONKEY.forEach(o=>{ (o.na?noev:orn).items.push({n:o.n, sci:o.sci, t:/Cipreses/.test(o.n)?"conifere":"feuillu", dup:true, nk:!o.na, na:!!o.na, nkAnalog:o.analog, nkNote:o.note}); });
  SPECIES.push(orn, noev);
}

/* Render guía de uso + tabla de no-contempladas en pestaña Método */
function renderHowto(){
  const el=document.getElementById('howtoList');
  const items=(typeof howtoItems==='function')?howtoItems():HOWTO;
  if(el) el.innerHTML = items.map(h=>
    `<div class="principle"><div class="pn">›</div><div><b>${h[0]}</b><span>${h[1]}</span></div></div>`).join('');
  const nk=document.getElementById('nonkeyList');
  if(nk){
    const rows = NONKEY.map(o=>{
      const tag = o.na ? '<span class="nk-tag na">No aplica</span>'
                       : '<span class="nk-tag">Esquematizar</span>';
      return `<div class="nk-row">
        <div class="nk-h"><b>${o.n}</b> <i>${o.sci}</i> ${tag}</div>
        <div class="nk-an">${o.na?'':'<b>Vía:</b> '+o.analog+'<br>'}${o.note}</div>
      </div>`;
    }).join('');
    nk.innerHTML=rows;
  }
}


function init(){
  injectNonKeySpecies();
  renderSpecies();
  renderAllChips();
  renderDMA();
  renderStatic();
  renderHowto();
  renderHistory();
  setToday();
  onAnswer();
  refreshSpeciesContext();
  document.getElementById('dmaSearch').addEventListener('input', e=>renderDMA(e.target.value));
  document.getElementById('keyStartBtn').onclick=startKey;
  document.getElementById('schemaToggle').onclick=()=>{ schemaOpen=!schemaOpen; onAnswer(); if(schemaOpen) document.getElementById('block-filtro').scrollIntoView({behavior:'smooth',block:'start'}); };
  document.getElementById('ebSave').onclick=saveFromUI;
  document.getElementById('ebCancel').onclick=()=>{ if(dirty&&!confirm(t('confirm_discard'))) return; const id=editingId; resetEvalForm(); go('history'); viewRecord(id); };
  document.getElementById('keyBackBtn').onclick=keyBack;
  document.getElementById('keyCloseBtn').onclick=closeKey;

  // ajustes: idioma, contraste, copia de seguridad
  document.getElementById('setBtn').onclick=openSettings;
  document.addEventListener('click', e=>{ const p=document.getElementById('glossPop'); if(p && !p.classList.contains('hidden') && !e.target.closest('#glossPop') && !e.target.closest('.gloss-link')) hideGloss(); });
  document.getElementById('setClose').onclick=closeSettings;
  document.getElementById('setSheet').addEventListener('click', e=>{ if(e.target.id==='setSheet') closeSettings(); });
  document.getElementById('langSel').onchange=e=>applyLang(e.target.value);
  document.getElementById('hcToggle').onchange=e=>setContrast(e.target.checked);
  document.getElementById('expBtn').onclick=exportHistory;
  document.getElementById('expCsvBtn').onclick=exportHistoryCSV;
  { const hs=document.getElementById('histSearch'); if(hs) hs.addEventListener('input', ()=>renderHistory());
    const st=document.getElementById('histState'); if(st) st.onchange=()=>renderHistory();
    const hf=document.getElementById('histFrom'); if(hf) hf.onchange=()=>renderHistory();
    const ht=document.getElementById('histTo'); if(ht) ht.onchange=()=>renderHistory();
    const ic=document.getElementById('invCsvBtn'); if(ic) ic.onclick=exportInventoryCSV;
    const ip=document.getElementById('invPdfBtn'); if(ip) ip.onclick=generateInventoryPDF;
    const gb=document.getElementById('geoBtn'); if(gb) gb.onclick=exportGeoJSON; }
  { const kb=document.getElementById('kmlBtn'); if(kb) kb.onclick=exportKML;
    const bp=document.getElementById('batchPdfBtn'); if(bp) bp.onclick=generateBatchPDF;
    const sb=document.getElementById('shareBtn'); if(sb) sb.onclick=shareHistory;
    const cb=document.getElementById('cmpBtn'); if(cb) cb.onclick=openCompare;
    const cx=document.getElementById('cmpClose'); if(cx) cx.onclick=closeCompare;
    const csheet=document.getElementById('cmpSheet'); if(csheet) csheet.addEventListener('click', e=>{ if(e.target.id==='cmpSheet') closeCompare(); });
    const ca=document.getElementById('cmpA'); if(ca) ca.onchange=renderCompare;
    const cbb=document.getElementById('cmpB'); if(cbb) cbb.onchange=renderCompare; }
  { const bo=document.getElementById('bnOk'); if(bo) bo.onclick=hideBackupNote;
    const bsh=document.getElementById('bnShare'); if(bsh) bsh.onclick=()=>{ hideBackupNote(); shareHistory(); }; }
  document.getElementById('impBtn').onclick=()=>document.getElementById('impFile').click();

  // aplicar preferencias guardadas
  renderLegal();
  applyProfile();
  document.getElementById('welGo').onclick=closeWelcome;
  document.getElementById('hubAbout').onclick=openWelcome;
  try{ setContrast(localStorage.getItem('archi_hc')==='1', false); }catch(e){}
  applyLang(LANG, true);
  try{ if(localStorage.getItem('archi_seen')!=='1'){ _welcomeFirstRun=true; openWelcome(); } else { openInicio(); } }catch(e){ try{ openInicio(); }catch(_){} }
}


/* =======================================================================
   v16 — modo oscuro, centro de datos, recursos oficiales, import con vista previa
   ======================================================================= */

/* ---- Modo oscuro ---- */
function setDark(on, persist){
  document.body.classList.toggle('dark', !!on);
  if(persist!==false){ try{ localStorage.setItem('archi_dark', on?'1':'0'); }catch(e){} }
  const c=document.getElementById('darkToggle'); if(c) c.checked=!!on;
  // color de la barra de estado del móvil
  let m=document.querySelector('meta[name="theme-color"]');
  if(m) m.setAttribute('content', on?'#0B100D':'#16221A');
}

/* ---- Estadísticas del centro de datos ---- */
function renderDataStats(){
  try{
    const arr=getStore();
    const tags=Object.create(null), set=s=>{ if(s) tags[s]=1; };
    let photos=0;
    arr.forEach(r=>{ set((r.etiqueta||'').trim()); photos += r.fotos.length; });
    const E=(id,v)=>{ const el=document.getElementById(id); if(el) el.textContent=v; };
    E('dsTrees', arr.length); E('dsTags', Object.keys(tags).length); E('dsPhotos', photos);
  }catch(e){}
}

/* ---- Importar copia con vista previa ---- */
let _impPending=null;
function previewImport(file){
  if(file.size>300e6){ toast(t('imp_big')); return; }
  const rd=new FileReader();
  rd.onerror=()=>toast(t('t_impfail'));
  rd.onload=ev=>{
    let raw; try{ raw=JSON.parse(ev.target.result); raw=Array.isArray(raw)?raw:raw.items; }catch(e){}
    if(!Array.isArray(raw)){ toast(t('t_impfail')); return; }
    // cada registro pasa por la misma validación que los guardados; las fotos deben venir dentro del archivo
    const items=raw.slice(0,50000).map(cleanRecord).filter(Boolean); items.forEach(r=>{ r.fotos=fotosDe(r); });
    if(!items.length){ toast(t('t_impfail')); return; }
    const cur=new Set(getStore().map(r=>r.id)), ids=new Set(items.map(r=>r.id)), dup=[...ids].filter(i=>cur.has(i)).length;
    _impPending=items;
    document.getElementById('importPreviewTxt').innerHTML=t('imp_preview').replace('{file}',ids.size).replace('{new}',ids.size-dup).replace('{dup}',dup).replace('{cur}',cur.size)
      +(raw.length>items.length?'<br>'+t('imp_bad').replace('{n}',raw.length-items.length):'');
    const box=document.getElementById('importPreview'); box.classList.remove('hidden'); box.scrollIntoView({behavior:'smooth',block:'center'});
  };
  rd.readAsText(file);
}
function confirmImport(){
  if(!_impPending) return;
  const byId=new Map(); getStore().forEach(r=>byId.set(r.id,r));
  _impPending.forEach(r=>{ const c=byId.get(r.id); if(!c||r.mod>=c.mod) byId.set(r.id,r); });   // de un repetido, el más reciente
  const ok=setStore([...byId.values()].sort((a,b)=>b.id-a.id));
  toast(t(ok?'t_imported':'t_nosave'));
  if(ok){ cancelImport(); renderHistory(); renderDataStats(); renderSpace(); renderInicio(); }
}
function cancelImport(){
  _impPending=null;
  const box=document.getElementById('importPreview'); if(box) box.classList.add('hidden');
}

/* ---- Recursos oficiales (enlaces reales verificados) ---- */
const CNPF_F='https://www.cnpf.fr/sites/socle/files/';
const IML_F='https://institutduliege.fr/wp-content/uploads/2023/07/';
/* t / m / g: texto único o {es,en,fr,de}. Enlaces comprobados el 28-12-2026. */
const RES_GROUPS = [
 { g:{es:'Lo esencial',en:'Essentials',fr:"L'essentiel",de:'Das Wichtigste'}, items:[
  {ic:'CNPF',u:'https://www.cnpf.fr/archi',t:{es:'Página oficial del método ARCHI',en:'Official ARCHI method page',fr:'Page officielle de la méthode ARCHI',de:'Offizielle Seite der ARCHI-Methode'},m:{es:'CNPF. Guías, claves, vídeos y formación.',en:'CNPF. Guides, keys, videos and training.',fr:'CNPF. Guides, clés, vidéos et formations.',de:'CNPF. Leitfäden, Schlüssel, Videos und Kurse.'}},
  {ic:'PDF',u:CNPF_F+'2025-02/Guide%20archi_bdef.pdf',t:{es:'Guía de bolsillo completa (gratis)',en:'Complete pocket guide (free)',fr:'Guide de poche complet (gratuit)',de:'Vollständiger Taschenleitfaden (kostenlos)'},m:"Drénou C., 2023. Évaluer la vitalité des arbres. CNPF-IDF, 64 p."},
  {ic:'7 €',u:'https://librairie.cnpf.fr/produit/446/9782916525907/evaluer-la-vitalite-des-arbres',t:{es:'La misma guía, impresa',en:'The same guide, printed',fr:'Le même guide, imprimé',de:'Derselbe Leitfaden, gedruckt'},m:'librairie.cnpf.fr · 10,5 × 14,8 cm'},
  {ic:'▶',u:'https://www.youtube.com/playlist?list=PLluS62exqjS4umkIjhDxvrprwKtcZ9szv',t:{es:'20 vídeos cortos sobre los DMA',en:'20 short videos on the DMA',fr:'20 courtes vidéos sur les DMA',de:'20 kurze Videos zu den DMA'},m:'Christophe Drénou / CNPF-IDF · Arnaud Keil / Ver de Terre Production'} ]},
 { g:{es:'En español',en:'In Spanish',fr:'En espagnol',de:'Auf Spanisch'}, items:[
  {ic:'2026',u:'https://www.researchgate.net/publication/412219266_La_metodologia_ARCHI_una_clave_para_comprender_los_arboles',t:'La metodología ARCHI, una clave para comprender los árboles',m:'Drénou C., agosto de 2026. ResearchGate.'},
  {ic:'2025',u:'https://aearboricultura.org/tienda/ante-los-arboles/',t:'Ante los árboles. Aprender a observarlos para comprenderlos',m:'Drénou C., 2025. Asociación Española de Arboricultura, 182 p. ISBN 978-84-09-73092-6.'},
  {ic:'PDF',u:IML_F+'Guia-ARCHI_Quercus-suber_2022_ES.pdf',t:{es:'Guía ARCHI del alcornoque',en:'ARCHI guide: cork oak',fr:'Guide ARCHI : chêne-liège',de:'ARCHI-Leitfaden: Korkeiche'},m:'Drénou C. (trad. R. Piazzetta), 2022. CNPF-IDF / Institut Méditerranéen du Liège.'},
  {ic:'PDF',u:IML_F+'Guia-ARCHI_Quercus-suber-dehesa_2022_ES.pdf',t:{es:'Guía ARCHI del alcornoque en la dehesa',en:'ARCHI guide: cork oak in the dehesa',fr:'Guide ARCHI : chêne-liège de dehesa',de:'ARCHI-Leitfaden: Korkeiche in der Dehesa'},m:'Drénou C. (trad. R. Piazzetta), 2022. CNPF-IDF / Institut Méditerranéen du Liège.'},
  {ic:'PDF',u:IML_F+'Guia-ARCHI_Pinus-pinaster_2022_ES.pdf',t:{es:'Guía ARCHI del pino marítimo',en:'ARCHI guide: maritime pine',fr:'Guide ARCHI : pin maritime',de:'ARCHI-Leitfaden: Seekiefer'},m:'CNPF-IDF / Institut Méditerranéen du Liège, 2022.'} ]},
 { g:{es:'Las 8 claves oficiales (PDF)',en:'The 8 official keys (PDF)',fr:'Les 8 clés officielles (PDF)',de:'Die 8 offiziellen Schlüssel (PDF)'}, items:[
  {ic:'1',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20PLATANE.pdf',t:{es:'Plátano',en:'Plane',fr:'Platane',de:'Platane'}},
  {ic:'2',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20CHENES%20HETRE.pdf',t:{es:'Robles, encina, alcornoque y haya',en:'Oaks and beech',fr:'Chênes et hêtre',de:'Eichen und Buche'}},
  {ic:'3',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20CHATAIGNIER.pdf',t:{es:'Castaño',en:'Sweet chestnut',fr:'Châtaignier',de:'Edelkastanie'}},
  {ic:'4',u:CNPF_F+'2025-07/Clef%20ARCHI%20C%C3%A8dre-version%20guide%20de%20poche.pdf',t:{es:'Cedro del Atlas',en:'Atlas cedar',fr:"Cèdre de l'Atlas",de:'Atlaszeder'}},
  {ic:'5',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20PINS.pdf',t:{es:'Pinos',en:'Pines',fr:'Pins',de:'Kiefern'}},
  {ic:'6',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20SAPIN%20PECTINE.pdf',t:{es:'Abeto blanco',en:'Silver fir',fr:'Sapin pectiné',de:'Weißtanne'}},
  {ic:'7',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20DOUGLAS.pdf',t:{es:'Abeto de Douglas',en:'Douglas fir',fr:'Douglas',de:'Douglasie'}},
  {ic:'8',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20EPICEA.pdf',t:{es:'Pícea común',en:'Norway spruce',fr:'Épicéa commun',de:'Gemeine Fichte'}} ]},
 { g:{es:'Guías de uso por especie (PDF)',en:'Species user guides (PDF)',fr:"Guides d'utilisation par essence (PDF)",de:'Leitfäden nach Baumart (PDF)'}, items:[
  {ic:'PDF',u:CNPF_F+'2025-03/Guide%20utilisation%20ARCHI-Chene%20Liege%20France.pdf',t:{es:'Alcornoque',en:'Cork oak',fr:'Chêne-liège',de:'Korkeiche'}},
  {ic:'PDF',u:CNPF_F+'2025-03/Guide%20utilisation%20ARCHI-P%20Maritime.pdf',t:{es:'Pino marítimo',en:'Maritime pine',fr:'Pin maritime',de:'Seekiefer'}},
  {ic:'PDF',u:CNPF_F+'2025-03/Guide%20utilisation%20ARCHI-Douglas.pdf',t:{es:'Abeto de Douglas',en:'Douglas fir',fr:'Douglas',de:'Douglasie'}} ]},
 { g:{es:'Artículos y libros',en:'Articles and books',fr:'Articles et livres',de:'Artikel und Bücher'}, items:[
  {ic:'2025',u:CNPF_F+'2025-03/Article%20Archi%20EN_FI12_2025.pdf',t:'The ARCHI method, a key to understanding trees',m:'Drénou C., 2025. Forêt & Innovation n° 12, p. 10-24 (EN).'},
  {ic:'2023',u:CNPF_F+'2025-03/2023-FI_n%C2%B01_p46-50.pdf',t:'La méthode ARCHI a 12 ans',m:'Drénou C., 2023. Forêt & Innovation n° 1, p. 46-50.'},
  {ic:'2015',u:CNPF_F+'2025-03/2015-333_351_Lebourgeois.pdf',t:{es:'Validación del método ARCHI',en:'Validation of the ARCHI method',fr:'Validation de la méthode ARCHI',de:'Validierung der ARCHI-Methode'},m:'Lebourgeois F., Drénou C., Bouvier M., Lemaire J., 2015. Revue Forestière Française, p. 333-351.'},
  {ic:'2014',u:CNPF_F+'2022-06/garance_voyageuse_1_1.pdf',t:'Du gourmand au suppléant',m:'Drénou C., 2014. La Garance voyageuse n° 105.'},
  {ic:'2024',u:'https://oppla.eu/sites/default/files/old_files/uploads/factsheetithub33.pdf',t:'The ARCHI method: a tool for diagnosing the vitality of trees',m:'Chapelet B., Snoussi B. (CNPF), 2024. FOREST4EU / Oppla.'},
  {ic:'2019',u:'https://www.editions-ulmer.fr/',t:'Face aux arbres',m:'Drénou C., 2019. Ulmer, 184 p.'},
  {ic:'2007',u:'https://doi.org/10.1093/aob/mcl260',t:'Plant architecture: a dynamic, multilevel and comprehensive approach…',m:'Barthélémy D., Caraglio Y., 2007. Annals of Botany 99(3):375-407.'} ]},
];
function renderResources(){
  const el=document.getElementById('resList'); if(!el) return;
  const L=x=>!x?'':(typeof x==='string'?x:(x[LANG]||x.es));
  el.innerHTML = RES_GROUPS.map(g=>`<div class="hub-sec-h">${L(g.g)}</div>`+g.items.map(r=>`
    <a class="res-card" href="${r.u}" target="_blank" rel="noopener noreferrer">
      <span class="rc-ic">${r.ic}</span>
      <span class="rc-tx"><b>${L(r.t)}</b>${r.m?`<span class="rc-meta">${L(r.m)}</span>`:''}</span>
      <span class="rc-ext"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/></svg></span>
    </a>`).join('')).join('');
  const note=document.getElementById('resNote');
  if(note) note.innerHTML = t('res_note_html');
}

/* =======================================================================
   v17 — ventana de Inicio, botón casa, detalle de diagnóstico, confirmaciones
   ======================================================================= */
let lastSaved=null;         // última ficha guardada desde este formulario
let dirty=false;            // ¿hay un diagnóstico en curso sin guardar?
let _welcomeFirstRun=false; // la bienvenida se abrió en el primer arranque
let detailId=null;          // id del diagnóstico mostrado en el detalle
function markDirty(){ dirty=true; }

function resetEvalForm(){
  for(const k in ANS) delete ANS[k];
  fotoList=[]; lastGeo=null; editingId=null; lastResult=null; lastSaved=null;
  document.querySelectorAll('#view-eval input, #view-eval textarea').forEach(i=>{ if(i.type!=='file') i.value=''; else i.value=null; });
  document.getElementById('f-especie').value=''; schemaOpen=false;
  if(typeof refreshContornoOpts==='function') refreshContornoOpts();
  if(typeof refreshSpeciesContext==='function') refreshSpeciesContext();
  if(typeof applyProfile==='function') applyProfile();   // el nombre del perfil vuelve al campo Evaluador/a
  if(typeof renderFotoGallery==='function') renderFotoGallery();
  if(typeof setToday==='function') setToday();
  if(typeof renderAllChips==='function') renderAllChips();
  if(typeof onAnswer==='function') onAnswer();
  if(typeof renderResult==='function') renderResult();
  dirty=false;
}

/* ---- INICIO ---- */
function openInicio(){
  const el=document.getElementById('inicio'); if(!el) return;
  if(typeof renderInicio==='function') renderInicio();
  el.classList.remove('hidden'); document.body.style.overflow='hidden';
  window.scrollTo({top:0,behavior:'instant'});
}
function closeInicio(){
  const el=document.getElementById('inicio'); if(el) el.classList.add('hidden');
  document.body.style.overflow='';
}
function renderInicio(){
  // logo (reutiliza el de la bienvenida)
  try{ const wl=document.querySelector('.wel-logo'); const il=document.getElementById('iniLogo'); if(wl&&il&&wl.src) il.src=wl.src; }catch(e){}
  // saludo
  let name=''; try{ name=(localStorage.getItem('archi_profile')||'').trim(); }catch(e){}
  const g=document.getElementById('iniGreet'); const pf=document.getElementById('iniProfile');
  if(g){ if(name){ g.textContent=t('ini_greeting')+' '+name; if(pf) pf.classList.remove('unset'); }
         else { g.textContent=t('greet_tap'); if(pf) pf.classList.add('unset'); } }
  // estadísticas
  const arr=getStore(); const tags=Object.create(null); arr.forEach(r=>{ const k=(r.etiqueta||'').trim(); if(k) tags[k]=1; });
  const E=(id,v)=>{ const e=document.getElementById(id); if(e) e.textContent=v; };
  E('iniStatTrees', arr.length); E('iniStatTags', Object.keys(tags).length);
  // recientes (4)
  renderWarns();
  const box=document.getElementById('iniRecent'); if(!box) return;
  const rec=arr.slice().sort((a,b)=>(b.id||0)-(a.id||0)).slice(0,4);
  const sgt=(typeof stageTr==='function')?stageTr:(x=>x);
  if(!rec.length){ box.innerHTML='<div class="ini-empty">'+t('ini_none')+'</div>'; return; }
  box.innerHTML = rec.map(r=>`
    <button class="ini-rec" data-id="${r.id}">
      <span class="ir-code" style="background:${r.hex}">${esc(r.code||'')}</span>
      <span class="ir-tx"><b>${esc(r.especie||'')}${r.etiqueta?' · '+esc(r.etiqueta):''}</b>
        <span>${esc(stTr(r.stateKey).name)}${r.stage&&r.stage!=='—'?' · '+esc(sgt(r.stage)):''}${r.fecha?' · '+esc(r.fecha):''}</span></span>
      <span class="ir-go"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></span>
    </button>`).join('');
  box.querySelectorAll('.ini-rec').forEach(b=>{ b.onclick=()=>viewRecord(Number(b.dataset.id)); });
}

/* ---- Botón casa: volver al inicio con aviso de guardado ---- */
function homeReturn(){
  if(dirty){
    openExitSheet();
  } else { resetEvalForm(); openInicio(); }
}
function openExitSheet(){
  const canSave=!!lastResult;
  const sv=document.getElementById('exitSave'); if(sv) sv.style.display=canSave?'':'none';
  const msg=document.getElementById('exitMsg'); if(msg) msg.textContent = canSave? t('exit_msg') : t('exit_msg_nodiag');
  const el=document.getElementById('exitSheet'); if(el){ el.classList.remove('hidden'); document.body.style.overflow='hidden'; }
}
function closeExitSheet(){ const el=document.getElementById('exitSheet'); if(el) el.classList.add('hidden'); document.body.style.overflow=''; }

/* ---- Detalle de diagnóstico (solo lectura) ---- */
function viewRecord(id){
  const r=getStore().find(x=>x.id===id); if(!r) return;
  detailId=id;
  if(typeof renderRecordDetail==='function') renderRecordDetail(r);
  const el=document.getElementById('detail'); if(el){ el.classList.remove('hidden'); document.body.style.overflow='hidden'; }
}
function closeDetail(){ const el=document.getElementById('detail'); if(el) el.classList.add('hidden'); document.body.style.overflow=''; detailId=null; }
function renderRecordDetail(r){
  const body=document.getElementById('detBody'); if(!body) return;
  const st=(typeof stTr==='function')?stTr(r.stateKey):(STATES[r.stateKey]);
  const sgt=(typeof stageTr==='function')?stageTr:(x=>x);
  const col=r.hex||(st&&st.hex)||'#46543F';
  const def=st&&st.def?st.def:''; const evol=st&&st.evol?st.evol:''; const recs=(st&&st.rec)||[];
  const lk=(typeof linkifyGloss==='function')?linkifyGloss:(x=>x);
  const fotos=fotosDe(r), dma=r.clave?[]:collectObserved(r.ans,spByName(r.especie));
  const meta=metaRows(r);
  body.innerHTML = `
    ${isOld(r)?`<p class="note warn">${esc(t('old_note'))}</p>`:''}
    <div class="rcard">
      <div class="rcard-top" style="background:${col}">
        <div class="stage-tag">${r.stage&&r.stage!=='—'?esc(sgt(r.stage)):'ARCHI'}</div>
        <div class="rcode">${esc(r.code||'')}</div>
        <div class="rname">${esc((st&&st.name)||r.name||'')}</div>
      </div>
      <div class="rcard-body">
        ${def?`<div class="rblock"><h3>${t('r_def')}</h3><p>${lk(esc(def))}</p></div>`:''}
        ${evol?`<div class="rblock"><h3>${t('r_evol')}</h3><p>${lk(esc(evol))}</p></div>`:''}
        ${recs.length?`<div class="rblock"><h3>${t('r_rec')}</h3><ul>${recs.map(x=>`<li>${lk(esc(x))}</li>`).join('')}</ul></div>`:''}
        ${pathHTML(r.clave,false)}
        ${dma.length?`<div class="rblock"><h3>${t('r_obs')}</h3><dl class="kv">${dma.map(o=>`<dt>${esc(o[0])}</dt><dd>${esc(o[1])}</dd>`).join('')}</dl></div>`:''}
        ${isOld(r)?'':`<div class="rblock"><h3>${t('r_via')}</h3><p>${esc(viaText(r.clave,r.especie))}</p></div>`}
      </div>
    </div>
    <dl class="det-meta">
      ${meta.map(m=>`<dt>${esc(m[0])}</dt><dd>${esc(m[1])}</dd>`).join('')}
    </dl>
    ${r.obs?`<div class="det-obs"><b>${t('r_obsfield')}</b><p>${esc(r.obs).replace(/\n/g,'<br>')}</p></div>`:''}
    ${fotos.length?`<div class="det-photos">${fotos.map(f=>`<img src="${f}" alt="">`).join('')}</div>`:''}
    <p class="note warn">${t('safety_note')}</p>`;
  body.querySelectorAll('.gloss-link').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); if(typeof showGloss==='function') showGloss(+b.dataset.g); }; });
}

/* =======================================================================
   v20 — textos nuevos (4 idiomas)
   ======================================================================= */
Object.assign(T.es,{
  confirm_photo:"¿Quitar esta foto?",
  data_stat_trees:"diagnósticos",
  sp_pick:"Elige la especie…", sp_need:"Elige primero la especie",
  sp_official:"Tiene clave ARCHI oficial.", sp_prox:"Sin clave propia: se usa la de una especie próxima, como permite la guía (p. 5).", sp_none:"Sin clave ARCHI: se hace por esquematización.",
  sp_dehesa:"Si es un alcornoque de dehesa podado para bellota, esta clave no es la adecuada: hay una guía ARCHI específica, en español.", sp_dehesa_link:"Abrir la guía de dehesa (PDF)",
  sp_changed:"Has cambiado de especie: hay que repetir la clave",
  sec_diag:"Diagnóstico", sec_diag_sub:"Responde a la clave, una pregunta por pantalla.",
  key_card_official:"Sigue paso a paso la clave oficial de Drénou (2023).", key_pdf:"Ver la clave oficial (PDF)", key_terms:"En la clave original:",
  key_done_toast:"Diagnóstico por clave:", key_redo:"Revisar respuestas",
  sch_open:"Hacerlo sin clave (hipótesis, menos precisa)", sch_close:"Volver a la clave",
  btn_schema:"Calcular por esquematización", sch_missing:"Falta por responder:",
  via_schema:"Esquematización, sin clave. Según la guía (p. 5), por esta vía se formula una hipótesis de vitalidad.", hyp:"Hipótesis",
  via_prox:"aplicada por proximidad", has_key_note:"Esta especie tiene clave ARCHI. Úsala para un diagnóstico más fiable.",
  r_path:"Respuestas de la clave", r_path_hint:"Toca una respuesta para cambiarla.",
  r_obsfield:"Observaciones de campo", na_txt:"ARCHI no es aplicable a esta especie.",
  eb_edit:"Editando", eb_save:"Guardar cambios", eb_cancel:"Descartar", eb_hint:"Se han recuperado todos los datos y respuestas.", eb_hint_old:"Ficha antigua: no guardaba las respuestas. Repite la clave.",
  confirm_save_edit:"¿Guardar los cambios de esta ficha?", confirm_discard:"¿Descartar los cambios de esta ficha?", need_diag:"Falta el diagnóstico: responde la clave",
  old_flag:"Por revisar", old_note:"Este diagnóstico se hizo con una versión anterior a la 20. Sus claves no coincidían del todo con las oficiales y el resultado puede ser erróneo. Pulsa «Editar» y repite la clave.",
  w_old:"Diagnósticos hechos con claves anteriores a la v20: {n}. Conviene repetirlos.", w_old_btn:"Ver cuáles",
  w_bak:"Diagnósticos sin copia de seguridad: {n}.", w_bak_btn:"Hacer copia",
  w_space:"Queda poco espacio en este dispositivo ({p} % ocupado). Haz una copia y borra fichas antiguas.", w_space_btn:"Centro de datos",
  w_damaged:"Los datos guardados estaban dañados y no se han podido leer. Se conserva una copia sin tocar. No borres los datos del navegador.",
  t_photofail:"No se pudo guardar alguna foto: no hay espacio",
  sp_title:"Espacio en este dispositivo", sp_records:"Fichas", sp_photos:"Fotos", sp_room:"Caben unas {n} fichas más.", sp_free:"{a} usados de {b} disponibles.", sp_nophoto:"Este navegador guarda las fotos junto a las fichas: caben muchas menos.",
  sp_note:"<b>No hay un número máximo de diagnósticos.</b> El límite es el espacio del dispositivo, y todo se guarda solo aquí: si borras los datos del navegador, se pierde. En iPhone, usa la app instalada en la pantalla de inicio, porque Safari puede borrar los datos de una web que no se abre en 7 días de uso.",
  sp_last:"Última copia:", sp_never:"nunca", imp_preview:"El archivo tiene <b>{file}</b> diagnósticos válidos: <b>{new}</b> nuevos y <b>{dup}</b> que ya tienes ({cur} guardados ahora). Si uno está repetido, se conserva el más reciente.", imp_bad:"Se descartan {n} registros con datos no válidos.", imp_big:"Archivo demasiado grande",
  lbl_sci:"Nombre científico", lbl_coords:"Coordenadas", lbl_forma:"Forma", photo_missing:"Foto no disponible",
  set_scope:"Interfaz, claves, glosario y resultados en 4 idiomas. Las preguntas de las claves están redactadas para esta app; cada una enlaza a la clave oficial en francés.",
  res_note_html:"<b>Qué hay de nuevo</b> (búsqueda del 28-12-2026): Drénou publicó en agosto de 2026 un artículo <b>en español</b> sobre ARCHI, y la AEA editó en 2025 su libro <i>Ante los árboles</i>. No hemos encontrado claves nuevas: las vigentes son los 8 PDF del CNPF (marzo de 2025; el cedro, julio). Las claves de esta app siguen ese mismo recorrido; si algo no coincide, vale el PDF oficial. Los enlaces necesitan conexión.",
});
Object.assign(T.en,{
  confirm_photo:"Remove this photo?",
  sp_pick:"Choose the species…", sp_need:"Choose the species first",
  sp_official:"It has an official ARCHI key.", sp_prox:"No key of its own: the key of a close species is used, as the guide allows (p. 5).", sp_none:"No ARCHI key: done by schematisation.",
  sp_dehesa:"For a cork oak pruned for acorns in a dehesa, this key is not the right one: there is a specific ARCHI guide, in Spanish.", sp_dehesa_link:"Open the dehesa guide (PDF)",
  sp_changed:"You changed the species: the key must be repeated",
  sec_diag:"Diagnosis", sec_diag_sub:"Answer the key, one question per screen.",
  key_card_official:"Follows the official key of Drénou (2023) step by step.", key_pdf:"See the official key (PDF)", key_terms:"In the original key:",
  key_done_toast:"Diagnosis by key:", key_redo:"Review answers",
  sch_open:"Do it without a key (hypothesis, less precise)", sch_close:"Back to the key",
  btn_schema:"Compute by schematisation", sch_missing:"Still to answer:",
  via_schema:"Schematisation, without a key. According to the guide (p. 5), this route yields a vitality hypothesis.", hyp:"Hypothesis",
  via_prox:"applied by proximity", has_key_note:"This species has an ARCHI key. Use it for a more reliable diagnosis.",
  r_path:"Key answers", r_path_hint:"Tap an answer to change it.", r_obsfield:"Field notes",
  eb_edit:"Editing", eb_save:"Save changes", eb_cancel:"Discard", eb_hint:"All data and answers have been restored.", eb_hint_old:"Old record: it did not store the answers. Repeat the key.",
  confirm_save_edit:"Save the changes to this record?", confirm_discard:"Discard the changes to this record?", need_diag:"Diagnosis missing: answer the key",
  old_flag:"To review", old_note:"This diagnosis was made with a version earlier than 20. Its keys did not fully match the official ones, so the result may be wrong. Tap 'Edit' and repeat the key.",
  w_old:"Diagnoses made with keys earlier than v20: {n}. They should be repeated.", w_old_btn:"See which",
  w_bak:"Diagnoses without a backup: {n}.", w_bak_btn:"Back up",
  w_space:"Little space left on this device ({p} % used). Make a backup and delete old records.", w_space_btn:"Data center",
  w_damaged:"The saved data was damaged and could not be read. An untouched copy is kept. Do not clear the browser data.",
  t_photofail:"Some photo could not be saved: no space",
  sp_title:"Space on this device", sp_records:"Records", sp_photos:"Photos", sp_room:"About {n} more records fit.", sp_free:"{a} used of {b} available.", sp_nophoto:"This browser stores photos next to the records: far fewer fit.",
  sp_note:"<b>There is no maximum number of diagnoses.</b> The limit is the device's space, and everything is stored only here: if you clear the browser data, it is lost. On iPhone, use the app installed on the home screen, because Safari may delete the data of a website not opened in 7 days of use.",
  sp_last:"Last backup:", sp_never:"never", imp_preview:"The file has <b>{file}</b> valid diagnoses: <b>{new}</b> new and <b>{dup}</b> you already have ({cur} saved now). If one is repeated, the most recent is kept.", imp_bad:"{n} records with invalid data are discarded.", imp_big:"File too large",
  lbl_sci:"Scientific name", lbl_coords:"Coordinates", lbl_forma:"Form", photo_missing:"Photo not available",
  set_scope:"Interface, keys, glossary and results in 4 languages. The key questions are worded for this app; each one links to the official French key.",
  res_note_html:"<b>What's new</b> (searched 28 Dec 2026): in August 2026 Drénou published an article on ARCHI <b>in Spanish</b>, and in 2025 the Spanish arboriculture association published his book <i>Ante los árboles</i>. We found no new keys: the current ones are the CNPF's 8 PDFs (March 2025; cedar, July). The keys in this app follow the same route; if anything differs, the official PDF prevails. Links need a connection.",
});
Object.assign(T.fr,{
  confirm_photo:"Retirer cette photo ?",
  sp_pick:"Choisissez l'espèce…", sp_need:"Choisissez d'abord l'espèce",
  sp_official:"Elle a une clé ARCHI officielle.", sp_prox:"Pas de clé propre : on utilise celle d'une espèce proche, comme le permet le guide (p. 5).", sp_none:"Pas de clé ARCHI : on schématise.",
  sp_dehesa:"Pour un chêne-liège de dehesa taillé pour le gland, cette clé ne convient pas : il existe un guide ARCHI spécifique, en espagnol.", sp_dehesa_link:"Ouvrir le guide dehesa (PDF)",
  sp_changed:"Vous avez changé d'espèce : il faut refaire la clé",
  sec_diag:"Diagnostic", sec_diag_sub:"Répondez à la clé, une question par écran.",
  key_card_official:"Suit pas à pas la clé officielle de Drénou (2023).", key_pdf:"Voir la clé officielle (PDF)", key_terms:"Dans la clé d'origine :",
  key_done_toast:"Diagnostic par clé :", key_redo:"Revoir les réponses",
  sch_open:"Faire sans clé (hypothèse, moins précise)", sch_close:"Revenir à la clé",
  btn_schema:"Calculer par schématisation", sch_missing:"Reste à répondre :",
  via_schema:"Schématisation, sans clé. Selon le guide (p. 5), cette voie donne une hypothèse de vitalité.", hyp:"Hypothèse",
  via_prox:"appliquée par proximité", has_key_note:"Cette espèce a une clé ARCHI. Utilisez-la pour un diagnostic plus fiable.",
  r_path:"Réponses de la clé", r_path_hint:"Touchez une réponse pour la modifier.", r_obsfield:"Observations de terrain",
  eb_edit:"Modification de", eb_save:"Enregistrer", eb_cancel:"Abandonner", eb_hint:"Toutes les données et réponses ont été reprises.", eb_hint_old:"Fiche ancienne : les réponses n'étaient pas conservées. Refaites la clé.",
  confirm_save_edit:"Enregistrer les modifications de cette fiche ?", confirm_discard:"Abandonner les modifications de cette fiche ?", need_diag:"Il manque le diagnostic : répondez à la clé",
  old_flag:"À revoir", old_note:"Ce diagnostic a été fait avec une version antérieure à la 20. Ses clés ne correspondaient pas tout à fait aux clés officielles et le résultat peut être erroné. Touchez « Modifier » et refaites la clé.",
  w_old:"Diagnostics faits avec des clés antérieures à la v20 : {n}. Il vaut mieux les refaire.", w_old_btn:"Voir lesquels",
  w_bak:"Diagnostics sans sauvegarde : {n}.", w_bak_btn:"Sauvegarder",
  w_space:"Il reste peu d'espace sur cet appareil ({p} % occupé). Faites une sauvegarde et supprimez d'anciennes fiches.", w_space_btn:"Centre de données",
  w_damaged:"Les données enregistrées étaient endommagées et illisibles. Une copie intacte est conservée. N'effacez pas les données du navigateur.",
  t_photofail:"Une photo n'a pas pu être enregistrée : pas d'espace",
  sp_title:"Espace sur cet appareil", sp_records:"Fiches", sp_photos:"Photos", sp_room:"Il reste de la place pour environ {n} fiches.", sp_free:"{a} utilisés sur {b} disponibles.", sp_nophoto:"Ce navigateur garde les photos avec les fiches : il en tient beaucoup moins.",
  sp_note:"<b>Il n'y a pas de nombre maximal de diagnostics.</b> La limite est l'espace de l'appareil, et tout n'est conservé qu'ici : si vous effacez les données du navigateur, tout est perdu. Sur iPhone, utilisez l'app installée sur l'écran d'accueil, car Safari peut effacer les données d'un site non ouvert pendant 7 jours d'utilisation.",
  sp_last:"Dernière sauvegarde :", sp_never:"jamais", imp_preview:"Le fichier contient <b>{file}</b> diagnostics valides : <b>{new}</b> nouveaux et <b>{dup}</b> déjà présents ({cur} enregistrés actuellement). En cas de doublon, le plus récent est conservé.", imp_bad:"{n} enregistrements non valides sont écartés.", imp_big:"Fichier trop volumineux",
  lbl_sci:"Nom scientifique", lbl_coords:"Coordonnées", lbl_forma:"Forme", photo_missing:"Photo indisponible",
  set_scope:"Interface, clés, glossaire et résultats en 4 langues. Les questions des clés sont rédigées pour cette app ; chacune renvoie à la clé officielle.",
  res_note_html:"<b>Nouveautés</b> (recherche du 28/12/2026) : en août 2026, Drénou a publié un article sur ARCHI <b>en espagnol</b>, et en 2025 l'association espagnole d'arboriculture a édité son livre <i>Ante los árboles</i>. Nous n'avons pas trouvé de nouvelles clés : les clés en vigueur sont les 8 PDF du CNPF (mars 2025 ; le cèdre, juillet). Les clés de cette app suivent le même parcours ; en cas d'écart, le PDF officiel fait foi. Les liens nécessitent une connexion.",
});
Object.assign(T.de,{
  confirm_photo:"Dieses Foto entfernen?",
  sp_pick:"Art wählen…", sp_need:"Zuerst die Art wählen",
  sp_official:"Es gibt einen offiziellen ARCHI-Schlüssel.", sp_prox:"Kein eigener Schlüssel: der einer nahen Art wird verwendet, wie der Leitfaden erlaubt (S. 5).", sp_none:"Kein ARCHI-Schlüssel: per Schematisierung.",
  sp_dehesa:"Für eine zur Eichelmast geschnittene Korkeiche der Dehesa ist dieser Schlüssel nicht geeignet: es gibt einen eigenen ARCHI-Leitfaden auf Spanisch.", sp_dehesa_link:"Dehesa-Leitfaden öffnen (PDF)",
  sp_changed:"Art geändert: der Schlüssel muss wiederholt werden",
  sec_diag:"Diagnose", sec_diag_sub:"Schlüssel beantworten, eine Frage pro Bildschirm.",
  key_card_official:"Folgt Schritt für Schritt dem offiziellen Schlüssel von Drénou (2023).", key_pdf:"Offiziellen Schlüssel ansehen (PDF)", key_terms:"Im Originalschlüssel:",
  key_done_toast:"Diagnose per Schlüssel:", key_redo:"Antworten prüfen",
  sch_open:"Ohne Schlüssel (Hypothese, weniger genau)", sch_close:"Zurück zum Schlüssel",
  btn_schema:"Per Schematisierung berechnen", sch_missing:"Noch zu beantworten:",
  via_schema:"Schematisierung ohne Schlüssel. Laut Leitfaden (S. 5) ergibt dieser Weg eine Vitalitätshypothese.", hyp:"Hypothese",
  via_prox:"aufgrund der Nähe angewandt", has_key_note:"Für diese Art gibt es einen ARCHI-Schlüssel. Er liefert eine zuverlässigere Diagnose.",
  r_path:"Antworten im Schlüssel", r_path_hint:"Antwort antippen, um sie zu ändern.", r_obsfield:"Feldnotizen",
  eb_edit:"Bearbeitung", eb_save:"Änderungen speichern", eb_cancel:"Verwerfen", eb_hint:"Alle Daten und Antworten wurden wiederhergestellt.", eb_hint_old:"Alter Eintrag: Antworten waren nicht gespeichert. Schlüssel wiederholen.",
  confirm_save_edit:"Änderungen an diesem Eintrag speichern?", confirm_discard:"Änderungen an diesem Eintrag verwerfen?", need_diag:"Diagnose fehlt: Schlüssel beantworten",
  old_flag:"Zu prüfen", old_note:"Diese Diagnose stammt aus einer Version vor 20. Deren Schlüssel stimmten nicht ganz mit den offiziellen überein; das Ergebnis kann falsch sein. „Bearbeiten“ tippen und den Schlüssel wiederholen.",
  w_old:"Diagnosen mit Schlüsseln vor v20: {n}. Sie sollten wiederholt werden.", w_old_btn:"Anzeigen",
  w_bak:"Diagnosen ohne Sicherung: {n}.", w_bak_btn:"Sichern",
  w_space:"Wenig Platz auf diesem Gerät ({p} % belegt). Sicherung anlegen und alte Einträge löschen.", w_space_btn:"Datenzentrum",
  w_damaged:"Die gespeicherten Daten waren beschädigt und nicht lesbar. Eine unveränderte Kopie bleibt erhalten. Browserdaten nicht löschen.",
  t_photofail:"Ein Foto konnte nicht gespeichert werden: kein Platz",
  sp_title:"Speicherplatz auf diesem Gerät", sp_records:"Einträge", sp_photos:"Fotos", sp_room:"Etwa {n} weitere Einträge passen.", sp_free:"{a} von {b} belegt.", sp_nophoto:"Dieser Browser speichert Fotos bei den Einträgen: es passen viel weniger.",
  sp_note:"<b>Es gibt keine Höchstzahl an Diagnosen.</b> Die Grenze ist der Gerätespeicher, und alles liegt nur hier: Werden die Browserdaten gelöscht, ist alles weg. Auf dem iPhone die auf dem Startbildschirm installierte App nutzen, da Safari Daten einer 7 Nutzungstage nicht geöffneten Website löschen kann.",
  sp_last:"Letzte Sicherung:", sp_never:"nie", imp_preview:"Die Datei enthält <b>{file}</b> gültige Diagnosen: <b>{new}</b> neue und <b>{dup}</b> bereits vorhandene ({cur} jetzt gespeichert). Bei Dopplung bleibt die neueste.", imp_bad:"{n} Einträge mit ungültigen Daten werden verworfen.", imp_big:"Datei zu groß",
  lbl_sci:"Wissenschaftlicher Name", lbl_coords:"Koordinaten", lbl_forma:"Form", photo_missing:"Foto nicht verfügbar",
  set_scope:"Oberfläche, Schlüssel, Glossar und Ergebnisse in 4 Sprachen. Die Schlüsselfragen sind für diese App formuliert; jede verweist auf den offiziellen französischen Schlüssel.",
  res_note_html:"<b>Neuigkeiten</b> (Suche vom 28.12.2026): Im August 2026 veröffentlichte Drénou einen Artikel über ARCHI <b>auf Spanisch</b>, und 2025 gab der spanische Baumpflegeverband sein Buch <i>Ante los árboles</i> heraus. Neue Schlüssel haben wir nicht gefunden: gültig sind die 8 PDFs des CNPF (März 2025; Zeder: Juli). Die Schlüssel dieser App folgen demselben Weg; bei Abweichungen gilt das offizielle PDF. Links benötigen eine Verbindung.",
});
Object.assign(STAGE_TR.en,{'Sin precisar':'Not specified','Muerte natural':'Natural death','Muerte prematura':'Premature death','Forma abandonada':'Neglected form'});
Object.assign(STAGE_TR.fr,{'Sin precisar':'Non précisé','Muerte natural':'Mort naturelle','Muerte prematura':'Mort prématurée','Forma abandonada':'Forme délaissée'});
Object.assign(STAGE_TR.de,{'Sin precisar':'Nicht bestimmt','Muerte natural':'Natürlicher Tod','Muerte prematura':'Vorzeitiger Tod','Forma abandonada':'Vernachlässigte Form'});

/* =======================================================================
   v20 — almacén de datos
   Fichas: localStorage (inmediato). Fotos: IndexedDB (mucha más capacidad).
   Una foto nueva se guarda primero con la ficha y solo pasa a IndexedDB
   cuando allí está confirmada. Todo lo que se lee se valida antes de usarse.
   ======================================================================= */
const LSKEY='archi_evals_v1';
const FOTO_RE=/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+\/]+={0,2}$/;
const REF_RE=/^idb:[a-z0-9-]{6,40}$/;
const PH={map:new Map(), rev:new Map(), db:null, ok:false, bytes:0};
let _raw=null, _list=[], _damaged=false, _mig=null;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const okFoto=f=>typeof f==='string' && f.length<8e6 && (REF_RE.test(f)||FOTO_RE.test(f));
const isRef=f=>f.slice(0,4)==='idb:';
const fotosDe=r=>(r.fotos||[]).filter(f=>!isRef(f));
const txt=(v,n)=>v==null||typeof v==='object'?'':String(v).slice(0,n);
const numIn=(v,a,b)=>{ if(v===''||v==null) return ''; const n=Number(v); return Number.isFinite(n)&&n>=a&&n<=b?n:''; };
const okGeo=g=>{ if(!g||typeof g!=='object') return null; const a=Number(g.lat), o=Number(g.lon); return g.lat!=null&&g.lon!=null&&Number.isFinite(a)&&Number.isFinite(o)&&Math.abs(a)<=90&&Math.abs(o)<=180?{lat:a,lon:o}:null; };
const geoFromText=s=>{ const m=String(s||'').match(/(-?\d{1,3}\.\d{3,})[,\s]+(-?\d{1,3}\.\d{3,})/); return m?okGeo({lat:m[1],lon:m[2]}):null; };
const isOld=r=>!(r.kv>=KEY_VER);

function cleanAns(a){
  const out={}; if(!a||typeof a!=='object') return out;
  for(const k of ['forma','vivo','racines','contorno','fourches','branchesVert','arcures','desviacion','ramif','suppl','estructura','compartim']){
    const opts=k==='contorno'?QOPTS.contorno_feuillu:QOPTS[k];
    if(own(a,k)&&opts.some(o=>o.v===a[k])) out[k]=a[k];
  }
  return out;
}
/* única puerta de entrada de datos guardados o importados: tipos, tamaños y formatos comprobados */
function cleanRecord(r){
  if(!r||typeof r!=='object'||Array.isArray(r)) return null;
  const id=Number(r.id); if(!Number.isSafeInteger(id)||id<=0) return null;
  const code=typeof r.code==='string'&&/^[A-Za-z]{1,4}\d{0,2}$/.test(r.code)?r.code:'';
  const sk=typeof r.stateKey==='string'&&own(STATES,r.stateKey)?r.stateKey:stateFromCode(code);
  if(!sk) return null;
  const f=(Array.isArray(r.fotos)?r.fotos:[]).concat(r.foto||[]).filter(okFoto);
  const w=r.clave&&typeof r.clave==='object'&&own(KEYS,String(r.clave.k))?walkKey(r.clave.k,r.clave.p):null;
  const mod=Number(r.mod);
  return { id, mod:Number.isSafeInteger(mod)&&mod>0?mod:id, kv:Number(r.kv)>=KEY_VER?Number(r.kv):0,
    code, stateKey:sk, name:STATES[sk].name, hex:STATES[sk].hex, stage:txt(r.stage,40)||'—',
    especie:txt(r.especie,120), sci:txt(r.sci,120), etiqueta:txt(r.etiqueta,80), local:txt(r.local,300),
    fecha:/^\d{4}-\d{2}-\d{2}$/.test(r.fecha)?r.fecha:'', evaluador:txt(r.evaluador,120),
    perim:numIn(r.perim,0,5000), altura:numIn(r.altura,0,150), obs:txt(r.obs,5000),
    geo:okGeo(r.geo), ans:cleanAns(r.ans), clave:w&&w.code===code?{k:r.clave.k,p:r.clave.p.slice()}:null,
    fotos:[...new Set(f)].slice(0,FOTO_MAX) };
}
function getStore(){
  let raw=null; try{ raw=localStorage.getItem(LSKEY); }catch(e){}
  if(raw!==_raw){
    let a=[]; _raw=raw;
    if(raw){ try{ a=JSON.parse(raw); if(!Array.isArray(a)) throw 0; }
      catch(e){ // datos dañados: se aparta una copia y nunca se sobrescribe sin ella
        a=[]; try{ localStorage.setItem(LSKEY+'_dañado',raw); localStorage.removeItem(LSKEY); _raw=null; }catch(_){ } _damaged=true; } }
    _list=a.map(cleanRecord).filter(Boolean).map(r=>{ r.fotos=r.fotos.map(f=>PH.map.get(f)||f); return r; });
  }
  return _list.map(r=>Object.assign({},r,{fotos:r.fotos.slice()}));
}
const refsIn=raw=>new Set((raw||'').match(/idb:[a-z0-9-]{6,40}/g)||[]);
function setStore(a){
  if(_damaged && !localStorage.getItem(LSKEY+'_dañado')) return false;
  const before=refsIn(_raw), pack=m=>JSON.stringify(a.map(r=>Object.assign({},r,{fotos:(r.fotos||[]).map(m)})));
  let raw=pack(f=>PH.rev.get(f)||f), later=null;
  try{ localStorage.setItem(LSKEY,raw); }
  catch(e){                                   // no cabe con las fotos dentro: van directas a IndexedDB
    if(!PH.ok) return false;
    later=[]; const tmp=new Map();
    raw=pack(f=>{ if(isRef(f)) return f; let k=PH.rev.get(f)||tmp.get(f); if(!k){ k=newRef(); tmp.set(f,k); later.push([k,f]); } return k; });
    try{ localStorage.setItem(LSKEY,raw); }catch(_){ return false; }
    later.forEach(p=>remember(p[0],p[1]));
  }
  const now=refsIn(raw), gone=[...before].filter(k=>!now.has(k)); if(gone.length) dropPhotos(gone);
  if(later&&later.length) putPhotos(later).catch(()=>{ later.forEach(p=>forget(p[0])); _raw=null; toast(t('t_photofail')); });
  else migratePhotos();
  try{ if(navigator.storage&&navigator.storage.persist&&a.length) navigator.storage.persist().catch(()=>{}); }catch(e){}
  setTimeout(renderWarns,0);
  return true;
}
const newRef=()=>'idb:'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10).padEnd(8,'0');
function remember(k,f){ if(!PH.map.has(k)){ PH.map.set(k,f); PH.bytes+=f.length; } PH.rev.set(f,k); }
function forget(k){ const f=PH.map.get(k); if(f){ PH.map.delete(k); PH.rev.delete(f); PH.bytes-=f.length; } }
function photoTx(mode,fn){ return new Promise((ok,ko)=>{ const x=PH.db.transaction('fotos',mode); x.oncomplete=()=>ok(); x.onerror=x.onabort=()=>ko(x.error); fn(x.objectStore('fotos')); }); }
const putPhotos=pairs=>photoTx('readwrite',s=>pairs.forEach(p=>s.put(p[1],p[0])));
function dropPhotos(keys){ keys.forEach(forget); if(PH.ok) photoTx('readwrite',s=>keys.forEach(k=>s.delete(k))).catch(()=>{}); }
/* pasa a IndexedDB las fotos que aún están dentro de las fichas */
function migratePhotos(){
  if(!PH.ok||_mig) return _mig||Promise.resolve();
  const news=new Set(); getStore().forEach(r=>r.fotos.forEach(f=>{ if(!isRef(f)&&!PH.rev.has(f)) news.add(f); }));
  if(!news.size) return Promise.resolve();
  const pairs=[...news].map(f=>[newRef(),f]);
  _mig=putPhotos(pairs).then(()=>{ pairs.forEach(p=>remember(p[0],p[1])); _mig=null; setStore(getStore()); }).catch(()=>{ _mig=null; });
  return _mig;
}
async function photosInit(){
  try{
    PH.db=await new Promise((ok,ko)=>{ const q=indexedDB.open('archi_ses',1); q.onupgradeneeded=()=>q.result.createObjectStore('fotos'); q.onsuccess=()=>ok(q.result); q.onerror=q.onblocked=()=>ko(q.error); });
    PH.db.onversionchange=()=>{ PH.ok=false; PH.db.close(); };
    await photoTx('readonly',s=>{ s.openCursor().onsuccess=e=>{ const c=e.target.result; if(!c) return; if(REF_RE.test(c.key)&&okFoto(c.value)) remember(c.key,c.value); c.continue(); }; });
    PH.ok=true; _raw=null;
    await migratePhotos();
    fotoList=fotoList.map(f=>PH.map.get(f)||f); renderFotoGallery();
    renderHistory(); renderInicio(); renderDataStats();
  }catch(e){ PH.ok=false; }
}

/* ---- espacio y copias ---- */
const LS_CHARS=5*1024*1024;      // capacidad de localStorage en Chrome, Edge, Firefox y Safari
const mb=b=>b>=1e9?(b/1e9).toFixed(1).replace('.',',')+' GB':(b/1e6).toFixed(b<1e7?1:0).replace('.',',')+' MB';
async function spaceInfo(){
  let used=0; try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); used+=k.length+(localStorage.getItem(k)||'').length; } }catch(e){}
  let est={}; try{ est=await navigator.storage.estimate(); }catch(e){}
  const n=getStore().length, avg=Math.max(900,n&&_raw?_raw.length/n:0);
  return {txt:used/LS_CHARS, room:Math.max(0,Math.floor((LS_CHARS-used)/avg/50)*50), usage:est.usage||0, quota:est.quota||0};
}
const lastBackup=()=>{ try{ return Number(localStorage.getItem('archi_backup'))||0; }catch(e){ return 0; } };
function markBackup(){ try{ localStorage.setItem('archi_backup',String(Date.now())); }catch(e){} renderWarns(); renderDataStats(); }
const pendingBackup=()=>{ const b=lastBackup(); return getStore().filter(r=>r.mod>b).length; };
async function renderWarns(){
  const el=document.getElementById('iniWarn'); if(!el) return;
  const s=await spaceInfo(), old=getStore().filter(isOld).length, pend=pendingBackup(), out=[];
  const p=Math.round(100*Math.max(s.txt, s.quota?s.usage/s.quota:0));
  if(_damaged) out.push(['bad',t('w_damaged'),'','']);
  if(p>=80) out.push(['bad',t('w_space').replace('{p}',p),t('w_space_btn'),'space']);
  if(old) out.push(['',t('w_old').replace('{n}',old),t('w_old_btn'),'old']);
  if(pend>=3) out.push(['',t('w_bak').replace('{n}',pend),t('w_bak_btn'),'bak']);
  el.innerHTML=out.map(w=>`<div class="ini-warn ${w[0]}"><span>${esc(w[1])}</span>${w[2]?`<button type="button" data-w="${w[3]}">${esc(w[2])}</button>`:''}</div>`).join('');
  el.querySelectorAll('[data-w]').forEach(b=>{ b.onclick=()=>{
    if(b.dataset.w==='bak'){ shareHistory(); return; }
    closeInicio();
    if(b.dataset.w==='old'){ go('history'); const f=document.getElementById('histState'); populateStateFilter(); f.value='__old'; renderHistory(); } else go('data');
  }; });
}
async function renderSpace(){
  const el=document.getElementById('spaceCard'); if(!el) return;
  const s=await spaceInfo(), p=Math.min(100,Math.max(1,Math.round(s.txt*100))), b=lastBackup();
  const nf=getStore().reduce((n,r)=>n+r.fotos.length,0);
  el.innerHTML=`<div class="dg-h">${t('sp_title')}</div>
    <div class="space-row"><b>${t('sp_records')}</b><span>${p} % · ${t('sp_room').replace('{n}',s.room.toLocaleString(LANG))}</span></div>
    <div class="space-bar"><i class="${p>=80?'bad':''}" style="width:${p}%"></i></div>
    <div class="space-row"><b>${t('sp_photos')} (${nf})</b><span>${PH.ok&&s.quota?t('sp_free').replace('{a}',mb(s.usage)).replace('{b}',mb(s.quota)):t('sp_nophoto')}</span></div>
    <div class="space-row"><b>${t('sp_last')}</b><span>${b?new Date(b).toLocaleString(LANG,{dateStyle:'medium',timeStyle:'short'}):t('sp_never')}</span></div>
    <p class="set-note">${t('sp_note')}</p>`;
}

/* =======================================================================
   v20 — formulario: visibilidad, especie y barra de edición
   ======================================================================= */
let schemaOpen=false;
const V=(id,on)=>{ const e=document.getElementById(id); if(e) e.classList.toggle('hidden',!on); };
function layoutEval(){
  const sp=currentSpecies(), key=keyForSpecies(sp), sch=!sp.na&&!sp.none&&(!key||schemaOpen);
  const dead=ANS.vivo==='no', col=ANS.racines==='si', live=sch&&!dead&&!col;
  V('keyCard',!!key); V('naCard',!!sp.na); V('analogCard',!!sp.nk); V('secDiag',!!(key||sp.na||sp.nk));
  V('block-filtro',sch); V('q-racines',sch&&ANS.vivo==='si'); V('block-onto',live); V('block-fisio',live);
  V('q-fourches',sp.dup!==false);
  const alt=needSuppl(); V('q-suppl',alt); V('q-estructura',alt&&ANS.suppl==='orto_plagio'); V('q-compartim',alt&&needCompartim());
  V('diagBtn',sch);
  const st=document.getElementById('schemaToggle'); if(st) st.textContent=t(schemaOpen?'sch_close':'sch_open');
  const ks=document.querySelector('#keyStartBtn span'); if(ks) ks.textContent=t(key&&lastResult&&lastResult.clave?'key_redo':'key_start');
  const info=document.getElementById('spInfo');
  if(info){
    let h=''; if(!sp.none) h=sp.na?t('na_txt'):key?(sp.prox?t('sp_prox'):t('sp_official')):t('sp_none');
    info.textContent=h; info.className='sp-info '+(sp.none?'hidden':sp.na?'na':key&&!sp.prox?'ok':'mid');
    if(sp.dehesa){ const d=document.createElement('span'); d.className='sp-more'; d.append(t('sp_dehesa')+' '); const a=document.createElement('a'); a.href=IML_F+'Guia-ARCHI_Quercus-suber-dehesa_2022_ES.pdf'; a.target='_blank'; a.rel='noopener noreferrer'; a.textContent=t('sp_dehesa_link'); d.append(a); info.append(d); }
  }
  const miss=sch?schemaMissing():[]; const ms=document.getElementById('schMissing');
  if(ms){ ms.classList.toggle('hidden',!sch||!miss.length||ANS.vivo==null); ms.textContent=t('sch_missing')+' '+miss.map(qLabel).join(' · '); }
  const r=editingId?getStore().find(x=>x.id===editingId):null; V('editBar',!!r);
  if(r){ document.getElementById('ebTtl').textContent=t('eb_edit')+' '+(r.etiqueta||r.especie); document.getElementById('ebHint').textContent=t(r.clave||Object.keys(r.ans).some(k=>k!=='forma')?'eb_hint':'eb_hint_old'); }
}
const qLabel=k=>{ const f=document.querySelector('[data-q="'+k+'"]'); const l=f&&f.closest('.field').querySelector('label'); return l?l.textContent.replace(/\s+/g,' ').trim():k; };

/* selecciona la especie de una ficha; admite los nombres de versiones anteriores */
const SP_ALIAS={'Pino (carrasco, piñonero, silvestre, laricio, negral, negro)':'Pino (otro)','Picea / abeto rojo':'Pícea / abeto rojo'};
const spByName=n=>{ n=SP_ALIAS[n]||n; for(const g of SPECIES) for(const it of g.items) if(it.n===n) return it; return null; };
function selectSpecies(n){ const it=spByName(n); document.getElementById('f-especie').value=it?it.sci+'|'+it.n:''; return it; }

function reopenRecord(id){
  const r=getStore().find(x=>x.id===id); if(!r) return;
  for(const k in ANS) delete ANS[k];
  editingId=id; selectSpecies(r.especie);
  const S=(i,v)=>{ document.getElementById(i).value=v==null?'':v; };
  S('f-etiqueta',r.etiqueta); S('f-local',r.local); S('f-fecha',r.fecha); S('f-evaluador',r.evaluador);
  S('f-perim',r.perim); S('f-altura',r.altura); S('f-obs',r.obs); applyProfile();
  fotoList=r.fotos.slice(); renderFotoGallery(); lastGeo=r.geo;
  Object.assign(ANS,r.ans);
  schemaOpen=!r.clave&&Object.keys(r.ans).some(k=>k!=='forma');
  lastResult={stateKey:r.stateKey,code:r.code,stageName:r.stage,st:STATES[r.stateKey],clave:r.clave,kv:r.kv};
  renderAllChips(); refreshSpeciesContext(); onAnswer(); renderResult(); go('eval'); lastSaved=null; dirty=false;
}

/* =======================================================================
   v20 — vía sin clave (esquematización): misma lógica que la clave de frondosas
   ======================================================================= */
const altGrave=()=>ANS.desviacion==='moderada'||ANS.desviacion==='severa';
const needSuppl=()=>inferStage()!=='senescente'&&(altGrave()||ANS.ramif==='generalizada');
const needCompartim=()=>altGrave()&&(ANS.suppl==='ninguno'||ANS.suppl==='ageotropos');
function inferStage(){
  const f=ANS.fourches, c=ANS.contorno, bv=ANS.branchesVert, ar=ANS.arcures, sp=currentSpecies();
  if(sp.dup===false&&!sp.ded) return null;                 // abetos, píceas…: el contorno apenas cambia con la edad
  if(ar==='generalizadas') return 'senescente';
  if(c==='piram'&&(!f||f==='0')||(f==='0'&&!c)) return 'joven';
  if(bv==='si') return 'adulto';
  if(f==='>10'||(c==='disloc'&&(bv==='no'||!f))) return 'senescente';
  if(ar==='bajas'||bv==='no'||f==='5-10') return 'maduro';
  if(f==='1-4') return 'adulto';
  return {redon:'adulto',colif:'maduro',disloc:'senescente'}[c]||null;
}
function inferState(stage){
  if(stage==='senescente') return 'senescente';
  if(!needSuppl()) return 'sano';
  const sup=ANS.suppl;
  if(sup==='orto_plagio') return ANS.estructura==='segundo'?'descenso':ANS.estructura==='reemplazo'?'resiliente':'estresado';
  if(!altGrave()) return 'estresado';
  return ANS.compartim==='si'?'repli':'irreversible';
}
/* preguntas que faltan para poder formular una hipótesis */
function schemaMissing(){
  if(ANS.vivo==null) return ['vivo'];
  if(ANS.vivo==='no'||ANS.racines==='si') return [];
  const m=[], sp=currentSpecies(), ask=k=>{ if(ANS[k]==null) m.push(k); };
  if((sp.dup!==false||sp.ded)&&!inferStage()) m.push('contorno');
  if(inferStage()==='senescente') return m;
  ask('desviacion'); ask('ramif');
  if(needSuppl()){ ask('suppl'); if(ANS.suppl==='orto_plagio') ask('estructura'); if(needCompartim()) ask('compartim'); }
  return m;
}
function computeDiagnosis(){
  if(ANS.vivo==='no') return mkResult('muerto',null);
  if(ANS.racines==='si') return mkResult('colonia',null);
  const stage=inferStage(); return mkResult(inferState(stage),stage);
}
function mkResult(stateKey, stageKey){
  const st=STATES[stateKey]; let code=st.code, stageName='—';
  if(stateKey==='senescente') stageName='Senescente';
  else if(stateKey!=='muerto'&&stateKey!=='colonia'){ stageName=stageKey?STAGES[stageKey].name:SP_; code=(stageKey?STAGES[stageKey].pref:'A')+st.code; }
  return {stateKey, code, stageName, st, clave:null, kv:KEY_VER};
}
function runSchema(){
  const sp=currentSpecies(); if(sp.none){ toast(t('sp_need')); return; }
  const m=schemaMissing();
  if(m.length){ toast(t('sch_missing')+' '+qLabel(m[0])); const f=document.querySelector('[data-q="'+m[0]+'"]').closest('.field'); f.scrollIntoView({behavior:'smooth',block:'center'}); f.classList.add('miss'); setTimeout(()=>f.classList.remove('miss'),2500); return; }
  lastResult=computeDiagnosis(); dirty=true; renderResult(); go('result');
}

/* =======================================================================
   v20 — recorrido guiado de la clave
   ======================================================================= */
let KEYRUN=null;   // {keyId, ans:[…], old:[…]}
const keyTitle=id=>kTx(KEYS[id].title);
const viaText=(clave,especie)=>{ if(!clave) return t('via_schema'); const sp=spByName(especie); return t('via_key')+': '+keyTitle(clave.k)+(sp&&sp.prox?' ('+t('via_prox')+')':'')+' — Drénou, 2023, p. '+KEYS[clave.k].page; };
function keyForSpecies(sp){ return sp&&sp.key&&own(KEYS,sp.key)?KEYS[sp.key]:null; }
function openKey(keyId, answers, old){
  if(!own(KEYS,keyId)) return;
  KEYRUN={keyId, ans:(answers||[]).slice(), old:(old||[]).slice()};
  document.getElementById('keyOverlay').classList.remove('hidden'); document.body.style.overflow='hidden';
  renderKeyNode();
}
function closeKey(){ document.getElementById('keyOverlay').classList.add('hidden'); document.body.style.overflow=''; KEYRUN=null; hideGloss(); }
function keyBack(){ if(!KEYRUN) return; if(!KEYRUN.ans.length){ closeKey(); return; } KEYRUN.ans.pop(); renderKeyNode(); }
function renderKeyNode(){
  const key=KEYS[KEYRUN.keyId], w=walkKey(KEYRUN.keyId,KEYRUN.ans);
  if(!w){ KEYRUN.ans=[]; return renderKeyNode(); }
  if(w.code){ finishKey(w); return; }
  const nd=key.nodes[w.node], q=KQ[nd[0]], i=KEYRUN.ans.length;
  const was=KEYRUN.old.slice(0,i).join()===KEYRUN.ans.join()?KEYRUN.old[i]:null;
  document.getElementById('keyCrumb').textContent=keyTitle(KEYRUN.keyId)+' · p. '+key.page+(w.stage&&w.stage!==SP_?' · '+stageTr(w.stage):'');
  document.getElementById('keyStep').textContent=t('key_step')+' '+(i+1);
  const box=document.getElementById('keyBody');
  box.innerHTML=`<div class="keyq"><p class="keyq-main">${linkifyGloss(esc(kTx(q)))}</p>${q.h?`<p class="keyq-help">${linkifyGloss(esc(kTx(q.h)))}</p>`:''}</div>
    <div class="keyopts">${['y','n','u'].filter(a=>nd[kIdx[a]]).map(a=>`<button type="button" class="keyopt${a===was?' was':''}${a==='u'?' unk':''}" data-a="${a}">${esc(kTx(KANS[a]))}</button>`).join('')}</div>
    <p class="keyq-fr">${q.t&&LANG!=='fr'?`${esc(t('key_terms'))} <i>${esc(q.t)}</i>. `:''}<a href="${key.pdf}" target="_blank" rel="noopener noreferrer">${esc(t('key_pdf'))}</a></p>`;
  box.scrollTop=0;
  box.querySelectorAll('.gloss-link').forEach(b=>{ b.onclick=e=>{ e.stopPropagation(); showGloss(+b.dataset.g); }; });
  box.querySelectorAll('.keyopt').forEach(b=>{ b.onclick=()=>{ KEYRUN.ans.push(b.dataset.a); renderKeyNode(); }; });
}
function finishKey(w){
  const sk=stateFromCode(w.code);
  lastResult={stateKey:sk, code:w.code, stageName:w.stage, st:STATES[sk], clave:{k:KEYRUN.keyId,p:KEYRUN.ans.slice()}, kv:KEY_VER};
  schemaOpen=false; dirty=true; closeKey(); renderResult(); layoutEval(); go('result'); toast(t('key_done_toast')+' '+w.code);
}
/* abre la clave de la especie; si ya había respuestas, por la última */
function startKey(){
  const sp=currentSpecies(); if(!keyForSpecies(sp)) return;
  const c=lastResult&&lastResult.clave; if(c&&c.k===sp.key) openKey(sp.key,c.p.slice(0,-1),c.p); else openKey(sp.key);
}
const pathHTML=(clave,tap)=>{ const rows=pathRows(clave); return !rows.length?'':`<div class="rblock"><h3>${t('r_path')}</h3>${tap?`<p class="path-hint">${t('r_path_hint')}</p>`:''}<ol class="path">${rows.map((r,i)=>`<li><${tap?`button type="button" data-step="${i}"`:'div'} class="pstep"><span>${esc(r[0])}</span><b class="pa-${clave.p[i]}">${esc(r[1])}</b></${tap?'button':'div'}></li>`).join('')}</ol></div>`; };

function refreshSpeciesContext(){
  const sp=currentSpecies(), key=keyForSpecies(sp);
  if(sp.na) document.querySelector('#naCard .ctx-txt').textContent=sp.nkNote||t('na_txt');
  if(key){ document.querySelector('#keyCard .ctx-txt').innerHTML=`<b>${esc(keyTitle(sp.key))}</b> · p. ${key.page}<br>${esc(t('key_card_official'))}`; }
  if(sp.nk) document.querySelector('#analogCard .ctx-txt').innerHTML=`<b>${esc(t('analog_nokey'))}</b><br>${esc(sp.nkNote||'')}<br><span class="ctx-an">${esc(t('analog_route'))}</span> ${esc(sp.nkAnalog||'')}.`;
  layoutEval();
}

/* =======================================================================
   v20 — fichas: datos comunes a pantalla, Word y PDF
   ======================================================================= */
function formRecord(){
  const g=id=>document.getElementById(id).value||'', sp=currentSpecies(), r=lastResult;
  return cleanRecord({ id:editingId||1, code:r.code, stateKey:r.stateKey, stage:r.stageName, clave:r.clave, kv:r.kv, ans:ANS,
    especie:sp.n, sci:sp.sci==='—'?'':sp.sci, etiqueta:g('f-etiqueta').trim(), local:g('f-local'), fecha:g('f-fecha'), evaluador:g('f-evaluador'),
    perim:g('f-perim'), altura:g('f-altura'), obs:g('f-obs'), geo:lastGeo||geoFromText(g('f-local')), fotos:fotoList });
}
const formaTxt=r=>{ const o=r.ans.forma&&qoptsFor('forma').find(x=>x.v===r.ans.forma); return o?o.l:''; };
function metaRows(r){
  return [[t('det_species'),r.especie],[t('lbl_sci'),r.sci&&r.sci!=='—'?r.sci:''],[t('det_tag'),r.etiqueta],[t('det_loc'),r.local],
    [t('lbl_coords'),r.geo&&!geoFromText(r.local)?r.geo.lat.toFixed(5)+', '+r.geo.lon.toFixed(5):''],[t('det_date'),r.fecha],[t('lbl_evaluador'),r.evaluador],
    [t('lbl_perim'),r.perim],[t('lbl_altura'),r.altura],[t('lbl_forma'),formaTxt(r)]].filter(x=>x[1]!==''&&x[1]!=null).map(x=>[x[0],String(x[1])]);
}
const reportName=(r,ext)=>'ARCHI_'+r.code+'_'+((r.etiqueta||r.especie||'informe').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w-]+/g,'_').slice(0,60))+'.'+ext;
const hoy=()=>{ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
function download(content,type,name){
  const url=URL.createObjectURL(content instanceof Blob?content:new Blob([content],{type})), a=document.createElement('a');
  a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
}
/* Excel ejecuta como fórmula lo que empieza por = + - @: se neutraliza salvo si es un número */
const csvCell=v=>{ let s=String(v==null?'':v); if(/^[=+\-@\t\r]/.test(s)&&!/^-?\d+([.,]\d+)?$/.test(s)) s="'"+s; return /[",;\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s; };
/* las fuentes del PDF no tienen estos signos */
function pdfDoc(){
  const {jsPDF}=window.jspdf, doc=new jsPDF({unit:'mm',format:'a4'}), ok=/[^\x20-\x7e\xa0-\xff\u20ac\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\n]/g;
  const fix=s=>Array.isArray(s)?s.map(fix):String(s==null?'':s).replace(/≥ ?/g,'>= ').replace(/≤ ?/g,'<= ').replace(/→/g,'>').replace(/≈/g,'~').replace(/[\t\r]/g,' ').replace(ok,'');
  const tx=doc.text.bind(doc), sp=doc.splitTextToSize.bind(doc);
  doc.text=(s,...a)=>tx(fix(s),...a); doc.splitTextToSize=(s,...a)=>sp(fix(s),...a);
  return doc;
}


/* ---- arranque ---- */
init();

const photosReady=photosInit();
if(location.protocol.slice(0,4)==='http' && 'serviceWorker' in navigator && document.querySelector('link[rel=manifest]'))
  addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js',{updateViaCache:'none'}).catch(()=>{}));

/* ---- Cableado v16 (tras init: el DOM ya existe) ---- */
(function wireV16(){
  try{ setDark(localStorage.getItem('archi_dark')==='1', false); }catch(e){}
  const dt=document.getElementById('darkToggle'); if(dt) dt.onchange=e=>setDark(e.target.checked);
  const gd=document.getElementById('goDataBtn'); if(gd) gd.onclick=()=>{ closeSettings(); go('data'); };
  // importación con vista previa (reemplaza el flujo directo)
  const ib=document.getElementById('impBtn'); const iff=document.getElementById('impFile');
  if(ib && iff){
    ib.onclick=()=>iff.click();
    iff.onchange=e=>{ if(e.target.files[0]) previewImport(e.target.files[0]); e.target.value=''; };
  }
  const icf=document.getElementById('impConfirm'); if(icf) icf.onclick=confirmImport;
  const icc=document.getElementById('impCancel'); if(icc) icc.onclick=cancelImport;
})();

/* ---- Cableado v17 (tras init: el DOM ya existe) ---- */
(function wireV17(){
  const on=(id,ev,fn)=>{ const e=document.getElementById(id); if(e) e[ev]=fn; };
  // botón casa (cabecera)
  on('homeBtn','onclick',homeReturn);
  // Inicio: acciones
  on('iniNew','onclick',()=>{ closeInicio(); resetEvalForm(); go('eval'); });
  on('iniHist','onclick',()=>{ closeInicio(); go('history'); });
  on('iniData','onclick',()=>{ closeInicio(); go('data'); });
  on('iniMethod','onclick',()=>{ closeInicio(); go('about'); });
  on('iniSeeAll','onclick',()=>{ closeInicio(); go('history'); });
  on('iniSet','onclick',()=>{ if(typeof openSettings==='function') openSettings(); });
  // hoja de salida
  on('exitSave','onclick',()=>{ closeExitSheet(); if(lastResult && !saveAssessment()) return; resetEvalForm(); openInicio(); });
  on('exitDiscard','onclick',()=>{ closeExitSheet(); resetEvalForm(); openInicio(); });
  on('exitCancel','onclick',closeExitSheet);
  on('exitX','onclick',closeExitSheet);
  { const es=document.getElementById('exitSheet'); if(es) es.addEventListener('click',e=>{ if(e.target.id==='exitSheet') closeExitSheet(); }); }
  // detalle
  on('detBack','onclick',closeDetail);
  on('detEdit','onclick',()=>{ if(!confirm(t('confirm_edit'))) return; const id=detailId; closeDetail(); closeInicio(); if(typeof reopenRecord==='function') reopenRecord(id); });
  on('detDel','onclick',()=>{ if(!confirm(t('confirm_del'))) return; const id=detailId; setStore(getStore().filter(x=>x.id!==id)); closeDetail(); if(typeof renderHistory==='function') renderHistory(); if(typeof renderInicio==='function') renderInicio(); });
  // goDataBtn también cierra Inicio si estaba abierto
  on('goDataBtn','onclick',()=>{ if(typeof closeSettings==='function') closeSettings(); closeInicio(); go('data'); });
  // marcar "sin guardar" ante interacción del usuario en Evaluar
  { const ve=document.getElementById('view-eval');
    if(ve){ ve.addEventListener('input',markDirty); ve.addEventListener('change',markDirty);
      ve.addEventListener('click',e=>{ if(e.target.closest('.chip')) markDirty(); }); }
  }
  // primer arranque: al aceptar la bienvenida, ir a Inicio
  { const wg=document.getElementById('welGo');
    if(wg){ wg.onclick=()=>{ if(typeof closeWelcome==='function') closeWelcome(); if(_welcomeFirstRun){ _welcomeFirstRun=false; openInicio(); } }; }
  }
})();

/* =======================================================================
   v18 — perfil editable (nombre / organización) desde Inicio y Ajustes
   ======================================================================= */
function openProfile(){
  const inp=document.getElementById('profName');
  if(inp){ try{ inp.value=localStorage.getItem('archi_profile')||''; }catch(e){ inp.value=''; } }
  const el=document.getElementById('profileSheet'); if(el){ el.classList.remove('hidden'); document.body.style.overflow='hidden'; }
  if(inp){ try{ inp.focus(); }catch(e){} }
}
function closeProfile(){ const el=document.getElementById('profileSheet'); if(el) el.classList.add('hidden'); document.body.style.overflow=''; }
function saveProfile(){
  const inp=document.getElementById('profName'); const val=inp?(inp.value||'').trim():'';
  let prev=''; try{ prev=localStorage.getItem('archi_profile')||''; localStorage.setItem('archi_profile', val); }catch(e){}
  const ev=document.getElementById('f-evaluador'); if(ev && (!ev.value || ev.value===prev)) ev.value=val;
  // sincronizar con el campo de la bienvenida
  const wn=document.getElementById('welName'); if(wn) wn.value=val;
  closeProfile();
  if(typeof renderInicio==='function') renderInicio();
  if(typeof toast==='function') toast(t('prof_saved'));
}
const APP_VERSION='v20';
(function wireV18(){
  document.querySelectorAll('.app-ver').forEach(e=>{ e.textContent='ARCHI '+APP_VERSION; });
  const on=(id,fn)=>{ const e=document.getElementById(id); if(e) e.onclick=fn; };
  on('iniProfile',openProfile);
  on('setProfBtn',()=>{ if(typeof closeSettings==='function') closeSettings(); openProfile(); });
  on('profSave',saveProfile);
  on('profCancel',closeProfile);
  on('profX',closeProfile);
  const ps=document.getElementById('profileSheet'); if(ps) ps.addEventListener('click',e=>{ if(e.target.id==='profileSheet') closeProfile(); });
  const pn=document.getElementById('profName'); if(pn) pn.addEventListener('keydown',e=>{ if(e.key==='Enter') saveProfile(); });
})();
