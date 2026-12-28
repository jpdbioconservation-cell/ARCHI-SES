
"use strict";

/* ============================================================
   DATOS — Método ARCHI (Drénou, 2023, Guía CNPF-IDF)
   ============================================================ */

const SPECIES = [
  {g:"Frondosas (feuillus)", items:[
    {n:"Plátano de sombra", sci:"Platanus × hispanica", t:"feuillu", dup:true, key:"platane"},
    {n:"Roble común / carballo", sci:"Quercus robur", t:"feuillu", dup:true, key:"chenes"},
    {n:"Roble albar", sci:"Quercus petraea", t:"feuillu", dup:true, key:"chenes"},
    {n:"Melojo / rebollo", sci:"Quercus pyrenaica", t:"feuillu", dup:true, key:"chenes"},
    {n:"Roble americano", sci:"Quercus rubra", t:"feuillu", dup:true, key:"chenes"},
    {n:"Quejigo", sci:"Quercus faginea / pubescens", t:"feuillu", dup:true, key:"chenes"},
    {n:"Encina", sci:"Quercus ilex", t:"feuillu", dup:true, key:"chenes"},
    {n:"Alcornoque", sci:"Quercus suber", t:"feuillu", dup:true, key:"chenes"},
    {n:"Haya", sci:"Fagus sylvatica", t:"feuillu", dup:true, key:"chenes"},
    {n:"Castaño", sci:"Castanea sativa", t:"feuillu", dup:true, key:"chataignier"},
    {n:"Otra frondosa (modelo de Troll: tilo, almez, olmo…)", sci:"varias", t:"feuillu", dup:true, troll:true, key:"generico_f"},
    {n:"Otra frondosa", sci:"—", t:"feuillu", dup:true, key:"generico_f"},
  ]},
  {g:"Coníferas (conifères)", items:[
    {n:"Cedro del Atlas", sci:"Cedrus atlantica", t:"conifere", dup:true, key:"cedre"},
    {n:"Cedro del Líbano", sci:"Cedrus libani", t:"conifere", dup:true, key:"cedre"},
    {n:"Cedro del Himalaya / deodar", sci:"Cedrus deodara", t:"conifere", dup:true, key:"cedre"},
    {n:"Pino (carrasco, piñonero, silvestre, laricio, negral, negro)", sci:"Pinus spp.", t:"conifere", dup:false, ded:true, key:"pins"},
    {n:"Abeto blanco", sci:"Abies alba", t:"conifere", dup:false, key:"sapin"},
    {n:"Pinsapo", sci:"Abies pinsapo", t:"conifere", dup:false, key:"sapin"},
    {n:"Abeto Douglas", sci:"Pseudotsuga menziesii", t:"conifere", dup:false, key:"douglas"},
    {n:"Picea / abeto rojo", sci:"Picea abies", t:"conifere", dup:false, key:"epicea"},
    {n:"Otra conífera", sci:"—", t:"conifere", dup:false, key:"generico_c"},
  ]}
];

const QOPTS = {
  forma:[
    {v:"natural", l:"Natural / libre"},
    {v:"semilibre", l:"Semilibre"},
    {v:"arquitecturada", l:"Arquitecturada", s:"cabeza de gato, topiaria"},
    {v:"desmochada", l:"Desmochada", s:"étêtée"},
  ],
  vivo:[{v:"si",l:"Sí"},{v:"no",l:"No"}],
  racines:[{v:"si",l:"Sí → Colonia"},{v:"no",l:"No → Muerto"}],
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
    {v:"local",l:"Empobrecida local"},
    {v:"generalizada",l:"Empobrecida general"},
  ],
  suppl:[
    {v:"ninguno",l:"Ninguno o casi"},
    {v:"orto_plagio",l:"Ortótropos y/o plagiótropos con ramificación normal"},
    {v:"ageotropos",l:"Mayoría agéotropos (grêles, en ramillete)"},
  ],
  estructura:[
    {v:"no",l:"Presentes pero no jerarquizados"},
    {v:"reemplazo",l:"Reemplazan/restauran la copa de origen (retorno a la normalidad)"},
    {v:"segundo",l:"Forman un 2º houppier estructurado, descendido bajo la copa de origen"},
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
    def:"La arquitectura muestra una dinámica de retorno a la normalidad tras haber sufrido contingencias, mediante suppléants jerarquizados.",
    evol:"Trayectoria favorable de restauración. Un único suppléant ortótropo puede bastar para restaurar la integridad del árbol.",
    rec:["Favorecer y proteger los suppléants ortótropos (restauradores).","Evitar podas que eliminen las reiteraciones útiles.","Acompañar la restauración natural."]},
  descenso:{code:"D", name:"Descenso de copa", color:"var(--descenso)", hex:"#6E59A6",
    def:"Construcción de un segundo houppier a partir de suppléants bajo la copa de origen.",
    evol:"Forma de resiliencia: el árbol reanuda un desarrollo normal a menor altura. Suele acompañar a la transición de ambiente forestal a abierto.",
    rec:["Acompañar la bajada de copa preservando el 2º houppier.","Valorar adaptación del entorno y de las cargas mecánicas.","Reducción gradual si hay objetivos de seguridad."]},
  repli:{code:"Rp", name:"Repliegue", color:"var(--repli)", hex:"#A06A2C",
    def:"Arquitectura compartimentada: la parte alta decae y la baja sigue desarrollándose con normalidad, sin producir suppléants.",
    evol:"Evolución lenta y compartimentada. La parte baja viable puede persistir largo tiempo.",
    rec:["Seguimiento de la parte alta decadente (riesgo de caída de ramas).","Valorar gestión de chicots y madera muerta.","Diagnóstico complementario de las zonas activas."]},
  irreversible:{code:"I", name:"Decaimiento irreversible", color:"var(--irreversible)", hex:"#B23A2E",
    def:"Arquitectura degradada que ha alcanzado un punto de no retorno: ramificación empobrecida generalizada y suppléants ausentes o mayoritariamente agéotropos.",
    evol:"Sin retorno a la normalidad. La duración de vida depende de la evolución de las condiciones ambientales.",
    rec:["Priorizar el análisis de riesgos y la seguridad del entorno.","Valorar conservación como hábitat (dendromicrohábitats) si el contexto lo permite.","Planificar sustitución si hay enjeux."]},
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
     d:"Anecdótica en jóvenes, en retiro de la zona vegetativa en adultos, invade la copa en maduros y se rarifica en senescentes. Precoz en suppléants agéotropos.",
     b:"Los decaimientos irreversibles, con fuerte población de agéotropos, suelen ir asociados a fructificación abundante.",
     stages:["adulto","maduro"]},
    {n:"Mortalidad anormal", fr:"Mortalité anormale", c:"#CE8A1E",
     d:"Mortalidad cuya causa no es ni la competencia por la luz ni el envejecimiento natural, observada en la copa fuera de competencia.",
     b:"Una fuerte mortalidad anormal no implica siempre decaimiento irreversible; este se reconoce sobre todo por la ramificación empobrecida generalizada y los suppléants agéotropos.",
     stages:["estresado","resiliente"], physio:true},
    {n:"Desviación horizontal del tronco", fr:"Déviation horizontale du tronc", c:"#CE8A1E",
     d:"Inducida por condiciones desfavorables (falta de luz, trasplante difícil, compactación, viento unidireccional). Situación de espera, reversible si un suppléant ortótropo o un eje rediferenciado releva el tronco.",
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
    {n:"Suppléants ortótropos", fr:"Suppléants orthotropes", c:"#1C8A99",
     d:"Reiteraciones de crecimiento vertical y simetría radial, gran diámetro y fuerte crecimiento inicial. Corteza joven, base a menudo engrosada.",
     b:"Restauración fisiológica, refuerzo mecánico, reiteración arquitectónica: aun escasos, son determinantes para la resiliencia y la esperanza de vida.",
     stages:["resiliente","descenso"], physio:true},
    {n:"Suppléants plagiótropos", fr:"Suppléants plagiotropes", c:"#1C8A99",
     d:"Simetría bilateral y dirección de crecimiento horizontal a oblicua. Su función principal es reiterar la arquitectura de ramas o ramillas.",
     b:"Pueden aparecer en cualquier lugar del árbol. En coníferas con draperies nacen en la cara superior de las ramas.",
     stages:["resiliente","descenso"], physio:true},
    {n:"Suppléants agéotropos", fr:"Suppléants agéotropes", c:"#B23A2E",
     d:"Sin simetría ni dirección de crecimiento privilegiada. Ejes grêles, poco ramificados, floración precoz, dispuestos en ramillete.",
     b:"Importa más la calidad que la cantidad: cubierto de agéotropos, un árbol corre el riesgo de bascular hacia el decaimiento irreversible.",
     stages:["irreversible"], physio:true},
    {n:"Segundo houppier", fr:"Deuxième houppier", c:"#6E59A6",
     d:"Construcción de una copa nueva bajo la copa de origen o encajada en ella, que acaba muriendo. Frecuente al pasar de ambiente forestal a medio abierto.",
     b:"Para que se desarrolle, los suppléants deben jerarquizarse. Suele conducir a una descensión de copa. Es una forma de resiliencia.",
     stages:["descenso","resiliente"], physio:true},
    {n:"Raíces internas", fr:"Racines internes", c:"#3E6E9E",
     d:"Raíces nacidas por encima del suelo en microsuelos de la copa (mantillo entre horquillas, fisuras) y cavidades. Aparecen a menudo en la base de suppléants.",
     b:"Pueden anastomosarse dentro de un tronco hueco y dar un nuevo «tronco»: el árbol evoluciona hacia una colonia potencialmente inmortal.",
     stages:["sano","resiliente","descenso"], physio:true},
  ]},
  {zone:"Ejes (axes)", items:[
    {n:"Dominancia apical", fr:"Dominance apicale", c:"#2E7D46",
     d:"Fenómeno por el que un eje principal inhibe sus yemas laterales o crece más que sus ramillas; por extensión, entre ejes próximos.",
     b:"Las dominancias apicales fuertes corresponden a organizaciones jerárquicas. Fuerte sobre los suppléants en árboles resilientes.",
     stages:["adulto","resiliente"]},
    {n:"Policiclismo", fr:"Polycyclisme", c:"#2E7D46",
     d:"Proceso por el que un eje produce varios brotes en el mismo año. Generalmente solo un anillo por año; cicatrices de escamas más numerosas entre años que dentro de una estación.",
     b:"Su desaparición es un carácter de vejez. Generalmente solo el brote de primavera es sexuado.",
     stages:["joven","adulto"]},
    {n:"Ramificación inmediata", fr:"Ramification immédiate", c:"#2E7D46",
     d:"Ramificación simultánea al alargamiento del eje (no diferida desde una yema invernal); la ramilla carece de cicatrices de escamas en su base.",
     b:"Expresión de fuerte vigor. Frecuente en el tronco de jóvenes y en el eje principal de suppléants ortótropos y plagiótropos.",
     stages:["joven","resiliente"]},
    {n:"Ejes rediferenciados", fr:"Axes dédifférenciés", c:"#1C8A99",
     d:"Ejes que cambian de morfología y función (p. ej. una rama plagiótropa que se convierte en estructura ortótropa, o un braquiblasto en macroblasto).",
     b:"En especies incapaces de producir suppléants (muchos pinos), la rediferenciación de ejes permite relevar las partes rotas, podadas o decadentes.",
     stages:["resiliente","descenso"], physio:true},
    {n:"Ejes en cordel (ficelles)", fr:"Axes en ficelles", c:"#5C6B7A",
     d:"Ejes flexuosos y blandos, de diámetro pequeño y constante, sin ramificación ni fructificación, con brotes anuales muy cortos. Pueden ser muy viejos.",
     b:"Típicos de las copas en meseta aplanada de los pinos senescentes. En frondosas maduras (plátano, castaño de Indias) las arcures tienden a evolucionar hacia ejes en cordel.",
     stages:["maduro","senescente"]},
  ]},
];

const PRINCIPLES = [
  ["1","Los estados de un árbol siguen una dinámica cíclica","ARCHI estudia las posibilidades de reversibilidad de los decaimientos: las distintas estrategias de retorno a la normalidad. Lo irreversible aparece cuando el árbol sale del ciclo de resiliencias."],
  ["2","La arquitectura se descompone en dos imágenes superpuestas","La imagen nº 1 (tronco, ramas, ramillas) explica cómo se construye y resiste; la imagen nº 2 (suppléants, rodetes, raíces internas) cómo reacciona y muestra resiliencia. De ahí el diagnóstico doble: ontogénico + fisiológico."],
  ["3","El razonamiento sigue la lógica vegetal","Primero se buscan las desviaciones respecto a la arquitectura normal y, si las hay, se investigan los procesos de reacción y restauración. No se trata de puntuar y promediar singularidades."],
  ["4","Tiene en cuenta las especificidades botánicas","Dos rejillas (una para frondosas, otra para coníferas) no bastan. Cada especie o grupo próximo presenta especificidades morfológicas y de resiliencia que ARCHI trata por separado."],
  ["5","Se proponen claves de determinación","Las claves específicas guían a los observadores y homogeneízan los resultados de los diagnósticos."],
];

const REFS = [
  "Drénou C., 2023 — Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI. Éditions CNPF-IDF, Paris, 64 p.",
  "Drénou C., 2021 — La taille des arbres d'ornement. Architecture, anatomie, techniques. 2ª ed. CNPF-IDF, Paris, 320 p.",
  "Drénou C., 2019 — Face aux arbres, apprendre à les observer pour les comprendre. Ulmer, Paris, 184 p.",
  "Drénou C., Restrepo D., Slater D., 2020 — Demystifying Tree Forks: Vices and Virtues of Forks in Arboriculture. Journal of Botanical Research 3(1), 100–113.",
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
function reopenRecord(id){
  const r=getStore().find(x=>x.id===id); if(!r) return;
  editingId=id;
  const sel=document.getElementById('f-especie');
  // seleccionar la especie por nombre
  [...sel.options].forEach(o=>{ if(o.textContent.trim().startsWith(r.especie)) sel.value=o.value; });
  refreshContornoOpts(); refreshSpeciesContext();
  document.getElementById('f-etiqueta').value=r.etiqueta||'';
  document.getElementById('f-local').value=r.local||'';
  document.getElementById('f-fecha').value=r.fecha||'';
  document.getElementById('f-evaluador').value=r.evaluador||''; applyProfile();
  fotoList=(r.fotos&&r.fotos.slice())||(r.foto?[r.foto]:[]); renderFotoGallery();
  lastGeo=r.geo||null;
  for(const k in ANS) delete ANS[k]; lastResult=null;
  onAnswer(); go('eval'); lastSaved=null; dirty=false;
  toast(t('reopened'));
}
function renderFotoGallery(){
  const g=document.getElementById('fotoGallery'); if(!g) return;
  g.innerHTML = fotoList.map((f,i)=>`<div class="foto-thumb"><img src="${f}" alt=""><button type="button" class="foto-del" data-i="${i}" aria-label="Eliminar">×</button></div>`).join('');
  g.querySelectorAll('.foto-del').forEach(b=>{ b.onclick=()=>{ fotoList.splice(+b.dataset.i,1); renderFotoGallery(); }; });
}

function currentSpecies(){
  const sel = document.getElementById('f-especie').value;
  for(const grp of SPECIES) for(const it of grp.items) if(it.sci+'|'+it.n===sel) return it;
  return SPECIES[0].items[0];
}

/* ============================================================
   LÓGICA DE DIAGNÓSTICO (doble imagen)
   ============================================================ */
function inferStage(){
  const f=ANS.fourches, c=ANS.contorno, bv=ANS.branchesVert, ar=ANS.arcures;
  if(!c && !f && !bv && !ar) return null;
  if(ar==='generalizadas' || f==='>10' || c==='disloc') return 'senescente';
  if(ar==='bajas' || f==='5-10' || c==='colif' || bv==='no') return 'maduro';
  if(f==='1-4' || (bv==='si' && (!ar||ar==='ausentes')) || c==='redon') return 'adulto';
  if(f==='0' || c==='piram') return 'joven';
  return 'adulto';
}

function inferState(stage){
  const dev=ANS.desviacion, ram=ANS.ramif, sup=ANS.suppl, est=ANS.estructura, comp=ANS.compartim;
  const hasDev = (dev && dev!=='no') || (ram && ram!=='normal');
  if(!hasDev){
    return stage==='senescente' ? 'senescente' : 'sano';
  }
  if(sup==='ninguno' || !sup){
    if(comp==='si') return 'repli';
    if(ram==='generalizada') return 'irreversible';
    return 'estresado';
  }
  if(sup==='ageotropos') return 'irreversible';
  if(sup==='orto_plagio'){
    if(est==='segundo') return 'descenso';
    if(est==='reemplazo') return 'resiliente';
    return 'estresado';
  }
  return 'estresado';
}

function computeDiagnosis(){
  // vitalidad
  if(ANS.vivo==='no'){
    if(ANS.racines==='si') return mkResult('colonia', null);
    return mkResult('muerto', null);
  }
  const stage = inferStage();
  const state = inferState(stage);
  return mkResult(state, stage);
}

function mkResult(stateKey, stageKey){
  const st = STATES[stateKey];
  let code, stageName;
  if(stateKey==='muerto'||stateKey==='colonia'){
    code = st.code; stageName = '—';
  } else if(stateKey==='senescente'){
    code = 'Sn'; stageName='Senescente';
  } else {
    const sg = STAGES[stageKey]||STAGES.adulto;
    stageName = sg.name;
    code = (sg.pref||'A') + st.code;
  }
  return {stateKey, stageKey, code, stageName, st};
}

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
  // horquillas: ocultar para no-duplicantes
  const qf2=document.getElementById('q-fourches');
  if(sp.dup===false){ qf2.classList.add('hidden'); }
  else { qf2.classList.remove('hidden'); }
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
  // dependencias visibles
  document.getElementById('q-racines').classList.toggle('hidden', ANS.vivo!=='no');
  const dead = ANS.vivo==='no';
  document.getElementById('block-onto').classList.toggle('hidden', dead);
  document.getElementById('block-fisio').classList.toggle('hidden', dead);
  // estructura solo relevante si hay orto/plagio
  document.getElementById('q-estructura').classList.toggle('hidden', ANS.suppl!=='orto_plagio');

  // inferencia de estadio (texto)
  const stEl=document.getElementById('stage-infer');
  const stg=inferStage();
  const _t=(typeof t==='function')?t:(k=>k);
  const _sg=(typeof stageTr==='function')?stageTr:(x=>x);
  if(stg){ stEl.innerHTML = `${_t('stage_inferred')} <b>${_sg(STAGES[stg].name)}</b>. ${_t('stage_adjust')}`; }
  else { stEl.textContent=_t('stage_prompt'); }

  updatePreview();
}

function updatePreview(){
  const pv=document.getElementById('preview');
  const ready = ANS.vivo==='no' || (ANS.contorno||ANS.fourches||ANS.branchesVert||ANS.arcures);
  if(!ready){ pv.classList.add('hidden'); return; }
  const r=computeDiagnosis();
  pv.classList.remove('hidden');
  pv.style.background=r.st.hex;
  const _st=(typeof stTr==='function')?stTr(r.stateKey):r.st;
  const _sg=(typeof stageTr==='function')?stageTr:(x=>x);
  const _t=(typeof t==='function')?t:(k=>k);
  document.getElementById('pvCode').textContent=r.code;
  document.getElementById('pvName').textContent=_st.name;
  document.getElementById('pvSub').textContent = r.stageName!=='—' ? _sg(r.stageName) : _t('filtro_inicial');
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
  const observed = collectObserved();
  const st = stTr(r.stateKey);
  const stg = stageTr(r.stageName);
  const lkR=(typeof linkifyGloss==='function')?linkifyGloss:(x=>x);
  c.innerHTML = `
    <div class="rcard">
      <div class="rcard-top" style="background:linear-gradient(140deg, ${r.st.hex}, ${shade(r.st.hex,-18)})">
        <div class="stage-tag">${r.stageName!=='—'? t('r_stage')+' · '+stg : t('r_diag')}</div>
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
        <div class="rblock"><h3>${t('r_via')}</h3><p>${r.viaKey? (t('via_key')+' — '+esc(r.viaKey)+(r.keyKind==='condensada'?' '+t('via_cond'):'')) : t('via_schema')}</p></div>
      </div>
    </div>

    ${sp.nk?`<p class="note" style="border-left-color:var(--gold)"><b>${t('nonkey_warn')}</b> ${esc(sp.nkAnalog||'')}. ${t('nonkey_caution')}</p>`:''}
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
        ${t('btn_save')}
      </button>
    </div>
    <p class="note warn">${t('safety_note')}</p>
  `;
  document.getElementById('pdfBtn').onclick=generatePDF;
  document.getElementById('wordBtn').onclick=wordExport;
  document.getElementById('saveBtn').onclick=saveAssessment;
  c.querySelectorAll('.gloss-link').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); if(typeof showGloss==='function') showGloss(+b.dataset.g); }; });
}

function collectObserved(){
  const map=[
    ['forma','Forma', QOPTS.forma],
    ['contorno','Contorno', currentSpecies().t==='conifere'?QOPTS.contorno_conifere:QOPTS.contorno_feuillu],
    ['fourches','Horquillas maestras', QOPTS.fourches],
    ['branchesVert','Ramas cima verticales', QOPTS.branchesVert],
    ['arcures','Arcures', QOPTS.arcures],
    ['desviacion','Desviación/mort. anormal', QOPTS.desviacion],
    ['ramif','Ramificación', QOPTS.ramif],
    ['suppl','Suppléants', QOPTS.suppl],
    ['estructura','Organización suppléants', QOPTS.estructura],
    ['compartim','Compartimentación', QOPTS.compartim],
  ];
  const out=[];
  map.forEach(([k,lab,opts])=>{
    if(ANS[k]!=null){
      const o=opts.find(x=>x.v===ANS[k]);
      if(o) out.push([lab, o.l + (o.s?' ('+o.s+')':'')]);
    }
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
  const sel=document.getElementById('f-especie'); sel.innerHTML='';
  SPECIES.forEach(grp=>{
    const og=document.createElement('optgroup'); og.label=grp.g;
    grp.items.forEach(it=>{
      const o=document.createElement('option'); o.value=it.sci+'|'+it.n;
      o.textContent= it.sci&&it.sci!=='—' ? `${it.n} · ${it.sci}` : it.n;
      og.appendChild(o);
    });
    sel.appendChild(og);
  });
  sel.onchange=()=>{ refreshContornoOpts(); ANS.contorno=null; onAnswer(); refreshSpeciesContext(); };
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
  if(view==='data' && typeof renderDataStats==='function') renderDataStats();
  if(view==='resources' && typeof renderResources==='function') renderResources();
  window.scrollTo({top:0,behavior:'instant'});
}
document.querySelectorAll('.tab').forEach(t=> t.onclick=()=>go(t.dataset.view));

document.getElementById('diagBtn').onclick=()=>{
  if(ANS.vivo==null){ toast('Indique al menos si el árbol está vivo'); return; }
  lastResult=computeDiagnosis();
  renderResult();
  go('result');
};
document.getElementById('pvGo').onclick=()=>{
  lastResult=computeDiagnosis(); renderResult(); go('result');
};

document.getElementById('newBtn').onclick=()=>{
  if(!confirm(t('confirm_new'))) return;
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
    f.value = f.value ? f.value+' ('+coords+')' : coords;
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
        fotoList.push(cv.toDataURL('image/jpeg',0.72));
        renderFotoGallery();
      };
      img.src=ev.target.result;
    };
    reader.readAsDataURL(file);
  });
  e.target.value=null;
};

function setToday(){
  const d=new Date();
  document.getElementById('f-fecha').value=d.toISOString().slice(0,10);
}

/* ============================================================
   ALMACENAMIENTO (localStorage, con degradación segura)
   ============================================================ */
const LSKEY='archi_evals_v1';
function getStore(){ try{ return JSON.parse(localStorage.getItem(LSKEY)||'[]'); }catch(e){ return []; } }
function setStore(a){ try{ localStorage.setItem(LSKEY, JSON.stringify(a)); return true; }catch(e){ return false; } }

function saveAssessment(){
  if(!lastResult){ return false; }
  const sp=currentSpecies();
  const localTxt=document.getElementById('f-local').value||'';
  let geo=lastGeo;
  if(!geo){ const m=localTxt.match(/(-?\d{1,3}\.\d{3,})[,\s]+(-?\d{1,3}\.\d{3,})/); if(m) geo={lat:parseFloat(m[1]),lon:parseFloat(m[2])}; }
  const _tag=(document.getElementById('f-etiqueta').value||'').trim(), _fec=document.getElementById('f-fecha').value||'';
  // volver a guardar lo mismo (o corregir el mismo árbol del mismo día) actualiza la ficha en vez de duplicarla
  const same = lastSaved && (!dirty || (_tag && lastSaved.tag===_tag && lastSaved.sp===sp.n && lastSaved.fecha===_fec));
  const rec={
    id: editingId || (same ? lastSaved.id : Date.now()),
    code:lastResult.code, hex:lastResult.st.hex, name:lastResult.st.name, stage:lastResult.stageName,
    stateKey:lastResult.stateKey,
    especie:sp.n, etiqueta:document.getElementById('f-etiqueta').value||'',
    local:localTxt,
    fecha:document.getElementById('f-fecha').value||'',
    evaluador:document.getElementById('f-evaluador').value||'',
    geo: geo||null,
    fotos: fotoList.slice(), foto: fotoList[0]||'',
  };
  const write=(fotos)=>{
    let arr=getStore().filter(x=>x.id!==rec.id);   // si es edición, sustituye
    arr.unshift(fotos?rec:Object.assign({},rec,{fotos:[],foto:''}));
    return setStore(arr);
  };
  const full=write(true);
  if(full || write(false)){
    lastSaved={id:rec.id, tag:_tag, sp:sp.n, fecha:_fec}; editingId=null; dirty=false;
    toast(t(full?'t_saved':'t_nospace')); renderHistory(); if(typeof maybeBackupReminder==='function') maybeBackupReminder();
    return true;
  }
  toast(t('t_nosave')); return false;
}

function generateBatchPDF(){
  if(!window.jspdf){ toast('Generador PDF no disponible'); return; }
  const recs=(typeof filteredRecords==='function')?filteredRecords():getStore();
  if(!recs.length){ toast(t('batch_none')); return; }
  const {jsPDF}=window.jspdf; const doc=new jsPDF({unit:'mm',format:'a4'});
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
    [['Localización',r.local],['Fecha',r.fecha],['Evaluador/a',r.evaluador]].filter(x=>x[1]).forEach(f=>{ doc.setFontSize(9.5); doc.setFont('helvetica','bold'); doc.setTextColor(90,103,80); doc.text(f[0]+':', M, y); doc.setFont('helvetica','normal'); doc.setTextColor(40,50,40); doc.text(String(f[1]), M+35, y); y+=6; });
    const fl=(r.fotos&&r.fotos.length)?r.fotos:(r.foto?[r.foto]:[]);
    if(fl.length){ y+=2; const cw=(W-2*M-4)/2; let c2=0, rowH=0; fl.slice(0,4).forEach(f=>{ try{ const pr=doc.getImageProperties(f); const ih=Math.min(46,cw*pr.height/pr.width); const iw=ih*pr.width/pr.height; if(y+ih>272)return; const x=M+c2*(cw+4); doc.addImage(f,'JPEG',x,y,Math.min(cw,iw),ih); rowH=Math.max(rowH,ih); c2++; if(c2===2){c2=0;y+=rowH+4;rowH=0;} }catch(e){} }); if(c2===1)y+=rowH+4; }
    doc.setFontSize(6.6); doc.setTextColor(150,158,140);
    doc.text('App no oficial · metodología ARCHI (© C. Drénou / CNPF-IDF), todos los derechos reservados al autor. Drénou C., 2023, CNPF-IDF, 64 p.', M, 292);
  });
  doc.save('ARCHI_informes_'+new Date().toISOString().slice(0,10)+'.pdf');
  toast(t('t_word').replace('Word','PDF'));
}
function generateInventoryPDF(){
  if(!window.jspdf){ toast('Generador PDF no disponible'); return; }
  const {jsPDF}=window.jspdf; const doc=new jsPDF({unit:'mm',format:'a4'});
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
  doc.save('ARCHI_inventario_'+new Date().toISOString().slice(0,10)+'.pdf');
  toast(t('t_word').replace('Word','PDF'));
}

function currentHistFilter(){
  const g=id=>{ const e=document.getElementById(id); return e?e.value:''; };
  return { q:(g('histSearch')||'').trim().toLowerCase(), state:g('histState'), from:g('histFrom'), to:g('histTo') };
}
function filteredRecords(){
  const f=currentHistFilter();
  return getStore().filter(r=>{
    const okS = !f.state || recState(r)===f.state;
    const okFrom = !f.from || (r.fecha && r.fecha>=f.from);
    const okTo = !f.to || (r.fecha && r.fecha<=f.to);
    const hay=(r.especie+' '+(r.etiqueta||'')+' '+(r.local||'')+' '+(r.name||'')+' '+(r.fecha||'')).toLowerCase();
    return okS && okFrom && okTo && (!f.q || hay.indexOf(f.q)>=0);
  });
}
function histFilterActive(){
  const f=currentHistFilter(); const parts=[];
  if(f.q) parts.push('«'+f.q+'»');
  if(f.state){ const s=stTr(f.state); parts.push((s&&s.name)||f.state); }
  if(f.from||f.to) parts.push((f.from||'…')+' → '+(f.to||'…'));
  return parts.join(' · ');
}

/* ---- comparar dos árboles ---- */
function treeGroups(){
  const g={}, order=[];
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
  sel.innerHTML=`<option value="">${t('all_states')}</option>`+states.map(k=>{ const s=stTr(k); return `<option value="${k}">${(s&&s.name)||k}</option>`; }).join('');
  sel.value=cur;
}
function renderHistory(){
  const cont=document.getElementById('histList'); const all=getStore();
  const T_=(typeof t==='function')?t:(k=>k);
  const sgt=(typeof stageTr==='function')?stageTr:(x=>x);
  renderInventory(); populateStateFilter();
  if(!all.length){ cont.innerHTML='<p class="muted" style="font-size:13px">'+T_('hist_empty')+'</p>'; return; }
  const arr=filteredRecords();
  if(!arr.length){ cont.innerHTML='<p class="muted" style="font-size:13px; text-align:center; padding:16px">'+T_('no_match')+'</p>'; return; }
  const groups={}, order=[];
  arr.forEach(r=>{ const k=(r.etiqueta||'').trim()||'\u0000'; if(!groups[k]){groups[k]=[];order.push(k);} groups[k].push(r); });
  const itemHTML=r=>{
    const first=(r.fotos&&r.fotos[0])||r.foto;
    const nfotos=(r.fotos&&r.fotos.length)||(r.foto?1:0);
    const thumb = first ? `<div class="hist-thumb"><img src="${first}" alt="">${nfotos>1?`<span class="hist-nfoto">${nfotos}</span>`:''}</div>` : '';
    return `<div class="hist-item">
      ${thumb}
      <span class="hist-code" style="background:${r.hex||'#46543F'}">${esc(r.code)}</span>
      <div class="hist-meta">
        <b>${esc(r.especie)}</b>
        <span>${esc(r.name)}${r.stage&&r.stage!=='—'?' · '+esc(sgt(r.stage)):''}${r.fecha?' · '+esc(r.fecha):''}${r.local?' · '+esc(r.local):''}</span>
      </div>
      <button class="hist-reopen" data-id="${r.id}" aria-label="Reabrir">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/></svg>
      </button>
      <button class="hist-del" data-id="${r.id}" aria-label="Eliminar">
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
  cont.querySelectorAll('.hist-reopen').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); const id=Number(b.dataset.id); if(typeof dirty!=='undefined' && dirty && (Object.keys(ANS).length>0||lastResult)){ if(!confirm(t('confirm_reopen_dirty'))) return; } if(!confirm(t('confirm_edit'))) return; reopenRecord(id); }; });
  cont.querySelectorAll('.hist-item').forEach(it=>{ it.onclick=(e)=>{ if(e.target.closest('.hist-del,.hist-reopen')) return; const idb=it.querySelector('[data-id]'); if(idb && typeof viewRecord==='function') viewRecord(Number(idb.dataset.id)); }; });
  cont.style.cursor='default';
}

/* ============================================================
   PDF
   ============================================================ */
function generatePDF(){
  if(!window.jspdf){ toast('Generador PDF no disponible'); return; }
  const {jsPDF}=window.jspdf;
  const doc=new jsPDF({unit:'mm',format:'a4'});
  const W=210, M=16; let y=0;
  const r=lastResult, sp=currentSpecies();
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
  doc.text('Método ARCHI (Drénou, CNPF-IDF) · '+(r.viaKey?PT.route_k:PT.route_s), M, 21);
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
  if(r.viaKey){
    doc.setFont('helvetica','italic'); doc.setFontSize(8.5); doc.setTextColor(90,103,80);
    doc.text(PT.via+r.viaKey, M, y); y+=6;
  }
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
  const val=id=>document.getElementById(id).value||'—';
  const fields=[
    [PT.lbl[0], val('f-etiqueta')],[PT.lbl[1], val('f-local')],
    [PT.lbl[2], val('f-perim')],[PT.lbl[3], val('f-altura')],
    [PT.lbl[4], val('f-evaluador')],[PT.lbl[5], val('f-fecha')],
  ];
  doc.setFontSize(9.5);
  fields.forEach((f,i)=>{
    const col = i%2; const x=M+col*((W-2*M)/2);
    if(col===0 && i>0) {}
    doc.setFont('helvetica','bold'); doc.setTextColor(90,103,80); doc.text(f[0]+':', x, y);
    doc.setFont('helvetica','normal'); doc.setTextColor(40,50,40);
    const tw=doc.getTextWidth(f[0]+': ');
    doc.text(String(f[1]).slice(0,32), x+tw+1, y);
    if(col===1) y+=5.5;
  });
  if(fields.length%2) y+=5.5;
  const obs=val('f-obs');
  if(obs!=='—'){
    y+=1; doc.setFont('helvetica','bold'); doc.setTextColor(90,103,80); doc.text(PT.obs+':', M, y); y+=5;
    doc.setFont('helvetica','normal'); doc.setTextColor(40,50,40);
    doc.splitTextToSize(obs, W-2*M).forEach(l=>{ checkY(30); doc.text(l,M,y); y+=5; });
  }
  y+=3;

  // observaciones registradas (DMA)
  const observed=collectObserved();
  if(observed.length){
    checkY(50);
    doc.setDrawColor(203,211,191); doc.line(M,y,W-M,y); y+=6;
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110);
    doc.text(PT.dendro, M, y); y+=5.5;
    doc.setFontSize(9.5);
    observed.forEach(o=>{
      checkY(30);
      doc.setFont('helvetica','bold'); doc.setTextColor(90,103,80); doc.text(o[0]+':', M, y);
      doc.setFont('helvetica','normal'); doc.setTextColor(40,50,40);
      const tw=doc.getTextWidth(o[0]+': ');
      const lines=doc.splitTextToSize(o[1], W-2*M-tw);
      doc.text(lines[0]||'', M+tw+1, y); y+=5.2;
      for(let i=1;i<lines.length;i++){ checkY(30); doc.text(lines[i], M+tw+1, y); y+=5.2; }
    });
    y+=3;
  }

  // fotos
  const _fotos=(typeof fotoList!=='undefined'&&fotoList.length)?fotoList:[];
  if(_fotos.length){
    checkY(70);
    doc.setDrawColor(203,211,191); doc.line(M,y,W-M,y); y+=6;
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(120,133,110);
    doc.text((typeof PT!=='undefined'?'':'')+'FOTOGRAFÍAS ('+_fotos.length+')', M, y); y+=5;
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

  const fname=`ARCHI_${r.code}_${(val('f-etiqueta')!=='—'?val('f-etiqueta'):sp.n).replace(/[^\w-]/g,'_')}.pdf`;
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
    new_eval:"Nueva evaluación", settings:"Ajustes",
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
    hist_empty:"No hay evaluaciones guardadas en este dispositivo.", untagged:"Sin etiqueta", timeline:"Seguimiento:", ph_hist_search:"Buscar especie, etiqueta, lugar…", all_states:"Todos los estados", inv_total:"árboles", inv_export:"Exportar resumen", inv_pdf:"Resumen PDF", export_gps:"Exportar GPS", export_kml:"Exportar KML", set_share:"Compartir copia", compare:"Comparar árboles", compare_pick:"Elige dos árboles para compararlos.", batch_pdf:"Informes PDF (lote)", batch_none:"No hay evaluaciones que exportar.", backup_reminder:"Consejo: haz una copia de seguridad de vez en cuando (Ajustes → Compartir/Exportar copia) para no perder tus datos si cambias de dispositivo.", bn_ok:"Entendido", date_from:"Desde", date_to:"Hasta", reopened:"Evaluación reabierta", no_geo:"No hay coordenadas guardadas", inv_pdf_title:"Resumen de inventario", inv_total_line:"Total: {n} árboles evaluados", inv_col_state:"Por estado", inv_col_stage:"Por estadio",
    t_saved:"Evaluación guardada", t_nosave:"No se pudo guardar en este dispositivo",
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
function exportHistory(){
  const data={ app:'ARCHI-SES', kind:'history', version:1, exported:new Date().toISOString(), items:getStore() };
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a');
  a.href=url; a.download='ARCHI_historial_'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast(t('t_exported'));
}
/* deriva la clave de estado a partir del código ARCHI (para históricos y filtros) */
function stateFromCode(code){
  if(!code) return null;
  let c=String(code).replace(/\d+$/,'');
  if(c==='M') return 'muerto';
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
  const byState={}, byStage={};
  arr.forEach(r=>{ const s=recState(r)||'—'; byState[s]=(byState[s]||0)+1;
    const g=(r.stage&&r.stage!=='—')?r.stage:'—'; byStage[g]=(byStage[g]||0)+1; });
  return {total:arr.length, byState, byStage};
}
/* comparte la copia .json con la hoja nativa del sistema (móvil); si no, descarga */
async function shareHistory(){
  const data={ app:'ARCHI-SES', kind:'history', version:1, exported:new Date().toISOString(), items:getStore() };
  const json=JSON.stringify(data,null,2);
  const fname='ARCHI_historial_'+new Date().toISOString().slice(0,10)+'.json';
  try{
    if(navigator.canShare){
      const file=new File([json], fname, {type:'application/json'});
      if(navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:'Copia ARCHI'}); return; }
    }
  }catch(e){ if(e && e.name==='AbortError') return; }
  exportHistory(); // reserva: descarga el archivo
}

/* exporta las coordenadas GPS a KML (Google Earth) */
function exportKML(){
  const arr=getStore(); const pts=[];
  const e2=x=>String(x==null?'':x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  arr.forEach(r=>{
    let g=r.geo;
    if(!g && r.local){ const m=r.local.match(/(-?\d{1,3}\.\d{3,})[,\s]+(-?\d{1,3}\.\d{3,})/); if(m) g={lat:parseFloat(m[1]),lon:parseFloat(m[2])}; }
    if(!g || isNaN(g.lat) || isNaN(g.lon)) return;
    const s=stTr(recState(r));
    const desc=(r.especie||'')+' · '+(r.code||'')+' · '+((s&&s.name)||'')+(r.stage&&r.stage!=='—'?' · '+r.stage:'')+(r.fecha?' · '+r.fecha:'');
    pts.push(`<Placemark><name>${e2(r.etiqueta||r.especie||'árbol')}</name><description>${e2(desc)}</description><Point><coordinates>${g.lon},${g.lat},0</coordinates></Point></Placemark>`);
  });
  if(!pts.length){ toast(t('no_geo')); return; }
  const kml=`<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>ARCHI</name>${pts.join('')}</Document></kml>`;
  const blob=new Blob([kml],{type:'application/vnd.google-earth.kml+xml'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a');
  a.href=url; a.download='ARCHI_arboles_'+new Date().toISOString().slice(0,10)+'.kml';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast(t('t_exported'));
}
function exportGeoJSON(){
  const arr=getStore(); const feats=[];
  arr.forEach(r=>{
    let g=r.geo;
    if(!g && r.local){ const m=r.local.match(/(-?\d{1,3}\.\d{3,})[,\s]+(-?\d{1,3}\.\d{3,})/); if(m) g={lat:parseFloat(m[1]),lon:parseFloat(m[2])}; }
    if(!g || isNaN(g.lat) || isNaN(g.lon)) return;
    const s=stTr(recState(r));
    feats.push({type:'Feature', geometry:{type:'Point', coordinates:[g.lon, g.lat]},
      properties:{etiqueta:r.etiqueta||'', especie:r.especie||'', codigo:r.code||'',
        estado:(s&&s.name)||recState(r)||'', estadio:r.stage||'', fecha:r.fecha||''}});
  });
  if(!feats.length){ toast(t('no_geo')); return; }
  const fc={type:'FeatureCollection', name:'ARCHI', features:feats};
  const blob=new Blob([JSON.stringify(fc,null,2)],{type:'application/geo+json'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a');
  a.href=url; a.download='ARCHI_arboles_'+new Date().toISOString().slice(0,10)+'.geojson';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast(t('t_exported'));
}
function exportInventoryCSV(){
  const st=inventoryStats();
  const nm=k=>{ const s=stTr(k); return s&&s.name?s.name:k; };
  const lines=[];
  lines.push('Resumen de inventario;'+new Date().toISOString().slice(0,10));
  const fa=(typeof histFilterActive==='function')?histFilterActive():'';
  if(fa) lines.push('Filtros;'+fa.replace(/;/g,','));
  lines.push('Total;'+st.total);
  lines.push('');
  lines.push('Estado;N');
  Object.keys(st.byState).forEach(k=>lines.push(nm(k)+';'+st.byState[k]));
  lines.push('');
  lines.push('Estadio;N');
  Object.keys(st.byStage).forEach(k=>lines.push((typeof stageTr==='function'?stageTr(k):k)+';'+st.byStage[k]));
  const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a');
  a.href=url; a.download='ARCHI_inventario_'+new Date().toISOString().slice(0,10)+'.csv';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast(t('t_exported'));
}
function exportHistoryCSV(){
  const rows=getStore();
  const cols=['id','fecha','etiqueta','especie','code','name','stage','local'];
  const head=['fecha','etiqueta','especie','codigo','estado','estadio','localizacion','evaluador'];
  const q=s=>{ s=String(s==null?'':s).replace(/"/g,'""'); return /[",;\n]/.test(s)?'"'+s+'"':s; };
  const lines=[head.join(';')];
  rows.forEach(r=>{ lines.push([r.fecha,r.etiqueta,r.especie,r.code,r.name,r.stage,r.local,r.evaluador].map(q).join(';')); });
  const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a');
  a.href=url; a.download='ARCHI_historial_'+new Date().toISOString().slice(0,10)+'.csv';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast(t('t_exported'));
}
function importHistory(file){
  const rd=new FileReader();
  rd.onload=ev=>{
    try{
      const parsed=JSON.parse(ev.target.result);
      const items=Array.isArray(parsed)?parsed:(parsed.items||[]);
      if(!Array.isArray(items)) throw new Error('bad');
      // fusionar por id, mantener los más recientes primero
      const cur=getStore(); const byId={};
      cur.concat(items).forEach(r=>{ if(r&&r.id!=null) byId[r.id]=r; });
      const merged=Object.values(byId).sort((a,b)=>(b.id||0)-(a.id||0));
      if(setStore(merged)){ toast(t('t_imported')); renderHistory(); }
      else toast(t('t_nosave'));
    }catch(e){ toast(t('t_impfail')); }
  };
  rd.readAsText(file);
}

/* ============================================================
   EXPORTAR A WORD (.doc HTML, se abre en Word/LibreOffice)
   ============================================================ */
function wordExport(){
  const r=lastResult; if(!r){ toast(t('result_empty')); return; }
  const sp=currentSpecies(); const st=stTr(r.stateKey);
  const g=id=>{const el=document.getElementById(id); return el?el.value:'';};
  const rows=[
    ['Nº / '+ 'etiqueta', g('f-etiqueta')],[t('r_stage'), stageTr(r.stageName)],
    ['Especie', sp.n+(sp.sci&&sp.sci!=='—'?' ('+sp.sci+')':'')],
    ['Localización', g('f-local')],['Fecha', g('f-fecha')],['Evaluador', g('f-evaluador')],
  ].filter(x=>x[1]);
  const via = r.viaKey ? (t('via_key')+' — '+r.viaKey+(r.keyKind==='condensada'?' '+t('via_cond'):'')) : t('via_schema');
  const esc2=s=>String(s==null?'':s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const _fl=(typeof fotoList!=='undefined'&&fotoList.length)?fotoList:[];
  const foto = _fl.length ? '<p>'+_fl.map(f=>`<img src="${f}" style="max-width:300px;margin:4px"/>`).join('')+'</p>' : '';
  const html=
`<!DOCTYPE html><html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'><head><meta charset="utf-8">
<title>ARCHI ${esc2(r.code)}</title></head><body style="font-family:Calibri,Arial,sans-serif;color:#20281f">
<h1 style="color:#2b3a2b;margin:0 0 2px">ARCHI · ${esc2(r.code)} — ${esc2(st.name)}</h1>
<p style="color:#6a7a5a;margin:0 0 12px">${t('r_diag')} · ${esc2(via)}</p>
<table cellpadding="5" style="border-collapse:collapse;margin-bottom:14px">
${rows.map(x=>`<tr><td style="border:1px solid #cbd3c0;background:#eef2e6"><b>${esc2(x[0])}</b></td><td style="border:1px solid #cbd3c0">${esc2(x[1])}</td></tr>`).join('')}
</table>
${foto}
<h3 style="color:#2b3a2b;margin:10px 0 3px">${t('r_def')}</h3><p>${esc2(st.def)}</p>
<h3 style="color:#2b3a2b;margin:10px 0 3px">${t('r_evol')}</h3><p>${esc2(st.evol)}</p>
<h3 style="color:#2b3a2b;margin:10px 0 3px">${t('r_rec')}</h3><ul>${(st.rec||[]).map(x=>`<li>${esc2(x)}</li>`).join('')}</ul>
${sp.nk?`<p style="background:#fbf3e3;border:1px solid #e2c98a;padding:8px"><b>⚠ </b>${t('nonkey_warn')} ${esc2(sp.nkAnalog||'')}. ${t('nonkey_caution')}</p>`:''}
<p style="background:#fbf3e3;border:1px solid #e2c98a;padding:8px"><b>⚠ </b>${esc2(t('safety_note'))}</p>
<hr><p style="font-size:9pt;color:#8a917f">Sylvestris Environmental Solutions · ${t('legal_title')}: app no oficial · metodología ARCHI (© C. Drénou / CNPF-IDF), todos los derechos reservados al autor. Drénou C., 2023, CNPF-IDF, 64 p.</p>
</body></html>`;
  const blob=new Blob(['\ufeff'+html],{type:'application/msword'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a');
  const label=(g('f-etiqueta')||sp.n||'informe').replace(/[^\w-]/g,'_');
  a.href=url; a.download='ARCHI_'+r.code+'_'+label+'.doc';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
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
  sec_img2:"Imagen nº 2 · Estado", sec_img2_sub:"Cómo reacciona el árbol (diagnóstico fisiológico): desviaciones, ramificación y reiteraciones (suppléants).",
  q_desv:"Desviación / mortalidad anormal de la arquitectura",
  desv_help:"En la <b>mitad superior de la copa de origen, fuera de competencia</b>. Excluya la mortalidad por sombreado o por vejez natural.",
  q_ramif:"Ramificación de las ramas de la cima",
  method_title:"El método ARCHI", dma_title:"Dendromarcadores (DMA)",
  dma_sub:"Las firmas arquitectónicas de la guía ARCHI. Toque cada una para ver descripción y valor diagnóstico.",
  saved_title:"Evaluaciones guardadas",
  key_ov_title:"Clave dicotómica ARCHI", key_step:"Paso", key_close:"Cerrar", key_back:"Atrás",
  key_card_official:"Clave dicotómica oficial reconstruida de Drénou (2023).",
  key_card_cond:"Clave de conífera (adaptación condensada de la clave oficial; las matizaciones por tipo de pousses anuales están en el guía).",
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
  imp_preview:"El archivo contiene <b>{file}</b> evaluaciones: <b>{new}</b> nuevas y <b>{dup}</b> ya presentes. Ahora tienes <b>{cur}</b>. Al combinar no se pierde nada.",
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
    vivo:["Yes","No"], racines:["Yes → Colony","No → Dead"],
    contorno_feuillu:[["Pyramidal","young"],["Rounded","adult"],["Cauliflower","mature"],["Disrupted","senescent"]],
    contorno_conifere:[["Pyramidal","young"],["Dome","adult"],["Brush plateau","mature"],["Flat plateau","senescent"]],
    fourches:["0","1 – 4","5 – 10","> 10"],
    branchesVert:["Yes, vertical and straight","No, arched"],
    arcures:["Absent","On low branches","Up to the top"],
    desviacion:[["None","architecture consistent"],["Slight","< 25 %"],["Moderate","25 – 75 %"],["Severe","≥ 75 %"]],
    ramif:["Normal","Locally impoverished","Generally impoverished"],
    suppl:["None or almost","Orthotropic and/or plagiotropic with normal branching","Mostly ageotropic (slender, tufted)"],
    estructura:["Present but not hierarchical","Replacing/restoring the original crown (return to normality)","Forming a structured 2nd crown, descended below the original crown"],
    compartim:["No","Yes (upper part declines, lower normal)"],
  },
  fr:{
    forma:["Naturelle / libre","Semi-libre",["Architecturée","tête de chat, topiaire"],["Étêtée","étêtée"]],
    vivo:["Oui","Non"], racines:["Oui → Colonie","Non → Mort"],
    contorno_feuillu:[["Pyramidal","jeune"],["Arrondi","adulte"],["Chou-fleur","mûr"],["Disloqué","sénescent"]],
    contorno_conifere:[["Pyramidal","jeune"],["Dôme","adulte"],["Plateau en brosse","mûr"],["Plateau aplati","sénescent"]],
    fourches:["0","1 – 4","5 – 10","> 10"],
    branchesVert:["Oui, verticales et droites","Non, arquées"],
    arcures:["Absentes","Sur branches basses","Jusqu'à la cime"],
    desviacion:[["Aucun","architecture conforme"],["Léger","< 25 %"],["Modéré","25 – 75 %"],["Sévère","≥ 75 %"]],
    ramif:["Normale","Appauvrie localement","Appauvrie généralisée"],
    suppl:["Aucun ou presque","Orthotropes et/ou plagiotropes à ramification normale","Majorité agéotropes (grêles, en bouquet)"],
    estructura:["Présents mais non hiérarchisés","Remplacent/restaurent le houppier d'origine (retour à la normale)","Forment un 2e houppier structuré, descendu sous le houppier d'origine"],
    compartim:["Non","Oui (partie haute dépérit, basse normale)"],
  },
  de:{
    forma:["Natürlich / frei","Halbfrei",["Architekturiert","Katzenkopf, Formschnitt"],["Gekappt","étêtée"]],
    vivo:["Ja","Nein"], racines:["Ja → Kolonie","Nein → Tot"],
    contorno_feuillu:[["Pyramidal","jung"],["Rundlich","adult"],["Blumenkohl","reif"],["Aufgelöst","seneszent"]],
    contorno_conifere:[["Pyramidal","jung"],["Kuppel","adult"],["Bürstenplateau","reif"],["Flaches Plateau","seneszent"]],
    fourches:["0","1 – 4","5 – 10","> 10"],
    branchesVert:["Ja, senkrecht und gerade","Nein, gebogen"],
    arcures:["Fehlen","An unteren Ästen","Bis zum Gipfel"],
    desviacion:[["Keine","Architektur konform"],["Gering","< 25 %"],["Mäßig","25 – 75 %"],["Stark","≥ 75 %"]],
    ramif:["Normal","Örtlich verarmt","Allgemein verarmt"],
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
   desc:{es:"Importante en arbolado urbano: en ARCHI, la reiteración de estas especies se lee con «suppléants verticaux».",en:"Important in urban trees: in ARCHI, reiteration of these species is read with 'suppléants verticaux'.",fr:"Important pour l'arbre urbain : en ARCHI, la réitération de ces espèces se lit avec des « suppléants verticaux ».",de:"Wichtig bei Stadtbäumen: In ARCHI wird die Reiteration dieser Arten mit „suppléants verticaux“ gelesen."},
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
   b:{es:"Indica si el árbol está vivo. Si no, comprueba si hay raíces internas (colonia) o está muerto. Las palmeras y otras especies sin arquitectura quedan excluidas automáticamente.",en:"State whether the tree is alive. If not, check for internal roots (colony) or dead. Palms and other species without architecture are excluded automatically.",fr:"Indiquez si l'arbre est vivant. Sinon, vérifiez la présence de racines internes (colonie) ou s'il est mort. Les palmiers et autres espèces sans architecture sont exclus automatiquement.",de:"Angeben, ob der Baum lebt. Falls nicht, auf innere Wurzeln (Kolonie) prüfen oder tot. Palmen und andere Arten ohne Architektur werden automatisch ausgeschlossen."}},
  {t:{es:"4 · Imagen nº 1 — Estadio",en:"4 · Image no. 1 — Stage",fr:"4 · Image n° 1 — Stade",de:"4 · Bild Nr. 1 — Stadium"},
   b:{es:"Cómo se construyó el árbol: contorno de la copa, nº de horquillas maestras, ramas verticales o arqueadas y arcures. La app infiere el estadio (joven, adulto, maduro, senescente).",en:"How the tree was built: crown outline, number of main forks, vertical or arched branches and arcures. The app infers the stage (young, adult, mature, senescent).",fr:"Comment l'arbre s'est construit : contour du houppier, nombre de fourches maîtresses, branches verticales ou arquées et arcures. L'app déduit le stade (jeune, adulte, mûr, sénescent).",de:"Wie der Baum aufgebaut wurde: Kronenumriss, Anzahl Hauptgabelungen, senkrechte oder gebogene Äste und Arcures. Die App leitet das Stadium ab (jung, adult, reif, seneszent)."}},
  {t:{es:"5 · Imagen nº 2 — Estado",en:"5 · Image no. 2 — State",fr:"5 · Image n° 2 — État",de:"5 · Bild Nr. 2 — Zustand"},
   b:{es:"Cómo reacciona: desviación/mortalidad anormal (fuera de competencia), ramificación normal o empobrecida, y suppléants (ortótropos, plagiótropos o agéotropos) y su organización.",en:"How it reacts: deviation/abnormal mortality (out of competition), normal or impoverished branching, and suppléants (orthotropic, plagiotropic or ageotropic) and their organisation.",fr:"Comment il réagit : écart/mortalité anormale (hors concurrence), ramification normale ou appauvrie, et suppléants (orthotropes, plagiotropes ou agéotropes) et leur organisation.",de:"Wie er reagiert: Abweichung/abnorme Mortalität (außer Konkurrenz), normale oder verarmte Verzweigung und Suppléants (orthotrop, plagiotrop oder ageotrop) und deren Organisation."}},
  {t:{es:"6 · Clave o esquematización",en:"6 · Key or schematisation",fr:"6 · Clé ou schématisation",de:"6 · Schlüssel oder Schematisierung"},
   b:{es:"Si la especie tiene clave, pulsa «Iniciar clave guiada» y responde una pregunta por pantalla. Si no, pulsa «Calcular por esquematización». En ambos casos obtienes el código ARCHI y el estado.",en:"If the species has a key, tap 'Start guided key' and answer one question per screen. Otherwise tap 'Compute by schematisation'. Either way you get the ARCHI code and state.",fr:"Si l'espèce a une clé, appuyez sur « Démarrer la clé guidée » et répondez à une question par écran. Sinon, « Calculer par schématisation ». Dans les deux cas vous obtenez le code ARCHI et l'état.",de:"Bei vorhandenem Schlüssel „Geführten Schlüssel starten“ tippen und je Bildschirm eine Frage beantworten. Sonst „Per Schematisierung berechnen“. In beiden Fällen erhalten Sie den ARCHI-Code und den Zustand."}},
  {t:{es:"7 · Resultado e informe",en:"7 · Result and report",fr:"7 · Résultat et rapport",de:"7 · Ergebnis und Bericht"},
   b:{es:"En «Resultado» verás el diagnóstico con definición, evolución previsible y orientaciones de gestión. Exporta a PDF o Word, y pulsa «Guardar» para conservarlo en el historial.",en:"In 'Result' you'll see the diagnosis with definition, likely evolution and management guidance. Export to PDF or Word, and tap 'Save' to keep it in the history.",fr:"Dans « Résultat », le diagnostic avec définition, évolution prévisible et orientations de gestion. Exportez en PDF ou Word, et « Enregistrer » pour le conserver dans l'historique.",de:"In „Ergebnis“ sehen Sie die Diagnose mit Definition, voraussichtlicher Entwicklung und Pflegehinweisen. Als PDF oder Word exportieren und „Speichern“, um sie im Verlauf zu behalten."}},
  {t:{es:"8 · Seguimiento y copia",en:"8 · Monitoring and backup",fr:"8 · Suivi et sauvegarde",de:"8 · Monitoring und Sicherung"},
   b:{es:"Para el seguimiento temporal, guarda evaluaciones sucesivas del mismo árbol (misma etiqueta) con su foto. En Ajustes puedes cambiar de idioma, activar el alto contraste y exportar/importar el historial.",en:"For temporal monitoring, save successive assessments of the same tree (same tag) with its photo. In Settings you can switch language, enable high contrast and export/import the history.",fr:"Pour le suivi temporel, enregistrez des évaluations successives du même arbre (même étiquette) avec sa photo. Dans les Réglages : langue, contraste élevé, export/import de l'historique.",de:"Für das zeitliche Monitoring aufeinanderfolgende Bewertungen desselben Baumes (gleiches Etikett) mit Foto speichern. In den Einstellungen: Sprache, hoher Kontrast, Verlauf exportieren/importieren."}},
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
  "Déviation horizontale du tronc":{n:"Horizontal trunk deviation",d:"Induced by unfavourable conditions (lack of light, difficult transplant, compaction, one-way wind). A wait-and-see state, reversible if an orthotropic suppléant or a redifferentiated axis relays the trunk.",b:"Do not confuse with a passing phototropic reorientation or with the plateau crowns of pines and cedars."},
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
  "Axes dédifférenciés":{n:"Redifferentiated axes",d:"Axes that change morphology and function (e.g. a plagiotropic branch becoming an orthotropic structure, or a short shoot becoming a long shoot).",b:"In species unable to produce suppléants (many pines), axis redifferentiation allows relaying broken, pruned or declining parts."},
  "Axes en ficelles":{n:"String-like axes",d:"Flexuous, soft axes of small, constant diameter, without branching or fruiting, with very short annual shoots. They can be very old.",b:"Typical of the flat-plateau crowns of senescent pines. In mature broadleaves (plane, horse chestnut) arcures tend to evolve into string-like axes."},
 },
 fr:{
  "Contour du houppier":{n:"Contour du houppier",d:"Le contour évolue avec l'ontogenèse : pyramidal (jeune) → arrondi (adulte) → chou-fleur (mûr) → disloqué (sénescent) chez les feuillus ; pyramidal → dôme → plateau en brosse → plateau aplati chez les pins et cèdres.",b:"Chez les espèces qui ne dupliquent pas leur architecture (épicéas, sapins, séquoias) le contour varie peu au cours de la vie."},
  "Nombre de fourches maîtresses":{n:"Nombre de fourches maîtresses",d:"Les fourches maîtresses endogènes se forment quand le houppier se construit par duplication du tronc. Seuils : 0 (jeune), 1–4 (adulte), 5–10 (mûr), >10 (sénescent).",b:"Comptez le long de plusieurs branches maîtresses et comparez aux arbres voisins pour écarter les fourches accidentelles."},
  "Fructification":{n:"Fructification",d:"Anecdotique chez les jeunes, en retrait de la zone végétative chez les adultes, envahit le houppier chez les mûrs et se raréfie chez les sénescents. Précoce sur les suppléants agéotropes.",b:"Les dépérissements irréversibles, à forte population d'agéotropes, s'associent souvent à une fructification abondante."},
  "Mortalité anormale":{n:"Mortalité anormale",d:"Mortalité dont la cause n'est ni la concurrence pour la lumière ni le vieillissement naturel, observée dans le houppier hors concurrence.",b:"Une forte mortalité anormale n'implique pas toujours un dépérissement irréversible ; celui-ci se reconnaît surtout à la ramification appauvrie généralisée et aux suppléants agéotropes."},
  "Déviation horizontale du tronc":{n:"Déviation horizontale du tronc",d:"Induite par des conditions défavorables (manque de lumière, transplantation difficile, tassement, vent unidirectionnel). Situation d'attente, réversible si un suppléant orthotrope ou un axe redifférencié relaie le tronc.",b:"Ne pas confondre avec une réorientation phototropique passagère ni avec les houppiers en plateau des pins et cèdres."},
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
  "Axes dédifférenciés":{n:"Axes dédifférenciés",d:"Axes qui changent de morphologie et de fonction (p. ex. une branche plagiotrope devenant structure orthotrope, ou un brachyblaste en macroblaste).",b:"Chez les espèces incapables de produire des suppléants (nombreux pins), la redifférenciation des axes permet de relayer les parties cassées, taillées ou dépérissantes."},
  "Axes en ficelles":{n:"Axes en ficelles",d:"Axes flexueux et mous, de petit diamètre constant, sans ramification ni fructification, à pousses annuelles très courtes. Ils peuvent être très vieux.",b:"Typiques des houppiers en plateau aplati des pins sénescents. Chez les feuillus mûrs (platane, marronnier) les arcures tendent à évoluer en axes en ficelles."},
 },
 de:{
  "Contour du houppier":{n:"Kronenumriss",d:"Der Umriss entwickelt sich mit der Ontogenese: pyramidal (jung) → rundlich (adult) → blumenkohlartig (reif) → aufgelöst (seneszent) bei Laubbäumen; pyramidal → Kuppel → Bürstenplateau → flaches Plateau bei Kiefern und Zedern.",b:"Bei Arten, die ihre Architektur nicht duplizieren (Fichten, Tannen, Sequoien), ändert sich der Umriss im Leben kaum."},
  "Nombre de fourches maîtresses":{n:"Anzahl Hauptgabelungen",d:"Endogene Hauptgabelungen entstehen, wenn die Krone durch Stammduplikation aufgebaut wird. Schwellen: 0 (jung), 1–4 (adult), 5–10 (reif), >10 (seneszent).",b:"Entlang mehrerer Starkäste zählen und mit Nachbarbäumen vergleichen, um zufällige Gabelungen auszuschließen."},
  "Fructification":{n:"Fruchtbildung",d:"Bei jungen Bäumen anekdotisch, bei adulten aus der Vegetationszone zurückweichend, bei reifen die Krone einnehmend, bei seneszenten sich verringernd. Früh an ageotropen Suppléants.",b:"Irreversible Verfälle mit starker Ageotropen-Population gehen oft mit reicher Fruchtbildung einher."},
  "Mortalité anormale":{n:"Abnorme Mortalität",d:"Mortalität, deren Ursache weder Lichtkonkurrenz noch natürliche Alterung ist, beobachtet in der Krone außer Konkurrenz.",b:"Starke abnorme Mortalität bedeutet nicht immer irreversiblen Verfall; dieser zeigt sich vor allem durch allgemein verarmte Verzweigung und ageotrope Suppléants."},
  "Déviation horizontale du tronc":{n:"Horizontale Stammabweichung",d:"Durch ungünstige Bedingungen ausgelöst (Lichtmangel, schwierige Verpflanzung, Verdichtung, einseitiger Wind). Abwartende Lage, umkehrbar, wenn ein orthotroper Suppléant oder eine redifferenzierte Achse den Stamm ersetzt.",b:"Nicht mit einer vorübergehenden phototropen Neuausrichtung oder den Plateaukronen von Kiefern und Zedern verwechseln."},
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
  "Axes dédifférenciés":{n:"Redifferenzierte Achsen",d:"Achsen, die Morphologie und Funktion wechseln (z. B. ein plagiotroper Ast wird orthotrope Struktur, oder ein Kurztrieb wird Langtrieb).",b:"Bei Arten, die keine Suppléants bilden können (viele Kiefern), erlaubt die Achsen-Redifferenzierung, gebrochene, geschnittene oder verfallende Teile zu ersetzen."},
  "Axes en ficelles":{n:"Schnurartige Achsen",d:"Biegsame, weiche Achsen von kleinem, gleichbleibendem Durchmesser, ohne Verzweigung oder Fruchtbildung, mit sehr kurzen Jahrestrieben. Sie können sehr alt sein.",b:"Typisch für die Flachplateau-Kronen seneszenter Kiefern. Bei reifen Laubbäumen (Platane, Rosskastanie) entwickeln sich Arcures zu schnurartigen Achsen."},
 },
};
function dmaTr(it){
  if(LANG==='es'||!DMA_TR[LANG]||!DMA_TR[LANG][it.fr]) return it;
  return Object.assign({}, it, DMA_TR[LANG][it.fr]);
}
function dmaZone(z){ return (LANG==='es'||!DMA_ZONE_TR[LANG])?z:(DMA_ZONE_TR[LANG][z]||z); }

/* ---------- Claves: preguntas (EN/DE; el FR es el oficial de cada nodo) ---------- */
const KEYQ_TR = {
 en:{
  "Árbol dominante o codominante: ¿vivo?":"Dominant or co-dominant tree: alive?",
  "Árbol entero: ¿presencia de raíces internas?":"Whole tree: internal roots present?",
  "Árbol entero: ¿está o ha estado en forma arquitecturada? (cabeza de gato, topiaria, tonte, prolongement)":"Whole tree: is it (or was it) in an architected form? (cat's-head, topiary, tonte, prolongement)",
  "¿Se mantiene con poda de formación periódica (forma entretenida)?":"Is it maintained by periodic formative pruning (kept form)?",
  "Estructura del houppier: ¿mortalidad anormal?":"Crown framework: abnormal mortality?",
  "Mortalidad anormal: ¿relevo por suppléants ortótropos y/o plagiótropos con ramificación normal?":"Abnormal mortality: relayed by orthotropic and/or plagiotropic suppléants with normal branching?",
  "Suppléants inducidos por las podas: ¿ramificación normal?":"Pruning-induced suppléants: normal branching?",
  "Cabezas de gato/caras entretenidas: ¿mortalidad y «vacíos» (chicots) ≥ 75 % del espacio?":"Cat's-heads/maintained faces: mortality and 'gaps' (snags) ≥ 75 % of the space?",
  "¿Forma desmochada (étêtée) reciente o con fuerte discontinuidad de diámetros entre suppléants y heridas?":"Recently pollarded (étêtée) form, or strong diameter discontinuity between suppléants and wounds?",
  "Suppléants ort./plagiótropos con ramificación normal: ¿forman un 2º houppier estructurado encajado/insertado debajo?":"Ortho-/plagiotropic suppléants with normal branching: do they form a structured 2nd crown, nested or inserted below?",
  "Árbol entero: ¿desmochado reciente (1 año o menos)?":"Whole tree: recent pollarding (1 year or less)?",
  "Árbol entero: ¿suppléants ausentes o casi ausentes?":"Whole tree: suppléants absent or nearly absent?",
  "Espacio ocupado por los suppléants: ¿más del 25 % son plagiótropos y ortótropos con ramificación normal?":"Space occupied by suppléants: are more than 25 % plagiotropic and orthotropic with normal branching?",
  "Tronco: ¿duplicado en una o varias horquillas maestras?":"Trunk: duplicated into one or more main forks?",
  "Cima del tronco (sommet): ¿muerta y/o rota/cortada?":"Trunk top (sommet): dead and/or broken/cut?",
  "Cima del árbol: ¿clara dominancia apical y ramificación normal (no constituida solo por módulos sin dominancia)?":"Top of the tree: clear apical dominance and normal branching (not made only of modules without dominance)?",
  "Tronco: ¿relevado por 1 o varios suppléants ortótropos con ramificación normal?":"Trunk: relayed by 1 or more orthotropic suppléants with normal branching?",
  "Tronco: ¿mortalidad o rotura/corte reciente (1 año o menos)?":"Trunk: mortality or breakage/cut recent (1 year or less)?",
  "¿Formación de un 2º houppier estructurado, encajado en la copa de origen o insertado debajo?":"Formation of a structured 2nd crown, nested in the original crown or inserted below?",
  "Ramas somitales (de la cima) de la copa de origen: ¿verticales y rectilíneas?":"Summit branches of the original crown: vertical and straight?",
  "Ramas somitales: ¿agenciadas en arcures? (módulos de tipo 5)":"Summit branches: arranged in arcures? (type-5 modules)",
  "# Mitad superior de la copa de origen (fuera de competencia): ¿mortalidad anormal y/o «vacíos» por chicots ≥ 25 %?":"# Upper half of the original crown (out of competition): abnormal mortality and/or 'gaps' from snags ≥ 25 %?",
  "Ramas somitales: ¿ramificación normal (se toleran algunas ramificaciones empobrecidas)?":"Summit branches: normal branching (a few impoverished ramifications tolerated)?",
  "La mortalidad anormal, ¿es relevada por suppléants ortótropos y/o plagiótropos con ramificación normal?":"Is the abnormal mortality relayed by orthotropic and/or plagiotropic suppléants with normal branching?",
  "¿El relevo afecta a más del 50 % del volumen de la copa de origen (o releva más del 50 % de las ramificaciones empobrecidas)?":"Does the relay affect more than 50 % of the original crown volume (or relay more than 50 % of the impoverished ramifications)?",
  "¿Los suppléants forman un 2º houppier estructurado descendido bajo la copa de origen?":"Do the suppléants form a structured 2nd crown descended below the original crown?",
  "Bajo las zonas decadentes: ¿ramas de origen con al menos 50 % de ramificación normal?":"Below the declining zones: original branches with at least 50 % normal branching?",
  "Ramas somitales: ¿agenciadas en arcures? (arcures afaisadas)":"Summit branches: arranged in arcures? (collapsed arcures)",
  "Ramas somitales: ¿agenciadas en arcures? (módulos de tipo 4)":"Summit branches: arranged in arcures? (type-4 modules)",
  "Contorno de la copa de origen:":"Outline of the original crown:",
  "Pousses anuales n y n-1 dominantes (RL = rameau long, RC = rameau court):":"Dominant annual shoots n and n-1 (RL = long shoot, RC = short shoot):",
  "# Mitad superior del houppier (fuera de competencia): ¿mortalidad y/o «vacíos» por chicots y/o follaje con coloración anormal/microfilia ≥ 25 %?":"# Upper half of the crown (out of competition): mortality and/or 'gaps' from snags and/or foliage with abnormal colour/microphylly ≥ 25 %?",
  "Houppier fuera de competencia: ¿ramificación/ramillas normales en toda su longitud?":"Crown out of competition: normal branching/twigs along its whole length?",
  "¿Relevo por suppléants ortótropos/plagiótropos a ramificación normal?":"Relay by orthotropic/plagiotropic suppléants with normal branching?",
  "¿El relevo afecta a más del 50 % del houppier de origen?":"Does the relay affect more than 50 % of the original crown?",
  "¿Forman un 2º houppier estructurado descendido bajo la copa de origen?":"Do they form a structured 2nd crown descended below the original crown?",
  "Árbol entero: ¿relevos (suppléants ortótropos/plagiótropos) ausentes o casi ausentes?":"Whole tree: relays (orthotropic/plagiotropic suppléants) absent or nearly absent?",
  "Contorno de la copa de origen (estadios del pino):":"Outline of the original crown (pine stages):",
  "Flecha (6 últimos pisos de ramas en la cima): ¿neta dominancia apical?":"Leader (6 uppermost branch tiers): clear apical dominance?",
  "¿Relevo por ejes rediferenciados a ramificación normal?":"Relay by redifferentiated axes with normal branching?",
  "Árbol entero: ¿relevos (ejes rediferenciados) ausentes o casi ausentes?":"Whole tree: relays (redifferentiated axes) absent or nearly absent?",
  "Árbol entero: ¿formación de un 2º houppier estructurado, encajado en la copa de origen o insertado debajo?":"Whole tree: formation of a structured 2nd crown, nested in the original crown or inserted below?",
  "Follaje de las ramas fuera de competencia bajo la flecha: ¿oculta casi todo el tronco?":"Foliage of the branches out of competition below the leader: does it hide almost the whole trunk?",
  "Houppier fuera de competencia: ¿mortalidad anormal, coloración anormal y/o microfilia?":"Crown out of competition: abnormal mortality, abnormal colour and/or microphylly?",
  "¿Relevo por suppléants ortótropos o plagiótropos a ramificación normal?":"Relay by orthotropic or plagiotropic suppléants with normal branching?",
  "¿Relevos numerosos (o más del 50 % del houppier en reemplazo)?":"Numerous relays (or more than 50 % of the crown being replaced)?",
  "Houppier entero: ¿déficit foliar ≥ 75 %?":"Whole crown: foliar deficit ≥ 75 %?",
  "Follaje de las ramas fuera de competencia bajo la flecha: ¿oculta casi todo el tronco (flecha viva, no defoliada >75 % ni con coloración anormal)?":"Foliage of the branches out of competition below the leader: does it hide almost the whole trunk (leader alive, not >75 % defoliated nor abnormally coloured)?",
  "¿Relevo por suppléants ortótropos (flecha) o plagiótropos a ramificación normal?":"Relay by orthotropic (leader) or plagiotropic suppléants with normal branching?",
  "Ramas fuera de competencia: ¿llevan ramillos en toda su longitud, con longitud creciente hacia el tronco y escotaduras del follaje que no alcanzan el tronco?":"Branches out of competition: do they bear twigs along their whole length, with length increasing towards the trunk and foliage notches not reaching the trunk?",
  "¿Relevo por ejes rediferenciados o suppléants ortótropos a ramificación normal?":"Relay by redifferentiated axes or orthotropic suppléants with normal branching?",
 },
 de:{
  "Árbol dominante o codominante: ¿vivo?":"Herrschender oder mitherrschender Baum: lebend?",
  "Árbol entero: ¿presencia de raíces internas?":"Ganzer Baum: innere Wurzeln vorhanden?",
  "Árbol entero: ¿está o ha estado en forma arquitecturada? (cabeza de gato, topiaria, tonte, prolongement)":"Ganzer Baum: ist oder war er in architekturierter Form? (Katzenkopf, Formschnitt, tonte, prolongement)",
  "¿Se mantiene con poda de formación periódica (forma entretenida)?":"Wird er durch regelmäßigen Erziehungsschnitt gepflegt (gepflegte Form)?",
  "Estructura del houppier: ¿mortalidad anormal?":"Kronengerüst: abnorme Mortalität?",
  "Mortalidad anormal: ¿relevo por suppléants ortótropos y/o plagiótropos con ramificación normal?":"Abnorme Mortalität: Ersatz durch orthotrope und/oder plagiotrope Suppléants mit normaler Verzweigung?",
  "Suppléants inducidos por las podas: ¿ramificación normal?":"Durch Schnitt induzierte Suppléants: normale Verzweigung?",
  "Cabezas de gato/caras entretenidas: ¿mortalidad y «vacíos» (chicots) ≥ 75 % del espacio?":"Katzenköpfe/gepflegte Flächen: Mortalität und „Lücken“ (Stummel) ≥ 75 % des Raums?",
  "¿Forma desmochada (étêtée) reciente o con fuerte discontinuidad de diámetros entre suppléants y heridas?":"Kürzlich gekappte (étêtée) Form oder starke Durchmesser-Diskontinuität zwischen Suppléants und Wunden?",
  "Suppléants ort./plagiótropos con ramificación normal: ¿forman un 2º houppier estructurado encajado/insertado debajo?":"Ortho-/plagiotrope Suppléants mit normaler Verzweigung: bilden sie eine strukturierte 2. Krone, eingebettet/darunter eingesetzt?",
  "Árbol entero: ¿desmochado reciente (1 año o menos)?":"Ganzer Baum: kürzliche Kappung (1 Jahr oder weniger)?",
  "Árbol entero: ¿suppléants ausentes o casi ausentes?":"Ganzer Baum: Suppléants fehlend oder fast fehlend?",
  "Espacio ocupado por los suppléants: ¿más del 25 % son plagiótropos y ortótropos con ramificación normal?":"Von Suppléants eingenommener Raum: mehr als 25 % plagiotrop und orthotrop mit normaler Verzweigung?",
  "Tronco: ¿duplicado en una o varias horquillas maestras?":"Stamm: in eine oder mehrere Hauptgabelungen dupliziert?",
  "Cima del tronco (sommet): ¿muerta y/o rota/cortada?":"Stammspitze (sommet): tot und/oder gebrochen/geschnitten?",
  "Cima del árbol: ¿clara dominancia apical y ramificación normal (no constituida solo por módulos sin dominancia)?":"Baumspitze: klare Apikaldominanz und normale Verzweigung (nicht nur aus Modulen ohne Dominanz)?",
  "Tronco: ¿relevado por 1 o varios suppléants ortótropos con ramificación normal?":"Stamm: ersetzt durch 1 oder mehrere orthotrope Suppléants mit normaler Verzweigung?",
  "Tronco: ¿mortalidad o rotura/corte reciente (1 año o menos)?":"Stamm: Mortalität oder Bruch/Schnitt kürzlich (1 Jahr oder weniger)?",
  "¿Formación de un 2º houppier estructurado, encajado en la copa de origen o insertado debajo?":"Bildung einer strukturierten 2. Krone, in die Ursprungskrone eingebettet oder darunter eingesetzt?",
  "Ramas somitales (de la cima) de la copa de origen: ¿verticales y rectilíneas?":"Gipfeläste der Ursprungskrone: senkrecht und gerade?",
  "Ramas somitales: ¿agenciadas en arcures? (módulos de tipo 5)":"Gipfeläste: in Arcures angeordnet? (Typ-5-Module)",
  "# Mitad superior de la copa de origen (fuera de competencia): ¿mortalidad anormal y/o «vacíos» por chicots ≥ 25 %?":"# Obere Hälfte der Ursprungskrone (außer Konkurrenz): abnorme Mortalität und/oder „Lücken“ durch Stummel ≥ 25 %?",
  "Ramas somitales: ¿ramificación normal (se toleran algunas ramificaciones empobrecidas)?":"Gipfeläste: normale Verzweigung (einige verarmte Verzweigungen toleriert)?",
  "La mortalidad anormal, ¿es relevada por suppléants ortótropos y/o plagiótropos con ramificación normal?":"Wird die abnorme Mortalität durch orthotrope und/oder plagiotrope Suppléants mit normaler Verzweigung ersetzt?",
  "¿El relevo afecta a más del 50 % del volumen de la copa de origen (o releva más del 50 % de las ramificaciones empobrecidas)?":"Betrifft der Ersatz mehr als 50 % des Volumens der Ursprungskrone (oder ersetzt er mehr als 50 % der verarmten Verzweigungen)?",
  "¿Los suppléants forman un 2º houppier estructurado descendido bajo la copa de origen?":"Bilden die Suppléants eine strukturierte, abgesenkte 2. Krone unter der Ursprungskrone?",
  "Bajo las zonas decadentes: ¿ramas de origen con al menos 50 % de ramificación normal?":"Unter den verfallenden Zonen: Ursprungsäste mit mindestens 50 % normaler Verzweigung?",
  "Ramas somitales: ¿agenciadas en arcures? (arcures afaisadas)":"Gipfeläste: in Arcures angeordnet? (abgesackte Arcures)",
  "Ramas somitales: ¿agenciadas en arcures? (módulos de tipo 4)":"Gipfeläste: in Arcures angeordnet? (Typ-4-Module)",
  "Contorno de la copa de origen:":"Umriss der Ursprungskrone:",
  "Pousses anuales n y n-1 dominantes (RL = rameau long, RC = rameau court):":"Dominante Jahrestriebe n und n-1 (RL = Langtrieb, RC = Kurztrieb):",
  "# Mitad superior del houppier (fuera de competencia): ¿mortalidad y/o «vacíos» por chicots y/o follaje con coloración anormal/microfilia ≥ 25 %?":"# Obere Hälfte der Krone (außer Konkurrenz): Mortalität und/oder „Lücken“ durch Stummel und/oder Laub mit abnormer Färbung/Mikrophyllie ≥ 25 %?",
  "Houppier fuera de competencia: ¿ramificación/ramillas normales en toda su longitud?":"Krone außer Konkurrenz: normale Verzweigung/Zweige auf ganzer Länge?",
  "¿Relevo por suppléants ortótropos/plagiótropos a ramificación normal?":"Ersatz durch orthotrope/plagiotrope Suppléants mit normaler Verzweigung?",
  "¿El relevo afecta a más del 50 % del houppier de origen?":"Betrifft der Ersatz mehr als 50 % der Ursprungskrone?",
  "¿Forman un 2º houppier estructurado descendido bajo la copa de origen?":"Bilden sie eine strukturierte, abgesenkte 2. Krone unter der Ursprungskrone?",
  "Árbol entero: ¿relevos (suppléants ortótropos/plagiótropos) ausentes o casi ausentes?":"Ganzer Baum: Ersatztriebe (orthotrope/plagiotrope Suppléants) fehlend oder fast fehlend?",
  "Contorno de la copa de origen (estadios del pino):":"Umriss der Ursprungskrone (Kiefernstadien):",
  "Flecha (6 últimos pisos de ramas en la cima): ¿neta dominancia apical?":"Leittrieb (6 oberste Aststockwerke): klare Apikaldominanz?",
  "¿Relevo por ejes rediferenciados a ramificación normal?":"Ersatz durch redifferenzierte Achsen mit normaler Verzweigung?",
  "Árbol entero: ¿relevos (ejes rediferenciados) ausentes o casi ausentes?":"Ganzer Baum: Ersatztriebe (redifferenzierte Achsen) fehlend oder fast fehlend?",
  "Árbol entero: ¿formación de un 2º houppier estructurado, encajado en la copa de origen o insertado debajo?":"Ganzer Baum: Bildung einer strukturierten 2. Krone, eingebettet in die Ursprungskrone oder darunter eingesetzt?",
  "Follaje de las ramas fuera de competencia bajo la flecha: ¿oculta casi todo el tronco?":"Laub der Äste außer Konkurrenz unter dem Leittrieb: verdeckt es fast den ganzen Stamm?",
  "Houppier fuera de competencia: ¿mortalidad anormal, coloración anormal y/o microfilia?":"Krone außer Konkurrenz: abnorme Mortalität, abnorme Färbung und/oder Mikrophyllie?",
  "¿Relevo por suppléants ortótropos o plagiótropos a ramificación normal?":"Ersatz durch orthotrope oder plagiotrope Suppléants mit normaler Verzweigung?",
  "¿Relevos numerosos (o más del 50 % del houppier en reemplazo)?":"Zahlreiche Ersatztriebe (oder mehr als 50 % der Krone im Ersatz)?",
  "Houppier entero: ¿déficit foliar ≥ 75 %?":"Ganze Krone: Blattdefizit ≥ 75 %?",
  "Follaje de las ramas fuera de competencia bajo la flecha: ¿oculta casi todo el tronco (flecha viva, no defoliada >75 % ni con coloración anormal)?":"Laub der Äste außer Konkurrenz unter dem Leittrieb: verdeckt es fast den ganzen Stamm (Leittrieb lebend, nicht >75 % entlaubt, keine abnorme Färbung)?",
  "¿Relevo por suppléants ortótropos (flecha) o plagiótropos a ramificación normal?":"Ersatz durch orthotrope (Leittrieb) oder plagiotrope Suppléants mit normaler Verzweigung?",
  "Ramas fuera de competencia: ¿llevan ramillos en toda su longitud, con longitud creciente hacia el tronco y escotaduras del follaje que no alcanzan el tronco?":"Äste außer Konkurrenz: tragen sie Zweige auf ganzer Länge, mit zum Stamm hin zunehmender Länge und Laubeinschnitten, die den Stamm nicht erreichen?",
  "¿Relevo por ejes rediferenciados o suppléants ortótropos a ramificación normal?":"Ersatz durch redifferenzierte Achsen oder orthotrope Suppléants mit normaler Verzweigung?",
 },
};
const KEYOPT_TR = {
 en:{"Sí":"Yes","No":"No","No (forma delaissée)":"No (neglected form)","No puedo":"Can't tell","Piramidal":"Pyramidal","Cúpula / domo":"Dome","Meseta en cepillo":"Brush plateau","Meseta aplanada":"Flat plateau","Tipo 1: RL inmediatos y diferidos + RC":"Type 1: immediate & delayed long shoots + short shoots","Tipo 2: RL diferidos + RC":"Type 2: delayed long shoots + short shoots","Tipo 3: solo RC diferidos, pousse n no ramificada":"Type 3: only delayed short shoots, shoot n unbranched","Tipo 4: pousses n y n-1 en estado de RC":"Type 4: shoots n and n-1 as short shoots","Meseta aplanada (ejes en cordel)":"Flat plateau (string-like axes)","En domo":"Dome","Meseta en cepillo (ejes erguidos)":"Brush plateau (erect axes)","Sí (follaje normal)":"Yes (normal foliage)","No (déficit)":"No (deficit)"},
 fr:{"Sí":"Oui","No":"Non","No (forma delaissée)":"Non (forme délaissée)","No puedo":"Je ne peux pas","Piramidal":"Pyramidal","Cúpula / domo":"Dôme","Meseta en cepillo":"Plateau en brosse","Meseta aplanada":"Plateau aplati","Tipo 1: RL inmediatos y diferidos + RC":"Type 1 : RL immédiats et différés + RC","Tipo 2: RL diferidos + RC":"Type 2 : RL différés + RC","Tipo 3: solo RC diferidos, pousse n no ramificada":"Type 3 : RC différés seuls, pousse n non ramifiée","Tipo 4: pousses n y n-1 en estado de RC":"Type 4 : pousses n et n-1 à l'état de RC","Meseta aplanada (ejes en cordel)":"Plateau aplati (axes en ficelles)","En domo":"En dôme","Meseta en cepillo (ejes erguidos)":"Plateau en brosse (axes dressés)","Sí (follaje normal)":"Oui (feuillage normal)","No (déficit)":"Non (déficit)"},
 de:{"Sí":"Ja","No":"Nein","No (forma delaissée)":"Nein (vernachlässigte Form)","No puedo":"Nicht beurteilbar","Piramidal":"Pyramidal","Cúpula / domo":"Kuppel","Meseta en cepillo":"Bürstenplateau","Meseta aplanada":"Flaches Plateau","Tipo 1: RL inmediatos y diferidos + RC":"Typ 1: sofortige & verzögerte Langtriebe + Kurztriebe","Tipo 2: RL diferidos + RC":"Typ 2: verzögerte Langtriebe + Kurztriebe","Tipo 3: solo RC diferidos, pousse n no ramificada":"Typ 3: nur verzögerte Kurztriebe, Trieb n unverzweigt","Tipo 4: pousses n y n-1 en estado de RC":"Typ 4: Triebe n und n-1 als Kurztriebe","Meseta aplanada (ejes en cordel)":"Flaches Plateau (schnurartige Achsen)","En domo":"Kuppel","Meseta en cepillo (ejes erguidos)":"Bürstenplateau (aufrechte Achsen)","Sí (follaje normal)":"Ja (normales Laub)","No (déficit)":"Nein (Defizit)"},
};
const KSUB_TR = {
 en:{joven:"young",adulto:"adult",maduro:"mature",senescente:"senescent"},
 fr:{joven:"jeune",adulto:"adulte",maduro:"mûr",senescente:"sénescent"},
 de:{joven:"jung",adulto:"adult",maduro:"reif",senescente:"seneszent"},
};
const KEYHELP_TR = {
 en:{
  "Si se ha dejado de podar, espere 2-3 años tras la última poda antes de la notación.":"If pruning has stopped, wait 2–3 years after the last pruning before scoring.",
  "No = sujeto joven (sin horquillas maestras). Sí = adulto, maduro o senescente.":"No = young tree (no main forks). Yes = adult, mature or senescent.",
  "Si no puede responder (formas desmochadas/arquitecturadas), responda «No puedo» para ir a la valoración de estado sin precisar el estadio.":"If you can't answer (pollarded/architected forms), choose 'Can't tell' to go to the state assessment without specifying the stage.",
  "No = sujeto joven. Sí = adulto, maduro o senescente.":"No = young tree. Yes = adult, mature or senescent.",
  "Marcador de vigor: el tipo 1 indica pleno vigor; el tipo 4 (todo RC) indica agotamiento, propio de senescencia.":"Vigour marker: type 1 = full vigour; type 4 (all short shoots) = exhaustion, typical of senescence.",
  "En el pino joven sano, la flecha mantiene una dominancia apical neta.":"In a healthy young pine, the leader keeps a clear apical dominance.",
  "Follaje denso/normal = signo de sujeto sano en estas especies con draperies.":"Dense/normal foliage = sign of a healthy tree in these species with draperies.",
 },
 de:{
  "Si se ha dejado de podar, espere 2-3 años tras la última poda antes de la notación.":"Wenn der Schnitt eingestellt wurde, 2–3 Jahre nach dem letzten Schnitt bis zur Ansprache warten.",
  "No = sujeto joven (sin horquillas maestras). Sí = adulto, maduro o senescente.":"Nein = junger Baum (keine Hauptgabelungen). Ja = adult, reif oder seneszent.",
  "Si no puede responder (formas desmochadas/arquitecturadas), responda «No puedo» para ir a la valoración de estado sin precisar el estadio.":"Wenn nicht beurteilbar (gekappte/architekturierte Formen), „Nicht beurteilbar“ wählen, um ohne Stadiumsangabe zur Zustandsbewertung zu gehen.",
  "No = sujeto joven. Sí = adulto, maduro o senescente.":"Nein = junger Baum. Ja = adult, reif oder seneszent.",
  "Marcador de vigor: el tipo 1 indica pleno vigor; el tipo 4 (todo RC) indica agotamiento, propio de senescencia.":"Vitalitätsmarker: Typ 1 = volle Vitalität; Typ 4 (nur Kurztriebe) = Erschöpfung, typisch für Seneszenz.",
  "En el pino joven sano, la flecha mantiene una dominancia apical neta.":"Bei einer gesunden jungen Kiefer behält der Leittrieb eine klare Apikaldominanz.",
  "Follaje denso/normal = signo de sujeto sano en estas especies con draperies.":"Dichtes/normales Laub = Zeichen eines gesunden Baumes bei diesen Arten mit Draperien.",
 },
};
function keyQ(node){ if(LANG==='es')return node.q; if(LANG==='fr')return node.fr||node.q; return (KEYQ_TR[LANG]&&KEYQ_TR[LANG][node.q])||node.q; }
function keyOpt(l){ if(LANG==='es'||!l)return l; return (KEYOPT_TR[LANG]&&KEYOPT_TR[LANG][l])||l; }
function keySub(s){ if(LANG==='es'||!s)return s; return (KSUB_TR[LANG]&&KSUB_TR[LANG][s])||s; }
function keyHelp(h){ if(LANG==='es'||!h)return h; return (KEYHELP_TR[LANG]&&KEYHELP_TR[LANG][h])||h; }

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
  d:{es:"Eje sin simetría ni dirección de crecimiento definida; grêle, poco ramificado, de floración precoz. Signo de decaimiento avanzado.",en:"Axis without symmetry or defined growth direction; slender, sparsely branched, early-flowering. A sign of advanced decline.",fr:"Axe sans symétrie ni direction de croissance définie ; grêle, peu ramifié, à floraison précoce. Signe de dépérissement avancé.",de:"Achse ohne Symmetrie oder definierte Wuchsrichtung; dünn, kaum verzweigt, früh blühend. Zeichen fortgeschrittenen Verfalls."}},
 {t:{es:"Suppléant (reiterado)",en:"Suppléant (reiterate)",fr:"Suppléant",de:"Suppléant (Reiterat)"},
  d:{es:"Nuevo eje (reiteración) que releva o refuerza la arquitectura tras una perturbación. Su tipo (ortótropo, plagiótropo, agéotropo) informa del estado del árbol.",en:"New axis (reiteration) that relays or reinforces the architecture after a disturbance. Its type (orthotropic, plagiotropic, ageotropic) reveals the tree's state.",fr:"Nouvel axe (réitération) qui relaie ou renforce l'architecture après une perturbation. Son type (orthotrope, plagiotrope, agéotrope) renseigne sur l'état de l'arbre.",de:"Neue Achse (Reiteration), die die Architektur nach einer Störung ersetzt oder verstärkt. Ihr Typ (orthotrop, plagiotrop, ageotrop) zeigt den Zustand des Baumes."}},
 {t:{es:"Réitération (reiteración)",en:"Reiteration",fr:"Réitération",de:"Reiteration"},
  d:{es:"Repetición total o parcial de la arquitectura elemental de la especie. Puede ser adaptativa (crecimiento) o traumática (reparación).",en:"Total or partial repetition of the species' elementary architecture. It may be adaptive (growth) or traumatic (repair).",fr:"Répétition totale ou partielle de l'architecture élémentaire de l'espèce. Elle peut être adaptative (croissance) ou traumatique (réparation).",de:"Vollständige oder teilweise Wiederholung der elementaren Architektur der Art. Sie kann adaptiv (Wachstum) oder traumatisch (Reparatur) sein."}},
 {t:{es:"Arcure",en:"Arcure",fr:"Arcure",de:"Arcure"},
  d:{es:"Sistema de ejes naturalmente curvados hacia abajo y superpuestos, propio de árboles maduros y senescentes.",en:"System of naturally downward-curved, superimposed axes, typical of mature and senescent trees.",fr:"Système d'axes naturellement courbés vers le bas et superposés, propre aux arbres mûrs et sénescents.",de:"System natürlich nach unten gebogener, übereinanderliegender Achsen, typisch für reife und seneszente Bäume."}},
 {t:{es:"Chicot (muñón)",en:"Snag (stub)",fr:"Chicot",de:"Stummel"},
  d:{es:"Extremo de rama o eje muerto; los «vacíos» que dejan se cuantifican para valorar la mortalidad anormal.",en:"Dead branch or axis end; the 'gaps' they leave are quantified to assess abnormal mortality.",fr:"Extrémité de branche ou d'axe mort ; les « vides » qu'ils laissent se quantifient pour évaluer la mortalité anormale.",de:"Totes Ast- oder Achsenende; die „Lücken“, die sie hinterlassen, werden zur Bewertung der abnormen Mortalität quantifiziert."}},
 {t:{es:"Houppier (copa de origen)",en:"Houppier (original crown)",fr:"Houppier",de:"Houppier (Ursprungskrone)"},
  d:{es:"La copa construida por la arquitectura de origen del árbol, distinta de las copas secundarias formadas por reiteración.",en:"The crown built by the tree's original architecture, distinct from secondary crowns formed by reiteration.",fr:"Le houppier construit par l'architecture d'origine de l'arbre, distinct des houppiers secondaires formés par réitération.",de:"Die von der ursprünglichen Architektur gebildete Krone, verschieden von durch Reiteration gebildeten Sekundärkronen."}},
 {t:{es:"Dominancia apical",en:"Apical dominance",fr:"Dominance apicale",de:"Apikaldominanz"},
  d:{es:"Control que ejerce un ápice sobre el crecimiento de yemas o ejes subordinados; su fuerza refleja la jerarquía y el vigor.",en:"Control an apex exerts over the growth of subordinate buds or axes; its strength reflects hierarchy and vigour.",fr:"Contrôle qu'un apex exerce sur la croissance de bourgeons ou d'axes subordonnés ; sa force reflète la hiérarchie et la vigueur.",de:"Kontrolle, die eine Spitze über das Wachstum untergeordneter Knospen oder Achsen ausübt; ihre Stärke spiegelt Hierarchie und Vitalität wider."}},
 {t:{es:"Braquiblasto / Macroblasto",en:"Short shoot / Long shoot",fr:"Brachyblaste / Macroblaste",de:"Kurztrieb / Langtrieb"},
  d:{es:"Brote anual corto (RC) frente a brote anual largo (RL); su proporción indica el vigor (pino, cedro).",en:"Short annual shoot (RC) versus long annual shoot (RL); their ratio indicates vigour (pine, cedar).",fr:"Pousse annuelle courte (RC) versus pousse annuelle longue (RL) ; leur proportion indique la vigueur (pin, cèdre).",de:"Kurzer Jahrestrieb (RC) gegenüber langem Jahrestrieb (RL); ihr Verhältnis zeigt die Vitalität (Kiefer, Zeder)."}},
 {t:{es:"Ejes rediferenciados",en:"Redifferentiated axes",fr:"Axes dédifférenciés",de:"Redifferenzierte Achsen"},
  d:{es:"Ejes que cambian de morfología/función para relevar partes dañadas. Vía de resiliencia en especies que no producen suppléants (muchos pinos).",en:"Axes that change morphology/function to relay damaged parts. A resilience route in species that do not produce suppléants (many pines).",fr:"Axes qui changent de morphologie/fonction pour relayer des parties endommagées. Voie de résilience chez les espèces sans suppléants (nombreux pins).",de:"Achsen, die Morphologie/Funktion wechseln, um beschädigte Teile zu ersetzen. Resilienzweg bei Arten ohne Suppléants (viele Kiefern)."}},
 {t:{es:"Descensión de copa",en:"Crown retreat",fr:"Descente de cime",de:"Kronenrückzug"},
  d:{es:"Construcción de un segundo houppier a partir de suppléants por debajo de la copa de origen; forma de resiliencia a menor altura.",en:"Building of a second crown from suppléants below the original crown; a form of resilience at a lower height.",fr:"Construction d'un deuxième houppier à partir de suppléants sous le houppier d'origine ; forme de résilience à moindre hauteur.",de:"Aufbau einer zweiten Krone aus Suppléants unter der Ursprungskrone; Form der Resilienz in geringerer Höhe."}},
 {t:{es:"Colonia",en:"Colony",fr:"Colonie",de:"Kolonie"},
  d:{es:"Árbol que, por raíces internas y reiteración, se comporta como un conjunto de individuos potencialmente perenne; cada uno requiere diagnóstico propio.",en:"A tree that, through internal roots and reiteration, behaves as a potentially perennial set of individuals; each requires its own diagnosis.",fr:"Arbre qui, par racines internes et réitération, se comporte comme un ensemble d'individus potentiellement pérenne ; chacun requiert son propre diagnostic.",de:"Baum, der durch innere Wurzeln und Reiteration als potenziell ausdauernde Gemeinschaft von Individuen wirkt; jedes braucht eine eigene Diagnose."}},
];
function renderGloss(){
  const el=document.getElementById('glossList'); if(!el) return;
  el.innerHTML = GLOSS.map(g=>`<div class="principle"><div class="pn">·</div><div><b>${g.t[LANG]||g.t.es}</b><span>${g.d[LANG]||g.d.es}</span></div></div>`).join('');
}

/* ---- enlaces a glosario dentro de las preguntas de la clave ---- */
const GLINK = [
  {re:/suppl[eé]ants?/i, g:3},
  {re:/ort[oó]trop\w*/i, g:0},
  {re:/plagi[oó]trop\w*/i, g:1},
  {re:/ag[eé]otrop\w*/i, g:2},
  {re:/arcures?/i, g:5},
  {re:/chicots?/i, g:6},
  {re:/houppiers?/i, g:7},
  {re:/dominancia apical|apical dominance|dominance apicale|apikaldominanz/i, g:8},
  {re:/redifer\w*|redifférenci\w*|dédifférenci\w*|redifferenzi\w*/i, g:10},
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

/* ADDON */
/* ============================================================
   SES · ADDON — Claves dicotómicas oficiales ARCHI (Drénou, 2023),
   mapeo de especies no contempladas y guía de uso.
   Reconstrucción fiel de las claves del guide CNPF-IDF (64 p.).
   El dígito final de los códigos (AS1/AS2, AR1/AR2…) diferencia
   itinerarios y NO tiene valor diagnóstico (guide p. 4).
   ============================================================ */

/* ---- Bloque compartido: frondosas naturales (adulto/maduro/senescente) ----
   Usado por Plátano, Robles/Haya y Castaño. Difiere solo en el texto del
   marcador de arcures (módulos tipo 5 en plátano, tipo 4 en castaño,
   "arcures affaissées" en robles/haya).                              */
function broadleafAdultNodes(arcLabel){
  return {
    a_2h:{q:"¿Formación de un 2º houppier estructurado, encajado en la copa de origen o insertado debajo?",
      fr:"Formation d'un 2e houppier structuré emboîté ou inséré en-dessous ?",
      a:[{l:"Sí",to:"R_AD"},{l:"No",to:"a_vert"}]},
    a_vert:{q:"Ramas somitales (de la cima) de la copa de origen: ¿verticales y rectilíneas?",
      fr:"Branches sommitales du houppier d'origine : verticales et rectilignes ?",
      help:"Si no puede responder (formas desmochadas/arquitecturadas), responda «No puedo» para ir a la valoración de estado sin precisar el estadio.",
      a:[{l:"Sí",to:"hash",stage:"Adulto"},{l:"No",to:"a_arc"},{l:"No puedo",to:"hash",stage:"Adulto/Maduro"}]},
    a_arc:{q:"Ramas somitales: ¿agenciadas en arcures? "+arcLabel,
      fr:"Branches sommitales : agencées en arcures ?",
      a:[{l:"Sí",to:"hash",stage:"Maduro"},{l:"No",to:"hash",stage:"Maduro"}]},
    hash:{q:"# Mitad superior de la copa de origen (fuera de competencia): ¿mortalidad anormal y/o «vacíos» por chicots ≥ 25 %?",
      fr:"# Moitié supérieure du houppier d'origine hors concurrence : mortalité et/ou « vides » ≥ 25 % ?",
      a:[{l:"No",to:"h_norm"},{l:"Sí",to:"h_react"}]},
    h_norm:{q:"Ramas somitales: ¿ramificación normal (se toleran algunas ramificaciones empobrecidas)?",
      fr:"Branches sommitales : ramification normale (tolérance de quelques ramifications appauvries) ?",
      a:[{l:"Sí",to:"R_ASa"},{l:"No",to:"R_Sn"}]},
    h_react:{q:"La mortalidad anormal, ¿es relevada por suppléants ortótropos y/o plagiótropos con ramificación normal?",
      fr:"Mortalité relayée par des suppléants orthotropes et/ou plagiotropes à ramification normale ?",
      a:[{l:"Sí",to:"h_extent"},{l:"No",to:"h_absent"}]},
    h_extent:{q:"¿El relevo afecta a más del 50 % del volumen de la copa de origen (o releva más del 50 % de las ramificaciones empobrecidas)?",
      fr:"Plus de 50 % du houppier en cours de remplacement par des suppléants orthotropes à ramification normale ?",
      a:[{l:"Sí",to:"h_2nd"},{l:"No",to:"R_AS"}]},
    h_2nd:{q:"¿Los suppléants forman un 2º houppier estructurado descendido bajo la copa de origen?",
      fr:"Les suppléants forment-ils un 2e houppier structuré descendu ?",
      a:[{l:"Sí",to:"R_AD"},{l:"No",to:"R_AR"}]},
    h_absent:{q:"Árbol entero: ¿suppléants ausentes o casi ausentes?",
      fr:"Arbre entier : suppléants absents ou quasi absents ?",
      a:[{l:"Sí",to:"h_repli"},{l:"No",to:"R_AI2"}]},
    h_repli:{q:"Bajo las zonas decadentes: ¿ramas de origen con al menos 50 % de ramificación normal?",
      fr:"Sous les zones dépérissantes : branches d'origine ayant au moins 50 % de ramification normale ?",
      a:[{l:"Sí",to:"R_ARp"},{l:"No",to:"R_AI1"}]},
    /* terminales adulto/maduro/senescente */
    R_ASa:{result:{code:"ASa",stage:"@",state:"sano"}},
    R_Sn:{result:{code:"Sn",stage:"Senescente",state:"senescente"}},
    R_AS:{result:{code:"AS1",stage:"@",state:"estresado"}},
    R_AR:{result:{code:"AR1",stage:"@",state:"resiliente"}},
    R_AD:{result:{code:"AD",stage:"@",state:"descenso"}},
    R_ARp:{result:{code:"ARp",stage:"@",state:"repli"}},
    R_AI1:{result:{code:"AI1",stage:"@",state:"irreversible"}},
    R_AI2:{result:{code:"AI2",stage:"@",state:"irreversible"}},
  };
}

/* ---- Bloque compartido: frondosas jóvenes (plátano y castaño) ---- */
function broadleafJuvenileNodes(){
  return {
    j_summit:{q:"Cima del tronco (sommet): ¿muerta y/o rota/cortada?",
      fr:"Sommet du tronc : mort et/ou cassé/coupé ?",
      a:[{l:"No",to:"j_sain"},{l:"Sí",to:"j_relay"}]},
    j_sain:{q:"Cima del árbol: ¿clara dominancia apical y ramificación normal (no constituida solo por módulos sin dominancia)?",
      fr:"Sommet : nette dominance apicale, ramification normale ?",
      a:[{l:"Sí",to:"R_JSa"},{l:"No",to:"R_JS1"}]},
    j_relay:{q:"Tronco: ¿relevado por 1 o varios suppléants ortótropos con ramificación normal?",
      fr:"Tronc : relayé par 1 ou plusieurs suppléants orthotropes à ramification normale ?",
      a:[{l:"Sí",to:"R_JR1"},{l:"No",to:"j_recent"}]},
    j_recent:{q:"Tronco: ¿mortalidad o rotura/corte reciente (1 año o menos)?",
      fr:"Tronc : mortalité ou cassure/coupure récente (1 an ou moins) ?",
      a:[{l:"Sí",to:"R_JS2"},{l:"No",to:"j_supp"}]},
    j_supp:{q:"Árbol entero: ¿suppléants ausentes o casi ausentes?",
      fr:"Arbre entier : suppléants absents ou quasi absents ?",
      a:[{l:"Sí",to:"R_JI1"},{l:"No",to:"j_25"}]},
    j_25:{q:"Espacio ocupado por los suppléants: ¿más del 25 % son plagiótropos y ortótropos con ramificación normal?",
      fr:"Espace occupé par les suppléants : composé à plus de 25 % de plagiotropes et orthotropes à ramification normale ?",
      a:[{l:"Sí",to:"R_JR2"},{l:"No",to:"R_JI2"}]},
    R_JSa:{result:{code:"JSa",stage:"Joven",state:"sano"}},
    R_JS1:{result:{code:"JS1",stage:"Joven",state:"estresado"}},
    R_JS2:{result:{code:"JS2",stage:"Joven",state:"estresado"}},
    R_JR1:{result:{code:"JR1",stage:"Joven",state:"resiliente"}},
    R_JR2:{result:{code:"JR2",stage:"Joven",state:"resiliente"}},
    R_JI1:{result:{code:"JI1",stage:"Joven",state:"irreversible"}},
    R_JI2:{result:{code:"JI2",stage:"Joven",state:"irreversible"}},
  };
}

/* ---- Bloque compartido: conífera (adaptación condensada de las claves
   oficiales de Cedro y Pinos; las matizaciones por tipo de pousses anuales
   están en el guide). relayLabel: suppléants (cedro) / ejes rediferenciados (pinos) ---- */
function coniferNodes(relayLabel){
  return {
    c_contour:{q:"Contorno de la copa de origen:",
      fr:"Contour du houppier d'origine",
      chips:true,
      a:[{l:"Piramidal",sub:"joven",to:"c_hash",stage:"Joven"},
         {l:"Cúpula / domo",sub:"adulto",to:"c_hash",stage:"Adulto"},
         {l:"Meseta en cepillo",sub:"maduro",to:"c_hash",stage:"Maduro"},
         {l:"Meseta aplanada (ejes en cordel)",sub:"senescente",to:"c_hash",stage:"Senescente"}]},
    c_hash:{q:"# Mitad superior del houppier (fuera de competencia): ¿mortalidad y/o «vacíos» por chicots y/o follaje con coloración anormal/microfilia ≥ 25 %?",
      fr:"# Moitié supérieure hors concurrence : mortalité, « vides », coloration anormale ou microphyllie ≥ 25 % ?",
      a:[{l:"No",to:"c_norm"},{l:"Sí",to:"c_react"}]},
    c_norm:{q:"Houppier fuera de competencia: ¿ramificación/ramillas normales en toda su longitud?",
      fr:"Houppier hors concurrence : ramification normale ?",
      a:[{l:"Sí",to:"R_cSa"},{l:"No",to:"R_cSn"}]},
    c_react:{q:"¿Relevo por "+relayLabel+" a ramificación normal?",
      fr:"Relais à ramification normale ?",
      a:[{l:"Sí",to:"c_extent"},{l:"No",to:"c_absent"}]},
    c_extent:{q:"¿El relevo afecta a más del 50 % del houppier de origen?",
      fr:"Plus de 50 % du houppier en cours de remplacement ?",
      a:[{l:"Sí",to:"c_2nd"},{l:"No",to:"R_cS"}]},
    c_2nd:{q:"¿Forman un 2º houppier estructurado descendido bajo la copa de origen?",
      fr:"2e houppier structuré descendu ?",
      a:[{l:"Sí",to:"R_cD"},{l:"No",to:"R_cR"}]},
    c_absent:{q:"Árbol entero: ¿relevos ("+relayLabel+") ausentes o casi ausentes?",
      fr:"Relais absents ou quasi absents ?",
      a:[{l:"Sí",to:"c_low"},{l:"No",to:"R_cI2"}]},
    c_low:{q:"Bajo las zonas decadentes: ¿ramas de origen con al menos 50 % de ramificación normal?",
      fr:"Sous les zones dépérissantes : branches d'origine ≥ 50 % de ramification normale ?",
      a:[{l:"Sí",to:"R_cRp"},{l:"No",to:"R_cI1"}]},
    R_cSa:{result:{code:"ASa",stage:"@",state:"sano"}},
    R_cSn:{result:{code:"Sn",stage:"Senescente",state:"senescente"}},
    R_cS:{result:{code:"AS1",stage:"@",state:"estresado"}},
    R_cR:{result:{code:"AR1",stage:"@",state:"resiliente"}},
    R_cD:{result:{code:"AD",stage:"@",state:"descenso"}},
    R_cRp:{result:{code:"ARp",stage:"@",state:"repli"}},
    R_cI1:{result:{code:"AI1",stage:"@",state:"irreversible"}},
    R_cI2:{result:{code:"AI2",stage:"@",state:"irreversible"}},
  };
}

/* ============================================================
   CLAVES por especie
   ============================================================ */
const KEYS = {};

/* ---------- PLÁTANO (p. 34-41): formas arquitecturadas, desmochadas,
   jóvenes y adultas/maduras/senescentes ---------- */
KEYS.platane = {
  title:"Plátano común", sci:"Platanus × hispanica", page:"guide p. 34-41", kind:"oficial",
  start:"vivo",
  nodes: Object.assign({
    vivo:{q:"Árbol dominante o codominante: ¿vivo?",
      fr:"Arbre dominant ou co-dominant : vivant ?",
      a:[{l:"Sí",to:"arch_q"},{l:"No",to:"dead_roots"}]},
    dead_roots:{q:"Árbol entero: ¿presencia de raíces internas?",
      fr:"Présence de racines internes ?",
      a:[{l:"Sí",to:"R_C"},{l:"No",to:"R_M"}]},
    arch_q:{q:"Árbol entero: ¿está o ha estado en forma arquitecturada? (cabeza de gato, topiaria, tonte, prolongement)",
      fr:"Est ou a été en forme architecturée ?",
      a:[{l:"Sí",to:"arch_kept"},{l:"No",to:"etete_q"}]},
    arch_kept:{q:"¿Se mantiene con poda de formación periódica (forma entretenida)?",
      fr:"Forme entretenue (taille d'entretien) ?",
      help:"Si se ha dejado de podar, espere 2-3 años tras la última poda antes de la notación.",
      a:[{l:"Sí",to:"arch_mort"},{l:"No (forma delaissée)",to:"R_FdS"}]},
    arch_mort:{q:"Estructura del houppier: ¿mortalidad anormal?",
      fr:"Charpente du houppier : mortalité anormale ?",
      a:[{l:"No",to:"R_FaSa"},{l:"Sí",to:"arch_relay"}]},
    arch_relay:{q:"Mortalidad anormal: ¿relevo por suppléants ortótropos y/o plagiótropos con ramificación normal?",
      fr:"Relai par des suppléants à ramification normale ?",
      a:[{l:"Sí",to:"arch_relay2"},{l:"No",to:"arch_vides"}]},
    arch_relay2:{q:"Suppléants inducidos por las podas: ¿ramificación normal?",
      fr:"Suppléants induits par les tailles : ramification normale ?",
      a:[{l:"Sí",to:"R_FaR"},{l:"No",to:"R_FaS"}]},
    arch_vides:{q:"Cabezas de gato/caras entretenidas: ¿mortalidad y «vacíos» (chicots) ≥ 75 % del espacio?",
      fr:"Part de l'espace occupé par la mortalité et les « vides » ≥ 75 % ?",
      a:[{l:"Sí",to:"R_FaI"},{l:"No",to:"R_FaS"}]},
    etete_q:{q:"¿Forma desmochada (étêtée) reciente o con fuerte discontinuidad de diámetros entre suppléants y heridas?",
      fr:"Forme étêtée récente ou forte discontinuité des diamètres ?",
      a:[{l:"Sí",to:"etete_2h"},{l:"No",to:"nat_dup"}]},
    etete_2h:{q:"Suppléants ort./plagiótropos con ramificación normal: ¿forman un 2º houppier estructurado encajado/insertado debajo?",
      fr:"Forment un 2e houppier structuré ?",
      a:[{l:"Sí",to:"R_FeD"},{l:"No",to:"etete_recent"}]},
    etete_recent:{q:"Árbol entero: ¿desmochado reciente (1 año o menos)?",
      fr:"Étêtage récent (1 an ou moins) ?",
      a:[{l:"Sí",to:"etete_supp"},{l:"No",to:"etete_25"}]},
    etete_supp:{q:"Árbol entero: ¿suppléants ausentes o casi ausentes?",
      fr:"Suppléants absents ou quasi absents ?",
      a:[{l:"Sí",to:"R_FeI1"},{l:"No",to:"R_FeS1"}]},
    etete_25:{q:"Espacio ocupado por los suppléants: ¿más del 25 % son plagiótropos y ortótropos con ramificación normal?",
      fr:"Plus de 25 % de plagiotropes et orthotropes à ramification normale ?",
      a:[{l:"Sí",to:"R_FeR"},{l:"No",to:"R_FeI2"}]},
    nat_dup:{q:"Tronco: ¿duplicado en una o varias horquillas maestras?",
      fr:"Tronc : dupliqué en une ou plusieurs fourches maîtresses ?",
      help:"No = sujeto joven (sin horquillas maestras). Sí = adulto, maduro o senescente.",
      a:[{l:"No",to:"j_summit"},{l:"Sí",to:"a_2h"}]},
    /* terminales formas */
    R_C:{result:{code:"C",stage:"—",state:"colonia"}},
    R_M:{result:{code:"M",stage:"—",state:"muerto"}},
    R_FdS:{result:{code:"FdS",stage:"Forma delaissée",state:"estresado"}},
    R_FaSa:{result:{code:"FaSa",stage:"Forma arquitecturada",state:"sano"}},
    R_FaR:{result:{code:"FaR",stage:"Forma arquitecturada",state:"resiliente"}},
    R_FaS:{result:{code:"FaS",stage:"Forma arquitecturada",state:"estresado"}},
    R_FaI:{result:{code:"FaI",stage:"Forma arquitecturada",state:"irreversible"}},
    R_FeD:{result:{code:"FeD",stage:"Forma desmochada",state:"descenso"}},
    R_FeR:{result:{code:"FeR",stage:"Forma desmochada",state:"resiliente"}},
    R_FeS1:{result:{code:"FeS1",stage:"Forma desmochada",state:"estresado"}},
    R_FeI1:{result:{code:"FeI1",stage:"Forma desmochada",state:"irreversible"}},
    R_FeI2:{result:{code:"FeI2",stage:"Forma desmochada",state:"irreversible"}},
  }, broadleafJuvenileNodes(), broadleafAdultNodes("(módulos de tipo 5)"))
};

/* ---------- ROBLES Y HAYA (p. 42-43): formas naturales, adultos/maduros/senescentes ---------- */
KEYS.chenes = {
  title:"Robles y Haya", sci:"Quercus robur, Q. petraea, Q. pubescens, Q. suber, Q. ilex; Fagus sylvatica",
  page:"guide p. 42-43", kind:"oficial",
  start:"vivo",
  nodes: Object.assign({
    vivo:{q:"Árbol dominante o codominante: ¿vivo?",
      fr:"Arbre dominant ou co-dominant : vivant ?",
      a:[{l:"Sí",to:"a_2h"},{l:"No",to:"dead_roots"}]},
    dead_roots:{q:"Árbol entero: ¿presencia de raíces internas?",
      fr:"Présence de racines internes ?",
      a:[{l:"Sí",to:"R_C"},{l:"No",to:"R_M"}]},
    R_C:{result:{code:"C",stage:"—",state:"colonia"}},
    R_M:{result:{code:"M",stage:"—",state:"muerto"}},
  }, broadleafAdultNodes("(arcures afaisadas)"))
};

/* ---------- CASTAÑO (p. 44-47): jóvenes y adultos/maduros/senescentes ---------- */
KEYS.chataignier = {
  title:"Castaño", sci:"Castanea sativa", page:"guide p. 44-47", kind:"oficial",
  start:"vivo",
  nodes: Object.assign({
    vivo:{q:"Árbol dominante o codominante: ¿vivo?",
      fr:"Arbre dominant ou co-dominant : vivant ?",
      a:[{l:"Sí",to:"nat_dup"},{l:"No",to:"dead_roots"}]},
    dead_roots:{q:"Árbol entero: ¿presencia de raíces internas?",
      fr:"Présence de racines internes ?",
      a:[{l:"Sí",to:"R_C"},{l:"No",to:"R_M"}]},
    nat_dup:{q:"Tronco: ¿duplicado en una o varias horquillas maestras?",
      fr:"Tronc : dupliqué en une ou plusieurs fourches maîtresses ?",
      help:"No = sujeto joven. Sí = adulto, maduro o senescente.",
      a:[{l:"No",to:"j_summit"},{l:"Sí",to:"a_2h"}]},
    R_C:{result:{code:"C",stage:"—",state:"colonia"}},
    R_M:{result:{code:"M",stage:"—",state:"muerto"}},
  }, broadleafJuvenileNodes(), broadleafAdultNodes("(módulos de tipo 4)"))
};

/* ---------- CEDRO DEL ATLAS (p. 48-51): contorno + pousses annuelles ---------- */
KEYS.cedre = {
  title:"Cedro del Atlas", sci:"Cedrus atlantica", page:"guide p. 48-51",
  kind:"oficial",
  start:"vivo",
  nodes: Object.assign({
    vivo:{q:"Árbol dominante o codominante: ¿vivo?",
      fr:"Arbre dominant ou co-dominant : vivant ?",
      a:[{l:"Sí",to:"ce_contour"},{l:"No",to:"R_M"}]},
    R_M:{result:{code:"M",stage:"—",state:"muerto"}},
    ce_contour:{q:"Contorno de la copa de origen:",
      fr:"Contour du houppier d'origine",
      chips:true,
      a:[{l:"Piramidal",sub:"joven",to:"ce_pousses",stage:"Joven"},
         {l:"Cúpula / domo",sub:"adulto",to:"ce_pousses",stage:"Adulto"},
         {l:"Meseta en cepillo",sub:"maduro",to:"ce_pousses",stage:"Maduro"},
         {l:"Meseta aplanada",sub:"senescente",to:"ce_pousses",stage:"Senescente"}]},
    ce_pousses:{q:"Pousses anuales n y n-1 dominantes (RL = rameau long, RC = rameau court):",
      fr:"Pousses annuelles n et n-1",
      help:"Marcador de vigor: el tipo 1 indica pleno vigor; el tipo 4 (todo RC) indica agotamiento, propio de senescencia.",
      chips:true,
      a:[{l:"Tipo 1: RL inmediatos y diferidos + RC",to:"c_hash"},
         {l:"Tipo 2: RL diferidos + RC",to:"c_hash"},
         {l:"Tipo 3: solo RC diferidos, pousse n no ramificada",to:"c_hash"},
         {l:"Tipo 4: pousses n y n-1 en estado de RC",to:"c_hash"}]},
  }, coniferNodes("suppléants ortótropos/plagiótropos"))
};

/* ---------- PINOS (p. 52-55): contorno (plateau brosse/aplani) + flèche ---------- */
KEYS.pins = {
  title:"Pinos", sci:"Pinus pinaster, P. sylvestris, P. nigra, P. uncinata (carrasco y piñonero por proximidad)",
  page:"guide p. 52-55", kind:"oficial",
  start:"vivo",
  nodes: Object.assign({
    vivo:{q:"Árbol dominante o codominante: ¿vivo?",
      fr:"Arbre dominant ou co-dominant : vivant ?",
      a:[{l:"Sí",to:"pi_contour"},{l:"No",to:"R_M"}]},
    R_M:{result:{code:"M",stage:"—",state:"muerto"}},
    pi_contour:{q:"Contorno de la copa de origen (estadios del pino):",
      fr:"Jeune: pyramidal · Adulte: dôme · Mature: plateau en brosse · Sénescent: plateau aplani",
      chips:true,
      a:[{l:"Piramidal",sub:"joven",to:"pi_fleche",stage:"Joven"},
         {l:"En domo",sub:"adulto",to:"c_hash",stage:"Adulto"},
         {l:"Meseta en cepillo (ejes erguidos)",sub:"maduro",to:"c_hash",stage:"Maduro"},
         {l:"Meseta aplanada (ejes en cordel)",sub:"senescente",to:"c_hash",stage:"Senescente"}]},
    pi_fleche:{q:"Flecha (6 últimos pisos de ramas en la cima): ¿neta dominancia apical?",
      fr:"Flèche : nette dominance apicale ?",
      help:"En el pino joven sano, la flecha mantiene una dominancia apical neta.",
      a:[{l:"Sí",to:"c_hash"},{l:"No",to:"c_hash"}]},
  }, coniferNodes("ejes rediferenciados"))
};

/* ---------- Coníferas con draperies, no duplicantes (Abeto, Douglas, Picea):
   claves de adultos. El contorno apenas varía; el estado se lee por el follaje
   (que oculta el tronco / ramillos en toda la rama) y por el relevo. ---------- */
function coniferDraperieNodes(relayLabel, healthQ, healthFr){
  return {
    dc_2h:{q:"Árbol entero: ¿formación de un 2º houppier estructurado, encajado en la copa de origen o insertado debajo?",
      fr:"Formation d'un 2e houppier structuré ?",
      a:[{l:"Sí",to:"R_dcAD"},{l:"No",to:"dc_health"}]},
    dc_health:{q:healthQ, fr:healthFr,
      help:"Follaje denso/normal = signo de sujeto sano en estas especies con draperies.",
      a:[{l:"Sí (follaje normal)",to:"dc_mort"},{l:"No (déficit)",to:"dc_react"}]},
    dc_mort:{q:"Houppier fuera de competencia: ¿mortalidad anormal, coloración anormal y/o microfilia?",
      fr:"Mortalité anormale, coloration anormale ou microphyllie ?",
      a:[{l:"No",to:"R_dcSa"},{l:"Sí",to:"dc_react"}]},
    dc_react:{q:"¿Relevo por "+relayLabel+" a ramificación normal?",
      fr:"Relais à ramification normale ?",
      a:[{l:"Sí",to:"dc_many"},{l:"No",to:"dc_def"}]},
    dc_many:{q:"¿Relevos numerosos (o más del 50 % del houppier en reemplazo)?",
      fr:"Nombreux / plus de 50 % du houppier en remplacement ?",
      a:[{l:"Sí",to:"R_dcR"},{l:"No",to:"R_dcS"}]},
    dc_def:{q:"Houppier entero: ¿déficit foliar ≥ 75 %?",
      fr:"Déficit foliaire ≥ 75 % ?",
      a:[{l:"Sí",to:"R_dcI1"},{l:"No",to:"R_dcS"}]},
    R_dcSa:{result:{code:"ASa",stage:"Adulto",state:"sano"}},
    R_dcS:{result:{code:"AS1",stage:"Adulto",state:"estresado"}},
    R_dcR:{result:{code:"AR1",stage:"Adulto",state:"resiliente"}},
    R_dcAD:{result:{code:"AD",stage:"Adulto",state:"descenso"}},
    R_dcI1:{result:{code:"AI1",stage:"Adulto",state:"irreversible"}},
  };
}

/* ABETO BLANCO (p. 56-57) */
KEYS.sapin = {
  title:"Abeto blanco", sci:"Abies alba", page:"guide p. 56-57", kind:"oficial",
  start:"vivo",
  nodes: Object.assign({
    vivo:{q:"Árbol dominante o codominante: ¿vivo?",
      fr:"Arbre dominant ou co-dominant : vivant ?",
      a:[{l:"Sí",to:"dc_2h"},{l:"No",to:"R_M"}]},
    R_M:{result:{code:"M",stage:"—",state:"muerto"}},
  }, coniferDraperieNodes("suppléants ortótropos o plagiótropos",
      "Follaje de las ramas fuera de competencia bajo la flecha: ¿oculta casi todo el tronco?",
      "Feuillage des branches hors concurrence sous la flèche : cache la quasi-totalité du tronc ?"))
};

/* DOUGLAS (p. 58-59) */
KEYS.douglas = {
  title:"Abeto Douglas", sci:"Pseudotsuga menziesii", page:"guide p. 58-59", kind:"oficial",
  start:"vivo",
  nodes: Object.assign({
    vivo:{q:"Árbol dominante o codominante: ¿vivo?",
      fr:"Arbre dominant ou co-dominant : vivant ?",
      a:[{l:"Sí",to:"dc_2h"},{l:"No",to:"R_M"}]},
    R_M:{result:{code:"M",stage:"—",state:"muerto"}},
  }, coniferDraperieNodes("suppléants ortótropos (flecha) o plagiótropos",
      "Follaje de las ramas fuera de competencia bajo la flecha: ¿oculta casi todo el tronco (flecha viva, no defoliada >75 % ni con coloración anormal)?",
      "Feuillage sous la flèche : cache la quasi-totalité du tronc ; flèche vivante ?"))
};

/* PICEA / ABETO ROJO (p. 60-61) */
KEYS.epicea = {
  title:"Picea / abeto rojo", sci:"Picea abies", page:"guide p. 60-61", kind:"oficial",
  start:"vivo",
  nodes: Object.assign({
    vivo:{q:"Árbol dominante o codominante: ¿vivo?",
      fr:"Arbre dominant ou co-dominant : vivant ?",
      a:[{l:"Sí",to:"dc_2h"},{l:"No",to:"R_M"}]},
    R_M:{result:{code:"M",stage:"—",state:"muerto"}},
  }, coniferDraperieNodes("ejes rediferenciados o suppléants ortótropos",
      "Ramas fuera de competencia: ¿llevan ramillos en toda su longitud, con longitud creciente hacia el tronco y escotaduras del follaje que no alcanzan el tronco?",
      "Branches : rameaux sur toute leur longueur, longueur croissante vers le tronc, échancrures n'atteignant pas le tronc ?"))
};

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
   analog:"Modelo de Troll — esquematización; «suppléants verticaux» sustituye a «ortótropos»",
   note:"El guide cita el Micocoulier (=almez) como modelo de Troll: el tronco se edifica por apilamiento de módulos plagiótropos. Use el marcador «suppléants verticales»."},
  {n:"Olmo", sci:"Ulmus minor / U. pumila", fam:"Ulmaceae",
   analog:"Modelo de Troll — esquematización; «suppléants verticaux»",
   note:"El guide cita el Orme (=olmo) como modelo de Troll. Esquematizar."},
  {n:"Tilo", sci:"Tilia spp.", fam:"Malvaceae",
   analog:"Modelo de Troll — esquematización; «suppléants verticaux»",
   note:"El guide cita el Tilleul (=tilo) como modelo de Troll. Esquematizar."},
  {n:"Sófora / Acacia del Japón", sci:"Styphnolobium japonicum", fam:"Fabaceae",
   analog:"Modelo de Troll — esquematización; «suppléants verticaux»",
   note:"El guide cita el Sophora como modelo de Troll. Esquematizar."},
  {n:"Castaño de Indias", sci:"Aesculus hippocastanum", fam:"Sapindaceae",
   analog:"Frondosa decurrente — esquematización; orientación: Castaño/Plátano",
   note:"El guide cita el Marronnier: las arcures tienden a evolucionar hacia ejes en cordel. Esquematizar."},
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
   note:"Sin clave. Gran capacidad de reiteración (suppléants). Esquematizar; tendencia a colonia."},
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
   na:true, note:"ARCHI NO es aplicable: las palmeras son monocotiledóneas sin crecimiento secundario ni arquitectura ramificada en el sentido del método (no hay duplicación, horquillas, suppléants ni reiteración valorables)."},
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
  ["Doble imagen","Imagen nº 1 (tronco, ramas maestras, arcures, ramificación, mortalidad anormal) = cómo se construye. Imagen nº 2 (suppléants, rodetes, raíces internas) = cómo reacciona. ARCHI cruza ambas: estadio + estado."],
  ["Qué da y qué no da ARCHI","Orienta sobre la vitalidad y la reversibilidad del decaimiento. No determina las causas ni evalúa la estabilidad mecánica: para enjeux de seguridad, combine con análisis de riesgos, biomecánica y diagnóstico de causas."],
  ["Material útil","Prismáticos 10×42, cámara de fotos (repetir el mismo encuadre para el seguimiento) y trabajo en binomio (seguridad e intercambio de apreciaciones)."],
];

/* ============================================================
   MOTOR — recorrido de clave (overlay guiado)
   ============================================================ */
let KEYRUN = null; // {keyId, key, nodeId, path:[{nodeId, answerLabel}], stage}

function keyForSpecies(sp){
  if(!sp || !sp.key) return null;
  return KEYS[sp.key] || null;
}

function openKey(keyId){
  const key = KEYS[keyId]; if(!key) return;
  KEYRUN = {keyId, key, nodeId:key.start, path:[], stage:null};
  document.getElementById('keyOverlay').classList.remove('hidden');
  document.body.style.overflow='hidden';
  renderKeyNode();
}
function closeKey(){
  document.getElementById('keyOverlay').classList.add('hidden');
  document.body.style.overflow='';
  KEYRUN=null;
  if(typeof hideGloss==='function') hideGloss();
}
function keyBack(){
  if(!KEYRUN) return;
  if(!KEYRUN.path.length){ closeKey(); return; }
  const prev=KEYRUN.path.pop();
  KEYRUN.nodeId=prev.nodeId; KEYRUN.stage=prev.stage;
  renderKeyNode();
}

function renderKeyNode(){
  const {key,nodeId}=KEYRUN;
  const node=key.nodes[nodeId];
  const box=document.getElementById('keyBody');
  const crumb=document.getElementById('keyCrumb');
  const _lang=(typeof LANG!=='undefined')?LANG:'es';
  const kQ=(typeof keyQ==='function')?keyQ:(n=>n.q);
  const kO=(typeof keyOpt==='function')?keyOpt:(l=>l);
  const kS=(typeof keySub==='function')?keySub:(s=>s);
  const kH=(typeof keyHelp==='function')?keyHelp:(h=>h);
  const sgTr=(typeof stageTr==='function')?stageTr:(x=>x);
  crumb.textContent = `${key.title} · ${key.page}` + (KEYRUN.stage? ' · '+sgTr(KEYRUN.stage) : '');
  if(node.result){ finishKey(node.result); return; }
  const opts = node.a.map((o,i)=>{
    const sub=o.sub?`<small>${kS(o.sub)}</small>`:'';
    return `<button class="keyopt" data-i="${i}">${kO(o.l)}${sub}</button>`;
  }).join('');
  // el francés (texto oficial de la guía) se muestra salvo si el idioma ya es francés
  const showFr = node.fr && _lang!=='fr';
  const help = kH(node.help);
  const lk=(typeof linkifyGloss==='function')?linkifyGloss:(x=>x);
  box.innerHTML = `
    <div class="keyq">
      <p class="keyq-main">${lk(kQ(node))}</p>
      ${showFr?`<p class="keyq-fr"><span class="fr-tag">FR oficial</span> ${lk(node.fr)}</p>`:''}
      ${help?`<p class="keyq-help">${lk(help)}</p>`:''}
    </div>
    <div class="keyopts ${node.chips?'col':''}">${opts}</div>`;
  box.querySelectorAll('.gloss-link').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); if(typeof showGloss==='function') showGloss(+b.dataset.g); }; });
  box.querySelectorAll('.keyopt').forEach(b=>{
    b.onclick=()=>{
      const o=node.a[+b.dataset.i];
      KEYRUN.path.push({nodeId, stage:KEYRUN.stage});
      if(o.stage) KEYRUN.stage=o.stage;
      KEYRUN.nodeId=o.to;
      renderKeyNode();
    };
  });
  const steps=KEYRUN.path.length+1;
  document.getElementById('keyStep').textContent = ((typeof t==='function')?t('key_step'):'Paso')+' '+steps;
}

function finishKey(res){
  const st=STATES[res.state];
  let stageName=res.stage==='@' ? (KEYRUN.stage||'Adulto') : res.stage;
  lastResult={
    stateKey:res.state, stageKey:null, code:res.code, stageName,
    st, viaKey:KEYRUN.key.title+' · '+KEYRUN.key.page,
    keyKind:KEYRUN.key.kind
  };
  closeKey();
  renderResult();
  go('result');
  toast('Diagnóstico por clave: '+res.code);
}

/* ============================================================
   INTEGRACIÓN con el formulario Evaluar
   ============================================================ */
function refreshSpeciesContext(){
  const sp=currentSpecies();
  const keyCard=document.getElementById('keyCard');
  const naCard=document.getElementById('naCard');
  const analogCard=document.getElementById('analogCard');
  const schemaBlocks=[document.getElementById('block-onto'),document.getElementById('block-fisio')];
  const diagBtn=document.getElementById('diagBtn');

  // reset
  keyCard.classList.add('hidden'); naCard.classList.add('hidden'); analogCard.classList.add('hidden');
  schemaBlocks.forEach(b=>b&&b.classList.remove('hidden'));
  diagBtn.classList.remove('hidden');

  if(sp.na){ // palmeras etc.
    naCard.querySelector('.ctx-txt').textContent = sp.nkNote || (typeof t==='function'?t('na_txt'):'ARCHI no es aplicable a esta especie.');
    naCard.classList.remove('hidden');
    schemaBlocks.forEach(b=>b&&b.classList.add('hidden'));
    diagBtn.classList.add('hidden');
    return;
  }
  const T_ = (typeof t==='function')?t:(k=>k);
  const key=keyForSpecies(sp);
  if(key){
    const kindTxt = key.kind==='condensada' ? T_('key_card_cond') : T_('key_card_official');
    keyCard.querySelector('.ctx-txt').innerHTML = `<b>${key.title}</b> — ${kindTxt} ${key.page}.`;
    keyCard.dataset.key=sp.key;
    keyCard.classList.remove('hidden');
  }
  if(sp.nk){ // especie sin clave (ornamental): análogo + acción de esquematizar
    analogCard.querySelector('.ctx-txt').innerHTML =
      `<b>${T_('analog_nokey')}</b><br>${sp.nkNote||''}<br>`+
      `<span class="ctx-an">${T_('analog_route')}</span> ${sp.nkAnalog||'esquematización'}.<br>`+
      `<span class="ctx-do">${T_('nonkey_action')}</span> `+
      `<button type="button" class="ctx-goto" id="goSchemaBtn">${T_('go_schema')} ↓</button>`;
    analogCard.classList.remove('hidden');
    const gb=document.getElementById('goSchemaBtn');
    if(gb) gb.onclick=()=>{ const el=document.getElementById('block-onto'); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); };
  }
}

/* Inserta las especies ornamentales (sin clave) y no evaluables en el selector */
function injectNonKeySpecies(){
  const orn={g:"Ornamentales sin clave ARCHI (uso por analogía)", items:[]};
  const noev={g:"No evaluables con ARCHI", items:[]};
  NONKEY.forEach(o=>{
    const it={n:o.n, sci:o.sci, t:"feuillu", dup:true, key:null,
      nk:!o.na, na:!!o.na, nkAnalog:o.analog, nkNote:o.note};
    (o.na?noev:orn).items.push(it);
  });
  SPECIES.push(orn); SPECIES.push(noev);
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
  document.getElementById('keyStartBtn').onclick=()=>{ const k=document.getElementById('keyCard').dataset.key; if(k) openKey(k); };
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
  document.getElementById('impFile').onchange=e=>{ if(e.target.files[0]) importHistory(e.target.files[0]); e.target.value=''; };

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
    const tags={}, set=s=>{ if(s) tags[s]=1; };
    let photos=0;
    arr.forEach(r=>{ set((r.etiqueta||'').trim()); photos += (r.fotos&&r.fotos.length)?r.fotos.length:(r.foto?1:0); });
    const E=(id,v)=>{ const el=document.getElementById(id); if(el) el.textContent=v; };
    E('dsTrees', arr.length); E('dsTags', Object.keys(tags).length); E('dsPhotos', photos);
  }catch(e){}
}

/* ---- Importar copia con vista previa ---- */
let _impPending=null;
function previewImport(file){
  const rd=new FileReader();
  rd.onload=ev=>{
    try{
      const parsed=JSON.parse(ev.target.result);
      const items=Array.isArray(parsed)?parsed:(parsed.items||[]);
      if(!Array.isArray(items)) throw new Error('bad');
      const cur=getStore(); const curIds={}; cur.forEach(r=>{ if(r&&r.id!=null) curIds[r.id]=1; });
      let nuevos=0, repetidos=0;
      items.forEach(r=>{ if(r&&r.id!=null){ if(curIds[r.id]) repetidos++; else nuevos++; } });
      _impPending=items;
      const box=document.getElementById('importPreview');
      const txt=document.getElementById('importPreviewTxt');
      if(txt) txt.innerHTML = t('imp_preview')
        .replace('{file}', (items.length))
        .replace('{new}', nuevos)
        .replace('{dup}', repetidos)
        .replace('{cur}', cur.length);
      if(box){ box.classList.remove('hidden'); box.scrollIntoView({behavior:'smooth',block:'center'}); }
    }catch(e){ toast(t('t_impfail')); }
  };
  rd.readAsText(file);
}
function confirmImport(){
  if(!_impPending){ return; }
  const cur=getStore(); const byId={};
  cur.concat(_impPending).forEach(r=>{ if(r&&r.id!=null) byId[r.id]=r; });
  const merged=Object.values(byId).sort((a,b)=>(b.id||0)-(a.id||0));
  if(setStore(merged)){ toast(t('t_imported')); renderHistory(); renderDataStats(); }
  else toast(t('t_nosave'));
  cancelImport();
}
function cancelImport(){
  _impPending=null;
  const box=document.getElementById('importPreview'); if(box) box.classList.add('hidden');
}

/* ---- Recursos oficiales (enlaces reales verificados) ---- */
const CNPF_F='https://www.cnpf.fr/sites/socle/files/';
/* t / m / g: texto único o {es,en,fr,de}. Enlaces comprobados el 28-12-2026. */
const RES_GROUPS = [
 { g:{es:'Lo esencial',en:'Essentials',fr:"L'essentiel",de:'Das Wichtigste'}, items:[
  {ic:'CNPF',u:'https://www.cnpf.fr/archi',t:{es:'Página oficial del método ARCHI',en:'Official ARCHI method page',fr:'Page officielle de la méthode ARCHI',de:'Offizielle Seite der ARCHI-Methode'},m:{es:'CNPF. Guías, claves, vídeos y formación.',en:'CNPF. Guides, keys, videos and training.',fr:'CNPF. Guides, clés, vidéos et formations.',de:'CNPF. Leitfäden, Schlüssel, Videos und Kurse.'}},
  {ic:'PDF',u:CNPF_F+'2025-02/Guide%20archi_bdef.pdf',t:{es:'Guía de bolsillo completa (gratis)',en:'Complete pocket guide (free)',fr:'Guide de poche complet (gratuit)',de:'Vollständiger Taschenleitfaden (kostenlos)'},m:"Drénou C., 2023. Évaluer la vitalité des arbres. CNPF-IDF, 64 p."},
  {ic:'7 €',u:'https://librairie.cnpf.fr/produit/446/9782916525907/evaluer-la-vitalite-des-arbres',t:{es:'La misma guía, impresa',en:'The same guide, printed',fr:'Le même guide, imprimé',de:'Derselbe Leitfaden, gedruckt'},m:'librairie.cnpf.fr · 10,5 × 14,8 cm'},
  {ic:'▶',u:'https://www.youtube.com/playlist?list=PLluS62exqjS4umkIjhDxvrprwKtcZ9szv',t:{es:'20 vídeos cortos sobre los DMA',en:'20 short videos on the DMA',fr:'20 courtes vidéos sur les DMA',de:'20 kurze Videos zu den DMA'},m:'Christophe Drénou / CNPF-IDF · Arnaud Keil / Ver de Terre Production'} ]},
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
  {ic:'2025',u:CNPF_F+'2025-03/Article%20Archi%20EN_FI12_2025.pdf',t:'The ARCHI method, a key to understanding trees',m:'Drénou C., 2025. Forêt & Innovation n° 12 (EN).'},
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
  const _sp=document.getElementById('f-especie'); if(_sp) _sp.selectedIndex=0;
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
  const arr=getStore(); const tags={}; arr.forEach(r=>{ const k=(r.etiqueta||'').trim(); if(k) tags[k]=1; });
  const E=(id,v)=>{ const e=document.getElementById(id); if(e) e.textContent=v; };
  E('iniStatTrees', arr.length); E('iniStatTags', Object.keys(tags).length);
  // recientes (4)
  const box=document.getElementById('iniRecent'); if(!box) return;
  const rec=arr.slice().sort((a,b)=>(b.id||0)-(a.id||0)).slice(0,4);
  const sgt=(typeof stageTr==='function')?stageTr:(x=>x);
  if(!rec.length){ box.innerHTML='<div class="ini-empty">'+t('ini_none')+'</div>'; return; }
  box.innerHTML = rec.map(r=>`
    <button class="ini-rec" data-id="${r.id}">
      <span class="ir-code" style="background:${r.hex||'#46543F'}">${esc(r.code||'')}</span>
      <span class="ir-tx"><b>${esc(r.especie||'')}${r.etiqueta?' · '+esc(r.etiqueta):''}</b>
        <span>${esc(r.name||'')}${r.stage&&r.stage!=='—'?' · '+esc(sgt(r.stage)):''}${r.fecha?' · '+esc(r.fecha):''}</span></span>
      <span class="ir-go"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></span>
    </button>`).join('');
  box.querySelectorAll('.ini-rec').forEach(b=>{ b.onclick=()=>viewRecord(Number(b.dataset.id)); });
}

/* ---- Botón casa: volver al inicio con aviso de guardado ---- */
function homeReturn(){
  if(dirty && (Object.keys(ANS).length>0 || (fotoList&&fotoList.length) || lastResult)){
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
  const fotos=(r.fotos&&r.fotos.length)?r.fotos:(r.foto?[r.foto]:[]);
  const meta=[[t('det_species'), r.especie],[t('det_tag'), r.etiqueta],[t('det_loc'), r.local],[t('det_date'), r.fecha],[t('lbl_evaluador'), r.evaluador]].filter(x=>x[1]);
  body.innerHTML = `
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
      </div>
    </div>
    <dl class="det-meta">
      ${meta.map(m=>`<dt>${esc(m[0])}</dt><dd>${esc(m[1])}</dd>`).join('')}
      ${r.geo?`<dt>GPS</dt><dd>${r.geo.lat.toFixed(5)}, ${r.geo.lon.toFixed(5)}</dd>`:''}
    </dl>
    ${fotos.length?`<div class="det-photos">${fotos.map(f=>`<img src="${f}" alt="">`).join('')}</div>`:''}
    <p class="note warn">${t('safety_note')}</p>`;
  body.querySelectorAll('.gloss-link').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); if(typeof showGloss==='function') showGloss(+b.dataset.g); }; });
}

/* ---- arranque ---- */
init();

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
      ve.addEventListener('click',e=>{ if(e.target.closest('button,.chip')) markDirty(); }); }
    const db=document.getElementById('diagBtn'); if(db) db.addEventListener('click',markDirty);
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
const APP_VERSION='v19';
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
