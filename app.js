
"use strict";

/* ============================================================
   DATOS — Método ARCHI (Drénou, 2023, Guía CNPF-IDF)
   ============================================================ */

/* prox: la guía no la incluye y se usa la clave de una especie próxima (guía, p. 5) */
const SPECIES = [
  {g:"Frondosas con clave ARCHI", items:[
    {n:"Plátano de sombra", sci:"Platanus × hispanica", t:"feuillu", dup:true, key:"platane"},
    {n:"Encina", sci:"Quercus ilex", t:"feuillu", dup:true, key:"chenes", dehesa:"Encina de dehesa (podada)"},
    {n:"Alcornoque", sci:"Quercus suber", t:"feuillu", dup:true, key:"chenes", dehesa:"Alcornoque de dehesa (podado)", tip:"suber"},
    {n:"Alcornoque de dehesa (podado)", sci:"Quercus suber", t:"feuillu", dup:true, key:"dehesa", tip:"suber"},
    {n:"Roble común / carballo", sci:"Quercus robur", t:"feuillu", dup:true, key:"chenes"},
    {n:"Roble albar", sci:"Quercus petraea", t:"feuillu", dup:true, key:"chenes"},
    {n:"Roble pubescente", sci:"Quercus pubescens", t:"feuillu", dup:true, key:"chenes"},
    {n:"Haya", sci:"Fagus sylvatica", t:"feuillu", dup:true, key:"chenes"},
    {n:"Castaño", sci:"Castanea sativa", t:"feuillu", dup:true, key:"chataignier"},
  ]},
  {g:"Coníferas con clave ARCHI", items:[
    {n:"Pino marítimo / resinero", sci:"Pinus pinaster", t:"conifere", dup:false, ded:true, key:"pins", tip:"pinaster"},
    {n:"Pino silvestre", sci:"Pinus sylvestris", t:"conifere", dup:false, ded:true, key:"pins"},
    {n:"Pino laricio / salgareño", sci:"Pinus nigra", t:"conifere", dup:false, ded:true, key:"pins"},
    {n:"Pino negro", sci:"Pinus uncinata", t:"conifere", dup:false, ded:true, key:"pins"},
    {n:"Cedro del Atlas", sci:"Cedrus atlantica", t:"conifere", dup:true, key:"cedre"},
    {n:"Abeto blanco", sci:"Abies alba", t:"conifere", dup:false, key:"sapin"},
    {n:"Abeto Douglas", sci:"Pseudotsuga menziesii", t:"conifere", dup:false, key:"douglas"},
    {n:"Pícea / abeto rojo", sci:"Picea abies", t:"conifere", dup:false, key:"epicea"},
  ]},
  {g:"Con la clave de una especie próxima", items:[
    {n:"Encina de dehesa (podada)", sci:"Quercus ilex", t:"feuillu", dup:true, key:"dehesa", prox:true},
    {n:"Melojo / rebollo", sci:"Quercus pyrenaica", t:"feuillu", dup:true, key:"chenes", prox:true},
    {n:"Quejigo", sci:"Quercus faginea", t:"feuillu", dup:true, key:"chenes", prox:true},
    {n:"Roble americano", sci:"Quercus rubra", t:"feuillu", dup:true, key:"chenes", prox:true},
    {n:"Pino carrasco", sci:"Pinus halepensis", t:"conifere", dup:false, ded:true, key:"pins", prox:true, caut:"pinea"},
    {n:"Pino piñonero", sci:"Pinus pinea", t:"conifere", dup:false, ded:true, key:"pins", prox:true, caut:"pinea"},
    {n:"Pino canario", sci:"Pinus canariensis", t:"conifere", dup:false, ded:true, key:"pins", prox:true},
    {n:"Pino (otro)", sci:"Pinus spp.", t:"conifere", dup:false, ded:true, key:"pins", prox:true},
    {n:"Cedro del Líbano", sci:"Cedrus libani", t:"conifere", dup:true, key:"cedre", prox:true},
    {n:"Cedro del Himalaya / deodar", sci:"Cedrus deodara", t:"conifere", dup:true, key:"cedre", prox:true},
    {n:"Pinsapo", sci:"Abies pinsapo", t:"conifere", dup:false, key:"sapin", prox:true},
  ]},
  {g:"Otras, sin clave", items:[
    {n:"Otra frondosa (modelo de Troll: tilo, almez, olmo…)", sci:"varias", t:"feuillu", dup:true, troll:true, nk:true, chk:true, w:["otra"]},
    {n:"Otra frondosa", sci:"—", t:"feuillu", dup:true, nk:true, chk:true, w:["otra"]},
    {n:"Otra conífera", sci:"—", t:"conifere", dup:false},
  ]}
];
const NO_SP={n:'',sci:'',t:'feuillu',dup:true,none:true};

const QOPTS = {
  forma:[
    {v:"natural", l:"Natural / libre"},
    {v:"semilibre", l:"Semilibre"},
    {v:"arquitecturada", l:"Arquitecturada", s:"cabeza de gato, topiaria"},
    {v:"desmochada", l:"Desmochada", s:"cima cortada"},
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
    {v:"ageotropos",l:"Mayoría ageótropos (finos, en ramillete)"},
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
    evol:"Situación de espera: puede evolucionar hacia la resiliencia o hacia el decaimiento. Conviene darle unos años y repetir la valoración.",
    rec:["Repetir ARCHI para conocer la trayectoria (las guías CNPF-IML proponen un seguimiento de 3 a 5 años).","Investigar causas con diagnósticos complementarios.","Evitar intervenciones que aumenten el estrés."]},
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
    def:"Arquitectura degradada que ha alcanzado un punto de no retorno: ramificación empobrecida generalizada y suplentes ausentes o mayoritariamente ageótropos.",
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
  {zone:"Copa", items:[
    {n:"Contorno de la copa", fr:"Contour du houppier", c:"#2E7D46",
     d:"El contorno evoluciona con la ontogénesis: piramidal (joven) → redondeado (adulto) → coliflor (maduro) → disgregado (senescente) en frondosas; piramidal → domo → meseta en cepillo → meseta aplanada en pinos y cedros.",
     b:"En especies que no duplican su arquitectura (píceas, abetos, secuoyas) el contorno varía poco a lo largo de la vida.",
     stages:["joven","adulto","maduro","senescente"]},
    {n:"Nº de horquillas maestras sucesivas", fr:"Nombre de fourches maîtresses", c:"#2E7D46",
     d:"Las horquillas maestras endógenas se forman cuando la copa se construye por duplicación del tronco. Umbrales: 0 (joven), 1–4 (adulto), 5–10 (maduro), >10 (senescente).",
     b:"Cuenta a lo largo de varias ramas maestras y compara con árboles vecinos para descartar horquillas accidentales.",
     stages:["joven","adulto","maduro","senescente"]},
    {n:"Fructificación", fr:"Fructification", c:"#2E7D46",
     d:"Anecdótica en jóvenes, por detrás de la zona vegetativa en adultos, invade la copa en maduros y se vuelve escasa en senescentes. Precoz en suplentes ageótropos.",
     b:"Los decaimientos irreversibles, con fuerte población de ageótropos, suelen ir asociados a fructificación abundante.",
     stages:["adulto","maduro"]},
    {n:"Mortalidad anormal", fr:"Mortalité anormale", c:"#CE8A1E",
     d:"Mortalidad cuya causa no es ni la competencia por la luz ni el envejecimiento natural, observada en la copa sin competencia.",
     b:"Una fuerte mortalidad anormal no implica siempre decaimiento irreversible; este se reconoce sobre todo por la ramificación empobrecida generalizada y los suplentes ageótropos.",
     stages:["estresado","resiliente"], physio:true},
    {n:"Desviación horizontal del tronco", fr:"Déviation horizontale du tronc", c:"#CE8A1E",
     d:"Inducida por condiciones desfavorables (falta de luz, trasplante difícil, compactación, viento unidireccional). Situación de espera, reversible si un suplente ortótropo o un eje desdiferenciado releva el tronco.",
     b:"No confundir con una reorientación fototrópica pasajera ni con las copas en meseta de pinos y cedros.",
     stages:["estresado"], physio:true},
  ]},
  {zone:"Ramas", items:[
    {n:"Ramas verticales y rectilíneas", fr:"Branches verticales et rectilignes", c:"#2E7D46",
     d:"Ramas de la cima verticales y rectas → dinámica de crecimiento en altura (adulto). En caso contrario → maduro o senescente.",
     b:"Cruzar con el nº de horquillas maestras confirma el diagnóstico ontogénico. Inoperante en formas desmochadas o arquitecturadas.",
     stages:["adulto"]},
    {n:"Arcadas (ejes arqueados)", fr:"Arcures", c:"#2E7D46",
     d:"Sistemas de ejes naturalmente curvados hacia abajo y superpuestos. Aparecen primero en ramas bajas (maduro) y se generalizan hasta la cima (senescente).",
     b:"Las arcadas viven mucho tiempo; protegen el tronco del sol y, en algunas especies, pueden acodar al alcanzar el suelo.",
     stages:["maduro","senescente"]},
    {n:"Ramificación normal / empobrecida", fr:"Ramification normale et appauvrie", c:"#CE8A1E",
     d:"Empobrecida: eje principal portando directamente ramillas cortas sin ramillas intermedias, o ejes largos no ramificados, o pérdida de dominancia apical.",
     b:"No aparece tras una perturbación leve aislada: refleja una modificación fisiológica profunda de los meristemos. En senescentes la ramificación es naturalmente empobrecida.",
     stages:["sano","estresado","resiliente","descenso","repli","irreversible"], physio:true},
    {n:"Duplicación de ramas", fr:"Duplication de branches", c:"#2E7D46",
     d:"Como el tronco pero en plano horizontal/oblicuo, las ramas duplican su arquitectura formando horquillas horizontales para densificar el follaje.",
     b:"En jóvenes frondosas, cuanto más cerca del tronco están las duplicaciones, más inminente es la formación de una horquilla maestra vertical. Útil para podas de formación.",
     stages:["adulto","maduro"]},
    {n:"Cortinas de ramillas", fr:"Draperies", c:"#2E7D46",
     d:"Conjuntos de generaciones sucesivas de ramillas que se renuevan a lo largo de una rama. Ausentes en la flecha (demasiado joven) y en ramas bajas viejas.",
     b:"En un individuo sano la densidad es tal que el follaje impide ver casi todo el tronco. Presentes en Abies, Picea, Pseudotsuga, Sequoia, Taxus, Tsuga.",
     stages:["adulto","maduro"]},
  ]},
  {zone:"Árbol entero", items:[
    {n:"Suplentes ortótropos", fr:"Suppléants orthotropes", c:"#1C8A99",
     d:"Reiteraciones de crecimiento vertical y simetría radial, gran diámetro y fuerte crecimiento inicial. Corteza joven, base a menudo engrosada.",
     b:"Restauración fisiológica, refuerzo mecánico, reiteración arquitectónica: aun escasos, son determinantes para la resiliencia y la esperanza de vida.",
     stages:["resiliente","descenso"], physio:true},
    {n:"Suplentes plagiótropos", fr:"Suppléants plagiotropes", c:"#1C8A99",
     d:"Simetría bilateral y dirección de crecimiento horizontal a oblicua. Su función principal es reiterar la arquitectura de ramas o ramillas.",
     b:"Pueden aparecer en cualquier lugar del árbol. En coníferas con cortinas de ramillas nacen en la cara superior de las ramas.",
     stages:["resiliente","descenso"], physio:true},
    {n:"Suplentes ageótropos", fr:"Suppléants agéotropes", c:"#B23A2E",
     d:"Sin simetría ni dirección de crecimiento privilegiada. Ejes finos, poco ramificados, floración precoz, dispuestos en ramillete.",
     b:"Importa más la calidad que la cantidad: cubierto de ageótropos, un árbol corre el riesgo de bascular hacia el decaimiento irreversible.",
     stages:["irreversible"], physio:true},
    {n:"Segunda copa", fr:"Deuxième houppier", c:"#6E59A6",
     d:"Construcción de una copa nueva bajo la copa de origen o encajada en ella, que acaba muriendo. Frecuente al pasar de ambiente forestal a medio abierto.",
     b:"Para que se desarrolle, los suplentes deben jerarquizarse. Suele conducir a un descenso de cima. Es una forma de resiliencia.",
     stages:["descenso","resiliente"], physio:true},
    {n:"Raíces internas", fr:"Racines internes", c:"#3E6E9E",
     d:"Raíces nacidas por encima del suelo en microsuelos de la copa (mantillo entre horquillas, fisuras) y cavidades. Aparecen a menudo en la base de suplentes.",
     b:"Pueden anastomosarse dentro de un tronco hueco y dar un nuevo «tronco»: el árbol evoluciona hacia una colonia potencialmente inmortal.",
     stages:["sano","resiliente","descenso"], physio:true},
  ]},
  {zone:"Ejes", items:[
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
    {n:"Ejes en hilo (o en cordón)", fr:"Axes en ficelles", c:"#5C6B7A",
     d:"Ejes flexuosos y blandos, de diámetro pequeño y constante, sin ramificación ni fructificación, con brotes anuales muy cortos. Pueden ser muy viejos.",
     b:"Típicos de las copas en meseta aplanada de los pinos senescentes. En frondosas maduras (plátano, castaño de Indias) las arcadas tienden a evolucionar hacia ejes en hilo.",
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
  "Drénou C., 2025 — La metodología ARCHI, una clave para comprender los árboles (trad. E. Conde Pérez). La Cultura del Árbol 103, 14–25.",
  "Drénou C., Piazzetta R., 2022 — Guía de utilización del método ARCHI aplicado al alcornoque en la dehesa. CNPF-IDF e Institut Méditerranéen du Liège, 34 p.",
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
        <div class="rsub">${esc(spName(sp.n))}${sp.sci&&sp.sci!=='—'?' · <i>'+esc(sp.sci)+'</i>':''}</div>
        ${!isOld(r)&&vitTxt(r.stateKey,r.stageName)?`<div class="rvit">${kTx(FORM_T.r_vit)}: <b>${vitTxt(r.stateKey,r.stageName)}</b></div>`:''}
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

    ${sp.nk?`<p class="note">${nkMsg(r.clave)}</p>`:''}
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
const plain=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* otros nombres con los que se busca un marcador o un término */
const ALIAS={"Suppléants orthotropes":"chupon chupones gourmand epicormic water sprout wasserreis","Suppléants plagiotropes":"chupon gourmand epicormic","Suppléants agéotropes":"chupon chupones gourmand epicormic water sprout wasserreis","Suppléant":"chupon chupones gourmand epicormic water sprout wasserreis","Arcures":"arcos arqueadas","Arcure":"arcos arqueadas","Chicot":"munon piton","Draperies":"draperias","Draperie":"draperias","Axes en ficelles":"cordel cuerda","Descente de cime":"atrincheramiento retrenchment","Deuxième houppier":"copa secundaria"};
const dmaIndex=it=>it._ix||(it._ix=plain([it.n,it.fr,it.d,it.b,ALIAS[it.fr]].concat(...['en','fr','de'].map(l=>{const x=DMA_TR[l]&&DMA_TR[l][it.fr]; return x?[x.n,x.d,x.b]:[];})).join(' ')));
const countLine=(n,tot,k)=>`<span>${t(n===tot?k:'n_of').replace('{n}',n).replace('{t}',tot)}</span>${n===tot?'':`<button type="button" class="ini-link" data-all>${t('see_all')}</button>`}`;
function clearSearch(id,fn){ const i=document.getElementById(id); if(i){ i.value=''; fn(''); } }
function renderDMA(filter=''){
  const cont=document.getElementById('dmaList'); cont.innerHTML='';
  const f=plain(filter.trim()); let shown=0, total=0;
  const trIt=(typeof dmaTr==='function')?dmaTr:(x=>x);
  const trZone=(typeof dmaZone==='function')?dmaZone:(z=>z);
  const stg=(typeof stageTr==='function')?stageTr:(x=>x);
  const stS=(typeof stTr==='function')?stTr:(k=>STATES[k]);
  DMA.forEach(group=>{
    const trItems=group.items.map(it=>({raw:it, tr:trIt(it)}));
    const items=trItems.filter(o=> !f || dmaIndex(o.raw).includes(f)); total+=trItems.length; shown+=items.length;
    if(!items.length) return;
    const h=document.createElement('div'); h.className='dma-group-h'; h.textContent=trZone(group.zone); cont.appendChild(h);
    items.forEach(o=>{
      const it=o.raw, tit=o.tr;
      const tags = it.stages.map(s=>{
        const isP = it.physio;
        const col = !isP&&STAGES[s] ? '#2E7D46' : STATES[s].hex;
        const name = STAGES[s]&&!isP ? stg(STAGES[s].name) : stS(s).name;
        return `<span class="tag" style="background:${col}1f; color:${shade(col,-30)}">${name}</span>`;
      }).join('');
      const d=document.createElement('details'); d.className='dma'; d.dataset.fr=it.fr;
      const lk=(typeof linkifyGloss==='function')?linkifyGloss:(x=>x);
      d.innerHTML=`
        <summary>
          <span class="dot" style="background:${it.c}"></span>
          <span class="dma-t"><b>${tit.n}</b><span><i class="lg">${LANG==='fr'?'ES':'FR'}</i> ${LANG==='fr'?it.n:it.fr}</span></span>
          <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
        </summary>
        <div class="dma-body">
          <div class="dma-fig">${GSVG.dma(it.fr,tit.n)}</div>
          <p>${lk(tit.d)}</p>
          <div class="dma-bon">${lk(tit.b)}</div>
          <div class="dma-tags">${tags}</div>
        </div>`;
      cont.appendChild(d);
    });
  });
  cont.querySelectorAll('.gloss-link').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); e.preventDefault(); if(typeof showGloss==='function') showGloss(+b.dataset.g); }; });
  const cl=document.getElementById('dmaCount'); if(cl){ cl.innerHTML=countLine(shown,total,'dma_n'); const b=cl.querySelector('[data-all]'); if(b) b.onclick=()=>clearSearch('dmaSearch',renderDMA); }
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
    const og=document.createElement('optgroup'); og.label=spName(grp.g);
    grp.items.forEach(it=>{
      const o=document.createElement('option'); o.value=it.sci+'|'+it.n;
      o.textContent= it.sci&&it.sci!=='—'&&it.sci!=='varias' ? `${spName(it.n)} · ${it.sci}` : spName(it.n);
      og.appendChild(o);
    });
    sel.appendChild(og);
  });
  sel.value=was;
  sel.onchange=()=>{
    ARC=[0,0,0,0]; const sp=currentSpecies();
    if(lastResult&&(sp.na||sp.none||(lastResult.clave&&lastResult.clave.k!==spKey(sp))||(!lastResult.clave&&!isOld(lastResult)))){ lastResult=null; renderResult(); toast(t('sp_changed')); }
    schemaOpen=false; delete ANS.contorno; refreshContornoOpts(); onAnswer(); refreshSpeciesContext();
  };
}

/* ============================================================
   NAVEGACIÓN
   ============================================================ */
function go(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  const el=document.getElementById('view-'+view); if(el) el.classList.add('active');
  const HUBVIEWS=['forms','about','guide','gloss','models','nonkey','data','resources'];
  const activeTab = HUBVIEWS.indexOf(view)>=0 ? 'more' : view;
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active', t.dataset.view===activeTab));
  if(typeof hideGloss==='function') hideGloss();
  if(view==='data'){ renderDataStats(); renderSpace(); }
  if(view==='forms') renderForms();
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
  if(!navigator.geolocation){ toast(t('m_nogeo')); return; }
  toast(t('m_geo'));
  navigator.geolocation.getCurrentPosition(pos=>{
    const {latitude,longitude}=pos.coords;
    lastGeo={lat:latitude, lon:longitude};
    const f=document.getElementById('f-local');
    const coords=`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
    const base=f.value.replace(/\s*\(?-?\d{1,3}\.\d{5}, -?\d{1,3}\.\d{5}\)?/g,'').trim();   // una segunda lectura sustituye a la primera
    f.value = base ? base+' ('+coords+')' : coords; dirty=true;
    toast(t('m_geook'));
  }, ()=> toast(t('m_geoko')), {enableHighAccuracy:true, timeout:8000});
};

document.getElementById('f-foto').onchange=e=>{
  const files=Array.from(e.target.files||[]); if(!files.length) return;
  files.forEach(file=>{
    if(fotoList.length>=FOTO_MAX) return;
    const reader=new FileReader();
    reader.onload=ev=>{
      const img=new Image();
      img.onload=()=>{
        if(fotoList.length>=FOTO_MAX){ toast(t('m_max')); return; }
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
  if(!window.jspdf){ toast(t('m_nopdf')); return; }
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
    doc.text(spName(r.especie)+(r.etiqueta?' · '+r.etiqueta:''), M, 20);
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
    doc.text(t('p_unoff'), M, 292);
  });
  doc.save('ARCHI_informes_'+hoy()+'.pdf');
  toast(t('t_word').replace('Word','PDF'));
}
function generateInventoryPDF(){
  if(!window.jspdf){ toast(t('m_nopdf')); return; }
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
  if(fa){ doc.setFont('helvetica','italic'); doc.setFontSize(8.5); doc.setTextColor(120,133,110); doc.text(t('p_filt')+': '+fa, M, y); y+=7; }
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
  doc.text(t('p_unoff'), M, 290);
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
    <div class="cmp-head" style="background:${col}"><b>${esc(etq)}</b><span>${esc(spName(recs[0].especie))}</span></div>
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
        <b>${esc(spName(r.especie))}</b>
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
    html+=`<div class="hist-group"><div class="hg-h"><b>${title}</b><span>${esc(spName(recs[0].especie))} · ${recs.length}</span></div>`;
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
  if(!window.jspdf){ toast(t('m_nopdf')); return; }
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
  doc.text(t('p_meth')+' · '+(r.clave?PT.route_k:PT.route_s), M, 21);
  doc.setFontSize(8); doc.text('Sylvestris Environmental Solutions', M, 26.5);
  y=38;

  // bloque resultado
  doc.setFillColor(cr,cg,cb); doc.roundedRect(M,y,W-2*M,30,3,3,'F');
  doc.setTextColor(255,255,255);
  doc.setFont('courier','bold'); doc.setFontSize(30); doc.text(r.code, M+8, y+20);
  doc.setFont('times','bold'); doc.setFontSize(17); doc.text(_st.name, M+42, y+15);
  doc.setFont('helvetica','normal'); doc.setFontSize(10);
  doc.text((r.stageName!=='—'?(t('r_stage')+': '+_stg+'  ·  '):'')+spName(sp.n), M+42, y+22);
  if(sp.sci&&sp.sci!=='—'){ doc.setFont('times','italic'); doc.setFontSize(9.5); doc.text(sp.sci, M+42, y+27.5); }
  y+=38;

  // vía de diagnóstico (clave) y aviso de especie no contemplada
  doc.setFont('helvetica','italic'); doc.setFontSize(8.5); doc.setTextColor(90,103,80);
  doc.splitTextToSize(PT.via+viaText(r.clave,sp.n), W-2*M).forEach(l=>{ doc.text(l,M,y); y+=4.4; }); y+=2;
  if(isOld(r)){ doc.setTextColor(150,50,40); doc.splitTextToSize(t('old_note'),W-2*M).forEach(l=>{ doc.text(l,M,y); y+=4.4; }); y+=3; }
  if(sp.nk){
    doc.setFillColor(251,243,227); doc.setDrawColor(226,201,138); doc.setLineWidth(.3);
    const wtxt=r.clave?t('arch_caution'):t('p_nokey');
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
  doc.text(t('p_refs'), M, y); y+=8;
  doc.setFont('helvetica','normal'); doc.setFontSize(8.5); doc.setTextColor(50,60,48);
  REFS.forEach(ref=>{
    const lines=doc.splitTextToSize(ref, W-2*M-3);
    lines.forEach((l,i)=>{ checkY(20); doc.text(l, M+(i?3:0), y); y+=4.6; });
    y+=2;
  });
  y+=4;
  doc.setDrawColor(203,211,191); doc.line(M,y,W-M,y); y+=6;
  doc.setFont('helvetica','italic'); doc.setFontSize(8); doc.setTextColor(110,120,100);
  const disc=t('p_disc');
  doc.splitTextToSize(disc, W-2*M).forEach(l=>{ doc.text(l,M,y); y+=4; });

  // pie de página en todas
  const pages=doc.getNumberOfPages();
  for(let i=1;i<=pages;i++){
    doc.setPage(i);
    doc.setFont('helvetica','normal'); doc.setFontSize(7.5); doc.setTextColor(150,158,140);
    doc.text(t('p_rep')+' · Sylvestris Environmental Solutions', M, 290);
    doc.text(`${i} / ${pages}`, W-M, 290, {align:'right'});
    doc.setFontSize(6.3); doc.setTextColor(170,176,160);
    doc.text(t('p_unoff'), M, 293.5);
  }

  const fname=reportName(R,'pdf');
  doc.save(fname);
  toast(t('m_pdf'));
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
    result_empty2:"Completa la evaluación y calcula el diagnóstico.",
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
    tab_eval:"Assess", tab_result:"Result", tab_dma:"DMA", tab_about:"Method",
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
    tab_eval:"Évaluer", tab_result:"Résultat", tab_dma:"DMA", tab_about:"Méthode",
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
    tab_eval:"Bewerten", tab_result:"Ergebnis", tab_dma:"DMA", tab_about:"Methode",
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
      evol:"A wait-and-see state: it may move toward resilience or toward decline. Give it a few years and assess again.",
      rec:["Repeat ARCHI to establish the trajectory (the CNPF-IML guides propose a 3 to 5-year follow-up).","Investigate causes with complementary diagnostics.","Avoid interventions that increase stress."]},
    resiliente:{name:"Resilient", def:"The architecture shows a dynamic of return to normality after contingencies, through hierarchical reiterations (substitute shoots).",
      evol:"Favourable restoration trajectory. A single orthotropic substitute shoot can suffice to restore the tree's integrity.",
      rec:["Favour and protect orthotropic (restoring) substitute shoots.","Avoid pruning that removes useful reiterations.","Support natural restoration."]},
    descenso:{name:"Crown retrenchment", def:"Building of a second crown from substitute shoots below the original crown.",
      evol:"A form of resilience: the tree resumes normal development at a lower height. Often accompanies the shift from forest to open conditions.",
      rec:["Support the crown descent, preserving the second crown.","Consider adapting the surroundings and mechanical loads.","Gradual reduction where safety targets exist."]},
    repli:{name:"Fallback", def:"Compartmented architecture: the upper part declines while the lower part keeps developing normally, without producing substitute shoots.",
      evol:"Slow, compartmented evolution. The viable lower part may persist for a long time.",
      rec:["Monitor the declining upper part (risk of limb failure).","Assess management of snags and deadwood.","Complementary diagnosis of the active zones."]},
    irreversible:{name:"Irreversible decline", def:"Degraded architecture past a point of no return: generalised impoverished branching and substitute shoots absent or mostly ageotropic.",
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
      evol:"Situation d'attente : peut évoluer vers la résilience ou le dépérissement. Laisser passer quelques années puis réévaluer.",
      rec:["Refaire ARCHI pour connaître la trajectoire (les guides CNPF-IML proposent un suivi de 3 à 5 ans).","Rechercher les causes par des diagnostics complémentaires.","Éviter les interventions qui augmentent le stress."]},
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
      evol:"Abwartende Situation: kann sich zur Resilienz oder zum Verfall entwickeln. Einige Jahre abwarten und neu bewerten.",
      rec:["ARCHI wiederholen, um den Verlauf zu klären (die CNPF-IML-Leitfäden schlagen eine Beobachtung über 3 bis 5 Jahre vor).","Ursachen mit ergänzenden Diagnosen untersuchen.","Maßnahmen vermeiden, die den Stress erhöhen."]},
    resiliente:{name:"Resilient", def:"Die Architektur zeigt eine Rückkehr zur Normalität nach Störungen, über hierarchisierte Reiterationen (Ersatztriebe).",
      evol:"Günstiger Erholungsverlauf. Ein einziger orthotroper Ersatztrieb kann genügen, die Integrität des Baumes wiederherzustellen.",
      rec:["Orthotrope (erneuernde) Ersatztriebe fördern und schützen.","Schnitt vermeiden, der nützliche Reiterationen entfernt.","Die natürliche Erholung begleiten."]},
    descenso:{name:"Kronenabsenkung", def:"Aufbau einer zweiten Krone aus Ersatztrieben unterhalb der ursprünglichen Krone.",
      evol:"Eine Form der Resilienz: Der Baum entwickelt sich in geringerer Höhe normal weiter. Begleitet oft den Übergang vom Wald ins Offene.",
      rec:["Die Kronenabsenkung begleiten und die zweite Krone erhalten.","Anpassung des Umfelds und der mechanischen Lasten prüfen.","Schrittweise Reduktion bei Sicherheitszielen."]},
    repli:{name:"Rückzug", def:"Kompartimentierte Architektur: Der obere Teil verfällt, der untere entwickelt sich normal weiter, ohne Ersatztriebe zu bilden.",
      evol:"Langsame, kompartimentierte Entwicklung. Der vitale untere Teil kann lange bestehen.",
      rec:["Den verfallenden oberen Teil überwachen (Astbruchrisiko).","Umgang mit Stummeln und Totholz bewerten.","Ergänzende Diagnose der aktiven Zonen."]},
    irreversible:{name:"Irreversibler Verfall", def:"Degradierte Architektur jenseits des Punktes ohne Wiederkehr: allgemein verarmte Verzweigung, Ersatztriebe fehlend oder überwiegend ageotrop.",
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
  en:{Joven:"Young",Adulto:"Adult",Maduro:"Mature",Senescente:"Senescent","Adulto/Maduro":"Adult/Mature","Forma arquitecturada":"Architectural form","Forma desmochada":"Topped form","Forma delaissée":"Neglected form"},
  fr:{Joven:"Jeune",Adulto:"Adulte",Maduro:"Mature",Senescente:"Sénescent","Adulto/Maduro":"Adulte/Mature","Forma arquitecturada":"Forme architecturée","Forma desmochada":"Forme étêtée","Forma delaissée":"Forme délaissée"},
  de:{Joven:"Jung",Adulto:"Adult",Maduro:"Reif",Senescente:"Seneszent","Adulto/Maduro":"Adult/Reif","Forma arquitecturada":"Architekturform","Forma desmochada":"Gekappte Form","Forma delaissée":"Vernachlässigte Form"},
};
function stageTr(name){ if(!name||name==='—'||LANG==='es') return name; return (STAGE_TR[LANG]&&STAGE_TR[LANG][name])||name; }

/* ---------- HOWTO / PRINCIPLES / LEGAL traducidos ---------- */
const HOWTO_TR = {
  en:[["Dominant or co-dominant only","The key applies only to dominant or co-dominant trees with a well-visible crown. Unusable in rain, fog, snow on the branches or heavy mistletoe."],
      ["Distance ≈ tree height","Stand at roughly the tree's height and walk around it to pick the best angle. In dense stands, add partial views; on slopes, stand upslope."],
      ["Season","Any season; on deciduous trees, winter avoids foliage obstruction. After a recent disturbance (thinning, fire, liana removal…), wait 2–3 years before the first reading."],
      ["Two images","Image no. 1 (trunk, main branches, arches, branching, abnormal mortality) = how it is built. Image no. 2 (substitute shoots, burrs, internal roots) = how it reacts. ARCHI crosses both: stage + state."],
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
      ["Zwei Bilder","Bild Nr. 1 (Stamm, Starkäste, Bogenäste, Verzweigung, abnorme Mortalität) = wie er sich aufbaut. Bild Nr. 2 (Ersatztriebe, Wülste, innere Wurzeln) = wie er reagiert. ARCHI kreuzt beide: Stadium + Zustand."],
      ["Was ARCHI leistet und nicht leistet","Es informiert über Vitalität und Umkehrbarkeit des Verfalls. Es bestimmt keine Ursachen und bewertet keine mechanische Standsicherheit: bei Sicherheitsfragen mit Risikoanalyse, Biomechanik und Ursachendiagnose kombinieren."],
      ["Nützliche Ausrüstung","Fernglas 10×42, Kamera (gleicher Bildausschnitt fürs Monitoring) und Arbeit zu zweit (Sicherheit und Austausch der Einschätzungen)."]],
};
function howtoItems(){ return LANG==='es'?HOWTO:(HOWTO_TR[LANG]||HOWTO); }

const PRINCIPLES_TR = {
  en:[["1","A tree's states follow a cyclic dynamic","ARCHI studies the reversibility of declines: the strategies of return to normality. The irreversible appears when the tree leaves the cycle of resiliences."],
      ["2","Architecture splits into two superimposed images","Image no. 1 (trunk, branches, twigs) explains how it builds and resists; image no. 2 (substitute shoots, burrs, internal roots) how it reacts and shows resilience. Hence the double diagnosis: ontogenic + physiological."],
      ["3","The reasoning follows plant logic","First look for deviations from the normal architecture and, if present, investigate the reaction and restoration processes. It is not about scoring and averaging singularities."],
      ["4","It accounts for botanical specificities","Two grids (one for broadleaves, one for conifers) are not enough. Each species or close group has morphological and resilience specificities that ARCHI treats separately."],
      ["5","Determination keys are provided","Species-specific keys guide observers and harmonise diagnostic results."]],
  fr:[["1","Les états d'un arbre suivent une dynamique cyclique","ARCHI étudie la réversibilité des dépérissements : les stratégies de retour à la normale. L'irréversible apparaît quand l'arbre sort du cycle des résiliences."],
      ["2","L'architecture se décompose en deux images superposées","L'image n° 1 (tronc, branches, ramilles) explique comment il se construit et résiste ; l'image n° 2 (suppléants, bourrelets, racines internes) comment il réagit et montre sa résilience. D'où le double diagnostic : ontogénique + physiologique."],
      ["3","Le raisonnement suit la logique végétale","On cherche d'abord les écarts à l'architecture normale puis, s'il y en a, on étudie les processus de réaction et de restauration. Il ne s'agit pas de noter et de moyenner des singularités."],
      ["4","Il tient compte des spécificités botaniques","Deux grilles (une feuillus, une conifères) ne suffisent pas. Chaque espèce ou groupe proche présente des spécificités morphologiques et de résilience qu'ARCHI traite séparément."],
      ["5","Des clés de détermination sont proposées","Les clés spécifiques guident les observateurs et homogénéisent les résultats des diagnostics."]],
  de:[["1","Die Zustände eines Baumes folgen einer zyklischen Dynamik","ARCHI untersucht die Umkehrbarkeit von Verfällen: die Strategien der Rückkehr zur Normalität. Das Irreversible tritt auf, wenn der Baum den Zyklus der Resilienzen verlässt."],
      ["2","Die Architektur zerfällt in zwei überlagerte Bilder","Bild Nr. 1 (Stamm, Äste, Zweige) erklärt, wie er sich aufbaut und widersteht; Bild Nr. 2 (Ersatztriebe, Wülste, innere Wurzeln), wie er reagiert und Resilienz zeigt. Daher die doppelte Diagnose: ontogenetisch + physiologisch."],
      ["3","Die Argumentation folgt der pflanzlichen Logik","Zuerst werden Abweichungen von der normalen Architektur gesucht und, falls vorhanden, die Reaktions- und Erneuerungsprozesse untersucht. Es geht nicht um das Bewerten und Mitteln von Einzelheiten."],
      ["4","Sie berücksichtigt botanische Besonderheiten","Zwei Raster (eins für Laub-, eins für Nadelbäume) genügen nicht. Jede Art oder nahe Gruppe hat morphologische und Resilienz-Besonderheiten, die ARCHI getrennt behandelt."],
      ["5","Es werden Bestimmungsschlüssel angeboten","Artspezifische Schlüssel leiten die Beobachter und vereinheitlichen die Diagnoseergebnisse."]],
};
function principleItems(){ return LANG==='es'?PRINCIPLES:(PRINCIPLES_TR[LANG]||PRINCIPLES); }

const LEGAL_TR = {
  es:["Aplicación <b>no oficial</b>. No está desarrollada, avalada ni respaldada por Christophe Drénou ni por el CNPF-IDF. Es una herramienta de apoyo que <b>trabaja con la metodología ARCHI</b> para uso profesional de campo. Todos los derechos del método ARCHI, de sus claves y de sus ilustraciones originales quedan <b>reservados a su autor</b> (© Christophe Drénou / CNPF-IDF). Los emblemas y textos de esta app son originales y no reproducen material del autor. Los esquemas de los modelos arquitecturales son dibujos propios, basados en los modelos de Francis Hallé y Roelof Oldeman y en los trabajos de Christophe Drénou.",
    "Referencia: Drénou C., 2023 — <i>Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI</i>. CNPF-IDF, 64 p. (cnpf.fr/archi)."],
  en:["<b>Unofficial</b> app. Not developed, endorsed or supported by Christophe Drénou or the CNPF-IDF. It is a support tool that <b>works with the ARCHI methodology</b> for professional field use. All rights to the ARCHI method, its keys and its original illustrations remain <b>reserved to their author</b> (© Christophe Drénou / CNPF-IDF). This app's emblems and texts are original and do not reproduce the author's material. The diagrams of the architectural models are our own drawings, based on the models of Francis Hallé and Roelof Oldeman and on the work of Christophe Drénou.",
    "Reference: Drénou C., 2023 — <i>Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI</i>. CNPF-IDF, 64 p. (cnpf.fr/archi)."],
  fr:["Application <b>non officielle</b>. Non développée, ni avalisée, ni soutenue par Christophe Drénou ou le CNPF-IDF. C'est un outil d'appui qui <b>travaille avec la méthode ARCHI</b> pour un usage professionnel de terrain. Tous les droits de la méthode ARCHI, de ses clés et de ses illustrations originales restent <b>réservés à leur auteur</b> (© Christophe Drénou / CNPF-IDF). Les emblèmes et textes de cette app sont originaux et ne reproduisent pas le matériel de l'auteur. Les schémas des modèles architecturaux sont des dessins propres, fondés sur les modèles de Francis Hallé et Roelof Oldeman et sur les travaux de Christophe Drénou.",
    "Référence : Drénou C., 2023 — <i>Évaluer la vitalité des arbres. Guide d'utilisation de la méthode ARCHI</i>. CNPF-IDF, 64 p. (cnpf.fr/archi)."],
  de:["<b>Inoffizielle</b> App. Weder von Christophe Drénou noch vom CNPF-IDF entwickelt, unterstützt oder befürwortet. Ein Hilfswerkzeug, das <b>mit der ARCHI-Methode arbeitet</b>, für den professionellen Feldeinsatz. Alle Rechte an der ARCHI-Methode, ihren Schlüsseln und ihren Originalillustrationen bleiben <b>ihrem Autor vorbehalten</b> (© Christophe Drénou / CNPF-IDF). Embleme und Texte dieser App sind original und geben kein Material des Autors wieder. Die Schemata der Architekturmodelle sind eigene Zeichnungen nach den Modellen von Francis Hallé und Roelof Oldeman und den Arbeiten von Christophe Drénou.",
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
  let c=String(code).replace(/\d*(-\d)?$/,'');            // AS1 → AS · Ri2-1 → Ri · S-1 → S
  if(c==='M'||c==='Mn'||c==='Mp') return 'muerto';
  if(c==='C') return 'colonia';
  if(/Sn$/.test(c)) return 'senescente';
  c=c.replace(/^(Fa|Fe|Fd|A|J|M)(?=.)/,'');
  return {Sa:'sano',Rp:'repli',S:'estresado',R:'resiliente',Ri:'resiliente',D:'descenso',I:'irreversible'}[c]||null;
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
      if(navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:t('sh_title')}); markBackup(); return; }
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
    const desc=spName(r.especie||'')+' · '+(r.code||'')+' · '+((s&&s.name)||'')+(r.stage&&r.stage!=='—'?' · '+stageTr(r.stage):'')+(r.fecha?' · '+r.fecha:'');
    pts.push(`<Placemark><name>${e2(r.etiqueta||spName(r.especie||'')||'ARCHI')}</name><description>${e2(desc)}</description><Point><coordinates>${g.lon},${g.lat},0</coordinates></Point></Placemark>`);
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
      properties:{etiqueta:r.etiqueta||'', especie:spName(r.especie||''), codigo:r.code||'',
        cientifico:r.sci, estado:(s&&s.name)||recState(r)||'', estadio:r.stage&&r.stage!=='—'?stageTr(r.stage):'', fecha:r.fecha||'', perimetro_cm:r.perim, altura_m:r.altura, evaluador:r.evaluador, observaciones:r.obs, por_revisar:isOld(r)}});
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
  lines.push(t('c_inv')+';'+hoy());
  const fa=(typeof histFilterActive==='function')?histFilterActive():'';
  if(fa) lines.push(t('p_filt')+';'+csvCell(fa));
  lines.push('Total;'+st.total);
  lines.push('');
  lines.push(t('c_state')+';N');
  Object.keys(st.byState).forEach(k=>lines.push(csvCell(nm(k))+';'+st.byState[k]));
  lines.push('');
  lines.push(t('c_stage')+';N');
  Object.keys(st.byStage).forEach(k=>lines.push(csvCell(stageTr(k))+';'+st.byStage[k]));
  const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
  download(blob,'','ARCHI_inventario_'+hoy()+'.csv');
  toast(t('t_exported'));
}
function exportHistoryCSV(){
  const rows=getStore();
  const head=['fecha','etiqueta','especie','nombre_cientifico','codigo','estado','estadio','localizacion','latitud','longitud','perimetro_cm','altura_m','evaluador','via','observaciones','respuestas','fotos','por_revisar'];
  const lines=[(LANG==='es'?head:t('csv_head').split('|')).join(';')];
  rows.forEach(r=>{ const g=r.geo||geoFromText(r.local)||{}, sp=spByName(r.especie);
    const resp=(r.clave?pathRows(r.clave):collectObserved(r.ans,sp)).map(x=>x[0]+' '+x[1]).join(' | ');
    lines.push([r.fecha,r.etiqueta,spName(r.especie),r.sci,r.code,stTr(r.stateKey).name,stageTr(r.stage),r.local,g.lat,g.lon,r.perim,r.altura,r.evaluador,isOld(r)&&!r.clave?'':viaText(r.clave,r.especie),r.obs,resp,r.fotos.length,t(isOld(r)?'c_yes':'c_no')].map(csvCell).join(';')); });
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
${sp.nk?`<p style="background:#fbf3e3;border:1px solid #e2c98a;padding:8px"><b>⚠ </b>${nkMsg(r.clave)}</p>`:''}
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
  fourches_help:"Cuenta las horquillas <b>endógenas</b> sucesivas a lo largo de varias ramas maestras (no las accidentales).",
  q_vert:"Ramas de la cima: ¿verticales y rectilíneas?",
  vert_help:"Verticales y rectas → dinámica de crecimiento en altura (adulto). Arqueadas → maduro o senescente.",
  q_arcures:"Arcadas (sistemas de ejes arqueados hacia abajo)",
  stage_prompt:"Completa los campos para inferir el estadio.",
  stage_inferred:"Estadio inferido:", stage_adjust:"Puede ajustar las observaciones si no coincide con su lectura de campo.",
  filtro_inicial:"Filtro inicial",
  sec_img2:"Imagen nº 2 · Estado", sec_img2_sub:"Cómo reacciona el árbol (diagnóstico fisiológico): desviaciones, ramificación y reiteraciones (suplentes).",
  q_desv:"Desviación / mortalidad anormal de la arquitectura",
  desv_help:"En la <b>mitad superior de la copa de origen, sin competencia</b>. Excluya la mortalidad por sombreado o por vejez natural.",
  q_ramif:"Ramificación de las ramas de la cima",
  method_title:"El método ARCHI", dma_title:"Dendromarcadores (DMA)",
  dma_sub:"Las firmas arquitectónicas de la guía ARCHI. Toca cada una para ver descripción y valor diagnóstico.",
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
  q_arcures:"Arches (systems of downward-arching axes)",
  stage_prompt:"Complete the fields to infer the stage.",
  stage_inferred:"Inferred stage:", stage_adjust:"You can adjust the observations if it doesn't match your field reading.",
  filtro_inicial:"Initial filter",
  sec_img2:"Image no. 2 · State", sec_img2_sub:"How the tree reacts (physiological diagnosis): deviations, branching and reiterations (substitute shoots).",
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
  vert_help:"Verticales et droites → dynamique de croissance en hauteur (adulte). Arquées → mature ou sénescent.",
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
  q_arcures:"Bogenäste (nach unten gebogene Achsensysteme)",
  stage_prompt:"Felder ausfüllen, um das Stadium abzuleiten.",
  stage_inferred:"Abgeleitetes Stadium:", stage_adjust:"Sie können die Beobachtungen anpassen, wenn es nicht Ihrer Feldansprache entspricht.",
  filtro_inicial:"Erstfilter",
  sec_img2:"Bild Nr. 2 · Zustand", sec_img2_sub:"Wie der Baum reagiert (physiologische Diagnose): Abweichungen, Verzweigung und Reiterationen (Ersatztriebe).",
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
    forma:["Natural / free","Semi-free",["Architectural","pollard heads, topiary"],["Topped","top cut off"]],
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
    forma:["Naturelle / libre","Semi-libre",["Architecturée","tête de chat, topiaire"],["Étêtée","cime coupée"]],
    vivo:["Oui","Non"], racines:["Oui → Colonie","Non"],
    contorno_feuillu:[["Pyramidal","jeune"],["Arrondi","adulte"],["Chou-fleur","mature"],["Disloqué","sénescent"]],
    contorno_conifere:[["Pyramidal","jeune"],["Dôme","adulte"],["Plateau en brosse","mature"],["Plateau aplani","sénescent"]],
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
    forma:["Natürlich / frei","Halbfrei",["Architekturform","Schnittkopf, Formschnitt"],["Gekappt","Spitze abgeschnitten"]],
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
/* ============================================================
   ESQUEMAS DE LOS MODELOS ARQUITECTURALES — dibujos propios
   Generados por código a partir de los criterios que definen cada modelo
   (ritmo de crecimiento, ramificación, orientación de los ejes y posición
   de la flor). No calcan ni reproducen ilustraciones de otros autores.
   Defs.: Hallé y Oldeman 1970; Hallé, Oldeman y Tomlinson 1978;
   Barthélémy, Edelin y Hallé 1989; Vester 2002; Barthélémy y Caraglio 2007;
   Chomicki, Coiro y Renner 2017.
   ============================================================ */
const MSVG=(()=>{
  const f=n=>Math.round(n*10)/10;
  /* o: eje ortótropo · p: eje plagiótropo */
  const L=(k,w,...p)=>`<path class="m-${k}" stroke-width="${w}" d="M${f(p[0])} ${f(p[1])}L${f(p[2])} ${f(p[3])}"/>`;
  const Q=(k,w,...p)=>`<path class="m-${k}" stroke-width="${w}" d="M${f(p[0])} ${f(p[1])}Q${f(p[2])} ${f(p[3])} ${f(p[4])} ${f(p[5])}"/>`;
  const C=(k,w,...p)=>`<path class="m-${k}" stroke-width="${w}" d="M${f(p[0])} ${f(p[1])}C${f(p[2])} ${f(p[3])} ${f(p[4])} ${f(p[5])} ${f(p[6])} ${f(p[7])}"/>`;
  const F=(x,y,r=3.4)=>`<circle class="m-f" cx="${f(x)}" cy="${f(y)}" r="${r}"/>`;               // flor
  const A=(x,y,a,k='o')=>{ const r=a*Math.PI/180, t=(d,g)=>f(x+d*Math.cos(r+g))+' '+f(y+d*Math.sin(r+g)); return `<path class="m-a m-a${k}" d="M${t(6,0)}L${t(4,2.35)}L${t(4,-2.35)}z"/>`; }; // punta que sigue creciendo
  const N=(x,y)=>`<circle class="m-n" cx="${f(x)}" cy="${f(y)}" r="2.6"/>`;                      // relevo
  const ground='<path class="m-g" d="M52 206H188"/>';
  const wrap=(b,al)=>`<svg class="msvg" viewBox="0 0 240 214" role="img" aria-label="${al}">${ground}${b}</svg>`;
  const both=fn=>fn(1)+fn(-1);
  /* penacho de hojas (palmeras, cicas) */
  const crown=(x,y,k)=>[[52,16,-20],[46,-14,-30],[26,-34,-26]].map(([dx,dy,c])=>both(d=>Q('h',1.4+k*.8,x,y,x+d*dx*.55*k,y+c*k,x+d*dx*k,y+dy*k))).join('');
  /* tronco por relevos: cada tramo acaba en un piso y el siguiente nace por debajo */
  const relays=tier=>{ let s='', x=120, y=206, d=1; [58,52,46].forEach((l,i)=>{ const Y=y-l, w=6-i*1.1; s+=(i?C('o',w,x,y,x+d*9,y-4,x+d*9,y-14,x+d*9,Y):L('o',w,x,y,x,Y)); const X=i?x+d*9:x; s+=tier(X,Y,i); if(i<2) s+=N(X,Y+13); x=X; y=Y+13; d=-d; }); return s+C('o',2.4,x,y,x+d*8,y-3,x+d*8,y-12,x+d*8,y-34)+N(x,y)+A(x+d*8,y-38,-90); };
  const M={
    corner(){ // un solo eje, flores laterales
      let s=L('o',6,120,206,120,62)+A(120,58,-90);
      for(let i=0;i<9;i++) s+=`<path class="m-s" d="M116 ${196-i*13}h8"/>`;
      for(const [dx,dy,c] of [[52,16,-20],[46,-14,-30],[26,-34,-26]]) s+=both(d=>Q('h',2.2,120,62,120+d*dx*.55,62+c,120+d*dx,62+dy));
      return s+both(d=>L('o',1.4,120,84,120+d*13,79)+F(120+d*16,78)+L('o',1.4,120,98,120+d*13,93)+F(120+d*16,92));
    },
    leeuwenberg(){ // módulos iguales que terminan en flor; relevos equivalentes
      let s=''; const go=(x,y,a,l,n)=>{ const r=a*Math.PI/180, X=x+l*Math.cos(r), Y=y+l*Math.sin(r); s+=L('o',1.6+n*1.25,x,y,X,Y);
        if(n===0){ s+=F(X,Y-2); return; } const sp=[0,17,25,36][n]; go(X,Y,a-sp,l*.76,n-1); go(X,Y,a+sp,l*.76,n-1); if(n>1) go(X,Y,a,l*.62,n-1); s+=F(X,Y,2.4); };
      go(120,206,-90,62,3); return s;
    },
    koriba(){ // relevos: uno se impone y rehace el tronco
      let s='', x=120, y=206, d=1; const h=[52,42,35,29];
      h.forEach((l,i)=>{ const X=x+(i?d*7:0), Y=y-l, w=6-i*1.1; s+=(i?C('o',w,x,y,x+d*13,y-4,X,y-12,X,Y):L('o',w,x,y,X,Y));
        const n=[46,37,28,18][i]; s+=both(e=>{ const ex=X+e*n*(e===d?1:.86), ey=Y-15+i*2; return (i<3||true)?C('o',w*.5,X,Y,X+e*n*.35,Y+4,ex,Y+4,ex,ey)+F(ex,ey-3):''; });
        s+=N(X,Y); x=X; y=Y; d=-d; });
      return s+L('o',2,x,y,x,y-13)+F(x,y-17);
    },
    scarrone(){ // tronco continuo por pisos; ramas ortótropas que se ahorquillan en cada flor
      let s=L('o',6,120,206,120,40)+A(120,36,-90);
      [[150,66,34],[108,50,29],[70,32,22]].forEach(([y,w,h],i)=>{ s+=both(d=>{
        const x1=120+d*w*.62, y1=y-h*.5; let b=C('o',3.4-i*.4,120,y,120+d*w*.3,y+1,x1,y,x1,y1)+N(x1,y1);
        for(const [u,v] of [[-.24,.62],[.4,.5]]) b+=Q('o',2.2,x1,y1,x1+d*w*u,y1-h*.12,x1+d*w*u,y1-h*v)+F(x1+d*w*u,y1-h*v-3,3);
        return b; }); });
      return s;
    },
    rauh(){ // todo rítmico: ramas en pisos, iguales al tronco; flor lateral
      let s=L('o',6,120,206,120,34)+A(120,30,-90);
      [[162,74,62],[124,57,52],[88,40,38],[60,22,22]].forEach(([y,w,h],i)=>{ s+=both(d=>{
        const X=120+d*w,Y=y-h; let b=C('o',3.6-i*.6,120,y,120+d*w*.62,y+3,X,y-h*.34,X,Y)+A(X,Y-3,-90);
        if(i<3) b+=both(e=>{ const by=y-h*.56, bx=X-d*.8; return Q('o',1.7,bx,by,bx+e*8,by,bx+e*8.5,by-12+i*2)+A(bx+e*8.5,by-14+i*2,-90).replace('m-a m-ao','m-a m-ao sm'); })+F(X+4.5,Y+7,2.3)+F(X-4.5,Y+11,2.3);
        return b; }); });
      return s;
    },
    attims(){ // como Rauh, sin pisos
      let s=L('o',6,120,206,120,34)+A(120,30,-90);
      for(let i=0;i<9;i++){ const y=170-i*14.5, d=i%2?1:-1, w=66-i*5.6, h=50-i*3.4, X=120+d*w, Y=y-h; s+=C('o',3.4-i*.2,120,y,120+d*w*.6,y+2,X,y-h*.36,X,Y)+A(X,Y-3,-90); if(i<7) s+=F(X-d*5,Y+13,2.6); }
      return s;
    },
    massart(){ // tronco rítmico; pisos de ramas planas
      let s=L('o',6,120,206,120,32)+A(120,28,-90);
      [[172,76],[144,64],[116,51],[90,37],[66,22]].forEach(([y,w],i)=>{ s+=both(d=>{ const X=120+d*w; let b=Q('p',3.4-i*.35,120,y,120+d*w*.5,y+3,X,y-3)+A(X+d*2,y-3.4,d>0?0:180,'p');
        for(let j=1;j<4-(i>2);j++){ const u=j/(4-(i>2)), x=120+d*w*u, yy=y+1; b+=L('p',1.4,x,yy,x+d*9,yy-5)+L('p',1.4,x,yy,x+d*9,yy+5); } return b; }); });
      return s;
    },
    roux(){ // como Massart, sin pisos
      let s=L('o',6,120,206,120,32)+A(120,28,-90);
      for(let i=0;i<13;i++){ const y=178-i*10.4, d=i%2?1:-1, w=74-i*4.6, X=120+d*w; s+=Q('p',3-i*.12,120,y,120+d*w*.5,y+3,X,y-3)+A(X+d*2,y-3.4,d>0?0:180,'p'); if(i<10) s+=F(120+d*w*.4,y-2.6,2.3)+F(120+d*w*.68,y-3.6,2.3); }
      return s;
    },
    fagerlind(){ // pisos de ramas por módulos: cada módulo se endereza y termina en flor
      let s=L('o',6,120,206,120,34)+A(120,30,-90);
      [[160,30,3],[116,26,3],[74,22,2]].forEach(([y,m,n],i)=>{ s+=both(d=>{ let b='',x=120; for(let j=0;j<n;j++){ const X=x+d*m, w=3.6-j*.7-i*.3, e=15-j*2; b+=C('p',w,x,y,x+d*m*.7,y+2,X,y,X,y-e)+F(X,y-e-3,3.1); if(j<n-1) b+=N(X-d*3,y-3); x=X-d*3; } return b; }); });
      return s;
    },
    champagnat(){ // cada eje sube, se dobla por su peso y lo releva otro desde lo alto de la curva
      const s=[]; let x=112, y=206; const ax=[[1,74,64,46],[-1,60,58,42],[1,46,50,36],[-1,33,42,28]];
      ax.forEach(([d,h,w,fall],i)=>{ const X=x+d*w, top=y-h; s.push(C('o',6-i*1.2,x,y,x-d*2,top-6,x+d*w*.62,top-12,X,top+fall));
        [.55,.75].forEach(u=>{ const v=1-u, px=v**3*x+3*v*v*u*(x-d*2)+3*v*u*u*(x+d*w*.62)+u**3*X, py=v**3*y+3*v*v*u*(top-6)+3*v*u*u*(top-12)+u**3*(top+fall); s.push(L('o',1.4,px,py,px+d*5,py+10)); });
        s.push(F(X,top+fall+3,3)); const u=.36,v=1-u; const nx=v**3*x+3*v*v*u*(x-d*2)+3*v*u*u*(x+d*w*.62)+u**3*X, ny=v**3*y+3*v*v*u*(top-6)+3*v*u*u*(top-12)+u**3*(top+fall); if(i<3) s.push(N(nx,ny)); x=nx; y=ny; });
      return s.join('');
    },
    troll(){ // todos los ejes planos; la base se endereza después y el tronco es un apilamiento
      const s=[]; let x=118, y=206; [[1,56,80],[-1,48,74],[1,40,62],[-1,32,48],[1,24,34]].forEach(([d,h,w],i)=>{ const X=x+d*w, Y=y-h; s.push(C('o',6-i,x,y,x,y-h*.5,x+d*1,y-h*.72,x+d*6,y-h*.84)); const bx=x+d*6, by=y-h*.84;
        s.push(Q('p',3.6-i*.45,bx,by,x+d*w*.36,Y-4,X,Y+5)+A(X+d*2,Y+6,d>0?12:168,'p'));
        for(let j=1;j<4;j++){ const u=.22+j*.2, v=1-u, px=v*v*bx+2*v*u*(x+d*w*.36)+u*u*X, py=v*v*by+2*v*u*(Y-4)+u*u*(Y+5); s.push(L('p',1.3,px,py,px+d*8,py-5)+L('p',1.3,px,py,px+d*8,py+6)); }
        s.push(N(bx,by)); x=bx; y=by; });
      return s.join('');
    },
    /* ---- los 12 que completan los 23 ---- */
    holttum(){ // un solo eje que acaba en una gran inflorescencia
      let s=L('o',6,120,206,120,84); for(let i=0;i<8;i++) s+=`<path class="m-s" d="M116 ${196-i*13}h8"/>`;
      s+=crown(120,84,1)+L('o',3,120,84,120,30)+F(120,25,4);
      for(const [y,w] of [[66,24],[54,18],[43,12]]) s+=both(d=>L('o',1.6,120,y,120+d*w,y-11)+F(120+d*(w+2),y-13,3.2)+F(120+d*(w*.5),y-8,2.4));
      return s;
    },
    tomlinson(){ // ramifica en la base: varios troncos iguales
      let s=''; for(const [dx,h] of [[-62,66],[62,72],[-32,100],[32,106],[0,142]]){ const x=120+dx, y=206-h; s+=(dx?C('o',4.4,120,205,120+dx*.55,205,x,200,x,y):L('o',5,120,206,120,y))+crown(x,y,.52)+A(x,y-4,-90)+Q('o',1.2,x,y+12,x+7,y+10,x+9,y+17)+F(x+9.5,y+20,2.6); }
      return s+N(120,204);
    },
    chamberlain(){ // cadena de tramos, un solo relevo cada vez
      let s='', x=120, y=206, d=1; [40,36,32,28].forEach((l,i)=>{ const X=x+d*5, Y=y-l, w=6-i*.7; s+=(i?C('o',w,x,y,x+d*6,y-5,X,y-14,X,Y):L('o',w,x,y,X,Y));
        if(i<3) s+=Q('o',1.8,X,Y,X+d*3,Y-9,X+d*13,Y-11)+F(X+d*17,Y-12,3.4); if(i) s+=N(x,y); x=X; y=Y; d=-d; });
      return s+crown(x,y,.9)+L('o',2,x,y,x,y-13)+F(x,y-17);
    },
    schoute(){ // dicotomía: la punta se parte en dos iguales
      let s=''; const go=(x,y,a,l,n)=>{ const r=a*Math.PI/180, X=x+l*Math.cos(r), Y=y+l*Math.sin(r); s+=L('o',2.4+n*1.2,x,y,X,Y);
        if(!n){ s+=both(d=>Q('h',1.5,X,Y,X+d*8,Y-9,X+d*13,Y+1))+A(X+3*Math.cos(r),Y+3*Math.sin(r),a); const fx=x+l*.55*Math.cos(r), fy=y+l*.55*Math.sin(r), g=a>-90?1:-1; s+=L('o',1.1,fx,fy,fx+g*7,fy+3)+F(fx+g*9,fy+4,2.2); return; }
        const sp=[0,17,21,27][n]; go(X,Y,a-sp,l*.8,n-1); go(X,Y,a+sp,l*.8,n-1); };
      go(120,206,-90,54,3); return s;
    },
    mcclure(){ // cañas desde un rizoma, con ramas planas
      let s=Q('o',4,58,209,120,212,184,209);
      for(const [x,h,t] of [[66,92,-1],[93,132,-1],[122,156,1],[151,118,1]]){ const y=206-h; s+=N(x,208)+C('o',3.6,x,208,x,y+h*.4,x,y+16,x+t*13,y); for(let i=1;i<7;i++) s+=`<path class="m-s" d="M${x-3} ${f(206-h*i*.105)}h6"/>`;
        for(let i=0;i<4;i++){ const yy=206-h*(.46+i*.13), e=(i%2?1:-1); s+=Q('p',1.7,x,yy,x+e*8,yy-3,x+e*(16-i*1.5),yy-2)+L('p',1,x+e*9,yy-2,x+e*13,yy-6); } }
      return s+N(180,208)+L('o',5,180,208,180,190)+A(180,186,-90);
    },
    prevost(){ // tronco por relevos; ramas por tramos con flor
      return relays((x,y,i)=>{ const m=[25,22,18][i]; return both(d=>{ let b='', q=x; for(let j=0;j<2+(i<1);j++){ const X=q+d*m, e=13-j*2; b+=C('p',3.2-j*.6-i*.3,q,y,q+d*m*.7,y+1,X,y,X,y-e)+F(X,y-e-3,3); q=X-d*3; } return b; })+L('o',1.8,x,y,x,y-9)+F(x,y-12.5,3); });
    },
    nozeran(){ // el tronco se detiene en cada piso; ramas planas continuas
      return relays((x,y,i)=>{ const w=[70,56,40][i]; return both(d=>{ const X=x+d*w; let b=Q('p',3.2-i*.4,x,y,x+d*w*.5,y+2,X,y-3)+A(X+d*2,y-3.4,d>0?0:180,'p'); for(let j=1;j<4;j++){ const px=x+d*w*j/4; b+=L('p',1.3,px,y,px+d*8,y-6)+L('p',1.3,px,y,px+d*8,y+5); } return b; }); });
    },
    aubreville(){ // pisos; cada tramo endereza la punta y sigue vivo
      let s=L('o',6,120,206,120,34)+A(120,30,-90);
      [[166,29,3],[120,25,3],[76,21,2]].forEach(([y,m,n],i)=>{ s+=both(d=>{ let b='', x=120; for(let j=0;j<n;j++){ const X=x+d*m, w=3.6-j*.7-i*.3, e=13; b+=C('p',w,x,y,x+d*m*.75,y+1,X,y,X,y-e)+Q('h',1.4,X,y-e,X-5,y-e-6,X-9,y-e-1)+Q('h',1.4,X,y-e,X+5,y-e-6,X+9,y-e-1)+A(X,y-e-3,-90)+F(X+d*5,y-6,2.2); if(j<n-1) b+=N(X-d*3,y-2); x=X-d*3; } return b; }); });
      return s;
    },
    petit(){ // como Fagerlind, sin pisos
      let s=L('o',6,120,206,120,34)+A(120,30,-90);
      for(let i=0;i<8;i++){ const y=182-i*17.5, d=i%2?1:-1, m=26-i*1.4, n=i<6?3:2; let x=120; for(let j=0;j<n;j++){ const X=x+d*m, e=12-j*1.5; s+=C('p',3.2-j*.6-i*.1,x,y,x+d*m*.7,y+2,X,y,X,y-e)+F(X,y-e-3,2.8); if(j<n-1) s+=N(X-d*3,y-3); x=X-d*3; } }
      return s;
    },
    cook(){ // como Roux, con ramas que parecen hojas compuestas y caen
      let s=L('o',6,120,206,120,32)+A(120,28,-90); for(let i=0;i<4;i++) s+=`<path class="m-s" d="M116 ${196-i*13}h8"/>`;
      for(let i=0;i<9;i++){ const y=148-i*12.6, d=i%2?1:-1, w=56-i*4, X=120+d*w; s+=Q('p',1.9,120,y,120+d*w*.5,y-7,X,y+3); for(let j=1;j<7;j++){ const u=j/7, v=1-u, px=v*v*120+2*v*u*(120+d*w*.5)+u*u*X, py=v*v*y+2*v*u*(y-7)+u*u*(y+3); s+=L('h',2.2,px,py,px+d*3,py-4.6)+L('h',2.2,px,py,px+d*3,py+4.6); } }
      return s;
    },
    stone(){ // como Scarrone, sin pisos
      let s=L('o',6,120,206,120,34)+A(120,30,-90);
      for(let i=0;i<6;i++){ const y=168-i*21, d=i%2?1:-1, w=60-i*6, h=34-i*2.6, x1=120+d*w*.62, y1=y-h*.55; s+=C('o',3.4-i*.25,120,y,120+d*w*.32,y+1,x1,y,x1,y1)+N(x1,y1); for(const [u,v] of [[-.22,.55],[.4,.45]]) s+=Q('o',2.1,x1,y1,x1+d*w*u,y1-h*.1,x1+d*w*u,y1-h*v)+F(x1+d*w*u,y1-h*v-3,2.8); }
      return s;
    },
    mangenot(){ // cada eje sube y luego se tumba; el relevo sale en la curva
      let s='', x=120, y=206, d=1; [[50,76],[44,66],[38,54],[30,38]].forEach(([h,w],i)=>{ const Y=y-h, X=x+d*w; s+=L('o',6-i*1.1,x,y,x,Y+9)+Q('p',3.8-i*.5,x,Y+9,x,Y,x+d*13,Y-1)+L('p',3.4-i*.5,x+d*13,Y-1,X,Y-3)+A(X+d*2,Y-3.2,d>0?0:180,'p');
        for(let j=1;j<4;j++){ const px=x+d*(13+(w-13)*j/4), py=Y-1-j*.5; s+=L('p',1.3,px,py,px+d*8,py-6)+L('p',1.3,px,py,px+d*8,py+6); } if(i<3) s+=N(x,Y+9); y=Y+9; d=-d; });
      return s;
    },
  };
  return (id,al)=>M[id]?wrap(M[id](),al):'';
})();
const MODEL_LEG={
  o:{es:"Eje vertical (ortótropo)",en:"Upright axis (orthotropic)",fr:"Axe vertical (orthotrope)",de:"Aufrechte Achse (orthotrop)"},
  p:{es:"Eje horizontal (plagiótropo)",en:"Horizontal axis (plagiotropic)",fr:"Axe horizontal (plagiotrope)",de:"Waagerechte Achse (plagiotrop)"},
  f:{es:"Flor",en:"Flower",fr:"Fleur",de:"Blüte"},
  a:{es:"Sigue creciendo",en:"Keeps growing",fr:"Continue de croître",de:"Wächst weiter"},
  n:{es:"Relevo de un eje por otro",en:"One axis relays another",fr:"Un axe relaie l'autre",de:"Eine Achse löst die andere ab"},
};
const MODEL_AUTH={
  es:"<b>Autoría de los esquemas.</b> Son dibujos propios de esta aplicación, basados en los modelos arquitecturales de <b>Francis Hallé y Roelof Oldeman</b> y en los trabajos de <b>Christophe Drénou</b>. Se han dibujado a partir de las definiciones; no reproducen sus ilustraciones.",
  en:"<b>Authorship of the diagrams.</b> They are this app's own drawings, based on the architectural models of <b>Francis Hallé and Roelof Oldeman</b> and on the work of <b>Christophe Drénou</b>. They were drawn from the definitions and do not reproduce their illustrations.",
  fr:"<b>Auteur des schémas.</b> Ce sont des dessins propres à cette application, fondés sur les modèles architecturaux de <b>Francis Hallé et Roelof Oldeman</b> et sur les travaux de <b>Christophe Drénou</b>. Ils sont tracés à partir des définitions et ne reproduisent pas leurs illustrations.",
  de:"<b>Urheberschaft der Schemata.</b> Es sind eigene Zeichnungen dieser App, basierend auf den Architekturmodellen von <b>Francis Hallé und Roelof Oldeman</b> und den Arbeiten von <b>Christophe Drénou</b>. Sie wurden nach den Definitionen gezeichnet und geben deren Abbildungen nicht wieder.",
};
/* g:1 = palmeras, bambúes y tropicales; sin g = habituales en nuestros árboles y jardines */
const MODELS = [
  {id:"rauh", name:"Rauh", leg:"oaf", seen:{es:"El más común en nuestros árboles",en:"The most common in temperate trees",fr:"Le plus courant chez nos arbres",de:"Bei unseren Bäumen am häufigsten"},
   tag:{es:"Pisos de ramas iguales al tronco",en:"Tiers of branches like the trunk",fr:"Étages de branches semblables au tronc",de:"Stockwerke stammgleicher Äste"},
   desc:{es:"El tronco crece a impulsos y en cada parada forma un piso de ramas. Esas ramas suben y se organizan como el propio tronco. Las flores salen a los lados, así que ningún eje se detiene.",en:"The trunk grows in flushes and forms a tier of branches at each pause. Those branches grow upwards and are organised like the trunk itself. Flowers are lateral, so no axis stops.",fr:"Le tronc croît par à-coups et forme un étage de branches à chaque arrêt. Ces branches montent et s'organisent comme le tronc. Les fleurs sont latérales : aucun axe ne s'arrête.",de:"Der Stamm wächst in Schüben und bildet bei jeder Pause ein Aststockwerk. Diese Äste wachsen aufwärts und sind wie der Stamm organisiert. Die Blüten stehen seitlich, keine Achse stoppt."},
   ex:{es:"Robles y encina, pinos, arces, chopos, nogal, serbales",en:"Oaks, pines, maples, poplars, walnut, rowans",fr:"Chênes, pins, érables, peupliers, noyer, sorbiers",de:"Eichen, Kiefern, Ahorne, Pappeln, Walnuss, Ebereschen"}},
  {id:"massart", name:"Massart", leg:"opa",
   tag:{es:"Pisos de ramas horizontales",en:"Tiers of horizontal branches",fr:"Étages de branches horizontales",de:"Stockwerke waagerechter Äste"},
   desc:{es:"Tronco recto que crece a impulsos, con pisos regulares de ramas planas. Tronco y ramas son muy distintos: por eso la silueta es cónica.",en:"Straight trunk growing in flushes, with regular tiers of flat branches. Trunk and branches are very different, hence the conical outline.",fr:"Tronc droit à croissance rythmée, avec des étages réguliers de branches planes. Tronc et branches sont très différents, d'où la silhouette conique.",de:"Gerader, schubweise wachsender Stamm mit regelmäßigen Stockwerken flacher Äste. Stamm und Äste sind sehr verschieden, daher der kegelförmige Umriss."},
   ex:{es:"Abetos y pinsapo, píceas, cedros, araucarias, tejo, ginkgo, acebo",en:"Firs, spruces, cedars, araucarias, yew, ginkgo, holly",fr:"Sapins, épicéas, cèdres, araucarias, if, ginkgo, houx",de:"Tannen, Fichten, Zedern, Araukarien, Eibe, Ginkgo, Stechpalme"}},
  {id:"troll", name:"Troll", leg:"opan", seen:{es:"Clave en arbolado urbano",en:"Key in urban trees",fr:"Essentiel en arbre urbain",de:"Wichtig bei Stadtbäumen"},
   tag:{es:"Ejes horizontales apilados",en:"Stacked horizontal axes",fr:"Axes horizontaux empilés",de:"Gestapelte waagerechte Achsen"},
   desc:{es:"Todos los ejes nacen planos y tumbados. Uno se apoya sobre otro y las bases se enderezan después: así se levanta el tronco. Por eso en ARCHI se habla de «suplentes verticales» en estas especies.",en:"All axes are born flat and leaning. One stacks on another and the bases straighten later: that is how the trunk rises. That is why ARCHI speaks of 'vertical substitute shoots' in these species.",fr:"Tous les axes naissent plans et couchés. L'un s'empile sur l'autre et les bases se redressent ensuite : ainsi s'élève le tronc. D'où l'expression « suppléants verticaux » dans ARCHI pour ces espèces.",de:"Alle Achsen entstehen flach und geneigt. Eine stapelt sich auf die andere und die Basen richten sich später auf: so entsteht der Stamm. Deshalb spricht ARCHI bei diesen Arten von „senkrechten Ersatztrieben“."},
   ex:{es:"Haya, olmos, tilos, almez, carpe, sófora, flamboyán",en:"Beech, elms, limes, hackberry, hornbeam, pagoda tree, flame tree",fr:"Hêtre, ormes, tilleuls, micocoulier, charme, sophora, flamboyant",de:"Buche, Ulmen, Linden, Zürgelbaum, Hainbuche, Schnurbaum, Flammenbaum"}},
  {id:"scarrone", name:"Scarrone", leg:"oafn",
   tag:{es:"Tronco continuo y copa que se ahorquilla",en:"Continuous trunk, forking crown",fr:"Tronc continu et houppier qui fourche",de:"Durchgehender Stamm, gabelnde Krone"},
   desc:{es:"El tronco sigue creciendo por pisos, como en Rauh. La diferencia está en las ramas: cada una acaba en flor y se ahorquilla para continuar.",en:"The trunk keeps growing in tiers, as in Rauh. The difference lies in the branches: each ends in a flower and forks to continue.",fr:"Le tronc continue de croître par étages, comme chez Rauh. La différence tient aux branches : chacune finit en fleur et fourche pour continuer.",de:"Der Stamm wächst in Stockwerken weiter wie bei Rauh. Der Unterschied liegt in den Ästen: jeder endet in einer Blüte und gabelt sich, um weiterzuwachsen."},
   ex:{es:"Castaño de Indias, tulipero de Virginia, mango",en:"Horse chestnut, tulip tree, mango",fr:"Marronnier d'Inde, tulipier de Virginie, manguier",de:"Rosskastanie, Tulpenbaum, Mangobaum"}},
  {id:"leeuwenberg", name:"Leeuwenberg", leg:"of",
   tag:{es:"Candelabro de módulos iguales",en:"Candelabra of equal modules",fr:"Candélabre de modules égaux",de:"Kandelaber gleicher Module"},
   desc:{es:"Cada eje termina en flor y lo relevan dos o más ejes iguales entre sí. No hay un tronco que domine: el árbol es una suma de módulos.",en:"Each axis ends in a flower and is relayed by two or more equal axes. No trunk dominates: the tree is a sum of modules.",fr:"Chaque axe finit en fleur et est relayé par deux axes égaux ou plus. Aucun tronc ne domine : l'arbre est une somme de modules.",de:"Jede Achse endet in einer Blüte und wird durch zwei oder mehr gleiche Achsen abgelöst. Kein Stamm dominiert: der Baum ist eine Summe von Modulen."},
   ex:{es:"Drago, adelfa, frangipani, ricino, lilo",en:"Dragon tree, oleander, frangipani, castor bean, lilac",fr:"Dragonnier, laurier-rose, frangipanier, ricin, lilas",de:"Drachenbaum, Oleander, Frangipani, Rizinus, Flieder"}},
  {id:"koriba", name:"Koriba", leg:"ofn",
   tag:{es:"Un relevo se impone y rehace el tronco",en:"One relay takes over and rebuilds the trunk",fr:"Un relais s'impose et refait le tronc",de:"Ein Folgetrieb setzt sich durch und bildet den Stamm neu"},
   desc:{es:"Empieza como Leeuwenberg: cada eje se detiene y salen varios relevos. Pero uno se impone y continúa el tronco, mientras los demás quedan como ramas. El tronco parece recto y es una suma de tramos.",en:"It starts like Leeuwenberg: each axis stops and several relays appear. But one takes over and continues the trunk while the others remain as branches. The trunk looks straight but is a sum of segments.",fr:"Il commence comme Leeuwenberg : chaque axe s'arrête et plusieurs relais apparaissent. Mais l'un s'impose et prolonge le tronc, les autres restent des branches. Le tronc paraît droit mais c'est une somme de segments.",de:"Beginnt wie Leeuwenberg: jede Achse stoppt und mehrere Folgetriebe erscheinen. Doch einer setzt sich durch und führt den Stamm fort, die übrigen bleiben Äste. Der Stamm wirkt gerade, ist aber eine Summe von Abschnitten."},
   ex:{es:"Ailanto, catalpa",en:"Tree of heaven, catalpa",fr:"Ailante, catalpa",de:"Götterbaum, Trompetenbaum"}},
  {id:"fagerlind", name:"Fagerlind", leg:"opafn",
   tag:{es:"Pisos de ramas por tramos, con flor en cada punta",en:"Tiers of stepwise branches, a flower at each tip",fr:"Étages de branches par segments, une fleur à chaque bout",de:"Stockwerke abschnittsweiser Äste mit Blüte an jeder Spitze"},
   desc:{es:"Tronco vertical por pisos. Las ramas avanzan en horizontal a tramos: cada tramo se endereza en la punta, acaba en flor y el siguiente nace justo por debajo.",en:"Upright trunk with tiers. Branches advance horizontally in steps: each step turns up at the tip, ends in a flower, and the next one starts just below.",fr:"Tronc vertical à étages. Les branches avancent à l'horizontale par segments : chacun se redresse au bout, finit en fleur, et le suivant naît juste dessous.",de:"Aufrechter Stamm mit Stockwerken. Die Äste wachsen waagerecht in Abschnitten: jeder richtet sich an der Spitze auf, endet in einer Blüte, und der nächste beginnt knapp darunter."},
   ex:{es:"Magnolio, madroños, algunos cornejos",en:"Southern magnolia, strawberry trees, some dogwoods",fr:"Magnolia à grandes fleurs, arbousiers, certains cornouillers",de:"Immergrüne Magnolie, Erdbeerbäume, einige Hartriegel"}},
  {id:"attims", name:"Attims", leg:"oaf",
   tag:{es:"Como Rauh, pero sin pisos",en:"Like Rauh, but without tiers",fr:"Comme Rauh, mais sans étages",de:"Wie Rauh, aber ohne Stockwerke"},
   desc:{es:"El tronco crece de forma continua y las ramas se reparten a lo largo, sin agruparse. Suben como el tronco y florecen a los lados.",en:"The trunk grows continuously and branches are spread along it, not grouped. They grow upwards like the trunk and flower laterally.",fr:"Le tronc croît en continu et les branches se répartissent tout du long, sans se grouper. Elles montent comme le tronc et fleurissent latéralement.",de:"Der Stamm wächst kontinuierlich, die Äste verteilen sich entlang des Stamms ohne Gruppierung. Sie wachsen aufwärts wie der Stamm und blühen seitlich."},
   ex:{es:"Cipreses y otras cupresáceas",en:"Cypresses and other Cupressaceae",fr:"Cyprès et autres Cupressacées",de:"Zypressen und andere Cupressaceae"}},
  {id:"champagnat", name:"Champagnat", leg:"ofn",
   tag:{es:"Ejes que se doblan por su peso",en:"Axes bending under their weight",fr:"Axes qui ploient sous leur poids",de:"Achsen, die sich unter ihrem Gewicht biegen"},
   desc:{es:"Cada eje sube recto y luego se arquea por su propio peso. En lo alto de la curva nace el relevo, que repite el proceso. Ayuda a entender las arcadas de los árboles maduros.",en:"Each axis rises straight and then arches under its own weight. The relay is born at the top of the curve and repeats the process. It helps to understand the arches of mature trees.",fr:"Chaque axe monte droit puis s'arque sous son propre poids. Le relais naît en haut de la courbe et recommence. Il aide à comprendre les arcures des arbres matures.",de:"Jede Achse steigt gerade auf und biegt sich dann unter ihrem Gewicht. Der Folgetrieb entsteht am Scheitel und wiederholt den Vorgang. Hilft, die Bogenäste reifer Bäume zu verstehen."},
   ex:{es:"Saúco, buganvilla, tarajes, espireas, celindo",en:"Elder, bougainvillea, tamarisks, spiraeas, mock orange",fr:"Sureau, bougainvillée, tamaris, spirées, seringat",de:"Holunder, Bougainvillea, Tamarisken, Spiersträucher, Pfeifenstrauch"}},
  {id:"corner", g:1, name:"Corner", leg:"oaf",
   tag:{es:"Un solo eje, sin ramas",en:"A single axis, no branches",fr:"Un seul axe, sans branches",de:"Eine einzige Achse, keine Äste"},
   desc:{es:"Un único tronco que no se ramifica, con un penacho de hojas y flores laterales. Como no ramifica, el método ARCHI no se aplica a las palmeras.",en:"A single unbranched trunk with a tuft of leaves and lateral flowers. As it does not branch, the ARCHI method does not apply to palms.",fr:"Un tronc unique non ramifié, avec un bouquet de feuilles et des fleurs latérales. Faute de ramification, ARCHI ne s'applique pas aux palmiers.",de:"Ein einziger unverzweigter Stamm mit Blattschopf und seitlichen Blüten. Ohne Verzweigung ist ARCHI auf Palmen nicht anwendbar."},
   ex:{es:"Cocotero y muchas palmeras, papayo, helechos arbóreos",en:"Coconut and many palms, papaya, tree ferns",fr:"Cocotier et nombreux palmiers, papayer, fougères arborescentes",de:"Kokospalme und viele Palmen, Papaya, Baumfarne"}},
  {id:"holttum", g:1, name:"Holttum", leg:"of",
   tag:{es:"Un solo eje que florece una vez y muere",en:"A single axis that flowers once and dies",fr:"Un seul axe qui fleurit une fois et meurt",de:"Eine einzige Achse, die einmal blüht und stirbt"},
   desc:{es:"Un único tronco sin ramas. Crece hasta que la punta se convierte en una gran inflorescencia. Cuando maduran los frutos, la planta muere.",en:"A single unbranched trunk. It grows until the tip turns into a large inflorescence. Once the fruits ripen, the plant dies.",fr:"Un tronc unique, sans branches. Il croît jusqu'à ce que son extrémité devienne une grande inflorescence. Une fois les fruits mûrs, la plante meurt.",de:"Ein einziger unverzweigter Stamm. Er wächst, bis die Spitze zu einem großen Blütenstand wird. Nach der Fruchtreife stirbt die Pflanze."},
   ex:{es:"Pitas (Agave), palma talipot (Corypha umbraculifera)",en:"Agaves, talipot palm (Corypha umbraculifera)",fr:"Agaves, palmier talipot (Corypha umbraculifera)",de:"Agaven, Talipotpalme (Corypha umbraculifera)"}},
  {id:"tomlinson", g:1, name:"Tomlinson", leg:"oafn",
   tag:{es:"Varios troncos iguales desde la base",en:"Several equal trunks from the base",fr:"Plusieurs troncs égaux depuis la base",de:"Mehrere gleiche Stämme aus der Basis"},
   desc:{es:"Solo ramifica en la base, a menudo bajo tierra. Cada brote forma un tronco igual al primero, y el conjunto es una mata. La flor puede salir en la punta o a los lados.",en:"It branches only at the base, often underground. Each shoot forms a trunk like the first one, and the whole is a clump. Flowers may be terminal or lateral.",fr:"Il ne se ramifie qu'à la base, souvent sous terre. Chaque pousse forme un tronc semblable au premier et l'ensemble est une touffe. La fleur peut être terminale ou latérale.",de:"Verzweigt sich nur an der Basis, oft unterirdisch. Jeder Trieb bildet einen Stamm wie der erste, das Ganze ist ein Horst. Die Blüte kann end- oder seitenständig sein."},
   ex:{es:"Palmera datilera, platanera",en:"Date palm, banana",fr:"Palmier dattier, bananier",de:"Dattelpalme, Banane"}},
  {id:"chamberlain", g:1, name:"Chamberlain", leg:"ofn",
   tag:{es:"Parece un solo tronco, pero es una cadena",en:"Looks like one trunk, but it is a chain",fr:"On dirait un seul tronc, mais c'est une chaîne",de:"Wirkt wie ein Stamm, ist aber eine Kette"},
   desc:{es:"Cada tramo acaba en flor y lo releva uno solo. Los relevos se alinean, así que el tronco parece continuo y sin ramas.",en:"Each segment ends in a flower and is relayed by just one other. The relays line up, so the trunk looks continuous and unbranched.",fr:"Chaque segment finit en fleur et un seul autre le relaie. Les relais s'alignent : le tronc paraît continu et sans branches.",de:"Jeder Abschnitt endet in einer Blüte und wird von nur einem weiteren abgelöst. Die Folgetriebe reihen sich auf, der Stamm wirkt durchgehend und unverzweigt."},
   ex:{es:"Cicas macho (Cycas), Cordyline indivisa",en:"Male cycads (Cycas), Cordyline indivisa",fr:"Cycas mâles, Cordyline indivisa",de:"Männliche Palmfarne (Cycas), Cordyline indivisa"}},
  {id:"schoute", g:1, name:"Schoute", leg:"oaf",
   tag:{es:"La punta se divide en dos mitades iguales",en:"The tip splits into two equal halves",fr:"L'extrémité se divise en deux moitiés égales",de:"Die Spitze teilt sich in zwei gleiche Hälften"},
   desc:{es:"El ápice se parte en dos y cada mitad sigue creciendo por su cuenta. Es una horquilla verdadera, muy rara en la naturaleza. Las flores salen a los lados.",en:"The apex splits in two and each half keeps growing on its own. It is a true fork, very rare in nature. Flowers are lateral.",fr:"L'apex se partage en deux et chaque moitié continue de croître. C'est une vraie fourche, très rare dans la nature. Les fleurs sont latérales.",de:"Der Apex teilt sich in zwei, und jede Hälfte wächst für sich weiter. Eine echte Gabelung, in der Natur sehr selten. Die Blüten stehen seitlich."},
   ex:{es:"Palmera dum (Hyphaene thebaica), palma nipa",en:"Doum palm (Hyphaene thebaica), nipa palm",fr:"Palmier doum (Hyphaene thebaica), palmier nipa",de:"Dumpalme (Hyphaene thebaica), Nipapalme"}},
  {id:"mcclure", g:1, name:"McClure", leg:"opan",
   tag:{es:"Cañas que brotan de la base, con ramas planas",en:"Culms sprouting from the base, with flat branches",fr:"Chaumes partant de la base, à branches planes",de:"Halme aus der Basis mit flachen Ästen"},
   desc:{es:"De la base, a menudo bajo tierra, salen troncos nuevos. Cada caña crece en vertical y lleva ramas horizontales mucho más finas.",en:"New trunks arise from the base, often underground. Each culm grows upright and bears much thinner horizontal branches.",fr:"De nouveaux troncs partent de la base, souvent sous terre. Chaque chaume pousse à la verticale et porte des branches horizontales bien plus fines.",de:"Aus der Basis, oft unterirdisch, entstehen neue Stämme. Jeder Halm wächst aufrecht und trägt viel dünnere waagerechte Äste."},
   ex:{es:"Bambúes, hierba nudosa japonesa",en:"Bamboos, Japanese knotweed",fr:"Bambous, renouée du Japon",de:"Bambus, Japanischer Staudenknöterich"}},
  {id:"roux", g:1, name:"Roux", leg:"opaf",
   tag:{es:"Como Massart, pero sin pisos",en:"Like Massart, but without tiers",fr:"Comme Massart, mais sans étages",de:"Wie Massart, aber ohne Stockwerke"},
   desc:{es:"Tronco vertical de crecimiento continuo, con ramas horizontales repartidas a lo largo y flores laterales.",en:"Upright, continuously growing trunk with horizontal branches spread along it and lateral flowers.",fr:"Tronc vertical à croissance continue, avec des branches horizontales réparties tout du long et des fleurs latérales.",de:"Aufrechter, kontinuierlich wachsender Stamm mit verteilten waagerechten Ästen und seitlichen Blüten."},
   ex:{es:"Cafeto (tropical; raro en nuestras calles)",en:"Coffee tree (tropical; rare in our streets)",fr:"Caféier (tropical ; rare dans nos rues)",de:"Kaffeestrauch (tropisch; bei uns selten)"}},
  {id:"cook", g:1, name:"Cook", leg:"opa",
   tag:{es:"Como Roux, con ramas que parecen hojas",en:"Like Roux, with leaf-like branches",fr:"Comme Roux, avec des branches semblables à des feuilles",de:"Wie Roux, mit blattähnlichen Ästen"},
   desc:{es:"Tronco vertical de crecimiento continuo. Las ramas viven poco y parecen una hoja compuesta; al caer dejan limpia la parte baja del tronco.",en:"Upright trunk growing continuously. The branches are short-lived and look like a compound leaf; when they fall, the lower trunk is left bare.",fr:"Tronc vertical à croissance continue. Les branches vivent peu et ressemblent à une feuille composée ; en tombant, elles laissent nu le bas du tronc.",de:"Aufrechter, kontinuierlich wachsender Stamm. Die Äste sind kurzlebig und sehen aus wie ein Fiederblatt; fallen sie ab, bleibt der untere Stamm kahl."},
   ex:{es:"Caucho de Panamá (Castilla elastica)",en:"Panama rubber tree (Castilla elastica)",fr:"Caoutchouc de Panama (Castilla elastica)",de:"Panama-Kautschukbaum (Castilla elastica)"}},
  {id:"stone", g:1, name:"Stone", leg:"oafn",
   tag:{es:"Como Scarrone, pero sin pisos",en:"Like Scarrone, but without tiers",fr:"Comme Scarrone, mais sans étages",de:"Wie Scarrone, aber ohne Stockwerke"},
   desc:{es:"El tronco crece de forma continua y las ramas se reparten a lo largo. Cada rama sube, acaba en flor y se ahorquilla para continuar.",en:"The trunk grows continuously and branches are spread along it. Each branch rises, ends in a flower and forks to continue.",fr:"Le tronc croît en continu et les branches se répartissent tout du long. Chaque branche monte, finit en fleur et fourche pour continuer.",de:"Der Stamm wächst kontinuierlich, die Äste verteilen sich entlang des Stamms. Jeder Ast steigt auf, endet in einer Blüte und gabelt sich, um weiterzuwachsen."},
   ex:{es:"Algunos pandanos (Pandanus)",en:"Some screw pines (Pandanus)",fr:"Certains pandanus (Pandanus)",de:"Einige Schraubenbäume (Pandanus)"}},
  {id:"petit", g:1, name:"Petit", leg:"opafn",
   tag:{es:"Como Fagerlind, pero sin pisos",en:"Like Fagerlind, but without tiers",fr:"Comme Fagerlind, mais sans étages",de:"Wie Fagerlind, aber ohne Stockwerke"},
   desc:{es:"Tronco vertical de crecimiento continuo. Las ramas salen repartidas y avanzan en horizontal por tramos, cada uno terminado en flor.",en:"Upright trunk growing continuously. Branches are spread along it and advance horizontally in steps, each ending in a flower.",fr:"Tronc vertical à croissance continue. Les branches, réparties, avancent à l'horizontale par segments, chacun terminé par une fleur.",de:"Aufrechter, kontinuierlich wachsender Stamm. Die verteilten Äste wachsen waagerecht in Abschnitten, jeder endet in einer Blüte."},
   ex:{es:"Algodonero (Gossypium)",en:"Cotton (Gossypium)",fr:"Cotonnier (Gossypium)",de:"Baumwolle (Gossypium)"}},
  {id:"aubreville", g:1, name:"Aubréville", leg:"opafn",
   tag:{es:"Pisos planos con las puntas hacia arriba",en:"Flat tiers with upturned tips",fr:"Étages plans aux extrémités redressées",de:"Flache Stockwerke mit aufgerichteten Spitzen"},
   desc:{es:"Tronco vertical por pisos. Cada tramo de rama avanza tumbado y endereza la punta, que sigue viva con un ramillete de hojas. El tramo siguiente sale por debajo. La copa queda en bandejas.",en:"Upright trunk with tiers. Each branch segment lies flat and turns up its tip, which stays alive with a tuft of leaves. The next segment starts below it. The crown ends up in trays.",fr:"Tronc vertical à étages. Chaque segment de branche avance couché puis redresse son extrémité, qui reste vivante avec un bouquet de feuilles. Le segment suivant part juste dessous. Le houppier forme des plateaux.",de:"Aufrechter Stamm mit Stockwerken. Jeder Astabschnitt wächst flach und richtet die Spitze auf, die mit einem Blattschopf weiterlebt. Der nächste Abschnitt beginnt darunter. Die Krone bildet Etagen."},
   ex:{es:"Almendro malabar (Terminalia catappa), castaño de Guayana (Pachira aquatica)",en:"Tropical almond (Terminalia catappa), Guiana chestnut (Pachira aquatica)",fr:"Badamier (Terminalia catappa), pachira (Pachira aquatica)",de:"Katappenbaum (Terminalia catappa), Glückskastanie (Pachira aquatica)"}},
  {id:"nozeran", g:1, name:"Nozeran", leg:"opan",
   tag:{es:"El tronco se detiene en cada piso y otro lo releva",en:"The trunk stops at each tier and another takes over",fr:"Le tronc s'arrête à chaque étage et un autre le relaie",de:"Der Stamm stoppt an jedem Stockwerk, ein neuer löst ihn ab"},
   desc:{es:"La punta del tronco deja de crecer y forma un piso de ramas horizontales. Por debajo nace un brote vertical que continúa el tronco. Tronco y ramas son muy distintos.",en:"The trunk tip stops growing and forms a tier of horizontal branches. An upright shoot arises below it and continues the trunk. Trunk and branches are very different.",fr:"L'extrémité du tronc cesse de croître et forme un étage de branches horizontales. Une pousse verticale naît dessous et prolonge le tronc. Tronc et branches sont très différents.",de:"Die Stammspitze stellt das Wachstum ein und bildet ein Stockwerk waagerechter Äste. Darunter entsteht ein aufrechter Trieb, der den Stamm fortsetzt. Stamm und Äste sind sehr verschieden."},
   ex:{es:"Cacao (Theobroma cacao)",en:"Cocoa (Theobroma cacao)",fr:"Cacaoyer (Theobroma cacao)",de:"Kakaobaum (Theobroma cacao)"}},
  {id:"prevost", g:1, name:"Prévost", leg:"opafn",
   tag:{es:"Tronco por relevos y ramas por tramos",en:"Relayed trunk and stepwise branches",fr:"Tronc par relais et branches par segments",de:"Stamm aus Folgetrieben, Äste in Abschnitten"},
   desc:{es:"Cada tramo del tronco acaba en flor y forma un piso de ramas, que también avanzan por tramos con flor. El relevo del tronco nace más tarde, por debajo del piso.",en:"Each trunk segment ends in a flower and forms a tier of branches, which also advance in flowering steps. The trunk's relay arises later, below the tier.",fr:"Chaque segment du tronc finit en fleur et forme un étage de branches, qui avancent elles aussi par segments fleuris. Le relais du tronc naît plus tard, sous l'étage.",de:"Jeder Stammabschnitt endet in einer Blüte und bildet ein Stockwerk von Ästen, die ebenfalls in blühenden Abschnitten wachsen. Der Folgetrieb des Stamms entsteht später, unterhalb des Stockwerks."},
   ex:{es:"Flor de Pascua (Euphorbia pulcherrima), Alstonia",en:"Poinsettia (Euphorbia pulcherrima), Alstonia",fr:"Poinsettia (Euphorbia pulcherrima), Alstonia",de:"Weihnachtsstern (Euphorbia pulcherrima), Alstonia"}},
  {id:"mangenot", g:1, name:"Mangenot", leg:"opan",
   tag:{es:"Cada eje sube y luego se tumba",en:"Each axis rises and then turns horizontal",fr:"Chaque axe monte puis devient horizontal",de:"Jede Achse steigt auf und wird dann waagerecht"},
   desc:{es:"Cada eje nace vertical y cambia a horizontal en la punta. El relevo sale en la curva y repite el proceso: las partes verticales forman el tronco, y las horizontales, las ramas. No se dobla por el peso, como en Champagnat: cambia su forma de crecer.",en:"Each axis starts upright and becomes horizontal at the tip. The relay arises at the bend and repeats the process: the upright parts form the trunk and the horizontal ones the branches. It does not bend under its weight, as in Champagnat: its way of growing changes.",fr:"Chaque axe naît vertical et devient horizontal au bout. Le relais part de la courbure et recommence : les parties verticales forment le tronc, les horizontales les branches. Il ne ploie pas sous son poids, comme chez Champagnat : c'est sa façon de croître qui change.",de:"Jede Achse beginnt aufrecht und wird an der Spitze waagerecht. Der Folgetrieb entsteht an der Biegung und wiederholt den Vorgang: die aufrechten Teile bilden den Stamm, die waagerechten die Äste. Sie biegt sich nicht unter ihrem Gewicht wie bei Champagnat: ihre Wuchsweise ändert sich."},
   ex:{es:"Arándano americano (Vaccinium corymbosum), Eurya japonica",en:"Highbush blueberry (Vaccinium corymbosum), Eurya japonica",fr:"Bleuetier en corymbe (Vaccinium corymbosum), Eurya japonica",de:"Kulturheidelbeere (Vaccinium corymbosum), Eurya japonica"}},
];
function mLang(o,k){ return typeof o[k]==='string'?o[k]:(o[k]&&(o[k][LANG]||o[k].es))||''; }
let modGrp=-1;   // -1 todos · 0 habituales · 1 palmeras y tropicales
function renderModels(){
  const el=document.getElementById('modelsList'); if(!el) return;
  const tabs=document.getElementById('modelTabs'), cnt=k=>MODELS.filter(x=>k<0||(x.g||0)===k).length;
  tabs.innerHTML=[[-1,'gl_all'],[0,'mod_ta'],[1,'mod_tb']].map(x=>`<button type="button" class="gl-tab${x[0]===modGrp?' on':''}" aria-pressed="${x[0]===modGrp}" data-g="${x[0]}">${t(x[1])} (${cnt(x[0])})</button>`).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{ modGrp=+b.dataset.g; renderModels(); });
  const lblEx={es:'Ejemplos',en:'Examples',fr:'Exemples',de:'Beispiele'}[LANG], mk={o:'<svg viewBox="0 0 22 12"><path class="m-o" stroke-width="3.4" d="M2 6h18"/></svg>',p:'<svg viewBox="0 0 22 12"><path class="m-p" stroke-width="3.4" d="M2 6h18"/></svg>',f:'<svg viewBox="0 0 22 12"><circle class="m-f" cx="11" cy="6" r="4"/></svg>',a:'<svg viewBox="0 0 22 12"><path class="m-a m-ao" d="M17 6L7 1.5V10.5z"/></svg>',n:'<svg viewBox="0 0 22 12"><circle class="m-n" cx="11" cy="6" r="3.4"/></svg>'};
  const card=m=>`
    <article class="mcard">
      <div class="mfig">${MSVG(m.id,esc(m.name+': '+mLang(m,'tag')))}</div>
      <div class="mtx">
        <h3>${m.name}${m.seen?`<em>${mLang(m,'seen')}</em>`:''}</h3>
        <p class="mtag">${mLang(m,'tag')}</p>
        <p>${mLang(m,'desc')}</p>
        <p class="mex"><b>${lblEx}:</b> ${mLang(m,'ex')}</p>
        <ul class="mleg">${[...m.leg].map(k=>`<li>${mk[k]}<span>${kTx(MODEL_LEG[k])}</span></li>`).join('')}</ul>
      </div>
    </article>`;
  el.innerHTML=[0,1].filter(k=>modGrp<0||modGrp===k).map(k=>`<div class="hub-sec-h">${t(k?'mod_b':'mod_a')} (${cnt(k)})</div>${k?`<p class="sec-sub">${t('mod_b_sub')}</p>`:''}`+MODELS.filter(x=>(x.g||0)===k).map(card).join('')).join('')+`<p class="note mauth">${MODEL_AUTH[LANG]||MODEL_AUTH.es}</p>`;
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
   b:{es:"Cómo se construyó el árbol: contorno de la copa, nº de horquillas maestras, ramas verticales o arqueadas y arcadas. La app infiere el estadio (joven, adulto, maduro, senescente).",en:"How the tree was built: crown outline, number of main forks, vertical or arched branches and arches. The app infers the stage (young, adult, mature, senescent).",fr:"Comment l'arbre s'est construit : contour du houppier, nombre de fourches maîtresses, branches verticales ou arquées et arcures. L'app déduit le stade (jeune, adulte, mature, sénescent).",de:"Wie der Baum aufgebaut wurde: Kronenumriss, Anzahl Hauptgabelungen, senkrechte oder gebogene Äste und Bogenäste. Die App leitet das Stadium ab (jung, adult, reif, seneszent)."}},
  {t:{es:"5 · Imagen nº 2 — Estado",en:"5 · Image no. 2 — State",fr:"5 · Image n° 2 — État",de:"5 · Bild Nr. 2 — Zustand"},
   b:{es:"Cómo reacciona: desviación/mortalidad anormal (sin competencia), ramificación normal o empobrecida, y suplentes (ortótropos, plagiótropos o ageótropos) y su organización.",en:"How it reacts: deviation/abnormal mortality (out of competition), normal or impoverished branching, and substitute shoots (orthotropic, plagiotropic or ageotropic) and their organisation.",fr:"Comment il réagit : écart/mortalité anormale (hors concurrence), ramification normale ou appauvrie, et suppléants (orthotropes, plagiotropes ou agéotropes) et leur organisation.",de:"Wie er reagiert: Abweichung/abnorme Mortalität (außer Konkurrenz), normale oder verarmte Verzweigung und Ersatztriebe (orthotrop, plagiotrop oder ageotrop) und deren Organisation."}},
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
  renderSpecies();
  if(typeof renderAllChips==='function') renderAllChips();
  if(typeof refreshSpeciesContext==='function') refreshSpeciesContext();
  if(typeof renderDMA==='function') clearSearch('dmaSearch',renderDMA); clearSearch('glossSearch',renderGloss);
  renderModels(); renderForms(); renderAppHowto();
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
  en:{"Copa":"Crown","Ramas":"Branches","Árbol entero":"Whole tree","Ejes":"Axes"},
  fr:{"Copa":"Houppier","Ramas":"Branches","Árbol entero":"Arbre entier","Ejes":"Axes"},
  de:{"Copa":"Krone","Ramas":"Äste","Árbol entero":"Ganzer Baum","Ejes":"Achsen"},
};
const DMA_TR = {
 en:{
  "Contour du houppier":{n:"Crown outline",d:"The outline evolves with ontogeny: pyramidal (young) → rounded (adult) → cauliflower (mature) → disrupted (senescent) in broadleaves; pyramidal → dome → brush plateau → flat plateau in pines and cedars.",b:"In species that do not duplicate their architecture (spruces, firs, sequoias) the outline changes little over life."},
  "Nombre de fourches maîtresses":{n:"No. of successive main forks",d:"Endogenous main forks form as the crown is built by trunk duplication. Thresholds: 0 (young), 1–4 (adult), 5–10 (mature), >10 (senescent).",b:"Count along several main branches and compare with neighbouring trees to rule out accidental forks."},
  "Fructification":{n:"Fruiting",d:"Anecdotal in young trees, withdrawing from the vegetative zone in adults, invading the crown in mature trees and thinning out in senescent ones. Early on ageotropic substitute shoots.",b:"Irreversible declines, with a strong population of ageotropes, are usually associated with abundant fruiting."},
  "Mortalité anormale":{n:"Abnormal mortality",d:"Mortality whose cause is neither competition for light nor natural ageing, observed in the crown out of competition.",b:"Strong abnormal mortality does not always mean irreversible decline; the latter is recognised mainly by generalised impoverished branching and ageotropic substitute shoots."},
  "Déviation horizontale du tronc":{n:"Horizontal trunk deviation",d:"Induced by unfavourable conditions (lack of light, difficult transplant, compaction, one-way wind). A wait-and-see state, reversible if an orthotropic substitute shoot or a dedifferentiated axis relays the trunk.",b:"Do not confuse with a passing phototropic reorientation or with the plateau crowns of pines and cedars."},
  "Branches verticales et rectilignes":{n:"Vertical, straight branches",d:"Vertical, straight summit branches → height-growth dynamic (adult). Otherwise → mature or senescent.",b:"Cross-checking with the number of main forks confirms the ontogenic diagnosis. Inoperative on topped or architectural forms."},
  "Arcures":{n:"Arches",d:"Systems of naturally downward-curved, superimposed axes. They appear first on low branches (mature) and become generalised up to the top (senescent).",b:"Arches are long-lived; they shade the trunk and, in some species, may layer when they reach the ground."},
  "Ramification normale et appauvrie":{n:"Normal / impoverished branching",d:"Impoverished: a main axis bearing short twigs directly without intermediate twigs, or long unbranched axes, or loss of apical dominance.",b:"It does not appear after a mild isolated disturbance: it reflects a deep physiological change of the meristems. In senescent trees branching is naturally impoverished."},
  "Duplication de branches":{n:"Branch duplication",d:"Like the trunk but in a horizontal/oblique plane, branches duplicate their architecture forming horizontal forks to densify the foliage.",b:"In young broadleaves, the closer to the trunk the duplications are, the more imminent a vertical main fork. Useful for formative pruning."},
  "Draperies":{n:"Twig draperies",d:"Sets of successive generations of twigs renewed along a branch. Absent on the leader (too young) and on old low branches.",b:"In a healthy tree the density is such that the foliage hides almost the whole trunk. Present in Abies, Picea, Pseudotsuga, Sequoia, Taxus, Tsuga."},
  "Suppléants orthotropes":{n:"Orthotropic substitute shoots",d:"Reiterations with vertical growth and radial symmetry, large diameter and strong initial growth. Young bark, often thickened base.",b:"Physiological restoration, mechanical reinforcement, architectural reiteration: even if few, they are decisive for resilience and life expectancy."},
  "Suppléants plagiotropes":{n:"Plagiotropic substitute shoots",d:"Bilateral symmetry and horizontal-to-oblique growth direction. Their main role is to reiterate the architecture of branches or twigs.",b:"They can appear anywhere on the tree. In conifers with twig draperies they arise on the upper side of the branches."},
  "Suppléants agéotropes":{n:"Ageotropic substitute shoots",d:"No symmetry or privileged growth direction. Slender, sparsely branched axes, early flowering, arranged in tufts.",b:"Quality matters more than quantity: covered in ageotropes, a tree risks tipping into irreversible decline."},
  "Deuxième houppier":{n:"Second crown",d:"Building of a new crown below or nested within the original crown, which eventually dies. Frequent when moving from forest to open conditions.",b:"For it to develop, the substitute shoots must become hierarchical. It usually leads to crown retrenchment. It is a form of resilience."},
  "Racines internes":{n:"Internal roots",d:"Roots born above ground in crown micro-soils (humus between forks, fissures) and cavities. They often appear at the base of substitute shoots.",b:"They may anastomose inside a hollow trunk and form a new 'trunk': the tree evolves towards a potentially immortal colony."},
  "Dominance apicale":{n:"Apical dominance",d:"The phenomenon by which a main axis inhibits its lateral buds or grows more than its twigs; by extension, between neighbouring axes.",b:"Strong apical dominances correspond to hierarchical organisations. Strong over the substitute shoots in resilient trees."},
  "Polycyclisme":{n:"Polycyclism",d:"A process by which an axis produces several flushes in the same year. Usually only one ring per year; bud-scale scars more numerous between years than within a season.",b:"Its disappearance is a sign of ageing. Usually only the spring flush is reproductive."},
  "Ramification immédiate":{n:"Immediate branching",d:"Branching simultaneous with axis elongation (not delayed from a winter bud); the twig lacks bud-scale scars at its base.",b:"An expression of strong vigour. Frequent on the trunk of young trees and on the main axis of orthotropic and plagiotropic substitute shoots."},
  "Axes dédifférenciés":{n:"Dedifferentiated axes",d:"Axes that change morphology and function (e.g. a plagiotropic branch becoming an orthotropic structure, or a short shoot becoming a long shoot).",b:"In species unable to produce substitute shoots (many pines), axis dedifferentiation allows relaying broken, pruned or declining parts."},
  "Axes en ficelles":{n:"String-like axes",d:"Flexuous, soft axes of small, constant diameter, without branching or fruiting, with very short annual shoots. They can be very old.",b:"Typical of the flat-plateau crowns of senescent pines. In mature broadleaves (plane, horse chestnut) arches tend to evolve into string-like axes."},
 },
 fr:{
  "Contour du houppier":{n:"Contour du houppier",d:"Le contour évolue avec l'ontogenèse : pyramidal (jeune) → arrondi (adulte) → chou-fleur (mature) → disloqué (sénescent) chez les feuillus ; pyramidal → dôme → plateau en brosse → plateau aplani chez les pins et cèdres.",b:"Chez les espèces qui ne dupliquent pas leur architecture (épicéas, sapins, séquoias) le contour varie peu au cours de la vie."},
  "Nombre de fourches maîtresses":{n:"Nombre de fourches maîtresses",d:"Les fourches maîtresses endogènes se forment quand le houppier se construit par duplication du tronc. Seuils : 0 (jeune), 1–4 (adulte), 5–10 (mature), >10 (sénescent).",b:"Comptez le long de plusieurs branches maîtresses et comparez aux arbres voisins pour écarter les fourches accidentelles."},
  "Fructification":{n:"Fructification",d:"Anecdotique chez les jeunes, en retrait de la zone végétative chez les adultes, envahit le houppier chez les matures et se raréfie chez les sénescents. Précoce sur les suppléants agéotropes.",b:"Les dépérissements irréversibles, à forte population d'agéotropes, s'associent souvent à une fructification abondante."},
  "Mortalité anormale":{n:"Mortalité anormale",d:"Mortalité dont la cause n'est ni la concurrence pour la lumière ni le vieillissement naturel, observée dans le houppier hors concurrence.",b:"Une forte mortalité anormale n'implique pas toujours un dépérissement irréversible ; celui-ci se reconnaît surtout à la ramification appauvrie généralisée et aux suppléants agéotropes."},
  "Déviation horizontale du tronc":{n:"Déviation horizontale du tronc",d:"Induite par des conditions défavorables (manque de lumière, transplantation difficile, tassement, vent unidirectionnel). Situation d'attente, réversible si un suppléant orthotrope ou un axe dédifférencié relaie le tronc.",b:"Ne pas confondre avec une réorientation phototropique passagère ni avec les houppiers en plateau des pins et cèdres."},
  "Branches verticales et rectilignes":{n:"Branches verticales et rectilignes",d:"Branches sommitales verticales et droites → dynamique de croissance en hauteur (adulte). Sinon → mature ou sénescent.",b:"Le croisement avec le nombre de fourches maîtresses confirme le diagnostic ontogénique. Inopérant sur les formes étêtées ou architecturées."},
  "Arcures":{n:"Arcures",d:"Systèmes d'axes naturellement courbés vers le bas et superposés. Ils apparaissent d'abord sur les branches basses (mature) et se généralisent jusqu'à la cime (sénescent).",b:"Les arcures vivent longtemps ; elles protègent le tronc du soleil et, chez certaines espèces, peuvent marcotter en atteignant le sol."},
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
  "Axes en ficelles":{n:"Axes en ficelles",d:"Axes flexueux et mous, de petit diamètre constant, sans ramification ni fructification, à pousses annuelles très courtes. Ils peuvent être très vieux.",b:"Typiques des houppiers en plateau aplani des pins sénescents. Chez les feuillus matures (platane, marronnier) les arcures tendent à évoluer en axes en ficelles."},
 },
 de:{
  "Contour du houppier":{n:"Kronenumriss",d:"Der Umriss entwickelt sich mit der Ontogenese: pyramidal (jung) → rundlich (adult) → blumenkohlartig (reif) → aufgelöst (seneszent) bei Laubbäumen; pyramidal → Kuppel → Bürstenplateau → flaches Plateau bei Kiefern und Zedern.",b:"Bei Arten, die ihre Architektur nicht duplizieren (Fichten, Tannen, Sequoien), ändert sich der Umriss im Leben kaum."},
  "Nombre de fourches maîtresses":{n:"Anzahl Hauptgabelungen",d:"Endogene Hauptgabelungen entstehen, wenn die Krone durch Stammduplikation aufgebaut wird. Schwellen: 0 (jung), 1–4 (adult), 5–10 (reif), >10 (seneszent).",b:"Entlang mehrerer Starkäste zählen und mit Nachbarbäumen vergleichen, um zufällige Gabelungen auszuschließen."},
  "Fructification":{n:"Fruchtbildung",d:"Bei jungen Bäumen anekdotisch, bei adulten aus der Vegetationszone zurückweichend, bei reifen die Krone einnehmend, bei seneszenten sich verringernd. Früh an ageotropen Ersatztrieben.",b:"Irreversible Verfälle mit starker Ageotropen-Population gehen oft mit reicher Fruchtbildung einher."},
  "Mortalité anormale":{n:"Abnorme Mortalität",d:"Mortalität, deren Ursache weder Lichtkonkurrenz noch natürliche Alterung ist, beobachtet in der Krone außer Konkurrenz.",b:"Starke abnorme Mortalität bedeutet nicht immer irreversiblen Verfall; dieser zeigt sich vor allem durch allgemein verarmte Verzweigung und ageotrope Ersatztriebe."},
  "Déviation horizontale du tronc":{n:"Horizontale Stammabweichung",d:"Durch ungünstige Bedingungen ausgelöst (Lichtmangel, schwierige Verpflanzung, Verdichtung, einseitiger Wind). Abwartende Lage, umkehrbar, wenn ein orthotroper Ersatztrieb oder eine dedifferenzierte Achse den Stamm ersetzt.",b:"Nicht mit einer vorübergehenden phototropen Neuausrichtung oder den Plateaukronen von Kiefern und Zedern verwechseln."},
  "Branches verticales et rectilignes":{n:"Senkrechte, gerade Äste",d:"Senkrechte, gerade Gipfeläste → Höhenwachstum (adult). Sonst → reif oder seneszent.",b:"Der Abgleich mit der Zahl der Hauptgabelungen bestätigt die ontogenetische Diagnose. Bei gekappten oder Architekturformen unwirksam."},
  "Arcures":{n:"Bogenäste",d:"Systeme natürlich nach unten gebogener, übereinanderliegender Achsen. Sie erscheinen zuerst an unteren Ästen (reif) und breiten sich bis zum Gipfel aus (seneszent).",b:"Bogenäste leben lange; sie beschatten den Stamm und können bei manchen Arten bei Bodenkontakt Wurzeln schlagen (Absenker)."},
  "Ramification normale et appauvrie":{n:"Normale / verarmte Verzweigung",d:"Verarmt: Hauptachse trägt direkt kurze Zweige ohne Zwischenzweige, oder lange unverzweigte Achsen, oder Verlust der Apikaldominanz.",b:"Sie tritt nicht nach einer leichten Einzelstörung auf: sie spiegelt eine tiefe physiologische Änderung der Meristeme wider. Bei seneszenten Bäumen ist die Verzweigung natürlich verarmt."},
  "Duplication de branches":{n:"Astduplikation",d:"Wie der Stamm, aber in horizontaler/schräger Ebene duplizieren die Äste ihre Architektur und bilden horizontale Gabelungen, um das Laub zu verdichten.",b:"Bei jungen Laubbäumen: je näher die Duplikationen am Stamm, desto näher steht eine senkrechte Hauptgabelung bevor. Nützlich für den Erziehungsschnitt."},
  "Draperies":{n:"Zweigvorhänge",d:"Gruppen aufeinanderfolgender Zweiggenerationen, die entlang eines Astes erneuert werden. Fehlen am Leittrieb (zu jung) und an alten unteren Ästen.",b:"Bei einem gesunden Baum ist die Dichte so hoch, dass das Laub fast den ganzen Stamm verdeckt. Vorhanden bei Abies, Picea, Pseudotsuga, Sequoia, Taxus, Tsuga."},
  "Suppléants orthotropes":{n:"Orthotrope Ersatztriebe",d:"Reiterationen mit senkrechtem Wachstum und Radialsymmetrie, großem Durchmesser und starkem Anfangswachstum. Junge Rinde, oft verdickte Basis.",b:"Physiologische Erneuerung, mechanische Verstärkung, architektonische Reiteration: selbst wenige sind entscheidend für Resilienz und Lebenserwartung."},
  "Suppléants plagiotropes":{n:"Plagiotrope Ersatztriebe",d:"Bilaterale Symmetrie und horizontale bis schräge Wuchsrichtung. Ihre Hauptrolle ist die Reiteration der Ast- oder Zweigarchitektur.",b:"Sie können überall am Baum auftreten. Bei Nadelbäumen mit Zweigvorhängen entstehen sie an der Oberseite der Äste."},
  "Suppléants agéotropes":{n:"Ageotrope Ersatztriebe",d:"Ohne Symmetrie oder bevorzugte Wuchsrichtung. Dünne, kaum verzweigte Achsen, frühe Blüte, büschelig angeordnet.",b:"Qualität zählt mehr als Quantität: mit Ageotropen bedeckt, droht ein Baum in den irreversiblen Verfall zu kippen."},
  "Deuxième houppier":{n:"Zweite Krone",d:"Aufbau einer neuen Krone unter oder eingebettet in die Ursprungskrone, die schließlich abstirbt. Häufig beim Übergang vom Wald ins Offene.",b:"Zur Entwicklung müssen sich die Ersatztriebe hierarchisieren. Führt meist zur Kronenabsenkung. Eine Form der Resilienz."},
  "Racines internes":{n:"Innere Wurzeln",d:"Wurzeln, die oberhalb des Bodens in Kronen-Mikroböden (Humus zwischen Gabelungen, Spalten) und Höhlungen entstehen. Oft an der Basis von Ersatztrieben.",b:"Sie können in einem hohlen Stamm anastomosieren und einen neuen „Stamm“ bilden: der Baum entwickelt sich zu einer potenziell unsterblichen Kolonie."},
  "Dominance apicale":{n:"Apikaldominanz",d:"Phänomen, bei dem eine Hauptachse ihre Seitenknospen hemmt oder stärker wächst als ihre Zweige; im weiteren Sinne zwischen benachbarten Achsen.",b:"Starke Apikaldominanzen entsprechen hierarchischen Organisationen. Stark über den Ersatztrieben bei resilienten Bäumen."},
  "Polycyclisme":{n:"Polyzyklismus",d:"Prozess, bei dem eine Achse mehrere Triebe im selben Jahr bildet. Meist nur ein Jahrring; Knospenschuppen-Narben zwischen Jahren zahlreicher als innerhalb einer Saison.",b:"Sein Verschwinden ist ein Alterungsmerkmal. Meist ist nur der Frühjahrstrieb geschlechtlich."},
  "Ramification immédiate":{n:"Sofortige Verzweigung",d:"Verzweigung gleichzeitig mit der Achsenstreckung (nicht aus einer Winterknospe verzögert); der Zweig hat an seiner Basis keine Knospenschuppen-Narben.",b:"Ausdruck starker Vitalität. Häufig am Stamm junger Bäume und an der Hauptachse orthotroper und plagiotroper Ersatztriebe."},
  "Axes dédifférenciés":{n:"Dedifferenzierte Achsen",d:"Achsen, die Morphologie und Funktion wechseln (z. B. ein plagiotroper Ast wird orthotrope Struktur, oder ein Kurztrieb wird Langtrieb).",b:"Bei Arten, die keine Ersatztriebe bilden können (viele Kiefern), erlaubt die Achsen-Dedifferenzierung, gebrochene, geschnittene oder verfallende Teile zu ersetzen."},
  "Axes en ficelles":{n:"Schnurartige Achsen",d:"Biegsame, weiche Achsen von kleinem, gleichbleibendem Durchmesser, ohne Verzweigung oder Fruchtbildung, mit sehr kurzen Jahrestrieben. Sie können sehr alt sein.",b:"Typisch für die Flachplateau-Kronen seneszenter Kiefern. Bei reifen Laubbäumen (Platane, Rosskastanie) entwickeln sich Bogenäste zu schnurartigen Achsen."},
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
 {t:{es:"Ageótropo",en:"Ageotropic",fr:"Agéotrope",de:"Ageotrop"},
  d:{es:"Eje sin simetría ni dirección de crecimiento definida; fino, poco ramificado, de floración precoz. Signo de decaimiento avanzado.",en:"Axis without symmetry or defined growth direction; slender, sparsely branched, early-flowering. A sign of advanced decline.",fr:"Axe sans symétrie ni direction de croissance définie ; grêle, peu ramifié, à floraison précoce. Signe de dépérissement avancé.",de:"Achse ohne Symmetrie oder definierte Wuchsrichtung; dünn, kaum verzweigt, früh blühend. Zeichen fortgeschrittenen Verfalls."}},
 {t:{es:"Suplente",en:"Substitute shoot",fr:"Suppléant",de:"Ersatztrieb"},
  d:{es:"Nuevo eje (reiteración) que releva o refuerza la arquitectura tras una perturbación. Su tipo (ortótropo, plagiótropo, ageótropo) informa del estado del árbol. Antes se llamaba chupón, rebrote o brote epicórmico.",en:"New axis (reiteration) that relays or reinforces the architecture after a disturbance. Its type (orthotropic, plagiotropic, ageotropic) reveals the tree's state. Formerly called water sprout or epicormic shoot.",fr:"Nouvel axe (réitération) qui relaie ou renforce l'architecture après une perturbation. Son type (orthotrope, plagiotrope, agéotrope) renseigne sur l'état de l'arbre. On l'appelait gourmand, rejet ou pousse épicormique.",de:"Neue Achse (Reiteration), die die Architektur nach einer Störung ersetzt oder verstärkt. Ihr Typ (orthotrop, plagiotrop, ageotrop) zeigt den Zustand des Baumes. Früher Wasserreis oder epikormischer Trieb genannt."}},
 {t:{es:"Reiteración",en:"Reiteration",fr:"Réitération",de:"Reiteration"},
  d:{es:"Repetición total o parcial de la arquitectura elemental de la especie. Puede ser adaptativa (crecimiento) o traumática (reparación). Drénou (2025) reserva la palabra para la segunda, la que da suplentes; a la primera la llama duplicación.",en:"Total or partial repetition of the species' elementary architecture. It may be adaptive (growth) or traumatic (repair). Drénou (2025) keeps the word for the second, which gives substitute shoots; he calls the first duplication.",fr:"Répétition totale ou partielle de l'architecture élémentaire de l'espèce. Elle peut être adaptative (croissance) ou traumatique (réparation). Drénou (2025) réserve le mot à la seconde, celle des suppléants ; il appelle la première duplication.",de:"Vollständige oder teilweise Wiederholung der elementaren Architektur der Art. Sie kann adaptiv (Wachstum) oder traumatisch (Reparatur) sein. Drénou (2025) behält das Wort der zweiten vor, die Ersatztriebe bildet; die erste nennt er Duplikation."}},
 {t:{es:"Arcada (eje arqueado)",en:"Arch",fr:"Arcure",de:"Bogenast"},
  d:{es:"Sistema de ejes naturalmente curvados hacia abajo y superpuestos, propio de árboles maduros y senescentes.",en:"System of naturally downward-curved, superimposed axes, typical of mature and senescent trees.",fr:"Système d'axes naturellement courbés vers le bas et superposés, propre aux arbres matures et sénescents.",de:"System natürlich nach unten gebogener, übereinanderliegender Achsen, typisch für reife und seneszente Bäume."}},
 {t:{es:"Tocón",en:"Stub",fr:"Chicot",de:"Stummel"},
  d:{es:"Rama rota o cortada, de más de 3 cm de diámetro, con la herida sin cerrar. Los huecos que dejan cuentan como mortalidad en las claves.",en:"Broken or cut branch, over 3 cm in diameter, whose wound has not closed. The gaps they leave count as mortality in the keys.",fr:"Branche cassée ou coupée, de plus de 3 cm de diamètre, dont la plaie n'est pas refermée. Les vides qu'ils laissent comptent comme mortalité dans les clés.",de:"Gebrochener oder geschnittener Ast mit über 3 cm Durchmesser und nicht geschlossener Wunde. Die Lücken, die sie hinterlassen, zählen in den Schlüsseln als Mortalität."}},
 {t:{es:"Copa de origen",en:"Original crown",fr:"Houppier d'origine",de:"Ursprungskrone"},
  d:{es:"La copa construida por la arquitectura de origen del árbol, distinta de las copas secundarias formadas por reiteración.",en:"The crown built by the tree's original architecture, distinct from secondary crowns formed by reiteration.",fr:"Le houppier construit par l'architecture d'origine de l'arbre, distinct des houppiers secondaires formés par réitération.",de:"Die von der ursprünglichen Architektur gebildete Krone, verschieden von durch Reiteration gebildeten Sekundärkronen."}},
 {t:{es:"Dominancia apical",en:"Apical dominance",fr:"Dominance apicale",de:"Apikaldominanz"},
  d:{es:"Control que ejerce un ápice sobre el crecimiento de yemas o ejes subordinados; su fuerza refleja la jerarquía y el vigor.",en:"Control an apex exerts over the growth of subordinate buds or axes; its strength reflects hierarchy and vigour.",fr:"Contrôle qu'un apex exerce sur la croissance de bourgeons ou d'axes subordonnés ; sa force reflète la hiérarchie et la vigueur.",de:"Kontrolle, die eine Spitze über das Wachstum untergeordneter Knospen oder Achsen ausübt; ihre Stärke spiegelt Hierarchie und Vitalität wider."}},
 {t:{es:"Braquiblasto / Macroblasto",en:"Short shoot / Long shoot",fr:"Brachyblaste / Macroblaste",de:"Kurztrieb / Langtrieb"},
  d:{es:"Brote anual corto (RC) frente a brote anual largo (RL); su proporción indica el vigor (pino, cedro).",en:"Short annual shoot (RC) versus long annual shoot (RL); their ratio indicates vigour (pine, cedar).",fr:"Pousse annuelle courte (RC) versus pousse annuelle longue (RL) ; leur proportion indique la vigueur (pin, cèdre).",de:"Kurzer Jahrestrieb (RC) gegenüber langem Jahrestrieb (RL); ihr Verhältnis zeigt die Vitalität (Kiefer, Zeder)."}},
 {t:{es:"Ejes desdiferenciados",en:"Dedifferentiated axes",fr:"Axes dédifférenciés",de:"Dedifferenzierte Achsen"},
  d:{es:"Ejes que cambian de morfología/función para relevar partes dañadas. Vía de resiliencia en especies que no producen suplentes (muchos pinos).",en:"Axes that change morphology/function to relay damaged parts. A resilience route in species that do not produce substitute shoots (many pines).",fr:"Axes qui changent de morphologie/fonction pour relayer des parties endommagées. Voie de résilience chez les espèces sans suppléants (nombreux pins).",de:"Achsen, die Morphologie/Funktion wechseln, um beschädigte Teile zu ersetzen. Resilienzweg bei Arten ohne Ersatztriebe (viele Kiefern)."}},
 {t:{es:"Descenso de cima",en:"Crown retrenchment",fr:"Descente de cime",de:"Kronenabsenkung"},
  d:{es:"Construcción de una segunda copa a partir de suplentes por debajo de la copa de origen; forma de resiliencia a menor altura.",en:"Building of a second crown from substitute shoots below the original crown; a form of resilience at a lower height.",fr:"Construction d'un deuxième houppier à partir de suppléants sous le houppier d'origine ; forme de résilience à moindre hauteur.",de:"Aufbau einer zweiten Krone aus Ersatztrieben unter der Ursprungskrone; Form der Resilienz in geringerer Höhe."}},
 {t:{es:"Colonia",en:"Colony",fr:"Colonie",de:"Kolonie"},
  d:{es:"Árbol que, por raíces internas y reiteración, se comporta como un conjunto de individuos potencialmente perenne; cada uno requiere diagnóstico propio.",en:"A tree that, through internal roots and reiteration, behaves as a potentially perennial set of individuals; each requires its own diagnosis.",fr:"Arbre qui, par racines internes et réitération, se comporte comme un ensemble d'individus potentiellement pérenne ; chacun requiert son propre diagnostic.",de:"Baum, der durch innere Wurzeln und Reiteration als potenziell ausdauernde Gemeinschaft von Individuen wirkt; jedes braucht eine eigene Diagnose."}},
 {t:{es:"Repliegue",en:"Fallback",fr:"Repli",de:"Rückzug"},
  d:{es:"La cima muere y el árbol sigue vivo con sus ramas bajas de siempre, sin formar una segunda copa. Es raro, salvo en pinos.",en:"The top dies and the tree lives on with its original lower branches, without forming a second crown. Rare, except in pines.",fr:"La cime meurt et l'arbre continue avec ses branches basses d'origine, sans former de second houppier. Rare, sauf chez les pins.",de:"Der Gipfel stirbt ab und der Baum lebt mit seinen ursprünglichen unteren Ästen weiter, ohne zweite Krone. Selten, außer bei Kiefern."}},
 {t:{es:"Cimita",en:"Rounded sub-crown",fr:"Cimette",de:"Teilkrone"},
  d:{es:"Cada uno de los bultos redondeados en que se divide la cima de un árbol maduro. Juntas le dan aspecto de coliflor.",en:"Each of the rounded lumps into which a mature tree's top divides. Together they give it a cauliflower look.",fr:"Chacun des dômes arrondis en lesquels se divise la cime d'un arbre mature. Ensemble, ils lui donnent un aspect de chou-fleur.",de:"Jede der rundlichen Teilkuppeln, in die sich der Gipfel eines reifen Baums gliedert. Zusammen wirken sie wie ein Blumenkohl."}},
 {t:{es:"Horquilla maestra",en:"Main fork",fr:"Fourche maîtresse",de:"Hauptgabelung"},
  d:{es:"Horquilla que aparece cuando el tronco se duplica. Contarlas a lo largo de una rama maestra indica el estadio: 0 joven, 1-4 adulto, 5-10 maduro, más de 10 senescente. No cuentan las accidentales.",en:"Fork formed when the trunk duplicates. Counting them along a main limb shows the stage: 0 young, 1-4 adult, 5-10 mature, over 10 senescent. Accidental forks do not count.",fr:"Fourche formée quand le tronc se duplique. Leur nombre le long d'une branche maîtresse indique le stade : 0 jeune, 1-4 adulte, 5-10 mature, plus de 10 sénescent. Les fourches accidentelles ne comptent pas.",de:"Gabel, die durch Duplikation des Stamms entsteht. Ihre Zahl entlang eines Hauptasts zeigt das Stadium: 0 jung, 1-4 adult, 5-10 reif, über 10 seneszent. Zufällige Gabeln zählen nicht."}},
 {t:{es:"Copa sin competencia",en:"Crown out of competition",fr:"Houppier hors concurrence",de:"Krone außer Konkurrenz"},
  d:{es:"La parte de la copa que recibe luz plena. Se dejan fuera las zonas bajas y laterales sombreadas por los vecinos: ahí es normal que mueran ramas.",en:"The part of the crown in full light. Lower and side zones shaded by neighbours are left out: branch death there is normal.",fr:"La partie du houppier en pleine lumière. On exclut les zones basses et latérales ombragées par les voisins : la mort de branches y est normale.",de:"Der voll belichtete Kronenteil. Untere und seitliche, von Nachbarn beschattete Zonen bleiben außer Betracht: dort ist Astabsterben normal."}},
 {t:{es:"Mortalidad anormal",en:"Abnormal mortality",fr:"Mortalité anormale",de:"Abnorme Mortalität"},
  d:{es:"Ramas muertas que no se explican ni por la sombra ni por la vejez natural. Hay que saber dónde empieza la copa sin competencia y si el árbol es senescente.",en:"Dead branches explained neither by shade nor by natural ageing. You need to know where the crown out of competition begins and whether the tree is senescent.",fr:"Branches mortes que n'expliquent ni l'ombre ni le vieillissement naturel. Il faut savoir où commence le houppier hors concurrence et si l'arbre est sénescent.",de:"Tote Äste, die weder durch Schatten noch durch natürliche Alterung erklärbar sind. Man muss wissen, wo die Krone außer Konkurrenz beginnt und ob der Baum seneszent ist."}},
 {t:{es:"Ramificación normal y empobrecida",en:"Normal and impoverished branching",fr:"Ramification normale et appauvrie",de:"Normale und verarmte Verzweigung"},
  d:{es:"Normal: del eje principal a las ramillas se pasa poco a poco y el conjunto dibuja casi una pirámide. Empobrecida: solo ramillas cortas (columna), ejes largos sin ramas (hilo) u horquillas muy juntas.",en:"Normal: the change from main axis to twigs is gradual and the outline is almost a pyramid. Impoverished: only short twigs (column), long unbranched axes (string) or closely packed forks.",fr:"Normale : on passe peu à peu de l'axe principal aux ramilles et l'ensemble dessine presque une pyramide. Appauvrie : ramilles courtes seules (colonne), axes longs non ramifiés (ficelle) ou fourches serrées.",de:"Normal: der Übergang von der Hauptachse zu den Zweigen ist allmählich, der Umriss fast pyramidal. Verarmt: nur Kurztriebe (Säule), lange unverzweigte Achsen (Schnur) oder dichte Gabeln."}},
 {t:{es:"Ejes en hilo (o en cordón)",en:"String-like axes",fr:"Axes en ficelles",de:"Schnurartige Achsen"},
  d:{es:"Ejes finos y flexibles, del mismo grosor en toda su longitud, sin ramas ni frutos. Pueden ser muy viejos. Forman la meseta aplanada del pino senescente.",en:"Thin, flexible axes of even thickness, without branches or fruit. They can be very old. They form the flat plateau of the senescent pine.",fr:"Axes fins et souples, d'épaisseur constante, sans rameaux ni fruits. Ils peuvent être très vieux. Ils forment le plateau aplani du pin sénescent.",de:"Dünne, biegsame Achsen gleichbleibender Stärke, ohne Zweige und Früchte. Sie können sehr alt sein. Sie bilden das flache Plateau der seneszenten Kiefer."}},
 {t:{es:"Cortina de ramillas",en:"Twig drapery",fr:"Draperie",de:"Zweigvorhang"},
  d:{es:"Generaciones de ramillas que se van renovando a lo largo de una rama. En abetos, píceas y Douglas sanos tapan casi todo el tronco.",en:"Generations of twigs renewed along a branch. In healthy firs, spruces and Douglas firs they hide almost the whole trunk.",fr:"Générations de ramilles qui se renouvellent le long d'une branche. Chez les sapins, épicéas et douglas sains, elles cachent presque tout le tronc.",de:"Zweiggenerationen, die sich entlang eines Astes erneuern. Bei gesunden Tannen, Fichten und Douglasien verdecken sie fast den ganzen Stamm."}},
 {t:{es:"Flecha",en:"Leader",fr:"Flèche",de:"Leittrieb"},
  d:{es:"En coníferas, la parte alta del tronco con sus seis últimos pisos de ramas.",en:"In conifers, the top of the trunk with its six uppermost branch tiers.",fr:"Chez les conifères, le haut du tronc avec ses six derniers étages de branches.",de:"Bei Nadelbäumen der oberste Stammteil mit den sechs letzten Aststockwerken."}},
 {t:{es:"Módulo",en:"Module",fr:"Module",de:"Modul"},
  d:{es:"Tramo de eje, con ramas o sin ellas, construido por una sola yema.",en:"Stretch of axis, branched or not, built by a single bud.",fr:"Portion d'axe, ramifiée ou non, construite par un seul bourgeon.",de:"Achsenabschnitt, verzweigt oder nicht, der von einer einzigen Knospe gebildet wird."}},
];
/* términos del glosario que son a la vez dendromarcadores: índice en GLOSS → marcador */
const GDMA={5:"Arcures",8:"Dominance apicale",10:"Axes dédifférenciés",17:"Mortalité anormale",18:"Ramification normale et appauvrie",19:"Axes en ficelles",20:"Draperies"};
let glossOnly=false;
function glossEntries(){
  const L=LANG, o=L==='fr'?'es':'fr', used=new Set(Object.values(GDMA));
  const a=GLOSS.map((x,i)=>({n:x.t[L]||x.t.es, sub:x.t[o], d:x.d[L]||x.d.es, dma:GDMA[i]||'', fig:GSVG.gloss(i,x.t[L]||x.t.es), ix:plain(['es','en','fr','de'].map(l=>x.t[l]+' '+x.d[l]).join(' ')+' '+(ALIAS[x.t.fr]||''))}));
  DMA.forEach(g=>g.items.forEach(it=>{ const x=dmaTr(it);
    if(used.has(it.fr)){ const e=a.find(y=>y.dma===it.fr); e.ix+=' '+dmaIndex(it); return; }
    a.push({n:x.n, sub:L==='fr'?it.n:it.fr, d:x.d, dma:it.fr, fig:GSVG.dma(it.fr,x.n), ix:dmaIndex(it)}); }));
  return a.sort((p,q)=>p.n.localeCompare(q.n,L));
}
function openDMA(fr){
  clearSearch('dmaSearch',renderDMA); go('dma');
  const d=[...document.querySelectorAll('#dmaList .dma')].find(x=>x.dataset.fr===fr);
  if(d){ d.open=true; d.scrollIntoView({block:'center'}); }
}
function renderGloss(filter){
  const el=document.getElementById('glossList'); if(!el) return;
  const inp=document.getElementById('glossSearch'); if(typeof filter!=='string') filter=inp?inp.value:'';
  const f=plain(filter.trim()), all=glossEntries(), nd=all.filter(x=>x.dma).length, base=glossOnly?all.filter(x=>x.dma):all, l=base.filter(x=>!f||x.ix.includes(f)), o=LANG==='fr'?'ES':'FR';
  document.getElementById('glossTabs').innerHTML=[[false,t('gl_all'),all.length],[true,t('gl_dma'),nd]].map(x=>`<button type="button" class="gl-tab${x[0]===glossOnly?' on':''}" aria-pressed="${x[0]===glossOnly}" data-o="${x[0]?1:0}">${x[1]} (${x[2]})</button>`).join('');
  document.querySelectorAll('#glossTabs .gl-tab').forEach(b=>b.onclick=()=>{ glossOnly=b.dataset.o==='1'; renderGloss(); });
  const cl=document.getElementById('glossCount'); cl.innerHTML=f?countLine(l.length,base.length,'gl_n'):''; const ab=cl.querySelector('[data-all]'); if(ab) ab.onclick=()=>clearSearch('glossSearch',renderGloss);
  document.getElementById('glossLeg').innerHTML=[['a','dl_k'],['b','dl_r'],['c','dl_x'],['d','dl_y']].map(x=>`<li><i class="${x[0]}"></i>${t(x[1])}</li>`).join(''); document.getElementById('glossAuth').textContent=t('dl_auth');
  el.innerHTML=l.map(x=>`<div class="principle gl-item"><div class="gl-top"><div class="gl-fig">${x.fig}</div><div><b>${x.n}</b><span class="gl-sub"><i class="lg">${o}</i> ${x.sub}</span></div></div><p>${x.d}</p>${x.dma?`<button type="button" class="gl-go" data-dma="${esc(x.dma)}">${t('gl_go')} ›</button>`:''}</div>`).join('')||`<p class="muted" style="font-size:13px; text-align:center; padding:20px">${t('no_match')}</p>`;
  el.querySelectorAll('[data-dma]').forEach(b=>b.onclick=()=>openDMA(b.dataset.dma));
}

/* ---- enlaces a glosario dentro de las preguntas de la clave ---- */
const GLINK = [
  {re:/suplentes?|suppl[eé]ants?|substitute shoots?|ersatztrieb(?:en?)?/i, g:3},
  {re:/ort[oó]trop\w*/i, g:0},
  {re:/plagi[oó]trop\w*/i, g:1},
  {re:/age[oó]trop\w*|ag[eé]otrop\w*/i, g:2},
  {re:/arcadas?|arcures?|\barches\b|bogenäste?/i, g:5},
  {re:/toc[oó]n(?:es)?|chicots?/i, g:6},
  {re:/copa de origen|houppiers?|original crown|ursprungskrone/i, g:7},
  {re:/dominancia apical|apical dominance|dominance apicale|apikaldominanz/i, g:8},
  {re:/desdifer\w*|dédifférenci\w*|dédifférenci\w*|redifferenzi\w*/i, g:10},
  {re:/r[eé]it[eé]r\w*|reiterat\w*|reiteration/i, g:4},
  {re:/colonias?|colony|colonie|kolonie/i, g:12},
  {re:/repliegue|\bfallback\b|\brepli\b/i, g:13}, {re:/cimitas?|sub-crowns?|cimettes?|teilkronen?/i, g:14}, {re:/horquillas? maestras?|main forks?|fourches? maîtresses?|hauptgabelung(?:en)?/i, g:15},
  {re:/sin competencia|out of competition|hors concurrence|außer konkurrenz/i, g:16}, {re:/mortalidad anormal|abnormal mortality|mortalité anormale|abnorme[rn]? mortalität/i, g:17},
  {re:/ramificación (?:normal|empobrecida)|(?:normal|impoverished) branching|ramification (?:normale|appauvrie)|bien ramifiés?|(?:normale[rn]?|verarmte[rn]?) verzweigung/i, g:18},
  {re:/ejes en hilo|string-like axes|axes en ficelles|schnurartigen? achsen/i, g:19}, {re:/\bflecha\b|\bleader\b|\bflèche\b|\bleittrieb\b/i, g:21}, {re:/módulos?|modules?|modul(?:en?)?\b/i, g:22},
  {re:/cortinas? de ramillas|twig draper(?:y|ies)|draperies?|zweigvorh[aä]nge?n?/i, g:20}, {re:/descenso de cima|crown retrenchment|descente de cime|kronenabsenkung/i, g:11},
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
  pop.innerHTML=`<div class="gp-card"><b>${it.t[LANG]||it.t.es}</b><span class="gl-sub"><i class="lg">${LANG==='fr'?'ES':'FR'}</i> ${it.t[LANG==='fr'?'es':'fr']}</span><div class="gl-fig">${GSVG.gloss(g,it.t[LANG]||it.t.es)}</div><p>${it.d[LANG]||it.d.es}</p><button class="gp-x" id="gpX">×</button></div>`;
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
  h:{es:"Cabezas de gato, bola, cortina, pérgola…",en:"Pollard heads, ball, curtain, arbour…",fr:"Têtes de chat, boule, rideau, tonnelle…",de:"Schnittköpfe, Kugel, Vorhang, Laube…"}},
 kept:{t:"forme entretenue",es:"¿Se sigue manteniendo esa forma con podas?",en:"Is that form still maintained by pruning?",fr:"Cette forme est-elle encore entretenue par la taille ?",de:"Wird diese Form noch durch Schnitt erhalten?"},
 domgr:{t:"dominance · groupes de suppléants",es:"Suplentes nacidos en los antiguos cortes: ¿unos grupos dominan ya claramente sobre otros?",en:"Substitute shoots arising from old cuts: do some groups already clearly dominate others?",fr:"Suppléants issus des anciennes coupes : certains groupes dominent-ils déjà nettement ?",de:"Ersatztriebe aus alten Schnitten: dominieren einige Gruppen bereits deutlich?"},
 dens:{t:"densité des suppléants co-dominants",es:"¿La densidad de suplentes codominantes es moderada (5 por m² o menos)?",en:"Is the density of co-dominant substitute shoots moderate (5 per m² or fewer)?",fr:"Y a-t-il au plus 5 suppléants co-dominants par m² (densité modérée) ?",de:"Ist die Dichte mitherrschender Ersatztriebe mäßig (höchstens 5 pro m²)?"},
 fmort:{t:"mortalité anormale",es:"Estructura principal de la copa: ¿hay mortalidad anormal?",en:"Main crown framework: is there abnormal mortality?",fr:"Dans la charpente, observe-t-on de la mortalité anormale ?",de:"Kronengerüst: gibt es abnorme Mortalität?"},
 annual:{t:"taille d'entretien annuelle",es:"¿La poda de mantenimiento es anual?",en:"Is maintenance pruning done every year?",fr:"L'entretien par la taille a-t-il lieu chaque année ?",de:"Erfolgt der Pflegeschnitt jährlich?"},
 indr:{t:"ramification normale",es:"Suplentes que brotan tras la poda: ¿tienen ramificación normal?",en:"Substitute shoots sprouting after pruning: is their branching normal?",fr:"Les suppléants nés après la taille se ramifient-ils normalement ?",de:"Ersatztriebe nach dem Schnitt: ist ihre Verzweigung normal?",
  h:{es:"Responda cuando hayan pasado 2-3 años desde la última poda.",en:"Answer only 2-3 years after the last pruning.",fr:"Ne répondre que 2 à 3 ans après la dernière taille.",de:"Erst 2-3 Jahre nach dem letzten Schnitt beantworten."}},
 frelay:{t:"suppléants orthotropes, plagiotropes",es:"Zonas con mortalidad anormal: ¿las relevan suplentes ortótropos o plagiótropos con ramificación normal?",en:"Zones of abnormal mortality: are they relayed by orthotropic or plagiotropic substitute shoots with normal branching?",fr:"Les zones mortes sont-elles relayées par des suppléants orthotropes ou plagiotropes bien ramifiés ?",de:"Zonen abnormer Mortalität: werden sie durch ortho- oder plagiotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 f75:{t:"têtes de chat · chicots",es:"Cabezas de gato o caras recortadas: ¿la mortalidad y los huecos por tocones ocupan el 75 % o más?",en:"Pollard heads or clipped faces: do mortality and gaps from stubs take up 75 % or more?",fr:"Têtes de chat ou faces taillées : mortalité et vides dus aux chicots atteignent-ils 75 % ?",de:"Schnittköpfe oder geschnittene Flächen: nehmen Mortalität und Lücken durch Stummel 75 % oder mehr ein?"},
 topped:{t:"forme étêtée",es:"¿Es un desmochado reciente, o hay un salto brusco de grosor entre los suplentes y las heridas de corte?",en:"Is it recently topped, or is there an abrupt diameter jump between substitute shoots and cutting wounds?",fr:"L'étêtage est-il récent, ou le diamètre change-t-il brutalement entre plaies et suppléants ?",de:"Wurde er kürzlich gekappt, oder gibt es einen abrupten Durchmessersprung zwischen Ersatztriebe und Schnittwunden?"},
 fork:{t:"fourches maîtresses",es:"¿El tronco se divide en una o varias horquillas maestras?",en:"Does the trunk divide into one or more main forks?",fr:"Le tronc se divise-t-il en une ou plusieurs fourches maîtresses ?",de:"Teilt sich der Stamm in eine oder mehrere Hauptgabelungen?",
  h:{es:"Si no las tiene, se trata como árbol joven.",en:"If not, it is treated as a young tree.",fr:"Sinon, il est traité comme un arbre jeune.",de:"Wenn nicht, gilt er als junger Baum."}},
 erep:{t:"suppléants orthotropes et plagiotropes",es:"¿La copa de origen se está reemplazando por suplentes ortótropos y plagiótropos con ramificación normal?",en:"Is the original crown being replaced by orthotropic and plagiotropic substitute shoots with normal branching?",fr:"Des suppléants orthotropes et plagiotropes bien ramifiés remplacent-ils le houppier d'origine ?",de:"Wird die Ursprungskrone durch ortho- und plagiotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 ecrown2:{t:"2e houppier",es:"Suplentes ortótropos y plagiótropos con ramificación normal: ¿forman una segunda copa estructurada, encajada en la de origen o por debajo?",en:"Orthotropic and plagiotropic substitute shoots with normal branching: do they form a structured second crown, nested in the original one or below it?",fr:"Les suppléants bien ramifiés construisent-ils un second houppier, dans l'ancien ou plus bas ?",de:"Ortho- und plagiotrope Ersatztriebe mit normaler Verzweigung: bilden sie eine strukturierte zweite Krone, in der ursprünglichen oder darunter?"},
 erecent:{t:"étêtage récent",es:"¿Se desmochó hace 1 año o menos?",en:"Was it topped 1 year ago or less?",fr:"A-t-il été étêté il y a un an au plus ?",de:"Wurde er vor höchstens 1 Jahr gekappt?"},
 /* comunes a frondosas */
 abs:{t:"suppléants absents",es:"Árbol entero: ¿no hay suplentes, o casi no hay?",en:"Whole tree: are substitute shoots absent or almost absent?",fr:"Sur l'ensemble de l'arbre, manque-t-il (presque) tout suppléant ?",de:"Ganzer Baum: fehlen Ersatztriebe ganz oder fast ganz?"},
 s25:{t:"plagiotropes, orthotropes · ramification normale",es:"Espacio que ocupan los suplentes: ¿más del 25 % son plagiótropos y ortótropos con ramificación normal?",en:"Space taken up by substitute shoots: are more than 25 % plagiotropic and orthotropic with normal branching?",fr:"Parmi les suppléants, les plagiotropes et orthotropes bien ramifiés dépassent-ils 25 % de l'espace ?",de:"Von Ersatztriebe eingenommener Raum: sind mehr als 25 % plagio- und orthotrop mit normaler Verzweigung?",
  h:{es:"Si la mayoría son ageótropos (finos, en ramillete, sin dirección), responda «No».",en:"If most are ageotropic (thin, tufted, without direction), answer 'No'.",fr:"Si la plupart sont agéotropes (grêles, en bouquet), répondre « Non ».",de:"Wenn die meisten ageotrop sind (dünn, büschelig, richtungslos), „Nein“ wählen."}},
 crown2:{t:"2e houppier",es:"¿Se está formando una segunda copa estructurada, encajada en la de origen o por debajo de ella?",en:"Is a structured second crown forming, nested in the original one or below it?",fr:"Un second houppier structuré se construit-il, dans l'ancien ou plus bas ?",de:"Bildet sich eine strukturierte zweite Krone, in der ursprünglichen oder darunter?"},
 top:{t:"sommet du tronc",es:"Punta del tronco: ¿está muerta, rota o cortada?",en:"Trunk tip: is it dead, broken or cut?",fr:"La pointe du tronc est-elle morte, cassée ou coupée ?",de:"Stammspitze: ist sie tot, gebrochen oder geschnitten?"},
 mod12p:{t:"module sommital",es:"Último módulo de la punta del tronco: ¿es de tipo 1 o 2?",en:"Last module at the trunk tip: is it type 1 or 2?",fr:"Le dernier module du tronc est-il de type 1 ou 2 ?",de:"Letztes Modul der Stammspitze: ist es Typ 1 oder 2?",
  h:{es:"Plátano, en su 2.º año: 1 solo vegetativo · 2 frutos y ramas · 3 frutos y relevo de verano · 4 un fruto sin relevo · 5 masculino.",en:"Plane, 2nd year: 1 vegetative only · 2 fruits and branches · 3 fruits and summer relay · 4 one fruit, no relay · 5 male.",fr:"Platane, 2e année : 1 végétatif · 2 fruits et rameaux · 3 fruits et relais estival · 4 un fruit, pas de relais · 5 mâle.",de:"Platane, 2. Jahr: 1 nur vegetativ · 2 Früchte und Äste · 3 Früchte und Sommertrieb · 4 eine Frucht ohne Folgetrieb · 5 männlich."}},
 mod12c:{t:"module sommital",es:"Último módulo de la punta del tronco: ¿es de tipo 1 o 2?",en:"Last module at the trunk tip: is it type 1 or 2?",fr:"Le dernier module du tronc est-il de type 1 ou 2 ?",de:"Letztes Modul der Stammspitze: ist es Typ 1 oder 2?",
  h:{es:"Castaño, en su 2.º año: 1 solo vegetativo · 2 castañas y ramas · 3 castañas y relevo por debajo · 4 masculino.",en:"Chestnut, 2nd year: 1 vegetative only · 2 chestnuts and branches · 3 chestnuts and relay below · 4 male.",fr:"Châtaignier, 2e année : 1 végétatif · 2 châtaignes et rameaux · 3 châtaignes et relais plus bas · 4 mâle.",de:"Kastanie, 2. Jahr: 1 nur vegetativ · 2 Kastanien und Äste · 3 Kastanien und Folgetrieb darunter · 4 männlich."}},
 nodom:{t:"dominance apicale",es:"Punta del árbol: ¿solo hay módulos de tipo 4 o 5, sin dominancia apical?",en:"Tree top: are there only type 4 or 5 modules, without apical dominance?",fr:"La cime ne porte-t-elle que des modules de type 4 ou 5, sans dominance apicale ?",de:"Baumspitze: gibt es nur Module vom Typ 4 oder 5, ohne Apikaldominanz?"},
 dom:{t:"dominance apicale",es:"Punta del árbol: ¿hay una dominancia apical clara?",en:"Tree top: is apical dominance clear?",fr:"La dominance apicale est-elle claire à la cime ?",de:"Baumspitze: ist die Apikaldominanz deutlich?"},
 tops:{t:"suppléants orthotropes",es:"Punta del tronco: ¿hay uno o más suplentes ortótropos con ramificación normal?",en:"Trunk tip: are there one or more orthotropic substitute shoots with normal branching?",fr:"Au moins un suppléant orthotrope bien ramifié est-il présent en haut du tronc ?",de:"Stammspitze: gibt es einen oder mehrere orthotrope Ersatztriebe mit normaler Verzweigung?"},
 recent:{t:"mortalité ou cassure récente",es:"La muerte, la rotura o el corte del tronco, ¿ocurrió hace 1 año o menos?",en:"Did the trunk die, break or get cut 1 year ago or less?",fr:"La mort, la casse ou la coupe du tronc date-t-elle d'un an au plus ?",de:"Liegt Absterben, Bruch oder Schnitt des Stamms höchstens 1 Jahr zurück?"},
 relay:{t:"suppléants orthotropes",es:"¿Relevan al tronco uno o más suplentes ortótropos con ramificación normal?",en:"Is the trunk relayed by one or more orthotropic substitute shoots with normal branching?",fr:"Au moins un suppléant orthotrope bien ramifié prend-il le relais du tronc ?",de:"Wird der Stamm durch einen oder mehrere orthotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 vert:{t:"verticales et rectilignes",es:"Ramas de la cima de la copa de origen: ¿son verticales y rectas?",en:"Top branches of the original crown: are they vertical and straight?",fr:"Les branches de la cime d'origine montent-elles droit, à la verticale ?",de:"Obere Äste der Ursprungskrone: sind sie senkrecht und gerade?",
  h:{es:"Sirve para saber el estadio. Si no se puede ver, elija «No puedo saberlo»: se valora el estado sin precisar el estadio.",en:"This tells the stage. If it cannot be seen, choose 'Can't tell': the state is assessed without a stage.",fr:"Indique le stade. Si c'est invisible, choisir « Impossible à dire » : l'état est évalué sans stade.",de:"Zeigt das Stadium. Falls nicht sichtbar, „Nicht erkennbar“ wählen: der Zustand wird ohne Stadium bewertet."}},
 arcA:{t:"arcures affaissées",es:"Ramas de la cima: ¿forman arcadas hundidas?",en:"Top branches: do they form sagging arches?",fr:"Les branches de la cime retombent-elles en arcures affaissées ?",de:"Obere Äste: bilden sie abgesackte Bogenäste?",
  h:{es:"Arcadas: ejes curvados hacia abajo y superpuestos. En la cima indican senescencia.",en:"Arches: overlapping axes bent downwards. At the top they mean senescence.",fr:"Arcures : axes courbés vers le bas et superposés. À la cime, signe de sénescence.",de:"Bogenäste: übereinanderliegende, nach unten gebogene Achsen. Im Gipfel Zeichen der Seneszenz."}},
 arc5:{t:"arcures · modules de type 5",es:"Ramas de la cima: ¿forman arcadas hechas de módulos de tipo 5 (masculinos)?",en:"Top branches: do they form arches made of type 5 (male) modules?",fr:"À la cime, les arcures sont-elles faites de modules mâles (type 5) ?",de:"Obere Äste: bilden sie Bogenäste aus Modulen vom Typ 5 (männlich)?",
  h:{es:"Arcadas: ejes curvados hacia abajo y superpuestos. En la cima indican senescencia.",en:"Arches: overlapping axes bent downwards. At the top they mean senescence.",fr:"Arcures : axes courbés vers le bas et superposés. À la cime, signe de sénescence.",de:"Bogenäste: übereinanderliegende, nach unten gebogene Achsen. Im Gipfel Zeichen der Seneszenz."}},
 arc4:{t:"arcures · modules de type 4",es:"Ramas de la cima: ¿forman arcadas hechas de módulos de tipo 4 (masculinos)?",en:"Top branches: do they form arches made of type 4 (male) modules?",fr:"À la cime, les arcures sont-elles faites de modules mâles (type 4) ?",de:"Obere Äste: bilden sie Bogenäste aus Modulen vom Typ 4 (männlich)?",
  h:{es:"Arcadas: ejes curvados hacia abajo y superpuestos. En la cima indican senescencia.",en:"Arches: overlapping axes bent downwards. At the top they mean senescence.",fr:"Arcures : axes courbés vers le bas et superposés. À la cime, signe de sénescence.",de:"Bogenäste: übereinanderliegende, nach unten gebogene Achsen. Im Gipfel Zeichen der Seneszenz."}},
 h25:{t:"hors concurrence · vides · chicots",es:"Mitad superior de la copa de origen, sin competencia: ¿la mortalidad y los huecos por tocones ocupan el 25 % o más?",en:"Upper half of the original crown, out of competition: do mortality and gaps from stubs take up 25 % or more?",fr:"En haut du houppier d'origine, hors concurrence, mortalité et vides dus aux chicots atteignent-ils 25 % ?",de:"Obere Hälfte der Ursprungskrone, außer Konkurrenz: nehmen Mortalität und Lücken durch Stummel 25 % oder mehr ein?",
  h:{es:"No cuente lo muerto por sombra de los vecinos. Tocón: rama rota o cortada de más de 3 cm con la herida sin cerrar.",en:"Do not count what died from neighbours' shade. Stub: branch over 3 cm, broken or cut, with an open wound.",fr:"Ne pas compter ce qui est mort à l'ombre des voisins. Chicot : branche de plus de 3 cm, plaie non refermée.",de:"Durch Beschattung Abgestorbenes nicht zählen. Stummel: gebrochener oder geschnittener Ast über 3 cm mit offener Wunde."}},
 ramok:{t:"ramification normale / appauvrie",es:"Ramas de la cima: ¿tienen ramificación normal? (se toleran unas pocas empobrecidas)",en:"Top branches: is branching normal? (a few impoverished ones are tolerated)",fr:"Les branches de la cime se ramifient-elles normalement, à quelques exceptions près ?",de:"Obere Äste: ist die Verzweigung normal? (einige verarmte sind zulässig)",
  h:{es:"Empobrecida: eje con solo ramillas cortas, ejes largos sin ramificar o pérdida de dominancia apical.",en:"Impoverished: axis with only short twigs, long unbranched axes, or loss of apical dominance.",fr:"Appauvrie : axe à ramilles courtes seulement, axes longs non ramifiés ou perte de dominance apicale.",de:"Verarmt: Achse nur mit Kurztrieben, lange unverzweigte Achsen oder Verlust der Apikaldominanz."}},
 poor50:{t:"ramifications appauvries · suppléants orthotropes",es:"Ramificaciones empobrecidas: ¿más del 50 % están relevadas por suplentes ortótropos con ramificación normal?",en:"Impoverished branchings: are more than 50 % relayed by orthotropic substitute shoots with normal branching?",fr:"Des suppléants orthotropes bien ramifiés relaient-ils plus de la moitié des ramifications appauvries ?",de:"Verarmte Verzweigungen: werden mehr als 50 % durch orthotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 vol50:{t:"suppléants orthotropes · ramification normale",es:"¿Más del 50 % del volumen de la copa de origen se está reemplazando por suplentes ortótropos con ramificación normal?",en:"Is more than 50 % of the original crown volume being replaced by orthotropic substitute shoots with normal branching?",fr:"Des suppléants orthotropes bien ramifiés remplacent-ils plus de la moitié du houppier d'origine ?",de:"Werden mehr als 50 % des Volumens der Ursprungskrone durch orthotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 low50:{t:"zones dépérissantes · ramification normale",es:"Por debajo de las zonas que decaen: ¿quedan ramas de origen con al menos un 50 % de ramificación normal?",en:"Below the declining zones: are there original branches with at least 50 % normal branching?",fr:"Plus bas que les zones dépérissantes, des branches d'origine gardent-elles 50 % de ramification normale ?",de:"Unterhalb der absterbenden Zonen: gibt es Ursprungsäste mit mindestens 50 % normaler Verzweigung?"},
 /* abeto, Douglas, pícea */
 dmort:{t:"mortalité anormale · microphyllie",es:"Copa de origen, sin competencia: ¿hay mortalidad anormal, huecos por tocones, color anormal u hojas anormalmente pequeñas?",en:"Original crown, out of competition: is there abnormal mortality, gaps from stubs, abnormal colour or abnormally small needles?",fr:"Hors concurrence, voit-on mortalité anormale, vides, couleur anormale ou aiguilles trop petites ?",de:"Ursprungskrone, außer Konkurrenz: gibt es abnorme Mortalität, Lücken durch Stummel, abnorme Färbung oder abnorm kleine Nadeln?"},
 smort:{t:"mortalité anormale · coloration anormale",es:"Copa sin competencia: ¿hay mortalidad anormal o follaje de color anormal?",en:"Crown out of competition: is there abnormal mortality or abnormally coloured foliage?",fr:"Hors concurrence, voit-on de la mortalité anormale ou une couleur anormale du feuillage ?",de:"Krone außer Konkurrenz: gibt es abnorme Mortalität oder abnorm gefärbtes Laub?"},
 hide:{t:"feuillage · flèche",es:"Ramas bajo la flecha, sin competencia: ¿su follaje tapa casi todo el tronco?",en:"Branches below the leader, out of competition: does their foliage hide almost the whole trunk?",fr:"Sous la flèche, hors concurrence, le tronc est-il presque entièrement masqué par le feuillage ?",de:"Äste unter dem Leittrieb, außer Konkurrenz: verdeckt ihr Laub fast den ganzen Stamm?",
  h:{es:"Flecha: los seis últimos pisos de ramas de la cima.",en:"Leader: the six uppermost tiers of branches.",fr:"Flèche : les six étages de branches les plus hauts.",de:"Leittrieb: die sechs obersten Aststockwerke."}},
 lead:{t:"flèche",es:"Flecha: ¿está muerta, rota o cortada, con más del 75 % sin hojas o con color anormal?",en:"Leader: is it dead, broken or cut, more than 75 % defoliated, or abnormally coloured?",fr:"La flèche est-elle morte, cassée, dégarnie à plus de 75 % ou de couleur anormale ?",de:"Leittrieb: ist er tot, gebrochen oder geschnitten, zu über 75 % entnadelt oder abnorm gefärbt?",
  h:{es:"Flecha: los seis últimos pisos de ramas de la cima.",en:"Leader: the six uppermost tiers of branches.",fr:"Flèche : les six étages de branches les plus hauts.",de:"Leittrieb: die sechs obersten Aststockwerke."}},
 plag:{t:"suppléants plagiotropes",es:"Ramas y tronco sin competencia: ¿tienen suplentes plagiótropos con ramificación normal?",en:"Branches and trunk out of competition: do they bear plagiotropic substitute shoots with normal branching?",fr:"Hors concurrence, branches et tronc portent-ils des suppléants plagiotropes bien ramifiés ?",de:"Äste und Stamm außer Konkurrenz: tragen sie plagiotrope Ersatztriebe mit normaler Verzweigung?"},
 many:{t:"nombreux",es:"¿Son numerosos?",en:"Are they numerous?",fr:"Y en a-t-il beaucoup ?",de:"Sind sie zahlreich?",
  h:{es:"Numerosos: en más de la mitad de las ramas y cubriendo más de un cuarto de su longitud; en el tronco, cuando lo tapan.",en:"Numerous: on more than half of the branches, covering over a quarter of their length; on the trunk, when they hide it.",fr:"Beaucoup : sur plus d'une branche sur deux et plus du quart de leur longueur ; sur le tronc, s'ils le masquent.",de:"Zahlreich: an mehr als der Hälfte der Äste und über mehr als ein Viertel ihrer Länge; am Stamm, wenn sie ihn verdecken."}},
 def75:{t:"déficit foliaire",es:"Copa entera: ¿falta el 75 % o más del follaje?",en:"Whole crown: is 75 % or more of the foliage missing?",fr:"Manque-t-il au moins 75 % du feuillage sur tout le houppier ?",de:"Ganze Krone: fehlen 75 % oder mehr des Laubs?"},
 leadrel:{t:"flèche relayée · suppléants orthotropes",es:"¿Relevan a la flecha uno o más suplentes ortótropos con ramificación normal?",en:"Is the leader relayed by one or more orthotropic substitute shoots with normal branching?",fr:"Au moins un suppléant orthotrope bien ramifié remplace-t-il la flèche ?",de:"Wird der Leittrieb durch einen oder mehrere orthotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 anyop:{t:"suppléants orthotropes ou plagiotropes",es:"Árbol entero: ¿hay suplentes ortótropos o plagiótropos con ramificación normal?",en:"Whole tree: are there orthotropic or plagiotropic substitute shoots with normal branching?",fr:"Trouve-t-on sur l'arbre des suppléants orthotropes ou plagiotropes bien ramifiés ?",de:"Ganzer Baum: gibt es ortho- oder plagiotrope Ersatztriebe mit normaler Verzweigung?"},
 notch:{t:"échancrures du feuillage",es:"Copa bajo la flecha, sin competencia: ¿los entrantes del follaje llegan hasta el tronco?",en:"Crown below the leader, out of competition: do the foliage notches reach the trunk?",fr:"Sous la flèche, hors concurrence, les creux du feuillage vont-ils jusqu'au tronc ?",de:"Krone unter dem Leittrieb, außer Konkurrenz: reichen die Laubeinschnitte bis zum Stamm?"},
 twigs:{t:"rameaux",es:"Ramas sin competencia: ¿llevan ramillas en toda su longitud?",en:"Branches out of competition: do they bear twigs along their whole length?",fr:"Hors concurrence, les branches sont-elles garnies de rameaux d'un bout à l'autre ?",de:"Äste außer Konkurrenz: tragen sie Zweige auf ganzer Länge?"},
 twiglen:{t:"longueur des rameaux",es:"¿Las ramillas son más largas cuanto más cerca del tronco?",en:"Do the twigs get longer towards the trunk?",fr:"Les rameaux s'allongent-ils en se rapprochant du tronc ?",de:"Werden die Zweige zum Stamm hin länger?"},
 eplag:{t:"axes dédifférenciés · suppléants plagiotropes",es:"Esas ramas, ¿llevan ejes desdiferenciados o suplentes plagiótropos con ramificación normal?",en:"Do those branches bear dedifferentiated axes or plagiotropic substitute shoots with normal branching?",fr:"Ces branches ont-elles des axes dédifférenciés ou des suppléants plagiotropes bien ramifiés ?",de:"Tragen diese Äste dedifferenzierte Achsen oder plagiotrope Ersatztriebe mit normaler Verzweigung?"},
 eleadrel:{t:"axes dédifférenciés · suppléants orthotropes",es:"¿Relevan a la flecha ejes desdiferenciados o suplentes ortótropos con ramificación normal?",en:"Is the leader relayed by dedifferentiated axes or orthotropic substitute shoots with normal branching?",fr:"Un axe dédifférencié ou un suppléant orthotrope bien ramifié remplace-t-il la flèche ?",de:"Wird der Leittrieb durch dedifferenzierte Achsen oder orthotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 eany:{t:"axes dédifférenciés · suppléants",es:"Árbol entero: ¿hay ejes desdiferenciados o suplentes (plagiótropos u ortótropos) con ramificación normal?",en:"Whole tree: are there dedifferentiated axes or substitute shoots (plagio- or orthotropic) with normal branching?",fr:"Trouve-t-on sur l'arbre des axes dédifférenciés ou des suppléants bien ramifiés ?",de:"Ganzer Baum: gibt es dedifferenzierte Achsen oder Ersatztriebe (plagio- oder orthotrop) mit normaler Verzweigung?"},
 deadbr:{t:"branche entièrement morte",es:"Copa sin competencia: ¿hay al menos una rama completamente muerta?",en:"Crown out of competition: is at least one branch completely dead?",fr:"Hors concurrence, une branche au moins est-elle morte en entier ?",de:"Krone außer Konkurrenz: ist mindestens ein Ast völlig abgestorben?"},
 sop:{t:"suppléants orthotropes ou plagiotropes",es:"Ramas y tronco sin competencia: ¿tienen suplentes ortótropos o plagiótropos con ramificación normal?",en:"Branches and trunk out of competition: do they bear orthotropic or plagiotropic substitute shoots with normal branching?",fr:"Hors concurrence, branches et tronc portent-ils des suppléants ortho- ou plagiotropes bien ramifiés ?",de:"Äste und Stamm außer Konkurrenz: tragen sie ortho- oder plagiotrope Ersatztriebe mit normaler Verzweigung?"},
 below:{t:"sous le houppier hors concurrence",es:"¿Los hay por debajo de la copa sin competencia?",en:"Are there any below the crown out of competition?",fr:"En trouve-t-on plus bas, dans la partie en concurrence ?",de:"Gibt es welche unterhalb der Krone außer Konkurrenz?"},
 /* pinos */
 string:{t:"plateau aplani · axes en ficelles",es:"Ramas de la cima: ¿forman una meseta aplanada hecha de ejes en hilo?",en:"Top branches: do they form a flat plateau made of string-like axes?",fr:"La cime est-elle un plateau aplani, fait d'axes en ficelles ?",de:"Obere Äste: bilden sie ein flaches Plateau aus schnurartigen Achsen?",
  h:{es:"Ejes en hilo: finos, blandos, casi sin ramificar. Es la forma del pino senescente.",en:"String-like axes: thin, limp, hardly branched. This is the senescent pine shape.",fr:"Axes en ficelles : fins, souples, presque sans rameaux. C'est la forme du pin sénescent.",de:"Schnurartige Achsen: dünn, schlaff, kaum verzweigt. So sieht eine seneszente Kiefer aus."}},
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
 cpoor50:{t:"ramifications appauvries · suppléants",es:"Ramificaciones empobrecidas: ¿más del 50 % están relevadas por suplentes ortótropos o plagiótropos con ramificación normal?",en:"Impoverished branchings: are more than 50 % relayed by orthotropic or plagiotropic substitute shoots with normal branching?",fr:"Des suppléants ortho- ou plagiotropes bien ramifiés relaient-ils plus de la moitié des ramifications appauvries ?",de:"Verarmte Verzweigungen: werden mehr als 50 % durch ortho- oder plagiotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 cvol50:{t:"suppléants orthotropes ou plagiotropes",es:"¿Más del 50 % del volumen de la copa de origen se está reemplazando por suplentes ortótropos o plagiótropos con ramificación normal?",en:"Is more than 50 % of the original crown volume being replaced by orthotropic or plagiotropic substitute shoots with normal branching?",fr:"Des suppléants ortho- ou plagiotropes bien ramifiés remplacent-ils plus de la moitié du houppier d'origine ?",de:"Werden mehr als 50 % des Volumens der Ursprungskrone durch ortho- oder plagiotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 /* alcornoque de dehesa: guía de Drénou y Piazzetta, 2022, p. 33-34 */
 dh25:{t:"imágenes 1 y 2 · tocones",es:"Mitad superior de la copa: ¿las ramas muertas y los huecos por tocones ocupan más del 25 %?",en:"Upper half of the crown: do dead branches and gaps from stubs take up more than 25 %?",fr:"En haut du houppier, branches mortes et vides dus aux chicots dépassent-ils 25 % ?",de:"Obere Kronenhälfte: nehmen tote Äste und Lücken durch Stummel mehr als 25 % ein?",
  h:{es:"Esta clave separa tres imágenes. 1: ramas originales sin podar. 2: suplentes nacidos tras la poda. 3: suplentes nuevos, posteriores al decaimiento. Aquí se miran la 1 y la 2.",en:"This key separates three images. 1: original unpruned branches. 2: substitute shoots born after pruning. 3: new substitute shoots, after the decline. Look at 1 and 2 here.",fr:"Cette clé sépare trois images. 1 : branches d'origine non taillées. 2 : suppléants nés après la taille. 3 : nouveaux suppléants, après le dépérissement. Regarder ici la 1 et la 2.",de:"Dieser Schlüssel trennt drei Bilder. 1: ursprüngliche, ungeschnittene Äste. 2: Ersatztriebe nach dem Schnitt. 3: neue Ersatztriebe nach dem Verfall. Hier 1 und 2 betrachten."}},
 dcim:{t:"imagen 2 · cimitas",es:"Parte alta de los suplentes de poda: ¿se divide en cimitas redondeadas, como una coliflor?",en:"Top of the post-pruning substitute shoots: does it divide into rounded sub-crowns, like a cauliflower?",fr:"Le haut des suppléants de taille se divise-t-il en cimettes arrondies, comme un chou-fleur ?",de:"Oberer Teil der Ersatztriebe nach dem Schnitt: gliedert er sich in rundliche Teilkronen wie ein Blumenkohl?",
  h:{es:"Si es así, esos suplentes ya han llegado al estadio maduro.",en:"If so, those shoots have already reached the mature stage.",fr:"Si oui, ces suppléants ont déjà atteint le stade mature.",de:"Wenn ja, haben diese Triebe bereits das reife Stadium erreicht."}},
 dcarc:{t:"cimitas · arqueadas colapsadas",es:"Cimitas: ¿están formadas por arcadas hundidas?",en:"Sub-crowns: are they made of sagging arches?",fr:"Les cimettes sont-elles faites d'arcures affaissées ?",de:"Teilkronen: bestehen sie aus abgesackten Bogenästen?"},
 dcram:{t:"cimitas · ramificación normal",es:"Cimitas: ¿tienen ramificación normal? (se toleran unas pocas empobrecidas)",en:"Sub-crowns: is branching normal? (a few impoverished ones are tolerated)",fr:"Les cimettes se ramifient-elles normalement, à quelques exceptions près ?",de:"Teilkronen: ist die Verzweigung normal? (einige verarmte sind zulässig)"},
 dcall:{t:"imágenes 1, 2 y 3",es:"Ramas y suplentes, en todo el árbol: ¿tienen ramificación empobrecida? (se toleran unas pocas normales)",en:"Branches and substitute shoots, whole tree: is branching impoverished? (a few normal ones are tolerated)",fr:"Sur tout l'arbre, branches et suppléants ont-ils une ramification appauvrie, à quelques exceptions près ?",de:"Äste und Ersatztriebe am ganzen Baum: ist die Verzweigung verarmt? (einige normale sind zulässig)"},
 dram:{t:"imagen 2 · ramificación normal",es:"Cima de los suplentes de poda: ¿tiene ramificación normal? (se toleran unas pocas empobrecidas)",en:"Top of the post-pruning shoots: is branching normal? (a few impoverished ones are tolerated)",fr:"La cime des suppléants de taille se ramifie-t-elle normalement, à quelques exceptions près ?",de:"Gipfel der Ersatztriebe nach dem Schnitt: ist die Verzweigung normal? (einige verarmte sind zulässig)"},
 dpoor:{t:"imágenes 2 y 3",es:"Ramificaciones empobrecidas de los suplentes de poda: ¿más de la mitad las relevan suplentes ortótropos nuevos con ramificación normal?",en:"Impoverished branchings of the post-pruning shoots: are more than half relayed by new orthotropic substitute shoots with normal branching?",fr:"De nouveaux suppléants orthotropes bien ramifiés relaient-ils plus de la moitié des ramifications appauvries ?",de:"Verarmte Verzweigungen der Schnitt-Ersatztriebe: werden mehr als die Hälfte durch neue orthotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 dvol:{t:"imágenes 2 y 3",es:"Suplentes de poda: ¿más de la mitad se está reemplazando por suplentes ortótropos nuevos con ramificación normal?",en:"Post-pruning shoots: is more than half being replaced by new orthotropic substitute shoots with normal branching?",fr:"De nouveaux suppléants orthotropes bien ramifiés remplacent-ils plus de la moitié des suppléants de taille ?",de:"Ersatztriebe nach dem Schnitt: wird mehr als die Hälfte durch neue orthotrope Ersatztriebe mit normaler Verzweigung ersetzt?"},
 dcrown:{t:"imagen 3 · 2ª copa",es:"Suplentes nuevos: ¿forman una segunda copa estructurada, encajada entre los de poda?",en:"New substitute shoots: do they form a structured second crown nested among the post-pruning ones?",fr:"Les nouveaux suppléants construisent-ils un second houppier au sein de ceux de la taille ?",de:"Neue Ersatztriebe: bilden sie eine strukturierte zweite Krone innerhalb der Schnitt-Ersatztriebe?",
  h:{es:"Estructurada: unos suplentes dominan y otros quedan dominados.",en:"Structured: some shoots dominate and others are dominated.",fr:"Structuré : certains suppléants dominent, d'autres sont dominés.",de:"Strukturiert: einige Triebe dominieren, andere werden dominiert."}},
 dfew:{t:"imagen 3 · ageótropos",es:"Suplentes nuevos: ¿casi no hay, o la mayoría son ageótropos, o plagiótropos con ramificación empobrecida?",en:"New substitute shoots: are they almost absent, mostly ageotropic, or plagiotropic with impoverished branching?",fr:"Les nouveaux suppléants sont-ils presque absents, surtout agéotropes, ou plagiotropes à ramification appauvrie ?",de:"Neue Ersatztriebe: fehlen sie fast, sind sie meist ageotrop oder plagiotrop mit verarmter Verzweigung?"},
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
 /* novena clave: no está en la guía de 2023, sino en la guía propia de la dehesa */
 dehesa:{title:{es:"Alcornoque de dehesa",en:"Cork oak in the dehesa",fr:"Chêne-liège de dehesa",de:"Korkeiche der Dehesa"},page:"33-34",cite:"Drénou y Piazzetta, 2022",pdf:'https://institutduliege.fr/wp-content/uploads/2023/07/Guia-ARCHI_Quercus-suber-dehesa_2022_ES.pdf',start:'n1',nodes:{
  n1:['alive','d1','=M'],
  d1:['dh25','r1','d2'],
  d2:['dcim','d3','d6'],
  d3:['dcarc','=Sn','d4'],
  d4:['dcram','=MR','d5'],
  d5:['dcall','=MI','=MS'],
  d6:['dram','=Ri1','d7'],
  d7:['dpoor','=Ri2-1','=S-1'],
  r1:['dvol','=Ri2-2','r2'],
  r2:['dcrown','=D','r3'],
  r3:['dfew','=I','=S-2']}},
};
const KEY_VER=20;   // versión de la app desde la que las claves siguen las oficiales
const kIdx={y:1,n:2,u:3};
/* estadio que acompaña a un código; el prefijo A vale para adultos y maduros */
function stageOfCode(code,stage){
  if(code==='M'||code==='C') return '—';
  if(code==='Mn') return 'Muerte natural';
  if(code==='Mp') return 'Muerte prematura';
  if(code==='Sn') return 'Senescente';
  if(/^M[RSI]$/.test(code)) return 'Maduro';
  if(/^(Ri|S-|D$|I$)/.test(code)) return SP_;                 // dehesa: los suplentes de poda ocultan el estadio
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
/* lv: key = Drénou (2025, p. 16) la nombra con la misma forma adulta que el roble · chk = sin fuente: se comprueba en el árbol · sch = esquematizar · na = no aplica
   w: motivos (NKW). La guía (p. 5) admite la clave de una especie próxima por género, familia o arquitectura, pero no da una lista: la asignación es de esta app. */
const NONKEY = [
  {n:"Almez / Lironero", sci:"Celtis australis", lv:"key", troll:true, w:["f_almez"]},
  {n:"Tilo", sci:"Tilia spp.", lv:"key", troll:true, w:["f_tabla"]},
  {n:"Nogal", sci:"Juglans regia", lv:"key", w:["f_tabla"]},
  {n:"Castaño de Indias", sci:"Aesculus hippocastanum", lv:"key", w:["f_castano"]},
  {n:"Magnolio", sci:"Magnolia grandiflora", lv:"key", w:["f_magnolio","perenne"]},
  {n:"Álamo negro / chopo", sci:"Populus nigra", lv:"key", w:["f_alamo","colonia"]},
  {n:"Jacarandá", sci:"Jacaranda mimosifolia", lv:"chk", w:["jac"]},
  {n:"Olmo", sci:"Ulmus minor / U. pumila", lv:"chk", troll:true, w:["troll"]},
  {n:"Sófora / Acacia del Japón", sci:"Styphnolobium japonicum", lv:"chk", troll:true, w:["troll"]},
  {n:"Naranjo amargo", sci:"Citrus aurantium", lv:"chk", w:["none","perenne"]},
  {n:"Tipuana / Palo rosa", sci:"Tipuana tipu", lv:"chk", w:["none"]},
  {n:"Braquiquito", sci:"Brachychiton populneus", lv:"chk", w:["none"]},
  {n:"Melia / Cinamomo", sci:"Melia azedarach", lv:"chk", w:["none"]},
  {n:"Catalpa", sci:"Catalpa bignonioides", lv:"chk", w:["none"]},
  {n:"Falsa acacia / Robinia", sci:"Robinia pseudoacacia", lv:"chk", w:["none","colonia"]},
  {n:"Acacia de tres espinas", sci:"Gleditsia triacanthos", lv:"chk", w:["none"]},
  {n:"Fresno", sci:"Fraxinus angustifolia / excelsior", lv:"chk", w:["none"]},
  {n:"Arce", sci:"Acer spp.", lv:"chk", w:["none"]},
  {n:"Álamo blanco y otros chopos", sci:"Populus spp.", lv:"chk", w:["none","colonia"]},
  {n:"Sauce", sci:"Salix spp.", lv:"chk", w:["none","colonia"]},
  {n:"Morera", sci:"Morus spp.", lv:"chk", w:["none"]},
  {n:"Ficus / Higuera de Bahía", sci:"Ficus macrophylla / F. microcarpa", lv:"chk", w:["none","ficus"]},
  {n:"Olivo (ornamental)", sci:"Olea europaea", lv:"chk", w:["none","perenne"]},
  {n:"Liquidámbar", sci:"Liquidambar styraciflua", lv:"chk", w:["none"]},
  {n:"Árbol del amor", sci:"Cercis siliquastrum", lv:"chk", w:["none"]},
  {n:"Júpiter / crespón", sci:"Lagerstroemia indica", lv:"chk", w:["none"]},
  {n:"Jabonero de China", sci:"Koelreuteria paniculata", lv:"chk", w:["none"]},
  {n:"Paulonia", sci:"Paulownia tomentosa", lv:"chk", w:["none","colonia"]},
  {n:"Falso pimentero", sci:"Schinus molle", lv:"chk", w:["none","perenne"]},
  {n:"Aligustre del Japón", sci:"Ligustrum lucidum", lv:"chk", w:["none","perenne"]},
  {n:"Algarrobo", sci:"Ceratonia siliqua", lv:"chk", w:["none","perenne"]},
  {n:"Ailanto", sci:"Ailanthus altissima", lv:"chk", w:["none","colonia"]},
  {n:"Eucalipto", sci:"Eucalyptus spp.", lv:"chk", w:["none","colonia"]},
  {n:"Grevillea", sci:"Grevillea robusta", lv:"chk", w:["none"]},
  {n:"Chopo lombardo", sci:"Populus nigra 'Italica'", lv:"sch", w:["italia"]},
  {n:"Cerezo silvestre", sci:"Prunus avium", lv:"sch", w:["italia"]},
  {n:"Tejo", sci:"Taxus baccata", lv:"sch", con:true, w:["italia"]},
  {n:"Acacia de Constantinopla", sci:"Albizia julibrissin", lv:"sch", w:["cedro"]},
  {n:"Flamboyán", sci:"Delonix regia", lv:"sch", w:["cedro"]},
  {n:"Araucaria", sci:"Araucaria spp.", lv:"sch", con:true, mono:true, w:["gig"]},
  {n:"Secuoya gigante", sci:"Sequoiadendron giganteum", lv:"sch", con:true, mono:true, w:["gig"]},
  {n:"Cipreses / Tuyas", sci:"Cupressus, Thuja, Chamaecyparis", lv:"sch", con:true, w:["calo"]},
  {n:"Ginkgo", sci:"Ginkgo biloba", lv:"sch", w:["none"]},
  {n:"Ombú / bella sombra", sci:"Phytolacca dioica", lv:"sch", w:["ombu"]},
  {n:"Palmeras (Phoenix, Washingtonia, Chamaerops, Trachycarpus…)", sci:"Arecaceae", lv:"na", w:["palm"]},
  {n:"Drago, Yuca, Cica", sci:"Dracaena, Yucca, Cycas", lv:"na", w:["drago"]},
];
const NKW={
 f_almez:{es:"De joven sigue el modelo de Troll y de adulto acaba con la forma del roble (Drénou, 2025).",en:"It follows Troll's model when young and ends up with the oak form as an adult (Drénou, 2025).",fr:"Jeune, il suit le modèle de Troll ; adulte, il prend la forme du chêne (Drénou, 2025).",de:"Jung folgt er dem Troll-Modell, adult nimmt er die Form der Eiche an (Drénou, 2025)."},
 f_tabla:{es:"Drénou (2025) lo pone en la misma forma adulta que el roble, el plátano y el castaño.",en:"Drénou (2025) places it in the same adult form as oak, plane and sweet chestnut.",fr:"Drénou (2025) le place dans la même forme adulte que le chêne, le platane et le châtaignier.",de:"Drénou (2025) ordnet ihn derselben adulten Form zu wie Eiche, Platane und Edelkastanie."},
 f_castano:{es:"De joven sigue el modelo de Scarrone y de adulto acaba con la forma del roble (Drénou, 2025). En los maduros, las arcadas tienden a volverse ejes en hilo (guía).",en:"It follows Scarrone's model when young and ends up with the oak form as an adult (Drénou, 2025). In mature trees, arches tend to become string-like axes (guide).",fr:"Jeune, il suit le modèle de Scarrone ; adulte, il prend la forme du chêne (Drénou, 2025). Chez les matures, les arcures tendent à devenir des axes en ficelles (guide).",de:"Jung folgt sie dem Scarrone-Modell, adult nimmt sie die Form der Eiche an (Drénou, 2025). Bei reifen Bäumen werden Bogenäste oft zu schnurartigen Achsen (Leitfaden)."},
 f_magnolio:{es:"De joven sigue el modelo de Fagerlind y de adulto acaba con la forma del roble (Drénou, 2025).",en:"It follows Fagerlind's model when young and ends up with the oak form as an adult (Drénou, 2025).",fr:"Jeune, il suit le modèle de Fagerlind ; adulte, il prend la forme du chêne (Drénou, 2025).",de:"Jung folgt sie dem Fagerlind-Modell, adult nimmt sie die Form der Eiche an (Drénou, 2025)."},
 f_alamo:{es:"De joven sigue el modelo de Rauh y de adulto acaba con la forma del roble (Drénou, 2025). No vale para el chopo lombardo, que tiene otra forma.",en:"It follows Rauh's model when young and ends up with the oak form as an adult (Drénou, 2025). Not valid for the Lombardy poplar, which has another form.",fr:"Jeune, il suit le modèle de Rauh ; adulte, il prend la forme du chêne (Drénou, 2025). Ne vaut pas pour le peuplier d'Italie, d'une autre forme.",de:"Jung folgt sie dem Rauh-Modell, adult nimmt sie die Form der Eiche an (Drénou, 2025). Gilt nicht für die Pyramidenpappel, die eine andere Form hat."},
 jac:{es:"No la citan ni la guía ni el artículo de 2025, y ninguna especie de su familia tiene clave. De joven sigue el modelo de Scarrone (Simpson, 2019), como el castaño de Indias, que sí acaba con forma de roble. Es un indicio, no una prueba.",en:"Neither the guide nor the 2025 article mentions it, and no species of its family has a key. When young it follows Scarrone's model (Simpson, 2019), like the horse chestnut, which does end up with the oak form. That is a hint, not proof.",fr:"Ni le guide ni l'article de 2025 ne le citent, et aucune espèce de sa famille n'a de clé. Jeune, il suit le modèle de Scarrone (Simpson, 2019), comme le marronnier d'Inde, qui prend bien la forme du chêne. C'est un indice, pas une preuve.",de:"Weder der Leitfaden noch der Artikel von 2025 nennen ihn, und keine Art seiner Familie hat einen Schlüssel. Jung folgt er dem Scarrone-Modell (Simpson, 2019) wie die Rosskastanie, die tatsächlich die Form der Eiche annimmt. Ein Hinweis, kein Beweis."},
 troll:{es:"La guía lo cita en el modelo de Troll, como el almez y el tilo, que sí acaban con forma de roble. Es un indicio, no una prueba.",en:"The guide lists it under Troll's model, like hackberry and lime, which do end up with the oak form. That is a hint, not proof.",fr:"Le guide le cite dans le modèle de Troll, comme le micocoulier et le tilleul, qui prennent bien la forme du chêne. C'est un indice, pas une preuve.",de:"Der Leitfaden führt ihn beim Troll-Modell auf, wie Zürgelbaum und Linde, die tatsächlich die Form der Eiche annehmen. Ein Hinweis, kein Beweis."},
 none:{es:"Ni la guía ni el artículo de 2025 lo citan.",en:"Neither the guide nor the 2025 article mentions it.",fr:"Ni le guide ni l'article de 2025 ne le citent.",de:"Weder der Leitfaden noch der Artikel von 2025 nennen ihn."},
 otra:{es:"Si tu árbol es de un género con clave (Quercus, Fagus, Castanea, Platanus), elige esa especie.",en:"If your tree belongs to a genus with a key (Quercus, Fagus, Castanea, Platanus), choose that species.",fr:"Si votre arbre appartient à un genre avec clé (Quercus, Fagus, Castanea, Platanus), choisissez cette espèce.",de:"Gehört der Baum zu einer Gattung mit Schlüssel (Quercus, Fagus, Castanea, Platanus), diese Art wählen."},
 italia:{es:"Drénou (2025) lo pone en la forma del chopo lombardo, que no tiene clave.",en:"Drénou (2025) places it in the Lombardy poplar form, which has no key.",fr:"Drénou (2025) le place dans la forme du peuplier d'Italie, qui n'a pas de clé.",de:"Drénou (2025) ordnet ihn der Form der Pyramidenpappel zu, für die es keinen Schlüssel gibt."},
 cedro:{es:"Drénou (2025) lo pone en la forma del cedro del Atlas. Pero la clave del cedro se basa en sus cuatro tipos de brote, que aquí no existen.",en:"Drénou (2025) places it in the Atlas cedar form. But the cedar key relies on its four shoot types, which do not exist here.",fr:"Drénou (2025) le place dans la forme du cèdre de l'Atlas. Mais la clé du cèdre repose sur ses quatre types de pousse, absents ici.",de:"Drénou (2025) ordnet ihn der Form der Atlaszeder zu. Deren Schlüssel beruht jedoch auf vier Triebtypen, die es hier nicht gibt."},
 gig:{es:"Crece sin duplicar el tronco, como el abeto blanco y el Douglas (Drénou, 2025). Pero sus claves se basan en las cortinas de ramillas, que la guía no cita en este género.",en:"It grows without duplicating the trunk, like silver fir and Douglas fir (Drénou, 2025). But their keys rely on twig draperies, which the guide does not mention for this genus.",fr:"Il croît sans dupliquer le tronc, comme le sapin et le douglas (Drénou, 2025). Mais leurs clés reposent sur les draperies, que le guide ne cite pas pour ce genre.",de:"Wächst ohne Stammduplikation wie Weißtanne und Douglasie (Drénou, 2025). Deren Schlüssel beruhen jedoch auf Zweigvorhängen, die der Leitfaden für diese Gattung nicht nennt."},
 calo:{es:"Las variedades columnares siguen la forma del calocedro (Drénou, 2025), que no tiene clave.",en:"Columnar varieties follow the incense cedar form (Drénou, 2025), which has no key.",fr:"Les variétés fastigiées suivent la forme du calocèdre (Drénou, 2025), qui n'a pas de clé.",de:"Säulenförmige Sorten folgen der Form der Weihrauchzeder (Drénou, 2025), für die es keinen Schlüssel gibt."},
 ombu:{es:"Ni la guía ni el artículo de 2025 lo citan, y su tronco no es de madera normal. Toma el resultado solo como orientación.",en:"Neither the guide nor the 2025 article mentions it, and its trunk is not normal wood. Use the result only as a guide.",fr:"Ni le guide ni l'article de 2025 ne le citent, et son tronc n'est pas en bois normal. Résultat à titre indicatif seulement.",de:"Weder der Leitfaden noch der Artikel von 2025 nennen ihn, und sein Stamm besteht nicht aus normalem Holz. Ergebnis nur als Orientierung nutzen."},
 palm:{es:"Las palmeras no se ramifican como los árboles de las claves. Drénou (2025) les da su propia forma, sin clave.",en:"Palms do not branch like the trees in the keys. Drénou (2025) gives them their own form, without a key.",fr:"Les palmiers ne se ramifient pas comme les arbres des clés. Drénou (2025) leur donne leur propre forme, sans clé.",de:"Palmen verzweigen sich nicht wie die Bäume der Schlüssel. Drénou (2025) gibt ihnen eine eigene Form, ohne Schlüssel."},
 drago:{es:"No tienen ramas como las de los árboles de las claves. Drénou (2025) da al drago una forma propia, sin clave.",en:"They have no branches like those of the trees in the keys. Drénou (2025) gives the dragon tree its own form, without a key.",fr:"Ils n'ont pas de branches comme les arbres des clés. Drénou (2025) donne au dragonnier sa propre forme, sans clé.",de:"Sie haben keine Äste wie die Bäume der Schlüssel. Drénou (2025) gibt dem Drachenbaum eine eigene Form, ohne Schlüssel."},
 colonia:{es:"Rebrota con fuerza: mira si se comporta como una colonia.",en:"It resprouts strongly: check whether it behaves as a colony.",fr:"Il rejette vigoureusement : vérifier s'il se comporte en colonie.",de:"Treibt stark aus: prüfen, ob er sich wie eine Kolonie verhält."},
 ficus:{es:"Sus raíces aéreas pueden formar una colonia.",en:"Its aerial roots may form a colony.",fr:"Ses racines aériennes peuvent former une colonie.",de:"Seine Luftwurzeln können eine Kolonie bilden."},
 perenne:{es:"Es de hoja perenne: mira la copa también desde dentro.",en:"It is evergreen: look at the crown from inside too.",fr:"Persistant : observer aussi le houppier de l'intérieur.",de:"Immergrün: die Krone auch von innen ansehen."},
};
const nkWhy=o=>(o.w||[]).map(c=>kTx(NKW[c])).join(' ');

/* ============================================================
   GUÍA DE USO (condiciones de observación, guide p. 4-8)
   ============================================================ */
const HOWTO = [
  ["Solo dominantes o codominantes","La clave solo se aplica a sujetos dominantes o codominantes y con buena visibilidad de la copa. Inservible con lluvia, niebla, nieve sobre las ramas o mucho muérdago."],
  ["Distancia ≈ altura del árbol","Sitúate a una distancia más o menos igual a la altura del árbol y rodéalo para elegir el mejor ángulo. En masas densas, suma observaciones parciales; en montaña, colócate ladera arriba."],
  ["Época","En cualquier estación; en caducifolios, el invierno evita el estorbo del follaje. Tras una perturbación reciente (clareo, fuego, retirada de liana…), espera 2-3 años antes de la primera notación."],
  ["Doble imagen","Imagen nº 1 (tronco, ramas maestras, arcadas, ramificación, mortalidad anormal) = cómo se construye. Imagen nº 2 (suplentes, rodetes, raíces internas) = cómo reacciona. ARCHI cruza ambas: estadio + estado."],
  ["Qué da y qué no da ARCHI","Orienta sobre la vitalidad y la reversibilidad del decaimiento. No determina las causas ni evalúa la estabilidad mecánica: cuando la seguridad esté en juego, combina con análisis de riesgos, biomecánica y diagnóstico de causas."],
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
  const prox=SPECIES.find(g=>g.items.some(x=>x.prox)), orn={g:"Ornamentales sin clave ARCHI", items:[]}, noev={g:"No evaluables con ARCHI", items:[]};
  NONKEY.forEach(o=>{ const it={n:o.n, sci:o.sci, t:o.con?'conifere':'feuillu', dup:!o.mono, troll:!!o.troll, w:o.w};
    if(o.lv==='key') prox.items.push(Object.assign(it,{key:'chenes', prox:'forma'}));
    else if(o.lv==='na') noev.items.push(Object.assign(it,{na:true}));
    else orn.items.push(Object.assign(it,{nk:true, chk:o.lv==='chk'})); });
  SPECIES.push(orn, noev);
}

/* Especies sin clave: qué respalda cada caso */
function renderNonkey(){
  const el=document.getElementById('nonkeyList'); if(!el) return; const q=document.getElementById('nkSearch'), f=plain(q?q.value.trim():'');
  document.getElementById('nkBox').innerHTML=t('nk_box');
  const hit=o=>!f||plain([o.n,o.sci].concat(own(SPN,o.n)?SPN[o.n]:[]).join(' ')).includes(f);
  el.innerHTML=['key','chk','sch','na'].map(lv=>{ const l=NONKEY.filter(o=>o.lv===lv&&hit(o)); if(!l.length) return '';
    return `<div class="hub-sec-h">${t('nk_g_'+lv)} (${l.length})</div>${lv==='na'?'':`<p class="sec-sub">${t('nk_s_'+lv)}</p>`}`+l.map(o=>{ const w=nkWhy({w:o.w.filter(c=>c!=='none')}); return `<div class="nk-row nk-${lv}"><div class="nk-h"><b>${spName(o.n)}</b> <i>${o.sci}</i></div>${w?`<div class="nk-an">${w}</div>`:''}</div>`; }).join(''); }).join('')||`<p class="muted" style="font-size:13px; text-align:center; padding:20px">${t('no_match')}</p>`;
}

/* Render guía de uso + tabla de no-contempladas en pestaña Método */
function renderHowto(){
  const el=document.getElementById('howtoList');
  const items=(typeof howtoItems==='function')?howtoItems():HOWTO;
  if(el) el.innerHTML = items.map(h=>
    `<div class="principle"><div class="pn">›</div><div><b>${h[0]}</b><span>${h[1]}</span></div></div>`).join('');
  renderNonkey();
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
  document.getElementById('glossSearch').addEventListener('input', e=>renderGloss(e.target.value));
  document.getElementById('nkSearch').addEventListener('input', renderNonkey);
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
/* l: idioma del documento. ic: tipo. t / m: texto único o {es,en,fr,de}. */
const RES_GROUPS = [
 { g:{es:'Lo esencial',en:'Essentials',fr:"L'essentiel",de:'Das Wichtigste'}, items:[
  {ic:'WEB',l:'FR',u:'https://www.cnpf.fr/archi',t:{es:'Página oficial del método ARCHI',en:'Official ARCHI method page',fr:'Page officielle de la méthode ARCHI',de:'Offizielle Seite der ARCHI-Methode'},m:{es:'CNPF. Reúne guías, claves, vídeos y formación.',en:'CNPF. Guides, keys, videos and training.',fr:'CNPF. Guides, clés, vidéos et formations.',de:'CNPF. Leitfäden, Schlüssel, Videos und Kurse.'}},
  {ic:'PDF',l:'FR',u:CNPF_F+'2025-02/Guide%20archi_bdef.pdf',t:{es:'Guía de bolsillo completa (gratis)',en:'Complete pocket guide (free)',fr:'Guide de poche complet (gratuit)',de:'Vollständiger Taschenleitfaden (kostenlos)'},m:"Drénou C., 2023. Évaluer la vitalité des arbres. CNPF-IDF, 64 p."},
  {ic:'7 €',l:'FR',u:'https://librairie.cnpf.fr/produit/446/9782916525907/evaluer-la-vitalite-des-arbres',t:{es:'La misma guía, impresa',en:'The same guide, printed',fr:'Le même guide, imprimé',de:'Derselbe Leitfaden, gedruckt'},m:'librairie.cnpf.fr · 10,5 × 14,8 cm'},
  {ic:'PDF',l:'FR',u:CNPF_F+'2025-03/kakemono%20ARCHI.pdf',t:{es:'Cartel resumen del método',en:'Summary poster of the method',fr:'Kakémono : la méthode en une page',de:'Poster zur Methode'},m:'CNPF-IDF, 2021. 1 p.'},
  {ic:'PDF',l:'FR',u:'https://www.reseau-aforce.fr/sites/reseau-aforce/files/2026-10/FR%20Plaquette%20de%20presentation%20ARCHI.pdf',t:{es:'Folleto del proyecto ARCHI',en:'ARCHI project leaflet',fr:'Plaquette du projet ARCHI',de:'Faltblatt zum ARCHI-Projekt'},m:'RMT AFORCE, 2026. 4 p.'} ]},
 { g:{es:'En español',en:'In Spanish',fr:'En espagnol',de:'Auf Spanisch'}, items:[
  {ic:'2025',l:'ES',u:'https://www.researchgate.net/publication/412219266_La_metodologia_ARCHI_una_clave_para_comprender_los_arboles',t:'La metodología ARCHI, una clave para comprender los árboles',m:{es:'Drénou C. (trad. E. Conde Pérez), diciembre de 2025. La Cultura del Árbol n.º 103, p. 14-25. Resumido en Más → Formas y vitalidad.',en:'Drénou C. (transl. E. Conde Pérez), December 2025. La Cultura del Árbol no. 103, p. 14-25. Summarised in More → Forms and vitality.',fr:'Drénou C. (trad. E. Conde Pérez), décembre 2025. La Cultura del Árbol n° 103, p. 14-25. Résumé dans Plus → Formes et vitalité.',de:'Drénou C. (Übers. E. Conde Pérez), Dezember 2025. La Cultura del Árbol Nr. 103, S. 14-25. Zusammenfassung unter Mehr → Formen und Vitalität.'}},
  {ic:'2018',l:'ES',u:'https://www.researchgate.net/publication/331497523_Hablamos_ARCHI_Principales_definiciones_del_metodo_ARCHI',t:'¿Hablamos ARCHI? Principales definiciones del método',m:'Drénou C., Caraglio Y. (trad. E. Conde), 2018. La Cultura del Árbol n.º 82.'},
  {ic:'PDF',l:'ES',u:IML_F+'Guia-ARCHI_Quercus-suber_2022_ES.pdf',t:{es:'Guía ARCHI del alcornoque',en:'ARCHI guide: cork oak',fr:'Guide ARCHI : chêne-liège',de:'ARCHI-Leitfaden: Korkeiche'},m:'Drénou C. (trad. R. Piazzetta), 2022. CNPF-IDF / Institut Méditerranéen du Liège.'},
  {ic:'PDF',l:'ES',u:IML_F+'Guia-ARCHI_Quercus-suber-dehesa_2022_ES.pdf',t:{es:'Guía ARCHI del alcornoque en la dehesa',en:'ARCHI guide: cork oak in the dehesa',fr:'Guide ARCHI : chêne-liège de dehesa',de:'ARCHI-Leitfaden: Korkeiche in der Dehesa'},m:{es:'Drénou C., Piazzetta R., 2022. Proyecto ForManRisk. Su clave está en la app.',en:'Drénou C., Piazzetta R., 2022. ForManRisk project. Its key is in the app.',fr:'Drénou C., Piazzetta R., 2022. Projet ForManRisk. Sa clé est dans l’app.',de:'Drénou C., Piazzetta R., 2022. Projekt ForManRisk. Der Schlüssel ist in der App.'}},
  {ic:'PDF',l:'ES',u:IML_F+'Guia-ARCHI_Pinus-pinaster_2022_ES.pdf',t:{es:'Guía ARCHI del pino marítimo',en:'ARCHI guide: maritime pine',fr:'Guide ARCHI : pin maritime',de:'ARCHI-Leitfaden: Seekiefer'},m:'CNPF-IDF / Institut Méditerranéen du Liège, 2022.'},
  {ic:'2011',l:'ES',u:'https://www.architetturadeglialberi.it/wp-content/uploads/2015/05/diagn_deperissem_chene_ESP.pdf',t:'El método de diagnóstico ARCHI. Aplicación en robles en proceso de decaimiento',m:{es:'El artículo que presentó el método. Drénou C., Bouvier M., Lemaire J., 2011. Forêt-entreprise n.º 200 (trad. E. Conde, S. Uribarrena). Alojado en architetturadeglialberi.it.',en:'The article that introduced the method. Drénou C., Bouvier M., Lemaire J., 2011. Forêt-entreprise no. 200 (transl. E. Conde, S. Uribarrena). Hosted at architetturadeglialberi.it.',fr:"L'article qui a présenté la méthode. Drénou C., Bouvier M., Lemaire J., 2011. Forêt-entreprise n° 200 (trad. E. Conde, S. Uribarrena). Hébergé sur architetturadeglialberi.it.",de:'Der Artikel, der die Methode vorstellte. Drénou C., Bouvier M., Lemaire J., 2011. Forêt-entreprise Nr. 200 (Übers. E. Conde, S. Uribarrena). Liegt auf architetturadeglialberi.it.'}},
  {ic:{es:'LIBRO',en:'BOOK',fr:'LIVRE',de:'BUCH'},l:'ES',u:'https://aearboricultura.org/tienda/ante-los-arboles/',t:'Ante los árboles. Aprender a observarlos para comprenderlos',m:'Drénou C., 2025. Asociación Española de Arboricultura, 182 p. ISBN 978-84-09-73092-6.'} ]},
 { g:{es:'Las claves oficiales (PDF)',en:'The official keys (PDF)',fr:'Les clés officielles (PDF)',de:'Die offiziellen Schlüssel (PDF)'}, items:[
  {ic:'1',l:'FR',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20PLATANE.pdf',t:{es:'Plátano',en:'Plane',fr:'Platane',de:'Platane'}},
  {ic:'2',l:'FR',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20CHENES%20HETRE.pdf',t:{es:'Robles, encina, alcornoque y haya',en:'Oaks and beech',fr:'Chênes et hêtre',de:'Eichen und Buche'}},
  {ic:'3',l:'FR',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20CHATAIGNIER.pdf',t:{es:'Castaño',en:'Sweet chestnut',fr:'Châtaignier',de:'Edelkastanie'}},
  {ic:'4',l:'FR',u:CNPF_F+'2025-07/Clef%20ARCHI%20C%C3%A8dre-version%20guide%20de%20poche.pdf',t:{es:'Cedro del Atlas',en:'Atlas cedar',fr:"Cèdre de l'Atlas",de:'Atlaszeder'}},
  {ic:'5',l:'FR',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20PINS.pdf',t:{es:'Pinos',en:'Pines',fr:'Pins',de:'Kiefern'}},
  {ic:'6',l:'FR',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20SAPIN%20PECTINE.pdf',t:{es:'Abeto blanco',en:'Silver fir',fr:'Sapin pectiné',de:'Weißtanne'}},
  {ic:'7',l:'FR',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20DOUGLAS.pdf',t:{es:'Abeto de Douglas',en:'Douglas fir',fr:'Douglas',de:'Douglasie'}},
  {ic:'8',l:'FR',u:CNPF_F+'2025-03/Clefs%20Guide%20ARCHI%20v10%20EPICEA.pdf',t:{es:'Pícea común',en:'Norway spruce',fr:'Épicéa commun',de:'Gemeine Fichte'}},
  {ic:'9',l:'ES',u:IML_F+'Guia-ARCHI_Quercus-suber-dehesa_2022_ES.pdf',t:{es:'Alcornoque de dehesa',en:'Dehesa cork oak',fr:'Chêne-liège de dehesa',de:'Dehesa-Korkeiche'},m:{es:'Dentro de su guía, p. 33-34.',en:'Inside its guide, p. 33-34.',fr:'Dans son guide, p. 33-34.',de:'In ihrem Leitfaden, S. 33-34.'}} ]},
 { g:{es:'Guías de uso por especie (PDF)',en:'Species user guides (PDF)',fr:"Guides d'utilisation par essence (PDF)",de:'Leitfäden nach Baumart (PDF)'}, items:[
  {ic:'PDF',l:'FR',u:CNPF_F+'2025-03/Guide%20utilisation%20ARCHI-Chene%20Liege%20France.pdf',t:{es:'Alcornoque',en:'Cork oak',fr:'Chêne-liège',de:'Korkeiche'}},
  {ic:'PDF',l:'FR',u:CNPF_F+'2025-03/Guide%20utilisation%20ARCHI-P%20Maritime.pdf',t:{es:'Pino marítimo',en:'Maritime pine',fr:'Pin maritime',de:'Seekiefer'}},
  {ic:'PDF',l:'FR',u:CNPF_F+'2025-03/Guide%20utilisation%20ARCHI-Douglas.pdf',t:{es:'Abeto de Douglas',en:'Douglas fir',fr:'Douglas',de:'Douglasie'}},
  {ic:'PDF',l:'FR',u:'https://www.parc-pyrenees-ariegeoises.fr/wp-content/uploads/2016/07/6_Diagnostic_deperissement_Sapin3.pdf',t:{es:'Abeto blanco (presentación)',en:'Silver fir (slides)',fr:'Sapin pectiné (diaporama)',de:'Weißtanne (Folien)'},m:'Drénou C., 2012. 17 p. Parc naturel régional des Pyrénées Ariégeoises.'} ]},
 { g:{es:'Vídeos y formación',en:'Videos and training',fr:'Vidéos et formation',de:'Videos und Kurse'}, items:[
  {ic:'▶',l:'FR',u:'https://www.youtube.com/playlist?list=PLluS62exqjS4umkIjhDxvrprwKtcZ9szv',t:{es:'Vídeos cortos sobre los dendromarcadores',en:'Short videos on the dendromarkers',fr:'Courtes vidéos sur les dendromarqueurs',de:'Kurze Videos zu den Dendromarkern'},m:'Christophe Drénou / CNPF-IDF · Arnaud Keil / Ver de Terre Production'},
  {ic:'▶',l:'FR',u:'https://www.youtube.com/playlist?list=PLluS62exqjS4PJwMC80UZmhj_YqlZyTM-',t:{es:'Más vídeos ARCHI del CNPF',en:'More ARCHI videos from the CNPF',fr:'Plus de vidéos ARCHI du CNPF',de:'Weitere ARCHI-Videos des CNPF'}},
  {ic:'WEB',l:'FR',u:'https://formation.cnpf.fr/formation/archi-methode-de-diagnostic',t:{es:'Cursos ARCHI del CNPF',en:'CNPF ARCHI courses',fr:'Stages ARCHI du CNPF',de:'ARCHI-Kurse des CNPF'},m:'formation.cnpf.fr'},
  {ic:'WEB',l:'FR',u:'https://digistorm.app/p/7922120',t:{es:'Cuestionario ARCHI del CNPF',en:'CNPF ARCHI quiz',fr:'Quiz ARCHI du CNPF',de:'ARCHI-Quiz des CNPF'},m:'CNPF / Digistorm'},
  {ic:'WEB',l:'FR',u:'https://institutduliege.fr/methode-archi/',t:{es:'ARCHI en el Instituto Mediterráneo del Corcho',en:'ARCHI at the Mediterranean Cork Institute',fr:"ARCHI à l'Institut Méditerranéen du Liège",de:'ARCHI am Mittelmeer-Korkinstitut'},m:'Institut Méditerranéen du Liège'} ]},
 { g:{es:'Artículos y libros',en:'Articles and books',fr:'Articles et livres',de:'Artikel und Bücher'}, items:[
  {ic:'2025',l:'EN',u:CNPF_F+'2025-03/Article%20Archi%20EN_FI12_2025.pdf',t:'The ARCHI method, a key to understanding trees',m:'Drénou C., 2025. Forêt & Innovation n° 12, p. 10-24.'},
  {ic:'2025',l:'FR',u:'https://librairie.cnpf.fr/produit/669/9782385580919/foret-innovation-25-012',t:'La méthode ARCHI, une clé pour comprendre les arbres',m:{es:'El mismo artículo en francés. Revista Forêt & Innovation n.º 12, de pago.',en:'The same article in French. Forêt & Innovation magazine no. 12, paid.',fr:'Le même article en français. Revue Forêt & Innovation n° 12, payante.',de:'Derselbe Artikel auf Französisch. Zeitschrift Forêt & Innovation Nr. 12, kostenpflichtig.'}},
  {ic:'2023',l:'FR',u:CNPF_F+'2025-03/2023-FI_n%C2%B01_p46-50.pdf',t:'La méthode ARCHI a 12 ans',m:'Drénou C., 2023. Forêt & Innovation n° 1, p. 46-50.'},
  {ic:'2015',l:'FR',u:CNPF_F+'2025-03/2015-333_351_Lebourgeois.pdf',t:{es:'Validación del método ARCHI',en:'Validation of the ARCHI method',fr:'Validation de la méthode ARCHI',de:'Validierung der ARCHI-Methode'},m:'Lebourgeois F., Drénou C., Bouvier M., Lemaire J., 2015. Revue Forestière Française, p. 333-351.'},
  {ic:'2014',l:'FR',u:CNPF_F+'2022-06/garance_voyageuse_1_1.pdf',t:'Du gourmand au suppléant',m:'Drénou C., 2014. La Garance voyageuse n° 105.'},
  {ic:'2024',l:'EN',u:'https://oppla.eu/sites/default/files/old_files/uploads/factsheetithub33.pdf',t:'The ARCHI method: a tool for diagnosing the vitality of trees',m:'Chapelet B., Snoussi B. (CNPF), 2024. FOREST4EU / Oppla.'},
  {ic:{es:'LIBRO',en:'BOOK',fr:'LIVRE',de:'BUCH'},l:'FR',u:'https://www.editions-ulmer.fr/editions-ulmer/face-aux-arbres-nouvelle-edition-revue-et-augmentee-apprendre-a-les-observer-pour-les-comprendre-661-cl.htm',t:'Face aux arbres. Apprendre à les observer pour les comprendre',m:'Drénou C., Feterman G., 2019. Ulmer, 184 p. ISBN 978-2-37922-029-6.'},
  {ic:'2007',l:'EN',u:'https://doi.org/10.1093/aob/mcl260',t:'Plant architecture: a dynamic, multilevel and comprehensive approach…',m:'Barthélémy D., Caraglio Y., 2007. Annals of Botany 99(3):375-407.'},
  {ic:'WEB',l:'FR',u:'https://www.researchgate.net/profile/Christophe-Drenou',t:{es:'Publicaciones de Christophe Drénou',en:"Christophe Drénou's publications",fr:'Publications de Christophe Drénou',de:'Veröffentlichungen von Christophe Drénou'},m:'ResearchGate'} ]},
];
function renderResources(){
  const el=document.getElementById('resList'); if(!el) return;
  const L=x=>!x?'':(typeof x==='string'?x:(x[LANG]||x.es));
  el.innerHTML = RES_GROUPS.map(g=>`<div class="hub-sec-h">${L(g.g)}</div>`+g.items.map(r=>`
    <a class="res-card" href="${r.u}" target="_blank" rel="noopener noreferrer">
      <span class="rc-ic">${L(r.ic)}</span>
      <span class="rc-tx"><b>${L(r.t)}</b><span class="rc-meta"><i class="rc-l">${r.l}</i>${L(r.m)}</span></span>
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
  ARC=[0,0,0,0];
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
      <span class="ir-tx"><b>${esc(spName(r.especie))}${r.etiqueta?' · '+esc(r.etiqueta):''}</b>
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
   v24 — dibujos propios: 12 formas arborescentes y 36 términos del glosario.
   Trazados por código a partir de las definiciones (Drénou 2023 y 2025).
   No calcan ni reproducen las ilustraciones de esos documentos.
   ======================================================================= */
const DW=(()=>{
  const P=(c,w,d)=>`<path class="d-${c}" stroke-width="${w}" d="${d}"/>`;
  const F=(x,y,r=2.4)=>`<circle class="d-f" cx="${x}" cy="${y}" r="${r}"/>`;
  const both=(cx,fn)=>fn(1,cx)+fn(-1,cx);
  const tip=(c,x,y,a=-90)=>{ const r=a*Math.PI/180, t=(d,g)=>(x+d*Math.cos(r+g)).toFixed(1)+' '+(y+d*Math.sin(r+g)).toFixed(1); return `<path class="d-${c}h" d="M${t(6,0)}L${t(4,2.35)}L${t(4,-2.35)}z"/>`; };
  /* ramillas simétricas a lo largo de un eje vertical: [y, largo] */
  const tw=(c,w,x,list,up=5)=>list.map(([y,l])=>P(c,w,`M${x} ${y}L${x+l} ${y-up}M${x} ${y}L${x-l} ${y-up}`)).join('');
  const palm=(x,y,k,c='l')=>[[26,8,-10],[22,-8,-15],[11,-18,-12]].map(([dx,dy,m])=>both(x,d=>P(c,1.8,`M${x} ${y}Q${x+d*dx*.5*k} ${y+m*k} ${x+d*dx*k} ${y+dy*k}`))).join('');
  return {P,F,both,tip,tw,palm};
})();

/* ---- 12 formas: el color de cada trazo es el de su aptitud (Ra, D, Pl, Re) ---- */
const FSVG=(()=>{
  const {P,both,tip,palm}=DW, T=(w,d)=>P('t',w,d), C=d=>`<path class="d-c" d="${d}"/>`;
  const S=[
    ()=>T(5,'M60 112Q56 70 62 36')+palm(62,36,1.15),
    ()=>T(5,'M60 112V34')+palm(60,34,.95)+P('Re',3.2,'M60 84Q80 84 82 58')+palm(82,58,.5,'Re')+P('Re',3.2,'M60 94Q38 94 36 72')+palm(36,72,.5,'Re'),
    ()=>T(5,'M60 112V78')+P('D',4,'M60 78L42 56M60 78L78 56')+P('D',3,'M42 56L28 38M42 56L50 34M78 56L70 34M78 56L92 38')+palm(28,38,.42)+palm(50,34,.42)+palm(70,34,.42)+palm(92,38,.42),
    ()=>C('M14 40Q18 20 60 18Q102 20 106 40Q60 52 14 40z')+T(8,'M60 112V74')+P('D',5,'M60 76L36 56M60 76L84 56M60 76V54')+P('D',3,'M36 56L22 40M36 56L42 36M60 54L52 34M60 54L68 34M84 56L78 36M84 56L98 40')+P('Re',2.6,'M57 96Q42 94 40 78M40 78L35 72M40 78L45 71'),
    ()=>`<path class="d-cd" d="M60 14L90 98H30z"/>`+T(4.5,'M60 112V20')+both(60,d=>[88,74,60,46,33].map((y,i)=>P('Ra',1.8,`M60 ${y}L${60+d*(23-i*4.4)} ${y+3}`)).join(''))+'<text class="d-n" x="99" y="40" font-size="20">?</text>',
    ()=>C('M60 6Q70 30 82 92Q60 100 38 92Q50 30 60 6z')+T(6,'M60 112V10')+both(60,d=>[86,75,64,53,42,31,21].map((y,i)=>P('Ra',1.7,`M60 ${y}Q${60+d*(10-i)} ${y+1} ${60+d*(20-i*2.6)} ${y+6-i*.4}`)).join(''))+P('Re',2.8,'M60 66Q69 66 70 46M60 82Q49 82 48 60')+tip('Re',70,45)+tip('Re',48,59),
    ()=>C('M60 8Q82 30 82 98Q60 104 38 98Q38 30 60 8z')+T(5,'M60 112V14')+P('D',3,'M60 96Q72 94 73 40M60 88Q48 86 47 36M60 72Q66 70 67 26M60 64Q54 62 53 22')+both(60,d=>[92,78,62,46].map(y=>P('Ra',1.4,`M${60+d*13} ${y}l${d*6} -5`)).join('')),
    ()=>C('M60 4Q76 30 75 100Q60 106 45 100Q44 30 60 4z')+T(5,'M60 112V10')+P('D',2.8,'M60 94Q69 88 70 48M60 86Q51 80 50 42M60 68Q65 62 66 28M60 60Q55 54 54 22')+both(60,d=>[74,58,42].map(y=>P('Ra',1.3,`M${60+d*9} ${y}l${d*4} -8`)).join(''))+P('Re',2.6,'M60 106Q78 106 80 88M60 108Q42 108 40 92')+tip('Re',80,87)+tip('Re',40,91),
    ()=>C('M10 48Q14 20 60 18Q106 20 110 48Q86 56 60 54Q34 56 10 48z')+T(6,'M60 112V66')+P('D',4,'M60 68L34 46M60 68L86 46M60 68V42')+P('D',2.6,'M34 46L20 36M34 46L42 30M60 42L52 27M60 42L68 27M86 46L78 30M86 46L100 36')+P('Ra',1.4,'M20 36l-5 2M20 36l1 -7M100 36l5 2M100 36l-1 -7M42 30l-6 -2M78 30l6 -2M27 41l-7 5M93 41l7 5'),
    ()=>C('M12 58Q8 34 30 26Q42 8 62 12Q84 8 94 28Q114 38 108 60Q104 78 84 76Q60 86 38 76Q16 78 12 58z')+T(8,'M60 112V74')+P('D',5,'M60 76L36 52M60 76L84 52')+P('D',3,'M36 52L22 40M36 52L44 28M84 52L76 28M84 52L98 40')+P('Ra',1.6,'M46 62L24 64M74 62L96 64M40 40L30 32M80 40L90 32M44 28l-7 -6M44 28l5 -8M76 28l7 -6M76 28l-5 -8M22 40l-6 0M98 40l6 0')+P('Re',2.8,'M60 92Q72 92 73 74M70 66V44M48 64V44')+tip('Re',73,73)+tip('Re',70,43)+tip('Re',48,43),
    ()=>C('M16 36Q18 20 58 18Q104 18 108 32Q100 44 66 44Q28 48 16 36z')+T(6,'M58 112V44')+P('Pl',4.4,'M58 45Q58 28 76 28H98')+P('D',3.2,'M58 58Q42 54 36 30M58 52Q72 48 78 34')+P('D',2.4,'M36 40L22 30')+P('Ra',1.6,'M58 74L34 70M58 70L82 66M58 82L40 80M84 28l5 -7M92 28l5 -6M22 30l-5 3M36 30l-3 -7M36 30l5 -6'),
    ()=>C('M10 38Q12 22 56 20Q108 18 112 32Q104 44 62 42Q24 48 10 38z')+C('M8 68Q14 56 58 60Q104 54 112 66Q104 76 60 74Q18 78 8 68z')+T(7,'M58 112V40')+P('Pl',4.6,'M58 42Q58 28 76 28H102')+P('Ra',2.6,'M58 70H16M58 66H104')+P('Ra',1.4,'M42 70l-6 -7M28 70l-6 -7M78 66l6 -7M92 66l6 -7M86 28l5 -7M94 28l5 -6')+P('D',3.2,'M58 54Q40 52 34 32M34 44L18 34')+P('Re',2.7,'M58 88Q72 88 74 74M34 69V52')+tip('Re',74,73)+tip('Re',34,51),
  ];
  return (i,al)=>`<svg class="fsvg" viewBox="0 0 120 118" role="img" aria-label="${al}"><path class="d-g" d="M22 112H98"/>${S[i]()}</svg>`;
})();

/* ---- glosario y dendromarcadores ----
   k: imagen n.º 1 · r: imagen n.º 2 · x: muerto · y: lo que nombra el término · l, c: follaje */
const GSVG=(()=>{
  const {P,F,both,tip,tw}=DW, C=(d,c='c')=>`<path class="d-${c}" d="${d}"/>`, N=(x,y,n,s=9)=>`<text class="d-n" x="${x}" y="${y}" font-size="${s}">${n}</text>`;
  const B=(x,y,n)=>`<circle class="d-b" cx="${x}" cy="${y}" r="6"/><text class="d-bn" x="${x}" y="${y+3}" font-size="8.5">${n}</text>`;
  const gnd='<path class="d-g" d="M20 96H130"/>', sun='<circle class="d-sun" cx="16" cy="14" r="6"/><path class="d-sr" d="M16 3v-2M16 25v3M5 14H2M27 14h3M8 6L6 4M24 6l2 -2M8 22l-2 2M24 22l2 2"/>';
  const crown=(x,y,s,c='c')=>{ const q=(a,b)=>(x+a*s).toFixed(1)+' '+(y+b*s).toFixed(1); return C(`M${q(-34,2)}Q${q(-36,-20)} ${q(-14,-24)}Q${q(0,-34)} ${q(14,-24)}Q${q(36,-20)} ${q(34,2)}Q${q(20,16)} ${q(0,13)}Q${q(-20,16)} ${q(-34,2)}z`,c); };
  const limbs='M75 60L52 38M75 60L98 38M52 38L42 24M52 38L60 20M98 38L90 20M98 38L108 24';
  const ageo=(x,y)=>['q-9 -9 -22 -9','q-5 -14 -15 -22','q0 -14 -3 -28','q6 -12 10 -25','q8 -9 22 -15','q10 -4 22 -2'].map(d=>P('r',1.6,`M${x} ${y}${d}`)).join('')+F(x-22,y-9)+F(x-15,y-22)+F(x-3,y-28)+F(x+10,y-25)+F(x+22,y-15)+F(x+22,y-2);
  const S={
    orto:()=>gnd+P('k',5,'M75 96V18')+tip('k',75,16)+tw('k',2,75,[[84,24],[70,21],[56,17],[43,13],[31,9]],6)+P('k',2,'M75 77l8 5M75 63l-8 5M75 49l7 4'),
    plagio:()=>P('p',7,'M12 98V2')+P('k',4,'M12 60Q70 52 128 52')+tip('k',129,52,0)+[34,54,74,94,112].map((x,i)=>P('k',1.8,`M${x} ${57-i}l${14-i*1.6} -${17-i*2.4}M${x} ${57-i}l${14-i*1.6} ${17-i*2.4}`)).join(''),
    ageo:()=>P('k',7,'M4 74Q75 68 146 74')+ageo(75,70),
    suplente:()=>P('k',7,'M18 98V6')+P('k',4.6,'M18 66Q56 58 92 56')+P('x',3.4,'M96 56L142 54')+P('k',1.4,'M92 51l4 3l-3 3l4 4')+P('r',4,'M62 58V16')+tip('r',62,14)+tw('r',1.8,62,[[48,17],[38,13],[28,9]],6),
    reit:()=>gnd+crown(75,38,1.15)+P('k',5,'M75 96V60')+P('k',2.6,limbs)+P('r',3,'M98 38V8')+P('r',1.8,'M98 24L88 12M98 24L108 12M98 30L90 24M98 30L106 24'),
    arcada:()=>[['M6 44Q38 6 66 66',3.6],['M36 26Q68 -4 98 64',3],['M66 18Q100 -4 134 66',2.4]].map(([d,w])=>P('k',w,d)).join('')+P('k',1.3,'M52 38v14M60 52v13M44 28v12M84 36v15M92 50v14M74 23v13M116 34v15M126 50v14M106 20v14'),
    tocon:()=>P('p',16,'M38 100V0')+P('y',10,'M44 52H84')+P('k',1.6,'M84 46l5 3l-4 3l5 3l-5 3')+P('x',4,'M96 52H146M116 52l14 -16M124 52l14 14')+N(52,74,'> 3 cm',11),
    copaori:()=>gnd+crown(75,42,1.2,'cy')+P('k',6,'M75 96V60')+P('k',2.6,'M75 60L48 38M75 60L102 38M48 38L40 24M48 38L58 18M102 38L92 18M102 38L110 24')+P('r',2.6,'M75 78Q92 78 94 62M75 82Q58 82 56 66')+C('M46 66Q44 54 56 54Q66 54 66 66Q56 72 46 66zM84 62Q82 50 94 50Q104 50 104 62Q94 68 84 62z','cr'),
    domin:()=>P('k',4,'M38 98V10')+tip('k',38,8)+tw('k',2,38,[[84,20],[68,16],[52,12],[36,8]],6)+N(12,18,'+',15)+P('k',3,'M112 98V46')+P('k',2.4,'M112 84L88 58V34M112 84L136 58V34M112 68L99 50V28M112 68L125 50V28')+N(138,18,'–',15),
    brotes:()=>P('k',4,'M4 62H92')+P('y',3,'M92 62H140')+tip('y',140,62,0)+[100,110,120,130].map((x,i)=>P('l',1.8,`M${x} 62l6 ${i%2?-13:13}`)).join('')+[20,44,68].map(x=>P('y',3.4,`M${x} 62V50`)+P('l',1.7,`M${x} 50l-9 -7M${x} 50l-5 -13M${x} 50v-15M${x} 50l5 -13M${x} 50l9 -7`)).join('')+N(38,86,'RC',11)+N(108,92,'RL',11),
    desdif:()=>gnd+P('k',6,'M58 96V50')+P('x',4,'M58 46V6M58 30l-14 -10M58 30l12 -12')+P('k',3,'M58 66L26 60')+P('y',4,'M58 64H84Q106 64 106 40V14')+tip('y',106,12)+tw('y',1.8,106,[[42,14],[32,11],[23,7]],5),
    descenso:()=>gnd+C('M40 72Q36 52 56 52Q75 42 94 52Q114 52 110 72Q94 82 75 78Q56 82 40 72z')+P('x',2.8,'M75 54V26M75 40L56 20M75 40L94 20M75 26L68 8M75 26L82 8')+P('k',6,'M75 96V52')+P('r',3,'M75 78Q56 78 52 58M75 74Q94 74 98 54M75 66Q84 64 86 48')+tip('r',52,57)+tip('r',98,53)+tip('r',86,47),
    colonia:()=>gnd+P('x',2,'M50 96Q46 70 54 52M100 96Q104 70 96 52')+[[40,20,.36],[75,14,.42],[110,22,.36]].map(([x,y,s])=>crown(x,y,s)).join('')+P('r',4,'M62 78Q42 66 40 26M75 78V22M88 78Q108 66 110 28')+P('r',1.7,'M62 78Q58 88 54 96M62 78Q66 88 64 96M75 78V96M75 78Q80 88 82 96M88 78Q92 88 96 96M88 78Q86 88 90 96'),
    repliegue:()=>gnd+C('M22 74Q26 58 52 60Q75 54 98 60Q124 58 128 74Q104 84 75 80Q46 84 22 74z')+P('x',2.8,'M75 52V10M75 40L54 24M75 40L96 24M75 26L64 10M75 26L86 10')+P('k',6,'M75 96V52')+P('k',3,'M75 74H34M75 70H116')+P('k',1.5,'M60 74l-7 -8M46 74l-7 -7M90 70l7 -8M104 70l7 -7'),
    cimita:()=>gnd+C('M26 62Q12 48 26 36Q26 20 44 24Q54 8 70 18Q86 6 98 20Q118 16 120 34Q138 44 124 60Q116 76 98 68Q75 78 54 68Q36 76 26 62z')+C('M70 18Q86 6 98 20Q104 32 92 38Q76 40 70 30Q67 24 70 18z','cy')+P('k',5,'M75 96V62')+P('k',2.4,'M75 64L48 44M75 64L102 44M75 60L82 30M48 44L40 34M102 44L110 34'),
    horq:()=>P('k',5.6,'M52 98V76')+P('k',4.4,'M52 76L32 58M52 76L74 60')+P('k',3.4,'M74 60L64 42M74 60L94 44')+P('k',2.6,'M94 44L86 26M94 44L112 28')+P('k',2,'M112 28L106 12M112 28L126 14')+B(52,76,1)+B(74,60,2)+B(94,44,3)+B(112,28,4),
    luz:()=>sun+gnd+crown(18,64,.72,'cg')+crown(132,64,.72,'cg')+P('p',4,'M18 96V74M132 96V74')+C('M52 66Q48 56 75 56Q102 56 98 66Q92 80 75 80Q58 80 52 66z','cg')+C('M46 52Q40 24 60 18Q75 6 90 18Q110 24 104 52Q75 60 46 52z','cy')+P('k',5,'M75 96V30M75 52L58 34M75 52L92 34M75 70L60 62M75 70L90 62'),
    mortal:()=>sun+gnd+crown(75,42,1.25)+P('k',6,'M75 96V62')+P('k',2.6,'M75 62L50 42M75 62L100 42M50 42L36 34M100 42L112 26')+P('x',2.8,'M50 42L56 10M53 26L42 16M100 42L92 6M96 22L104 10M75 58V8M75 32L66 18M75 32L84 18'),
    ramif:()=>P('k',3.4,'M34 98V8')+tw('k',1.8,34,[[86,26],[70,21],[54,16],[38,11],[24,7]],8)+P('k',1.1,'M50 81l3 -9M18 81l-3 -9M47 65l3 -8M21 65l-3 -8M44 49l2 -7M24 49l-2 -7')+P('p',1,'M70 6V96')+P('k',3,'M94 98V10')+tw('k',1.4,94,[[88,5],[78,5],[68,5],[58,5],[48,5],[38,5],[28,5],[18,5]],3)+P('k',2,'M126 98Q120 60 128 34Q132 20 126 8')+P('k',1.3,'M126 8l-4 -5M126 8l4 -5'),
    hilo:()=>P('k',5,'M4 20Q75 8 146 20')+[22,40,58,76,94,112,130].map((x,i)=>{ const y=17-(i>1&&i<5?2:0), l=[52,64,58,70,60,66,50][i], s=i%2?1:-1; return P('y',1.7,`M${x} ${y}q${s*7} ${l/3} ${s*1} ${l*.6}t${s*2} ${l*.4}`)+P('l',1.3,`M${x+s*3} ${y+l}l-4 5M${x+s*3} ${y+l}v7M${x+s*3} ${y+l}l4 5`); }).join(''),
    cortina:()=>P('p',9,'M8 98V0')+P('k',4,'M8 24Q70 10 142 30')+[24,36,48,60,72,84,96,108,120,131].map((x,i)=>{ const y=21-Math.sin(i/9*2.6)*4.4+i*.75, l=[20,34,46,54,56,50,42,32,22,13][i]; return P('y',1.8,`M${x} ${y}V${y+l}`)+P('l',1.1,`M${x} ${y+l*.4}l-4 5M${x} ${y+l*.4}l4 5M${x} ${y+l*.72}l-4 5M${x} ${y+l*.72}l4 5`); }).join(''),
    flecha:()=>gnd+P('k',4.6,'M75 96V48')+[[92,46],[82,42],[72,38],[62,33],[53,28]].map(([y,l])=>both(75,d=>P('k',2,`M75 ${y}Q${75+d*l*.5} ${y+1} ${75+d*l} ${y-4}`))).join('')+P('y',3.6,'M75 48V4')+[[44,24],[37,20],[30,16],[23,12],[16,8],[10,5]].map(([y,l])=>both(75,d=>P('y',1.9,`M75 ${y}l${d*l} -4`))).join(''),
    modulo:()=>P('k',3.6,'M6 84L42 66M104 34L142 16')+P('y',4.6,'M42 66L104 34')+P('y',2,'M58 58l-2 -20M74 50l-2 -20M66 54l18 10M84 45l18 9')+'<circle class="d-bud" cx="42" cy="66" r="4.4"/><circle class="d-bud" cx="104" cy="34" r="4.4"/>',
    contorno:()=>[['M18 20L34 78H2z'],['M56 24Q76 24 74 52Q72 78 56 78Q40 78 38 52Q36 24 56 24z'],['M80 66Q72 56 80 46Q76 32 90 32Q96 22 104 32Q118 32 114 46Q122 56 114 66Q108 80 97 74Q86 80 80 66z'],['M124 60Q120 44 130 40L132 52L138 34Q148 40 146 56L140 60L144 72Q132 78 128 70z']].map(([d])=>C(d)).join('')+P('k',2.6,'M18 90V30M56 90V54M56 58l-9 -14M56 58l9 -14M97 90V60M97 62l-10 -14M97 62l10 -14M135 90V62M135 64l-8 -10')+P('x',1.8,'M135 62V22M135 40l8 -14')+N(15,99,1,8)+N(53,99,2,8)+N(94,99,3,8)+N(132,99,4,8),
    conteo:()=>gnd+crown(75,43,1.22)+P('k',5,'M75 96V70')+P('p',2.6,'M75 70L54 50M54 50L40 38M54 50L58 32')+P('y',3.6,'M75 70L92 54L88 40L102 30L98 18L108 10')+P('p',2,'M92 54L112 48M88 40L74 30M102 30L118 28M98 18L88 10')+B(75,70,1)+B(92,54,2)+B(88,40,3)+B(102,30,4)+B(98,17,5),
    fruto:()=>gnd+crown(40,46,.95)+crown(112,46,.95)+P('k',4.4,'M40 96V58M112 96V58')+[[26,48],[34,54],[44,54],[54,48],[40,46],[30,41],[49,41]].map(a=>F(...a)).join('')+[[82,44],[88,32],[98,24],[108,18],[119,22],[130,30],[140,42],[134,52],[122,54],[108,56],[94,54],[100,38],[112,34],[124,42],[106,46],[116,48]].map(a=>F(...a)).join(''),
    desvia:()=>gnd+P('x',2.4,'M58 46V4')+P('k',6,'M58 96V62')+P('y',5,'M58 62Q58 38 88 38H124')+tip('y',125,38,0)+P('k',1.8,'M58 76l-18 -8M58 68l16 -9M78 40l-4 -15M94 38l3 -16M110 38l3 -14M88 38l4 13M104 38l4 12'),
    vertic:()=>P('k',4.4,'M36 98V66M36 72L20 56M36 72L52 56M36 66V52')+P('y',3,'M20 56V12M52 56V12M36 52V6')+tip('y',20,11)+tip('y',52,11)+tip('y',36,5)+P('p',1,'M75 8V94')+P('k',4.4,'M114 98V66M114 74L100 58M114 74L128 58')+P('p',2.6,'M100 58Q92 24 84 48M128 58Q136 24 144 48M114 66Q116 24 128 40M108 66Q104 26 96 38'),
    dupram:()=>P('p',9,'M8 98V0')+P('k',4.6,'M8 50H44')+P('y',3.8,'M44 50L78 30M44 50L78 70')+P('y',2.8,'M78 30L108 18M78 30L108 40M78 70L108 60M78 70L108 82')+P('k',1.3,'M108 18l14 -6M108 18l14 5M108 40l14 -5M108 40l14 6M108 60l14 -6M108 60l14 5M108 82l14 -5M108 82l14 6M20 50l8 -11M20 50l8 11M32 50l7 -9M32 50l7 9'),
    sorto:()=>P('k',9,'M4 82Q75 74 146 82')+P('r',7,'M75 78V66')+P('r',4,'M75 70V12')+tip('r',75,10)+tw('r',2,75,[[60,28],[48,23],[37,17],[26,11]],8),
    splagio:()=>P('k',10,'M22 100V0')+P('r',4,'M26 56Q76 50 128 52')+tip('r',129,52,0)+[44,62,80,98,114].map((x,i)=>P('r',1.8,`M${x} ${54-i*.5}l${14-i*1.6} -${18-i*2.6}M${x} ${54-i*.5}l${14-i*1.6} ${18-i*2.6}`)).join(''),
    copa2:()=>gnd+crown(75,42,1.2,'cd')+P('x',2.4,'M75 50V8M75 34L52 16M75 34L98 16')+P('k',6,'M75 96V50')+C('M46 70Q42 48 60 46Q75 34 90 46Q108 48 104 70Q88 78 75 74Q62 78 46 70z','cr')+P('r',3,'M75 76Q62 74 58 52M75 72Q88 70 92 50M75 62V42')+tip('r',58,51)+tip('r',92,49)+tip('r',75,41),
    raices:()=>gnd+P('k',4,'M46 96Q42 60 48 4M104 96Q108 60 102 4')+C('M56 90Q50 54 62 34Q75 26 88 34Q100 54 94 90z','cg')+P('r',4,'M96 40Q116 34 118 6')+tip('r',118,5)+P('r',2.4,'M94 42Q82 48 80 66Q78 80 80 95M90 44Q72 52 68 72Q66 84 64 95M80 66Q86 80 90 95M68 72Q74 84 74 95'),
    polici:()=>P('k',3.6,'M75 98V84')+P('y',3.6,'M75 84V10')+tip('y',75,8)+[84,60,36].map(y=>P('k',1.6,`M69 ${y}h12M69 ${y-2.6}h12`)).join('')+[74,50,26].map(y=>P('l',1.9,`M75 ${y}l-16 -7M75 ${y}l16 -7M75 ${y+5}l-13 1M75 ${y+5}l13 1`)).join('')+P('p',1.4,'M112 84h7V10h-7')+N(100,76,1)+N(100,52,2)+N(100,28,3),
    inmed:()=>P('k',4,'M40 98V52')+P('y',3.4,'M40 52V10')+tip('y',40,8)+P('l',1.7,'M40 42l-10 -4M40 34l10 -4M40 26l-9 -4M40 18l8 -3')+tw('k',1.8,40,[[88,20],[76,16],[64,12]],7)+P('p',1,'M75 8V94')+P('k',4,'M112 98V52')+P('y',3.4,'M112 52V10')+tip('y',112,8)+tw('y',1.9,112,[[46,18],[36,14],[26,10]],7)+tw('k',1.8,112,[[88,22],[76,19],[64,16]],7),
  };
  const G={0:'orto',1:'plagio',2:'ageo',3:'suplente',4:'reit',5:'arcada',6:'tocon',7:'copaori',8:'domin',9:'brotes',10:'desdif',11:'descenso',12:'colonia',13:'repliegue',14:'cimita',15:'horq',16:'luz',17:'mortal',18:'ramif',19:'hilo',20:'cortina',21:'flecha',22:'modulo'};
  const D={"Contour du houppier":'contorno',"Nombre de fourches maîtresses":'conteo',"Fructification":'fruto',"Mortalité anormale":'mortal',"Déviation horizontale du tronc":'desvia',"Branches verticales et rectilignes":'vertic',"Arcures":'arcada',"Ramification normale et appauvrie":'ramif',"Duplication de branches":'dupram',"Draperies":'cortina',"Suppléants orthotropes":'sorto',"Suppléants plagiotropes":'splagio',"Suppléants agéotropes":'ageo',"Deuxième houppier":'copa2',"Racines internes":'raices',"Dominance apicale":'domin',"Polycyclisme":'polici',"Ramification immédiate":'inmed',"Axes dédifférenciés":'desdif',"Axes en ficelles":'hilo'};
  const draw=(id,al)=>S[id]?`<svg class="gsvg" viewBox="0 0 150 100" role="img" aria-label="${esc(al)}">${S[id]()}</svg>`:'';
  return {gloss:(i,al)=>draw(G[i],al), dma:(fr,al)=>draw(D[fr],al), n:Object.keys(S).length};
})();
/* ============================================================
   FORMAS ARBORESCENTES Y VITALIDAD — resumen propio
   Fuente leída completa: Drénou C., 2025, La metodología ARCHI, una clave para
   comprender los árboles (trad. E. Conde Pérez), La Cultura del Árbol 103, 14-25.
   ============================================================ */
/* vitalidad teórica por estado y estadio: 5 muy fuerte … 1 muy débil, 0 imposible (tabla de la p. 23) */
const VIT={ sano:[5,4,3,2], resiliente:[5,4,3,0], descenso:[5,4,3,0], repli:[4,3,2,1], estresado:[4,3,2,0], irreversible:[3,2,1,0] };
const VIT_L=[null,{es:"Muy débil",en:"Very weak",fr:"Très faible",de:"Sehr schwach"},{es:"Débil",en:"Weak",fr:"Faible",de:"Schwach"},{es:"Media",en:"Medium",fr:"Moyenne",de:"Mittel"},{es:"Fuerte",en:"Strong",fr:"Forte",de:"Stark"},{es:"Muy fuerte",en:"Very strong",fr:"Très forte",de:"Sehr stark"}];
const VIT_ST=['Joven','Adulto','Maduro','Senescente'];
function vitOf(stateKey,stage){ if(stateKey==='senescente') return 2; const i=VIT_ST.indexOf(stage); return i>=0&&own(VIT,stateKey)?VIT[stateKey][i]:0; }
const vitTxt=(k,s)=>{ const v=vitOf(k,s); return v?kTx(VIT_L[v]):''; };

const FORM_T={
 title:{es:"Formas y vitalidad",en:"Forms and vitality",fr:"Formes et vitalité",de:"Formen und Vitalität"},
 sub:{es:"Lo esencial del último artículo de Drénou",en:"The essentials of Drénou's latest article",fr:"L'essentiel du dernier article de Drénou",de:"Das Wesentliche aus Drénous neuestem Artikel"},
 intro:{es:"Resumen propio del artículo completo. La forma de un árbol depende de tres cosas: su genética, su edad y lo que le ha pasado.",en:"Our own summary of the full article. A tree's shape depends on three things: its genetics, its age and what has happened to it.",fr:"Résumé propre de l'article complet. La forme d'un arbre dépend de trois choses : sa génétique, son âge et ce qui lui est arrivé.",de:"Eigene Zusammenfassung des ganzen Artikels. Die Form eines Baums hängt von drei Dingen ab: Genetik, Alter und dem, was ihm widerfahren ist."},
 h1:{es:"Cuatro formas de construirse",en:"Four ways of building itself",fr:"Quatre façons de se construire",de:"Vier Arten, sich aufzubauen"},
 h2:{es:"Las 12 formas arborescentes",en:"The 12 arborescent forms",fr:"Les 12 formes arborescentes",de:"Die 12 Baumformen"},
 h2n:{es:"Clasifican al árbol ya adulto. Los modelos de Hallé y Oldeman describen al joven: por eso especies de modelos distintos, como almez (Troll) y chopo (Rauh), pueden acabar con una copa parecida.",en:"They classify the adult tree. The Hallé and Oldeman models describe the young one: that is why species with different models, such as hackberry (Troll) and black poplar (Rauh), may end up with similar crowns.",fr:"Elles classent l'arbre adulte. Les modèles de Hallé et Oldeman décrivent le jeune : des espèces de modèles différents, comme le micocoulier (Troll) et le peuplier noir (Rauh), peuvent donc finir avec un houppier semblable.",de:"Sie klassifizieren den adulten Baum. Die Modelle von Hallé und Oldeman beschreiben den jungen: Arten verschiedener Modelle, etwa Zürgelbaum (Troll) und Schwarzpappel (Rauh), können daher ähnliche Kronen entwickeln."},
 h3:{es:"Vitalidad teórica",en:"Theoretical vitality",fr:"Vitalité théorique",de:"Theoretische Vitalität"},
 h3n:{es:"No existe una unidad para medir la vitalidad. Drénou la expresa por el grosor medio esperado del último anillo. Un joven estresado puede tener más vitalidad que un maduro sano.",en:"There is no unit for measuring vitality. Drénou expresses it as the expected mean width of the last ring. A stressed young tree may have more vitality than a healthy mature one.",fr:"Il n'existe pas d'unité pour mesurer la vitalité. Drénou l'exprime par l'épaisseur moyenne attendue du dernier cerne. Un jeune stressé peut avoir plus de vitalité qu'un arbre mature sain.",de:"Für Vitalität gibt es keine Maßeinheit. Drénou drückt sie als erwartete mittlere Breite des letzten Jahrrings aus. Ein gestresster junger Baum kann vitaler sein als ein gesunder reifer."},
 h4:{es:"Cuánto tarda en recuperarse",en:"How long recovery takes",fr:"Combien de temps pour se remettre",de:"Wie lange die Erholung dauert"},
 h4n:{es:"Cuanto más avanzado el estadio, más lenta la recuperación. Tres casos que cita Drénou:",en:"The more advanced the stage, the slower the recovery. Three cases cited by Drénou:",fr:"Plus le stade est avancé, plus la récupération est lente. Trois cas cités par Drénou :",de:"Je fortgeschrittener das Stadium, desto langsamer die Erholung. Drei von Drénou genannte Fälle:"},
 h4e:{es:"Au et al. (2022) lo confirman con unos 20.000 árboles de 120 especies: ante la sequía, los jóvenes resisten peor pero se recuperan mejor.",en:"Au et al. (2022) confirm it with some 20,000 trees of 120 species: under drought, young trees resist less but recover better.",fr:"Au et al. (2022) le confirment sur environ 20 000 arbres de 120 espèces : face à la sécheresse, les jeunes résistent moins mais récupèrent mieux.",de:"Au et al. (2022) bestätigen dies mit rund 20.000 Bäumen aus 120 Arten: Junge Bäume widerstehen Dürre schlechter, erholen sich aber besser."},
 h5:{es:"Lo que evita ARCHI",en:"What ARCHI prevents",fr:"Ce qu'ARCHI évite",de:"Was ARCHI verhindert"},
 h5n:{es:"En 345 robles pedunculados se comparó ARCHI con DEPEFEU, que puntúa ramas muertas y falta de ramificación. En los extremos coincidían. En la nota intermedia (140 robles), la mitad eran árboles con futuro según ARCHI: 40 % resilientes y 10 % sanos.",en:"ARCHI was compared on 345 pedunculate oaks with DEPEFEU, which scores dead branches and lack of branching. They agreed at the extremes. In the middle score (140 oaks), half were trees with a future according to ARCHI: 40 % resilient and 10 % healthy.",fr:"ARCHI a été comparé sur 345 chênes pédonculés à DEPEFEU, qui note la mortalité de branches et le manque de ramification. Accord aux extrêmes. Dans la note médiane (140 chênes), la moitié étaient des arbres d'avenir selon ARCHI : 40 % résilients et 10 % sains.",de:"An 345 Stieleichen wurde ARCHI mit DEPEFEU verglichen, das tote Äste und fehlende Verzweigung bewertet. An den Extremen stimmten sie überein. In der mittleren Note (140 Eichen) war laut ARCHI die Hälfte zukunftsfähig: 40 % resilient, 10 % gesund."},
 h5e:{es:"Con formación y algo de práctica, una clave se completa en 3 a 5 minutos.",en:"With training and some practice, a key takes 3 to 5 minutes.",fr:"Avec une formation et un peu de pratique, une clé se fait en 3 à 5 minutes.",de:"Mit Schulung und etwas Übung dauert ein Schlüssel 3 bis 5 Minuten."},
 imp:{es:"no se da",en:"not possible",fr:"impossible",de:"nicht möglich"}, yr:{es:"años",en:"years",fr:"ans",de:"Jahre"}, r_vit:{es:"Vitalidad teórica",en:"Theoretical vitality",fr:"Vitalité théorique",de:"Theoretische Vitalität"},
 src:{es:"Fuente",en:"Source",fr:"Source",de:"Quelle"}, read:{es:"Leer el artículo original",en:"Read the original article",fr:"Lire l'article original",de:"Originalartikel lesen"},
};
const PROC=[
 ['Ra',{es:"Ramificación",en:"Branching",fr:"Ramification",de:"Verzweigung"},{es:"El tronco produce ejes distintos de él: las ramas.",en:"The trunk produces axes different from itself: branches.",fr:"Le tronc produit des axes différents de lui : les branches.",de:"Der Stamm bildet Achsen, die sich von ihm unterscheiden: Äste."}],
 ['D',{es:"Duplicación",en:"Duplication",fr:"Duplication",de:"Duplikation"},{es:"El tronco se repite a sí mismo y forma ramas maestras. Puede ser terminal (DT, en horquillas) o lateral (DL).",en:"The trunk repeats itself and forms main limbs. It may be terminal (DT, in forks) or lateral (DL).",fr:"Le tronc se répète et forme des branches maîtresses. Elle est terminale (DT, en fourches) ou latérale (DL).",de:"Der Stamm wiederholt sich und bildet Hauptäste: endständig (DT, in Gabeln) oder seitlich (DL)."}],
 ['Pl',{es:"Plagiotropización",en:"Plagiotropisation",fr:"Plagiotropisation",de:"Plagiotropisierung"},{es:"El tronco se tumba para siempre y la copa acaba en meseta, como en cedros y muchos pinos.",en:"The trunk bends over for good and the crown ends as a plateau, as in cedars and many pines.",fr:"Le tronc se couche définitivement et le houppier finit en plateau, comme chez les cèdres et de nombreux pins.",de:"Der Stamm legt sich dauerhaft um, die Krone endet als Plateau, wie bei Zedern und vielen Kiefern."}],
 ['Re',{es:"Reiteración",en:"Reiteration",fr:"Réitération",de:"Reiteration"},{es:"El tronco produce ejes más jóvenes que él: los suplentes ortótropos. La capacidad es genética, pero la despierta el entorno.",en:"The trunk produces axes younger than itself: orthotropic substitute shoots. The ability is genetic, but the environment triggers it.",fr:"Le tronc produit des axes plus jeunes que lui : les suppléants orthotropes. L'aptitude est génétique, l'environnement la déclenche.",de:"Der Stamm bildet jüngere Achsen: orthotrope Ersatztriebe. Die Fähigkeit ist genetisch, die Umwelt löst sie aus."}],
];
/* tipo · especie · aptitudes · ejemplos (tabla 1, p. 16) */
const FORMS=[
 [{es:"Cocotero",en:"Coconut palm",fr:"Cocotier",de:"Kokospalme"},'Cocos nucifera','',{es:"muchas palmeras",en:"many palms",fr:"nombreux palmiers",de:"viele Palmen"}],
 [{es:"Papayo",en:"Papaya",fr:"Papayer",de:"Papaya"},'Carica papaya','Re',{es:"helechos arbóreos",en:"tree ferns",fr:"fougères arborescentes",de:"Baumfarne"}],
 [{es:"Palmera dum",en:"Doum palm",fr:"Palmier doum",de:"Dumpalme"},'Hyphaene thebaica','DT',{es:"Lepidodendron (fósil)",en:"Lepidodendron (fossil)",fr:"Lepidodendron (fossile)",de:"Lepidodendron (Fossil)"}],
 [{es:"Drago",en:"Dragon tree",fr:"Dragonnier",de:"Drachenbaum"},'Dracaena draco','DT Re',{es:"adelfa, frangipani",en:"oleander, frangipani",fr:"laurier-rose, frangipanier",de:"Oleander, Frangipani"}],
 [{es:"Teórica",en:"Theoretical",fr:"Théorique",de:"Theoretisch"},'','Ra',{es:"aún no se conoce ninguna",en:"none known yet",fr:"aucune connue à ce jour",de:"noch keine bekannt"}],
 [{es:"Secuoya gigante",en:"Giant sequoia",fr:"Séquoia géant",de:"Riesenmammutbaum"},'Sequoiadendron giganteum','Ra Re',{es:"Douglas, abeto blanco, pícea, araucarias",en:"Douglas fir, silver fir, spruce, araucarias",fr:"douglas, sapin, épicéa, araucarias",de:"Douglasie, Tanne, Fichte, Araukarien"}],
 [{es:"Calocedro",en:"Incense cedar",fr:"Calocèdre",de:"Weihrauchzeder"},'Calocedrus decurrens','Ra DL',{es:"cultivares columnares de coníferas",en:"columnar conifer cultivars",fr:"cultivars fastigiés de conifères",de:"säulenförmige Nadelbaumsorten"}],
 [{es:"Chopo lombardo",en:"Lombardy poplar",fr:"Peuplier d'Italie",de:"Pyramidenpappel"},"Populus nigra 'Italica'",'Ra DL Re',{es:"álamo temblón, cerezo silvestre, tejo",en:"aspen, wild cherry, yew",fr:"tremble, merisier, if",de:"Zitterpappel, Vogelkirsche, Eibe"}],
 [{es:"Pino piñonero",en:"Stone pine",fr:"Pin parasol",de:"Pinie"},'Pinus pinea','Ra DT DL',{es:"pino carrasco, pino de Monterrey",en:"Aleppo pine, Monterey pine",fr:"pin d'Alep, pin de Monterey",de:"Aleppokiefer, Montereykiefer"}],
 [{es:"Roble común",en:"Pedunculate oak",fr:"Chêne pédonculé",de:"Stieleiche"},'Quercus robur','Ra DT DL Re',{es:"plátano, castaño, tilos, almez, nogal, haya",en:"plane, chestnut, limes, hackberry, walnut, beech",fr:"platane, châtaignier, tilleuls, micocoulier, noyer, hêtre",de:"Platane, Edelkastanie, Linden, Zürgelbaum, Walnuss, Buche"}],
 [{es:"Pino laricio de Córcega",en:"Corsican pine",fr:"Pin laricio de Corse",de:"Korsische Schwarzkiefer"},'Pinus nigra subsp. laricio','Ra DT DL Pl',{es:"pino marítimo, silvestre, negro, salgareño",en:"maritime, Scots, mountain and Salzmann pine",fr:"pin maritime, sylvestre, à crochets, de Salzmann",de:"Seekiefer, Waldkiefer, Hakenkiefer, Salzmann-Kiefer"}],
 [{es:"Cedro del Atlas",en:"Atlas cedar",fr:"Cèdre de l'Atlas",de:"Atlaszeder"},'Cedrus atlantica','Ra DT DL Pl Re',{es:"otros cedros, acacia de Constantinopla, flamboyán",en:"other cedars, silk tree, flamboyant",fr:"autres cèdres, arbre à soie, flamboyant",de:"andere Zedern, Seidenbaum, Flammenbaum"}],
];
const RECOV=[[5,{es:"Plátano joven con la flecha y las ramas cortadas al plantarlo",en:"Young plane with leader and branches cut at planting",fr:"Jeune platane, flèche et branches coupées à la plantation",de:"Junge Platane, Leittrieb und Äste bei der Pflanzung gekürzt"}],[16,{es:"Secuoya gigante adulta descabezada por la tormenta de 1999",en:"Adult giant sequoia topped by the 1999 storm",fr:"Séquoia géant adulte étêté par la tempête de 1999",de:"Adulter Riesenmammutbaum, vom Sturm 1999 geköpft"}],[80,{es:"Roble común maduro tras un decaimiento",en:"Mature pedunculate oak after a decline",fr:"Chêne pédonculé mature après un dépérissement",de:"Reife Stieleiche nach einem Verfall"}]];
const RG_ART='https://www.researchgate.net/publication/412219266_La_metodologia_ARCHI_una_clave_para_comprender_los_arboles';
const ART_CITE='Drénou C., 2025 — La metodología ARCHI, una clave para comprender los árboles (trad. E. Conde Pérez). La Cultura del Árbol 103, 14-25.';
function renderForms(){
  const el=document.getElementById('formsBody'); if(!el) return; const X=k=>kTx(FORM_T[k]);
  const chips=a=>a?a.split(' ').map(c=>`<i class="ap ap-${c[0]==='D'?'D':c}">${c}</i>`).join(''):'<i class="ap">—</i>';
  el.innerHTML=`<p class="sec-sub">${X('intro')}</p>
    <h3 class="fh">${X('h1')}</h3><div class="procs">${PROC.map(p=>`<div><i class="ap ap-${p[0]}">${p[0]}</i><p><b>${kTx(p[1])}.</b> ${kTx(p[2])}</p></div>`).join('')}</div>
    <h3 class="fh">${X('h2')}</h3><p class="fnote">${X('h2n')}</p>
    <div class="forms">${FORMS.map((f,i)=>`<div class="form"><div class="ffig">${FSVG(i,esc(kTx(f[0])))}</div><div class="fbd"><b>${kTx(f[0])}</b>${f[1]?`<em>${f[1]}</em>`:''}<span>${kTx(f[3])}</span><div class="aps">${chips(f[2])}</div></div></div>`).join('')}</div><p class="note mauth">${t('fm_leg')}</p>
    <h3 class="fh">${X('h3')}</h3><p class="fnote">${X('h3n')}</p>
    <div class="vwrap"><table class="vit"><thead><tr><th></th>${VIT_ST.map(s=>`<th>${stageTr(s)}</th>`).join('')}</tr></thead><tbody>${Object.keys(VIT).map(k=>`<tr><th>${stTr(k).name}</th>${VIT[k].map(v=>`<td class="v${v}">${v?kTx(VIT_L[v]):`<span>${X('imp')}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <h3 class="fh">${X('h4')}</h3><p class="fnote">${X('h4n')}</p>
    <div class="recov">${RECOV.map(r=>`<div><b>${r[0]} <small>${X('yr')}</small></b><span>${kTx(r[1])}</span></div>`).join('')}</div><p class="fnote">${X('h4e')}</p>
    <h3 class="fh">${X('h5')}</h3><p class="fnote">${X('h5n')}</p><p class="fnote">${X('h5e')}</p>
    <p class="note"><b>${X('src')}:</b> ${ART_CITE}<br><a href="${RG_ART}" target="_blank" rel="noopener noreferrer">${X('read')}</a></p>`;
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
  key_card_official:"Sigue paso a paso la clave oficial ({c}).", key_pdf:"Ver la clave oficial (PDF)", key_terms:"En la clave original:",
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
  key_card_official:"Follows the official key step by step ({c}).", key_pdf:"See the official key (PDF)", key_terms:"In the original key:",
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
  key_card_official:"Suit pas à pas la clé officielle ({c}).", key_pdf:"Voir la clé officielle (PDF)", key_terms:"Dans la clé d'origine :",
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
  key_card_official:"Folgt Schritt für Schritt dem offiziellen Schlüssel ({c}).", key_pdf:"Offiziellen Schlüssel ansehen (PDF)", key_terms:"Im Originalschlüssel:",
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

/* ---- v21 ---- */
Object.assign(T.es,{ sp_dehesa:"Si está podado para dar bellota, como en la dehesa, esta clave no vale: tiene la suya.", sp_dehesa_link:"Usar la clave de dehesa", tip_suber:"Evita la primavera: renueva parte de las hojas y el tono cobrizo engaña.", tip_pinaster:"Fíjate en la cima: la ramificación normal conserva 4 categorías de ejes hasta adulto, 3 en el maduro y solo la última en el senescente.", models_sub:"Esquemas propios de los modelos de Hallé y Oldeman más habituales en nuestro arbolado. Clasifican al árbol joven.", forms_title:"Formas y vitalidad", forms_sub:"Lo esencial del último artículo de Drénou", hub_models:"Modelos de Hallé y Oldeman, con esquema",
  res_note_html:"<b>Qué hay de nuevo</b> (búsqueda del 28-12-2026): <i>La Cultura del Árbol</i> n.º 103 (diciembre de 2025) publicó <b>en español</b> el último artículo de Drénou; está resumido en Más → Formas y vitalidad. En 2025 la AEA editó su libro <i>Ante los árboles</i>. No hemos encontrado claves nuevas: las vigentes son los 8 PDF del CNPF (marzo de 2025; el cedro, julio) y la del alcornoque de dehesa (2022). Las claves de esta app siguen ese mismo recorrido; si algo no coincide, vale el PDF oficial. Los enlaces necesitan conexión." });
Object.assign(T.en,{ sp_dehesa:"If it is pruned for acorns, as in the dehesa, this key does not apply: there is a specific one.", sp_dehesa_link:"Use the dehesa key", tip_suber:"Avoid spring: it renews part of its leaves and the coppery tone is misleading.", tip_pinaster:"Look at the top: normal branching keeps 4 axis categories up to adult, 3 when mature and only the last one when senescent.", models_sub:"Our own diagrams of the Hallé and Oldeman models most common in our trees. They classify the young tree.", forms_title:"Forms and vitality", forms_sub:"The essentials of Drénou's latest article", hub_models:"Hallé and Oldeman models, with diagrams",
  res_note_html:"<b>What's new</b> (searched 28 Dec 2026): <i>La Cultura del Árbol</i> no. 103 (December 2025) published Drénou's latest article <b>in Spanish</b>; it is summarised in More → Forms and vitality. In 2025 the Spanish arboriculture association published his book <i>Ante los árboles</i>. We found no new keys: the current ones are the CNPF's 8 PDFs (March 2025; cedar, July) and the dehesa cork oak key (2022). The keys in this app follow the same route; if anything differs, the official PDF prevails. Links need a connection." });
Object.assign(T.fr,{ sp_dehesa:"S'il est taillé pour le gland, comme dans la dehesa, cette clé ne convient pas : il en existe une propre.", sp_dehesa_link:"Utiliser la clé de dehesa", tip_suber:"Éviter le printemps : il renouvelle une partie de ses feuilles et la teinte cuivrée trompe.", tip_pinaster:"Regardez la cime : la ramification normale garde 4 catégories d'axes jusqu'à l'adulte, 3 chez le mature et seulement la dernière chez le sénescent.", models_sub:"Schémas propres des modèles de Hallé et Oldeman les plus courants chez nos arbres. Ils classent l'arbre jeune.", forms_title:"Formes et vitalité", forms_sub:"L'essentiel du dernier article de Drénou", hub_models:"Modèles de Hallé et Oldeman, avec schéma",
  res_note_html:"<b>Nouveautés</b> (recherche du 28/12/2026) : <i>La Cultura del Árbol</i> n° 103 (décembre 2025) a publié <b>en espagnol</b> le dernier article de Drénou ; il est résumé dans Plus → Formes et vitalité. En 2025, l'association espagnole d'arboriculture a édité son livre <i>Ante los árboles</i>. Pas de nouvelles clés trouvées : les clés en vigueur sont les 8 PDF du CNPF (mars 2025 ; le cèdre, juillet) et celle du chêne-liège de dehesa (2022). Les clés de cette app suivent le même parcours ; en cas d'écart, le PDF officiel fait foi. Les liens nécessitent une connexion." });
Object.assign(T.de,{ sp_dehesa:"Bei Schnitt für Eichelmast, wie in der Dehesa, gilt dieser Schlüssel nicht: es gibt einen eigenen.", sp_dehesa_link:"Dehesa-Schlüssel verwenden", tip_suber:"Frühjahr meiden: ein Teil des Laubs wird erneuert, der Kupferton täuscht.", tip_pinaster:"Den Gipfel ansehen: normale Verzweigung behält bis adult 4 Achsenkategorien, reif 3 und seneszent nur die letzte.", models_sub:"Eigene Schemata der bei unseren Bäumen häufigsten Modelle von Hallé und Oldeman. Sie klassifizieren den jungen Baum.", forms_title:"Formen und Vitalität", forms_sub:"Das Wesentliche aus Drénous neuestem Artikel", hub_models:"Modelle von Hallé und Oldeman mit Schema",
  res_note_html:"<b>Neuigkeiten</b> (Suche vom 28.12.2026): <i>La Cultura del Árbol</i> Nr. 103 (Dezember 2025) veröffentlichte Drénous neuesten Artikel <b>auf Spanisch</b>; Zusammenfassung unter Mehr → Formen und Vitalität. 2025 gab der spanische Baumpflegeverband sein Buch <i>Ante los árboles</i> heraus. Neue Schlüssel haben wir nicht gefunden: gültig sind die 8 PDFs des CNPF (März 2025; Zeder: Juli) und der Schlüssel für die Korkeiche der Dehesa (2022). Die Schlüssel dieser App folgen demselben Weg; bei Abweichungen gilt das offizielle PDF. Links benötigen eine Verbindung." });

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
  const code=typeof r.code==='string'&&/^[A-Za-z]{1,4}\d{0,2}(-\d)?$/.test(r.code)?r.code:'';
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
    let h=''; if(!sp.none) h=sp.na?t('na_txt'):sp.chk?t('sp_chk'):key?(sp.prox?t(sp.prox==='forma'?'sp_form':'sp_prox'):t('sp_official')):t('sp_none');
    info.textContent=h; info.className='sp-info '+(sp.none?'hidden':sp.na?'na':key&&!sp.prox?'ok':'mid');
    const more=x=>{ const d=document.createElement('span'); d.className='sp-more'; d.append(...x); info.append(d); };
    if(sp.tip) more([t('tip_'+sp.tip)]);
    if(sp.caut) more([t('caut_'+sp.caut)]);
    if(sp.prox==='forma'&&sp.w) more([nkWhy(sp)]);
    if(sp.troll) more([t('troll_tip')]);
    if(sp.dehesa){ const b=document.createElement('button'); b.type='button'; b.className='sp-btn'; b.textContent=t('sp_dehesa_link'); b.onclick=()=>{ const f=document.getElementById('f-especie'); selectSpecies(sp.dehesa); f.dispatchEvent(new Event('change',{bubbles:true})); }; more([t('sp_dehesa')+' ',b]); }
  }
  const miss=sch?schemaMissing():[]; const ms=document.getElementById('schMissing');
  if(ms){ ms.classList.toggle('hidden',!sch||!miss.length||ANS.vivo==null); ms.textContent=t('sch_missing')+' '+miss.map(qLabel).join(' · '); }
  const r=editingId?getStore().find(x=>x.id===editingId):null; V('editBar',!!r);
  if(r){ document.getElementById('ebTtl').textContent=t('eb_edit')+' '+(r.etiqueta||r.especie); document.getElementById('ebHint').textContent=t(r.clave||Object.keys(r.ans).some(k=>k!=='forma')?'eb_hint':'eb_hint_old'); }
}
const qLabel=k=>{ const f=document.querySelector('[data-q="'+k+'"]'); const l=f&&f.closest('.field').querySelector('label'); return l?l.textContent.replace(/\s+/g,' ').trim():k; };

/* selecciona la especie de una ficha; admite los nombres de versiones anteriores */
const SP_ALIAS={'Álamo / Chopo':'Álamo blanco y otros chopos','Pino (carrasco, piñonero, silvestre, laricio, negral, negro)':'Pino (otro)','Picea / abeto rojo':'Pícea / abeto rojo'};
const spByName=n=>{ n=SP_ALIAS[n]||n; for(const g of SPECIES) for(const it of g.items) if(it.n===n) return it; return null; };
function selectSpecies(n){ const it=spByName(n); document.getElementById('f-especie').value=it?it.sci+'|'+it.n:''; return it; }

function reopenRecord(id){
  const r=getStore().find(x=>x.id===id); if(!r) return;
  for(const k in ANS) delete ANS[k];
  editingId=id; const spx=selectSpecies(r.especie); ARC=spx&&spx.chk&&r.clave?[1,1,1,1]:[0,0,0,0];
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
const viaText=(clave,especie)=>{ if(!clave) return t('via_schema'); const sp=spByName(especie); return t('via_key')+': '+keyTitle(clave.k)+(sp&&(sp.prox||sp.nk)?' ('+t(sp.nk?'via_arch':sp.prox==='forma'?'via_form':'via_prox')+')':'')+' — '+(KEYS[clave.k].cite||'Drénou, 2023')+', p. '+KEYS[clave.k].page; };
/* especies sin fuente: la clave de robles y haya solo se abre si se cumplen las cuatro comprobaciones */
let ARC=[0,0,0,0];
const spKey=sp=>sp?(sp.key||(sp.chk&&ARC.every(Boolean)?'chenes':'')):'';
const nkMsg=clave=>clave?esc(t('arch_caution')):`<b>${esc(t('analog_nokey'))}</b> ${esc(t('nonkey_caution'))}`;
function keyForSpecies(sp){ const k=spKey(sp); return k&&own(KEYS,k)?KEYS[k]:null; }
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
  box.innerHTML=`<div class="keyq"><p class="keyq-main">${linkifyGloss(esc(kTx(q)))}</p>${q.h?`<p class="keyq-help">${linkifyGloss(esc(kTx(q.h)))}</p>`:''}${currentSpecies().troll&&/ort[oó]trop|orthotrop/i.test(kTx(q)+(q.h?kTx(q.h):''))?`<p class="keyq-help troll">${esc(t('troll_tip'))}</p>`:''}</div>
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
  const c=lastResult&&lastResult.clave; const k=spKey(sp); if(c&&c.k===k) openKey(k,c.p.slice(0,-1),c.p); else openKey(k);
}
const pathHTML=(clave,tap)=>{ const rows=pathRows(clave); return !rows.length?'':`<div class="rblock"><h3>${t('r_path')}</h3>${tap?`<p class="path-hint">${t('r_path_hint')}</p>`:''}<ol class="path">${rows.map((r,i)=>`<li><${tap?`button type="button" data-step="${i}"`:'div'} class="pstep"><span>${esc(r[0])}</span><b class="pa-${clave.p[i]}">${esc(r[1])}</b></${tap?'button':'div'}></li>`).join('')}</ol></div>`; };

const keyCardTxt=(sp,key)=>{ document.querySelector('#keyCard .ctx-txt').innerHTML=`<b>${esc(keyTitle(spKey(sp)))}</b> · p. ${key.page}<br>${esc(t('key_card_official').replace('{c}',key.cite||'Drénou, 2023'))}`; };
function refreshSpeciesContext(){
  const sp=currentSpecies(), key=keyForSpecies(sp);
  if(sp.na) document.querySelector('#naCard .ctx-txt').textContent=nkWhy(sp)||t('na_txt');
  if(key) keyCardTxt(sp,key);
  if(sp.nk){ const box=document.querySelector('#analogCard .ctx-txt');
    box.innerHTML=`<b>${esc(t('analog_nokey'))}</b><br>${nkWhy(sp)}`+(sp.chk?`<div class="arc"><b>${t('ac_title')}</b><span>${t('ac_sub')}</span>${[1,2,3,4].map(i=>`<label><input type="checkbox" data-i="${i-1}"${ARC[i-1]?' checked':''}><span>${t('ac_'+i)}</span></label>`).join('')}<p class="arc-res" aria-live="polite"></p></div>`:'');
    const res=()=>{ const e=box.querySelector('.arc-res'), k=ARC.every(Boolean); if(e){ e.textContent=t(k?'ac_ok':'ac_no'); e.classList.toggle('ok',k); } };
    box.querySelectorAll('input').forEach(c=>c.onchange=()=>{ ARC[+c.dataset.i]=c.checked?1:0; res(); if(!ARC.every(Boolean)&&lastResult&&lastResult.clave){ lastResult=null; renderResult(); } schemaOpen=false; const k=keyForSpecies(sp); if(k) keyCardTxt(sp,k); layoutEval(); });
    res(); }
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
  return [[t('det_species'),spName(r.especie)],[t('lbl_sci'),r.sci&&r.sci!=='—'?r.sci:''],[t('det_tag'),r.etiqueta],[t('det_loc'),r.local],
    [t('lbl_coords'),r.geo&&!geoFromText(r.local)?r.geo.lat.toFixed(5)+', '+r.geo.lon.toFixed(5):''],[t('det_date'),r.fecha],[t('lbl_evaluador'),r.evaluador],
    [t('lbl_perim'),r.perim],[t('lbl_altura'),r.altura],[t('lbl_forma'),formaTxt(r)],[kTx(FORM_T.r_vit),isOld(r)?'':vitTxt(r.stateKey,r.stage)]].filter(x=>x[1]!==''&&x[1]!=null).map(x=>[x[0],String(x[1])]);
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
/* =======================================================================
   v21 — lo que aún salía solo en castellano, en los 4 idiomas
   ======================================================================= */
const LX={es:0,en:1,fr:2,de:3};
const I21={
 ramif_help:["Empobrecida: eje con solo ramillas cortas, ejes largos sin ramificar o pérdida de dominancia apical.","Impoverished: axis with only short twigs, long unbranched axes or loss of apical dominance.","Appauvrie : axe à ramilles courtes seulement, axes longs non ramifiés ou perte de dominance apicale.","Verarmt: Achse nur mit Kurztrieben, lange unverzweigte Achsen oder Verlust der Apikaldominanz."],
 q_suppl:["Suplentes presentes","Substitute shoots present","Suppléants présents","Vorhandene Ersatztriebe"],
 suppl_help:["<b>Ortótropos</b>: verticales y vigorosos, restauran. <b>Plagiótropos</b>: horizontales. <b>Ageótropos</b>: finos, en ramillete y de floración precoz; señal de riesgo.","<b>Orthotropic</b>: upright and vigorous, they restore. <b>Plagiotropic</b>: horizontal. <b>Ageotropic</b>: thin, tufted, early-flowering; a warning sign.","<b>Orthotropes</b> : verticaux et vigoureux, ils restaurent. <b>Plagiotropes</b> : horizontaux. <b>Agéotropes</b> : grêles, en bouquet, à floraison précoce ; signal d'alerte.","<b>Orthotrop</b>: aufrecht und kräftig, sie erneuern. <b>Plagiotrop</b>: waagerecht. <b>Ageotrop</b>: dünn, büschelig, früh blühend; ein Warnzeichen."],
 q_estr:["Cómo se organizan los suplentes ortótropos y plagiótropos","How the orthotropic and plagiotropic substitute shoots are organised","Organisation des suppléants orthotropes et plagiotropes","Organisation der ortho- und plagiotropen Ersatztriebe"],
 q_comp:["¿Está el árbol en repliegue?","Is the tree in fallback?","L'arbre est-il en repli ?","Ist der Baum im Rückzug?"],
 comp_help:["La parte alta decae y la baja sigue creciendo con normalidad, <b>sin</b> formar suplentes.","The upper part declines while the lower part keeps growing normally, <b>without</b> forming substitute shoots.","Le haut dépérit et le bas continue de croître normalement, <b>sans</b> former de suppléants.","Der obere Teil verfällt, der untere wächst normal weiter, <b>ohne</b> Ersatztriebe zu bilden."],
 pv_go:["Ver ›","View ›","Voir ›","Ansehen ›"],
 about1:["ARCHI (de «arquitectura») es un método de diagnóstico visual de la vitalidad de los árboles, creado en 2010 por <b>Christophe Drénou</b> (CNPF-IDF). Permite saber pronto si un decaimiento es reversible y no confundir la muerte natural por vejez con la muerte prematura por estrés.","ARCHI (from 'architecture') is a method for visually diagnosing tree vitality, created in 2010 by <b>Christophe Drénou</b> (CNPF-IDF). It shows early on whether a decline is reversible and avoids confusing natural death from ageing with premature death from stress.","ARCHI (pour « architecture ») est une méthode de diagnostic visuel de la vitalité des arbres, créée en 2010 par <b>Christophe Drénou</b> (CNPF-IDF). Elle permet de savoir tôt si un dépérissement est réversible et de ne pas confondre mort naturelle par vieillissement et mort prématurée par stress.","ARCHI (von „Architektur“) ist eine Methode zur visuellen Diagnose der Baumvitalität, 2010 von <b>Christophe Drénou</b> (CNPF-IDF) entwickelt. Sie zeigt früh, ob ein Verfall umkehrbar ist, und verhindert, natürlichen Alterstod mit vorzeitigem Tod durch Stress zu verwechseln."],
 about2:["Esta herramienta guía, pregunta a pregunta, por las <b>8 claves</b> de la guía y por la del <b>alcornoque de dehesa</b>. Para las especies sin clave usa la <b>esquematización por dos imágenes</b>, que da una hipótesis de vitalidad (guía, p. 5). No sustituye a la formación ARCHI.","This tool leads you, question by question, through the <b>8 keys</b> of the guide and the one for the <b>dehesa cork oak</b>. For species without a key it uses <b>two-image schematisation</b>, which gives a vitality hypothesis (guide, p. 5). It does not replace ARCHI training.","Cet outil guide, question par question, à travers les <b>8 clés</b> du guide et celle du <b>chêne-liège de dehesa</b>. Pour les espèces sans clé, il utilise la <b>schématisation en deux images</b>, qui donne une hypothèse de vitalité (guide, p. 5). Il ne remplace pas la formation ARCHI.","Dieses Werkzeug führt Frage für Frage durch die <b>8 Schlüssel</b> des Leitfadens und den der <b>Dehesa-Korkeiche</b>. Für Arten ohne Schlüssel nutzt es die <b>Zwei-Bilder-Schematisierung</b>, die eine Vitalitätshypothese liefert (Leitfaden, S. 5). Es ersetzt keine ARCHI-Schulung."],
 howto_sub:["Condiciones de observación y alcance del método (guía CNPF-IDF, p. 4-8).","Observation conditions and scope of the method (CNPF-IDF guide, p. 4-8).","Conditions d'observation et portée de la méthode (guide CNPF-IDF, p. 4-8).","Beobachtungsbedingungen und Reichweite der Methode (CNPF-IDF-Leitfaden, S. 4-8)."],
 about_src:["Método ARCHI © Christophe Drénou / CNPF-IDF. Página oficial: <b>cnpf.fr/archi</b>","ARCHI method © Christophe Drénou / CNPF-IDF. Official page: <b>cnpf.fr/archi</b>","Méthode ARCHI © Christophe Drénou / CNPF-IDF. Page officielle : <b>cnpf.fr/archi</b>","ARCHI-Methode © Christophe Drénou / CNPF-IDF. Offizielle Seite: <b>cnpf.fr/archi</b>"],
 nonkey_sub:["Para especies sin clave propia, la guía (p. 5) indica usar la clave de una especie próxima (género, familia o arquitectura) o, si no la hay, esquematizar.","For species without their own key, the guide (p. 5) says to use the key of a close species (genus, family or architecture) or, failing that, to schematise.","Pour les espèces sans clé propre, le guide (p. 5) indique d'utiliser la clé d'une espèce proche (genre, famille ou architecture) ou, à défaut, de schématiser.","Für Arten ohne eigenen Schlüssel empfiehlt der Leitfaden (S. 5) den Schlüssel einer nahen Art (Gattung, Familie oder Architektur) oder sonst die Schematisierung."],
 nk_tag:["Esquematizar","Schematise","Schématiser","Schematisieren"], nk_na:["No aplica","Not applicable","Non applicable","Nicht anwendbar"], nk_via:["Vía:","Route:","Voie :","Weg:"],
 a_back:["Volver","Back","Retour","Zurück"], a_close:["Cerrar","Close","Fermer","Schließen"],
 m_nogeo:["Geolocalización no disponible","Geolocation not available","Géolocalisation indisponible","Standort nicht verfügbar"], m_geo:["Obteniendo posición…","Getting position…","Localisation en cours…","Position wird ermittelt…"], m_geook:["Coordenadas añadidas","Coordinates added","Coordonnées ajoutées","Koordinaten hinzugefügt"], m_geoko:["No se pudo obtener la ubicación","Could not get the location","Impossible d'obtenir la position","Standort konnte nicht ermittelt werden"],
 m_max:["Máximo 4 fotos","Maximum 4 photos","4 photos maximum","Höchstens 4 Fotos"], m_nopdf:["Generador PDF no disponible","PDF generator not available","Générateur PDF indisponible","PDF-Erstellung nicht verfügbar"], m_pdf:["Informe PDF generado","PDF report generated","Rapport PDF créé","PDF-Bericht erstellt"],
 p_unoff:["App no oficial · metodología ARCHI (© C. Drénou / CNPF-IDF), todos los derechos reservados al autor. Drénou C., 2023, CNPF-IDF, 64 p.","Unofficial app · ARCHI methodology (© C. Drénou / CNPF-IDF), all rights reserved to the author. Drénou C., 2023, CNPF-IDF, 64 p.","App non officielle · méthode ARCHI (© C. Drénou / CNPF-IDF), tous droits réservés à l'auteur. Drénou C., 2023, CNPF-IDF, 64 p.","Inoffizielle App · ARCHI-Methode (© C. Drénou / CNPF-IDF), alle Rechte beim Autor. Drénou C., 2023, CNPF-IDF, 64 S."],
 p_meth:["Método ARCHI (Drénou, CNPF-IDF)","ARCHI method (Drénou, CNPF-IDF)","Méthode ARCHI (Drénou, CNPF-IDF)","ARCHI-Methode (Drénou, CNPF-IDF)"], p_filt:["Filtros","Filters","Filtres","Filter"], p_refs:["Referencias bibliográficas","References","Références bibliographiques","Literatur"], p_rep:["Informe ARCHI","ARCHI report","Rapport ARCHI","ARCHI-Bericht"],
 p_nokey:["AVISO: especie sin clave ARCHI propia. Hipótesis por esquematización; interprétala con cautela.","NOTICE: species without its own ARCHI key. Hypothesis by schematisation; interpret with caution.","AVIS : espèce sans clé ARCHI propre. Hypothèse par schématisation ; à interpréter avec prudence.","HINWEIS: Art ohne eigenen ARCHI-Schlüssel. Hypothese per Schematisierung; mit Vorsicht auslegen."],
 p_disc:["Aviso: ARCHI es un método de diagnóstico visual de la vitalidad y de la reversibilidad del decaimiento; no determina las causas ni evalúa la estabilidad mecánica. Aplicable a árboles dominantes o codominantes con buena visibilidad de la copa. El resultado depende de la lectura del observador; se recomienda formación ARCHI (CNPF-IDF). Método ARCHI © Christophe Drénou / CNPF-IDF — cnpf.fr/archi.","Notice: ARCHI is a visual diagnosis of vitality and of the reversibility of decline; it does not determine causes or assess mechanical stability. It applies to dominant or co-dominant trees with a clearly visible crown. The result depends on the observer's reading; ARCHI training (CNPF-IDF) is recommended. ARCHI method © Christophe Drénou / CNPF-IDF — cnpf.fr/archi.","Avis : ARCHI est un diagnostic visuel de la vitalité et de la réversibilité du dépérissement ; il ne détermine pas les causes et n'évalue pas la stabilité mécanique. Applicable aux arbres dominants ou co-dominants au houppier bien visible. Le résultat dépend de la lecture de l'observateur ; une formation ARCHI (CNPF-IDF) est recommandée. Méthode ARCHI © Christophe Drénou / CNPF-IDF — cnpf.fr/archi.","Hinweis: ARCHI ist eine visuelle Diagnose der Vitalität und der Umkehrbarkeit des Verfalls; sie bestimmt keine Ursachen und bewertet keine mechanische Stabilität. Anwendbar auf herrschende oder mitherrschende Bäume mit gut sichtbarer Krone. Das Ergebnis hängt vom Beobachter ab; ARCHI-Schulung (CNPF-IDF) empfohlen. ARCHI-Methode © Christophe Drénou / CNPF-IDF — cnpf.fr/archi."],
 c_inv:["Resumen de inventario","Inventory summary","Résumé d'inventaire","Bestandsübersicht"], c_state:["Estado","State","État","Zustand"], c_stage:["Estadio","Stage","Stade","Stadium"],
};
/* v22 */
Object.assign(I21,{
 dma_n:["{n} dendromarcadores","{n} dendromarkers","{n} dendromarqueurs","{n} Dendromarker"], gl_n:["{n} términos","{n} terms","{n} termes","{n} Begriffe"], n_of:["Se muestran {n} de {t}","Showing {n} of {t}","{n} sur {t} affichés","{n} von {t} angezeigt"], see_all:["Ver todos","Show all","Tout afficher","Alle anzeigen"],
 ph_gloss:["Buscar término…","Search term…","Rechercher un terme…","Begriff suchen…"], gl_all:["Todos","All","Tous","Alle"], gl_dma:["Dendromarcadores","Dendromarkers","Dendromarqueurs","Dendromarker"], gl_go:["Ver ficha del marcador","See the marker","Voir le marqueur","Marker ansehen"],
 gloss_sub:["Términos del método y los 20 dendromarcadores, con su nombre en francés.","Terms of the method and the 20 dendromarkers, with their French names.","Termes de la méthode et les 20 dendromarqueurs, avec leur nom en espagnol.","Begriffe der Methode und die 20 Dendromarker, mit französischem Namen."],
 res_title:["Documentación oficial","Official documents","Documents officiels","Offizielle Dokumente"], res_sub:["Guías, claves, artículos, vídeos y libros","Guides, keys, articles, videos and books","Guides, clés, articles, vidéos et livres","Leitfäden, Schlüssel, Artikel, Videos und Bücher"],
 res_intro:["Documentos de Christophe Drénou, del CNPF y de sus colaboradores, en su sitio original. Se abren fuera de la app y necesitan conexión. El recuadro indica el idioma. Esta app no es oficial.","Documents by Christophe Drénou, the CNPF and their partners, at their original location. They open outside the app and need a connection. The box shows the language. This app is unofficial.","Documents de Christophe Drénou, du CNPF et de leurs partenaires, sur leur site d'origine. Ils s'ouvrent hors de l'app et nécessitent une connexion. L'encadré indique la langue. Cette app n'est pas officielle.","Dokumente von Christophe Drénou, dem CNPF und Partnern am Originalort. Sie öffnen sich außerhalb der App und brauchen eine Verbindung. Das Kästchen zeigt die Sprache. Diese App ist inoffiziell."],
 c_yes:["sí","yes","oui","ja"], c_no:["no","no","non","nein"], sh_title:["Copia ARCHI","ARCHI backup","Sauvegarde ARCHI","ARCHI-Sicherung"],
 csv_head:["fecha|etiqueta|especie|nombre_cientifico|codigo|estado|estadio|localizacion|latitud|longitud|perimetro_cm|altura_m|evaluador|via|observaciones|respuestas|fotos|por_revisar","date|tag|species|scientific_name|code|state|stage|location|latitude|longitude|girth_cm|height_m|assessor|route|notes|answers|photos|to_review","date|etiquette|espece|nom_scientifique|code|etat|stade|lieu|latitude|longitude|circonference_cm|hauteur_m|evaluateur|voie|observations|reponses|photos|a_revoir","datum|etikett|art|wissenschaftlicher_name|code|zustand|stadium|ort|breite|laenge|umfang_cm|hoehe_m|bewerter|weg|notizen|antworten|fotos|zu_pruefen"],
});

/* v23 */
Object.assign(I21,{
 mod_ta:["Habituales","Common","Courants","Häufige"], mod_tb:["Otros","Others","Autres","Andere"],
 mod_a:["En nuestros árboles y jardines","In our trees and gardens","Chez nos arbres et jardins","In unseren Bäumen und Gärten"], mod_b:["Palmeras, bambúes y tropicales","Palms, bamboos and tropical","Palmiers, bambous et tropicaux","Palmen, Bambus und Tropen"],
 mod_b_sub:["Completan la clasificación. Rara vez los verás en un árbol que se pueda evaluar con ARCHI.","They complete the classification. You will rarely see them in a tree that ARCHI can assess.","Ils complètent la classification. On les voit rarement chez un arbre évaluable avec ARCHI.","Sie vervollständigen die Klassifikation. Bei mit ARCHI bewertbaren Bäumen kommen sie selten vor."],
 models_sub:["Los 23 modelos de Hallé, Oldeman y Tomlinson (1978), con esquemas propios. Clasifican al árbol joven.","The 23 models of Hallé, Oldeman and Tomlinson (1978), with our own diagrams. They classify the young tree.","Les 23 modèles de Hallé, Oldeman et Tomlinson (1978), avec des schémas propres. Ils classent l'arbre jeune.","Die 23 Modelle von Hallé, Oldeman und Tomlinson (1978) mit eigenen Schemata. Sie klassifizieren den jungen Baum."],
 hub_models:["Los 23 modelos, con esquema","The 23 models, with diagrams","Les 23 modèles, avec schéma","Die 23 Modelle mit Schema"],
});
/* v24 */
Object.assign(I21,{
 nonkey_sub:["Qué hacer cuando tu especie no tiene clave propia.","What to do when your species has no key of its own.","Que faire quand votre espèce n'a pas de clé propre.","Was tun, wenn die Art keinen eigenen Schlüssel hat."],
 nk_box:["<b>Qué dice la guía (p. 5).</b> Puedes usar la clave de una especie próxima: del mismo género, de la misma familia o de arquitectura parecida. Si no la hay, esquematiza.<br><br><b>Qué no dice.</b> No da una lista de especies próximas. Las propuestas de esta página son nuestras y se apoyan en las 12 formas de Drénou (2025).<br><br><b>Qué cambia.</b> Con clave obtienes un diagnóstico con código; esquematizando, una hipótesis. La guía reserva las claves a quien ha hecho un curso ARCHI.","<b>What the guide says (p. 5).</b> You may use the key of a close species: same genus, same family or similar architecture. If there is none, schematise.<br><br><b>What it does not say.</b> It gives no list of close species. The proposals on this page are ours and rely on Drénou's 12 forms (2025).<br><br><b>What changes.</b> A key gives a coded diagnosis; schematising gives a hypothesis. The guide reserves the keys for people who have taken an ARCHI course.","<b>Ce que dit le guide (p. 5).</b> On peut utiliser la clé d'une espèce proche : même genre, même famille ou architecture proche. À défaut, on schématise.<br><br><b>Ce qu'il ne dit pas.</b> Il ne donne pas de liste d'espèces proches. Les propositions de cette page sont les nôtres et s'appuient sur les 12 formes de Drénou (2025).<br><br><b>Ce qui change.</b> Une clé donne un diagnostic codifié ; la schématisation, une hypothèse. Le guide réserve les clés à ceux qui ont suivi une formation ARCHI.","<b>Was der Leitfaden sagt (S. 5).</b> Man darf den Schlüssel einer nahen Art nutzen: gleiche Gattung, gleiche Familie oder ähnliche Architektur. Sonst schematisieren.<br><br><b>Was er nicht sagt.</b> Er nennt keine Liste naher Arten. Die Vorschläge dieser Seite sind unsere und stützen sich auf Drénous 12 Formen (2025).<br><br><b>Was sich ändert.</b> Ein Schlüssel ergibt eine codierte Diagnose, die Schematisierung eine Hypothese. Der Leitfaden behält die Schlüssel Personen mit ARCHI-Schulung vor."],
 nk_g_key:["Puedes usar la clave de robles y haya","You may use the oak and beech key","Vous pouvez utiliser la clé chênes et hêtre","Eichen- und Buchenschlüssel nutzbar"], nk_s_key:["Drénou escribe que, de adultos, acaban con la misma forma que el roble común.","Drénou writes that, as adults, they end up with the same form as the pedunculate oak.","Drénou écrit qu'adultes, ils prennent la même forme que le chêne pédonculé.","Drénou schreibt, dass sie adult dieselbe Form wie die Stieleiche annehmen."],
 nk_g_chk:["Compruébalo en tu árbol","Check it on your tree","À vérifier sur votre arbre","Am Baum prüfen"], nk_s_chk:["No hemos encontrado ninguna fuente que lo confirme. En Evaluar, la app te hace cuatro preguntas y te dice si puedes usar la clave o te toca esquematizar.","We found no source confirming it. In Assess, the app asks four questions and tells you whether you can use the key or should schematise.","Nous n'avons trouvé aucune source qui le confirme. Dans Évaluer, l'app pose quatre questions et indique si la clé est utilisable ou s'il faut schématiser.","Wir fanden keine Quelle, die es bestätigt. Unter Bewerten stellt die App vier Fragen und sagt, ob der Schlüssel nutzbar ist oder schematisiert werden muss."],
 nk_g_sch:["Esquematiza","Schematise","Schématisez","Schematisieren"], nk_s_sch:["Su forma no coincide con la de ninguna clave que se le pueda aplicar.","Its form does not match any key that could be applied to it.","Sa forme ne correspond à aucune clé applicable.","Ihre Form passt zu keinem anwendbaren Schlüssel."],
 nk_g_na:["ARCHI no se aplica","ARCHI does not apply","ARCHI ne s'applique pas","ARCHI ist nicht anwendbar"],
 ph_sp:["Buscar especie…","Search species…","Rechercher une espèce…","Art suchen…"],
 sp_prox:["Sin clave propia: se usa la de una especie del mismo género, como permite la guía (p. 5).","No key of its own: the key of a species of the same genus is used, as the guide allows (p. 5).","Pas de clé propre : on utilise celle d'une espèce du même genre, comme le permet le guide (p. 5).","Kein eigener Schlüssel: der einer Art derselben Gattung wird verwendet, wie der Leitfaden erlaubt (S. 5)."],
 sp_form:["Sin clave propia. De adulto tiene la misma forma que el roble (Drénou, 2025): se usa su clave, por arquitectura próxima (guía, p. 5).","No key of its own. As an adult it has the same form as the oak (Drénou, 2025): the oak key is used, by similar architecture (guide, p. 5).","Pas de clé propre. Adulte, il a la même forme que le chêne (Drénou, 2025) : on utilise sa clé, par architecture proche (guide, p. 5).","Kein eigener Schlüssel. Adult hat er dieselbe Form wie die Eiche (Drénou, 2025): deren Schlüssel wird wegen ähnlicher Architektur verwendet (Leitfaden, S. 5)."],
 sp_chk:["Sin clave ARCHI. Responde a las cuatro comprobaciones de abajo.","No ARCHI key. Answer the four checks below.","Pas de clé ARCHI. Répondez aux quatre vérifications ci-dessous.","Kein ARCHI-Schlüssel. Die vier Prüffragen unten beantworten."],
 via_prox:["por proximidad: mismo género","by proximity: same genus","par proximité : même genre","wegen Nähe: gleiche Gattung"], via_form:["por proximidad: misma forma adulta, Drénou 2025","by proximity: same adult form, Drénou 2025","par proximité : même forme adulte, Drénou 2025","wegen Nähe: gleiche adulte Form, Drénou 2025"], via_arch:["por arquitectura próxima, a criterio del evaluador","by similar architecture, at the assessor's judgement","par architecture proche, selon l'évaluateur","wegen ähnlicher Architektur, nach Ermessen des Bewerters"],
 troll_tip:["En esta especie, donde la clave dice «suplentes ortótropos», busca suplentes verticales (guía, p. 24).","In this species, where the key says 'orthotropic substitute shoots', look for vertical substitute shoots (guide, p. 24).","Chez cette espèce, là où la clé dit « suppléants orthotropes », chercher des suppléants verticaux (guide, p. 24).","Bei dieser Art statt „orthotroper Ersatztriebe“ auf senkrechte Ersatztriebe achten (Leitfaden, S. 24)."],
 caut_pinea:["Ojo: Drénou (2025) pone este pino en otra forma. No tumba el tronco ni acaba en meseta, como los pinos de la clave. Toma el estadio con cautela.","Note: Drénou (2025) places this pine in another form. Its trunk does not bend over and it does not end as a plateau, unlike the pines of the key. Treat the stage with caution.","Attention : Drénou (2025) place ce pin dans une autre forme. Son tronc ne se couche pas et il ne finit pas en plateau, contrairement aux pins de la clé. Stade à prendre avec prudence.","Achtung: Drénou (2025) ordnet diese Kiefer einer anderen Form zu. Der Stamm legt sich nicht um und sie endet nicht als Plateau, anders als die Kiefern des Schlüssels. Stadium mit Vorsicht deuten."],
 ac_title:["¿Tu árbol se parece a un roble adulto?","Does your tree resemble an adult oak?","Votre arbre ressemble-t-il à un chêne adulte ?","Ähnelt der Baum einer adulten Eiche?"], ac_sub:["Marca lo que se cumpla. Las cuatro salen de la clave oficial y de la tabla de Drénou (2025); reunirlas así es una propuesta de esta app.","Tick what applies. The four come from the official key and Drénou's table (2025); combining them this way is this app's proposal.","Cochez ce qui est vrai. Les quatre viennent de la clé officielle et du tableau de Drénou (2025) ; les réunir ainsi est une proposition de cette app.","Zutreffendes ankreuzen. Die vier stammen aus dem offiziellen Schlüssel und Drénous Tabelle (2025); die Kombination ist ein Vorschlag dieser App."],
 ac_1:["Es adulto o mayor, y su forma es libre o semilibre.","It is adult or older, and its form is free or semi-free.","Il est adulte ou plus âgé, de forme libre ou semi-libre.","Er ist adult oder älter, mit freier oder halbfreier Form."], ac_2:["El tronco se divide en ramas maestras que forman horquillas.","The trunk divides into main limbs that form forks.","Le tronc se divise en branches maîtresses formant des fourches.","Der Stamm teilt sich in Hauptäste, die Gabeln bilden."], ac_3:["Echa brotes verticales nuevos en el tronco o las ramas cuando lo podan o sufre.","It produces new upright shoots on the trunk or branches when pruned or stressed.","Il émet de nouvelles pousses verticales sur le tronc ou les branches après taille ou stress.","Er bildet nach Schnitt oder Stress neue aufrechte Triebe an Stamm oder Ästen."], ac_4:["Ni el tronco se tumba ni la copa acaba en meseta.","The trunk does not bend over and the crown does not end as a plateau.","Le tronc ne se couche pas et le houppier ne finit pas en plateau.","Der Stamm legt sich nicht um, und die Krone endet nicht als Plateau."],
 ac_ok:["Se cumplen las cuatro. Puedes usar la clave de robles y haya. En la ficha quedará escrito que es por arquitectura próxima y a tu criterio.","All four apply. You may use the oak and beech key. The record will state that it is by similar architecture and at your judgement.","Les quatre sont remplies. Vous pouvez utiliser la clé chênes et hêtre. La fiche indiquera que c'est par architecture proche et selon votre jugement.","Alle vier treffen zu. Der Eichen- und Buchenschlüssel ist nutzbar. Im Eintrag steht, dass dies wegen ähnlicher Architektur und nach Ihrem Ermessen erfolgt."], ac_no:["Si falta alguna, no uses la clave: esquematiza aquí debajo.","If any is missing, do not use the key: schematise below.","S'il en manque une, n'utilisez pas la clé : schématisez ci-dessous.","Fehlt eine, den Schlüssel nicht nutzen: unten schematisieren."],
 arch_caution:["Clave usada por arquitectura próxima, a criterio del evaluador. No hay ninguna fuente publicada que la avale para esta especie: tómalo como orientación.","Key used by similar architecture, at the assessor's judgement. No published source supports it for this species: treat it as guidance.","Clé utilisée par architecture proche, selon l'évaluateur. Aucune source publiée ne la valide pour cette espèce : à titre indicatif.","Schlüssel wegen ähnlicher Architektur nach Ermessen des Bewerters genutzt. Keine veröffentlichte Quelle bestätigt ihn für diese Art: nur als Orientierung."],
 dl_k:["Lo que el árbol construye","What the tree builds","Ce que l'arbre construit","Was der Baum aufbaut"], dl_r:["Suplentes: cómo reacciona","Substitute shoots: how it reacts","Suppléants : sa réaction","Ersatztriebe: wie er reagiert"], dl_x:["Muerto o perdido","Dead or lost","Mort ou perdu","Tot oder verloren"], dl_y:["Lo que nombra el término","What the term names","Ce que nomme le terme","Was der Begriff benennt"],
 dl_auth:["Dibujos propios de esta app, hechos a partir de las definiciones. El negro y el rojo siguen el código de la guía (p. 8) para las imágenes n.º 1 y n.º 2.","This app's own drawings, made from the definitions. Black and red follow the guide's code (p. 8) for images no. 1 and no. 2.","Dessins propres à cette app, réalisés à partir des définitions. Le noir et le rouge suivent le code du guide (p. 8) pour les images n° 1 et n° 2.","Eigene Zeichnungen dieser App nach den Definitionen. Schwarz und Rot folgen dem Code des Leitfadens (S. 8) für Bild Nr. 1 und Nr. 2."],
 fm_leg:["El color de cada trazo es el de su etiqueta. Dibujos propios, hechos a partir de la tabla de Drénou (2025).","Each stroke has the colour of its label. Our own drawings, made from Drénou's table (2025).","Chaque trait a la couleur de son étiquette. Dessins propres, d'après le tableau de Drénou (2025).","Jeder Strich hat die Farbe seines Etiketts. Eigene Zeichnungen nach Drénous Tabelle (2025)."],
});
for(const k in I21) for(const l in LX) T[l][k]=I21[k][LX[l]];

/* nombres comunes de las especies: castellano → [inglés, francés, alemán] */
const SPN={"Plátano de sombra":["London plane","Platane commun","Platane"],"Encina":["Holm oak","Chêne vert","Steineiche"],"Alcornoque":["Cork oak","Chêne-liège","Korkeiche"],"Alcornoque de dehesa (podado)":["Dehesa cork oak (pruned)","Chêne-liège de dehesa (taillé)","Dehesa-Korkeiche (geschnitten)"],"Encina de dehesa (podada)":["Dehesa holm oak (pruned)","Chêne vert de dehesa (taillé)","Dehesa-Steineiche (geschnitten)"],
"Roble común / carballo":["Pedunculate oak","Chêne pédonculé","Stieleiche"],"Roble albar":["Sessile oak","Chêne sessile","Traubeneiche"],"Roble pubescente":["Downy oak","Chêne pubescent","Flaumeiche"],"Haya":["Beech","Hêtre","Buche"],"Castaño":["Sweet chestnut","Châtaignier","Edelkastanie"],
"Pino marítimo / resinero":["Maritime pine","Pin maritime","Seekiefer"],"Pino silvestre":["Scots pine","Pin sylvestre","Waldkiefer"],"Pino laricio / salgareño":["Black pine","Pin noir / laricio","Schwarzkiefer"],"Pino negro":["Mountain pine","Pin à crochets","Hakenkiefer"],"Cedro del Atlas":["Atlas cedar","Cèdre de l'Atlas","Atlaszeder"],"Abeto blanco":["Silver fir","Sapin pectiné","Weißtanne"],"Abeto Douglas":["Douglas fir","Douglas","Douglasie"],"Pícea / abeto rojo":["Norway spruce","Épicéa commun","Fichte"],
"Melojo / rebollo":["Pyrenean oak","Chêne tauzin","Pyrenäeneiche"],"Quejigo":["Portuguese oak","Chêne faginé","Portugiesische Eiche"],"Roble americano":["Red oak","Chêne rouge d'Amérique","Roteiche"],"Pino carrasco":["Aleppo pine","Pin d'Alep","Aleppokiefer"],"Pino piñonero":["Stone pine","Pin parasol","Pinie"],"Pino canario":["Canary Island pine","Pin des Canaries","Kanarische Kiefer"],"Pino (otro)":["Pine (other)","Pin (autre)","Kiefer (andere)"],"Cedro del Líbano":["Cedar of Lebanon","Cèdre du Liban","Libanonzeder"],"Cedro del Himalaya / deodar":["Deodar cedar","Cèdre de l'Himalaya","Himalajazeder"],"Pinsapo":["Spanish fir","Sapin d'Espagne","Spanische Tanne"],
"Otra frondosa (modelo de Troll: tilo, almez, olmo…)":["Other broadleaf (Troll's model: lime, hackberry, elm…)","Autre feuillu (modèle de Troll : tilleul, micocoulier, orme…)","Anderer Laubbaum (Troll-Modell: Linde, Zürgelbaum, Ulme…)"],"Otra frondosa":["Other broadleaf","Autre feuillu","Anderer Laubbaum"],"Otra conífera":["Other conifer","Autre conifère","Anderer Nadelbaum"],
"Jacarandá":["Jacaranda","Jacaranda","Jacaranda"],"Naranjo amargo":["Bitter orange","Bigaradier","Bitterorange"],"Almez / Lironero":["Hackberry","Micocoulier","Zürgelbaum"],"Olmo":["Elm","Orme","Ulme"],"Tilo":["Lime","Tilleul","Linde"],"Sófora / Acacia del Japón":["Pagoda tree","Sophora du Japon","Schnurbaum"],"Castaño de Indias":["Horse chestnut","Marronnier d'Inde","Rosskastanie"],"Tipuana / Palo rosa":["Tipu tree","Tipuana","Tipubaum"],"Braquiquito":["Kurrajong","Brachychiton","Flaschenbaum"],"Melia / Cinamomo":["Chinaberry","Mélia","Zedrachbaum"],"Catalpa":["Catalpa","Catalpa","Trompetenbaum"],"Falsa acacia / Robinia":["Black locust","Robinier","Robinie"],"Acacia de tres espinas":["Honey locust","Févier d'Amérique","Gleditschie"],"Fresno":["Ash","Frêne","Esche"],"Arce":["Maple","Érable","Ahorn"],"Álamo / Chopo":["Poplar","Peuplier","Pappel"],"Sauce":["Willow","Saule","Weide"],"Morera":["Mulberry","Mûrier","Maulbeerbaum"],"Ficus / Higuera de Bahía":["Moreton Bay fig / Ficus","Ficus","Großblättrige Feige / Ficus"],"Olivo (ornamental)":["Olive (ornamental)","Olivier (ornement)","Olivenbaum (Zier)"],"Ginkgo":["Ginkgo","Ginkgo","Ginkgo"],"Liquidámbar":["Sweetgum","Copalme d'Amérique","Amberbaum"],"Árbol del amor":["Judas tree","Arbre de Judée","Judasbaum"],"Júpiter / crespón":["Crape myrtle","Lilas des Indes","Kreppmyrte"],"Jabonero de China":["Golden rain tree","Savonnier","Blasenesche"],"Paulonia":["Foxglove tree","Paulownia","Blauglockenbaum"],"Acacia de Constantinopla":["Silk tree","Arbre à soie","Seidenbaum"],"Falso pimentero":["Pepper tree","Faux-poivrier","Pfefferbaum"],"Aligustre del Japón":["Glossy privet","Troène luisant","Glänzender Liguster"],"Magnolio":["Southern magnolia","Magnolia à grandes fleurs","Immergrüne Magnolie"],"Algarrobo":["Carob","Caroubier","Johannisbrotbaum"],"Ailanto":["Tree of heaven","Ailante","Götterbaum"],"Eucalipto":["Eucalyptus","Eucalyptus","Eukalyptus"],"Grevillea":["Silky oak","Grévillée","Silbereiche"],"Ombú / bella sombra":["Ombu","Belombra","Ombubaum"],"Cipreses / Tuyas":["Cypresses / Thujas","Cyprès / Thuyas","Zypressen / Lebensbäume"],"Palmeras (Phoenix, Washingtonia, Chamaerops, Trachycarpus…)":["Palms (Phoenix, Washingtonia, Chamaerops, Trachycarpus…)","Palmiers (Phoenix, Washingtonia, Chamaerops, Trachycarpus…)","Palmen (Phoenix, Washingtonia, Chamaerops, Trachycarpus…)"],"Drago, Yuca, Cica":["Dragon tree, yucca, cycad","Dragonnier, yucca, cycas","Drachenbaum, Yucca, Palmfarn"],
"Frondosas con clave ARCHI":["Broadleaves with an ARCHI key","Feuillus avec clé ARCHI","Laubbäume mit ARCHI-Schlüssel"],"Coníferas con clave ARCHI":["Conifers with an ARCHI key","Conifères avec clé ARCHI","Nadelbäume mit ARCHI-Schlüssel"],"Con la clave de una especie próxima":["With the key of a close species","Avec la clé d'une espèce proche","Mit dem Schlüssel einer nahen Art"],"Otras, sin clave":["Others, without a key","Autres, sans clé","Andere, ohne Schlüssel"],"Ornamentales sin clave ARCHI":["Ornamentals without an ARCHI key","Ornementaux sans clé ARCHI","Ziergehölze ohne ARCHI-Schlüssel"],"No evaluables con ARCHI":["Not assessable with ARCHI","Non évaluables avec ARCHI","Mit ARCHI nicht bewertbar"]};
const spName=n=>LANG==='es'||!own(SPN,n)?n:SPN[n][LX[LANG]-1];
Object.assign(SPN,{"Nogal":["Walnut","Noyer","Walnuss"],"Álamo negro / chopo":["Black poplar","Peuplier noir","Schwarzpappel"],"Álamo blanco y otros chopos":["White and other poplars","Peuplier blanc et autres","Silber- und andere Pappeln"],"Chopo lombardo":["Lombardy poplar","Peuplier d'Italie","Pyramidenpappel"],"Cerezo silvestre":["Wild cherry","Merisier","Vogelkirsche"],"Tejo":["Yew","If","Eibe"],"Flamboyán":["Flame tree","Flamboyant","Flammenbaum"],"Araucaria":["Araucaria","Araucaria","Araukarie"],"Secuoya gigante":["Giant sequoia","Séquoia géant","Riesenmammutbaum"]});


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
  on('iniDocs','onclick',()=>{ closeInicio(); go('resources'); });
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
const APP_VERSION='v24';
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
