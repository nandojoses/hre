// Glosario: [inglés, cómo suena, qué es, grupo, dibujo o foto en img/g, módulo]
const GLOS=[
["Ridge","rich","La línea más alta del techo, donde se juntan dos lados.","Partes","ridge",5],
["Hip","jip","La esquina del techo que sale hacia afuera.","Partes","hip",5],
["Valley","váli","La canal donde se juntan dos lados hacia adentro. Por aquí corre más agua.","Partes","valley",5],
["Eave","iv","La orilla de abajo del techo, donde va el gutter.","Partes","eave",5],
["Rake","réik","La orilla de los lados, la que va de subida.","Partes","rake",5],
["Gable","guéibol","La pared en forma de triángulo debajo del techo.","Partes","gable",5],
["Soffit","sófit","La parte de abajo de la orilla del techo. Por aquí entra el aire al ático.","Partes","soffit",5],
["Deck","dek","La madera del techo: plywood u OSB. Todo lo demás se clava aquí.","Partes","deck",5],
["Truss / rafter","tros / ráfter","La madera que sostiene el deck. Aquí se atornilla el ancla del arnés.","Partes","truss",5],
["Pitch","pich","Qué tan inclinado está el techo. Un “steep” es un techo parado.","Partes","pitch",5],
["Gutter","góter","La canaleta que recoge el agua en el eave.","Partes","gutter",5],
["Chimney","chímni","La chimenea. Lleva flashing por los cuatro lados.","Partes","chimney",9],
["Shingle","shíngol","La pieza de asfalto que se ve y recibe el agua.","Material","shingle",8],
["Bundle","bóndol","Un paquete de shingles. Con 3 bundles sale un square.","Material","bundle",6],
["Square","skuér","La medida del techo: 100 pies cuadrados, o 10 por 10.","Material","square",8],
["Drip edge","drip ech","El metal de la orilla. Hace que el agua caiga fuera de la madera.","Material","drip",7],
["Ice & water","áis an uóter","La membrana que se pega. Va donde más entra el agua: valley, tubos y chimenea.","Material","ice",7],
["Underlayment","ánder-léiment","La capa sintética gris que tapa el deck antes del shingle o el metal.","Material","under",7],
["Felt","felt","El papel negro que se usaba antes como underlayment. Sale en el tear-off.","Material","felt",6],
["Starter","stárter","La primera tira en la orilla, debajo de la primera fila de shingles.","Material","starter",7],
["Ridge vent","rich vent","La ventila de arriba. Por aquí sale el aire caliente del ático.","Material","rvent",7],
["Ridge cap","rich kap","Las piezas que tapan el ridge al final.","Material","rcap",8],
["Flashing","fláshin","Metal que tapa donde el techo topa con una pared, un tubo o una chimenea.","Material","flash",9],
["Step flashing","step fláshin","Piezas en forma de L, una por cada fila de shingles, junto a la pared.","Material","step",9],
["Pipe boot","páip but","La pieza con goma que sella alrededor de un tubo.","Material","boot",9],
["Cap nail","kap néil","Clavo con tapa ancha para el underlayment. No usamos grapas.","Material","capnail",7],
["Coil nails","kóil néils","Clavos en rollo para la pistola.","Material","coil",4],
["Caulk / sealant","kok / sílant","El sello en tubo. Ayuda, pero no arregla una pieza rota.","Material","caulk",9],
["Standing seam","stándin sim","Techo de metal con los tornillos escondidos y seams parados.","Metal","seam",14],
["Seam","sim","Donde se juntan y se cierran dos paneles.","Metal","seam2",14],
["Clip","klip","La pieza que sujeta el panel por debajo sin que se vea.","Metal","clip",14],
["Exposed fastener","expóust fásener","Metal con el tornillo a la vista, como el TUFF-RIB.","Metal","tuff",15],
["Z-bar","zi bar","El metal que cierra el espacio debajo del ridge cap.","Metal","zbar",14],
["Snow guard","snóu gard","La pieza que detiene la nieve para que no caiga de golpe.","Metal","snow",14],
["Snips","snips","Las tijeras para cortar metal.","Herramienta","t-snips",14],
["Nail gun","néil gan","La pistola de clavos. Se desconecta del aire antes de desatorarla.","Herramienta","t-pistola",4],
["Hammer","jámer","El martillo.","Herramienta","t-martillo",4],
["Tear-off shovel","ter of shóvel","La pala con dientes para levantar el techo viejo.","Herramienta","t-pala",6],
["Chalk line","chok láin","El hilo con polvo de color que marca líneas derechas.","Herramienta","t-chalk",8],
["Utility knife","yutíliti náif","La navaja. Corte siempre hacia afuera de su cuerpo.","Herramienta","t-navaja",4],
["Magnet","mágnet","El imán con ruedas para recoger clavos de la yarda y el driveway.","Herramienta","t-iman",10],
["Blower","blóuer","La sopladora para limpiar el techo, los gutters y los sidewalks.","Herramienta","t-blower",10],
["Tarp","tarp","La lona que protege plantas, deck y yarda.","Herramienta","tarp",6],
["Dump trailer","domp tréiler","El trailer donde cae la basura del tear-off.","Herramienta","trailer",6],
["Ladder","láder","La escalera. Por cada 4 pies de alto, la base va 1 pie afuera.","Seguridad","ladder",2],
["Harness","járnes","El arnés de cuerpo completo.","Seguridad","harness",3],
["D-ring","di ring","El anillo de metal de la espalda. Ahí se conecta la cuerda.","Seguridad","dring",3],
["Anchor","ánkor","El ancla. Va al truss o rafter, nunca solo al plywood.","Seguridad","anchor",3],
["Power line","páuer láin","La línea de luz. Usted y la escalera, siempre a 10 pies o más.","Seguridad","t-luz",2],
["Hem","jem","La orilla de metal doblada sobre sí misma. Ahí se engancha otra pieza.","Metal","t-hem",16],
["Roller bender","róler bénder","La herramienta que dobla metal rodando. La nuestra es WUKO.","Herramienta","t-bender",16],
["Hand seamer","jand símer","Cierra el seam a mano: primero a 90 y después a 180.","Herramienta","t-seamer",16],
["Seam opener","sim óupener","Abre un seam cerrado para cambiar un panel.","Herramienta","t-opener",16]
];
/* Dibujos propios para lo que todavía no tiene foto */
const _s=x=>`<svg viewBox="0 0 240 160" aria-hidden="true">${x}</svg>`;
const DIBG={
"t-hem":_s('<rect width="240" height="160" fill="#f6f3ec"/><path d="M210 60H60Q36 60 36 78T60 96H130" fill="none" stroke="#2f4d61" stroke-width="12" stroke-linecap="round"/><path d="M210 78H78" stroke="#c69048" stroke-width="10" stroke-linecap="round"/>'),
"t-bender":_s('<rect width="240" height="160" fill="#f6f3ec"/><path d="M20 122H220" stroke="#5d7f96" stroke-width="9"/><path d="M64 34V20H176V34" fill="none" stroke="#a5301c" stroke-width="11" stroke-linejoin="round"/><path d="M64 34V70M176 34V70" stroke="#3b3935" stroke-width="9"/><rect x="40" y="66" width="160" height="22" rx="5" fill="#8b949a"/><g fill="#3b3935"><circle cx="72" cy="103" r="14"/><circle cx="168" cy="103" r="14"/><circle cx="72" cy="140" r="12"/><circle cx="168" cy="140" r="12"/></g><path d="M100 54h40M108 47l-8 7 8 7M132 47l8 7-8 7" fill="none" stroke="#c69048" stroke-width="4"/>'),
"t-seamer":_s('<rect width="240" height="160" fill="#f6f3ec"/><path d="M96 126L66 34Q62 18 80 18H100Q114 18 118 34L128 126" fill="none" stroke="#a6a6a6" stroke-width="10"/><path d="M112 126L140 40Q146 24 162 28L178 34Q194 42 188 58L160 126" fill="none" stroke="#3b3935" stroke-width="10"/><rect x="74" y="118" width="104" height="18" rx="4" fill="#c69048"/><path d="M20 146H220" stroke="#5d7f96" stroke-width="8"/>'),
"t-opener":_s('<rect width="240" height="160" fill="#f6f3ec"/><path d="M20 140H220" stroke="#5d7f96" stroke-width="8"/><path d="M88 140V92H112V104" fill="none" stroke="#5d7f96" stroke-width="8"/><path d="M102 116L112 66L138 58L218 26" fill="none" stroke="#3b3935" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M118 80L212 62" stroke="#3b3935" stroke-width="13" stroke-linecap="round"/>'),
"t-snips":_s('<g stroke-linecap="round" fill="none"><path d="M128 78L40 34" stroke="#8b949a" stroke-width="17"/><path d="M128 82L40 126" stroke="#aab3b8" stroke-width="17"/><path d="M124 82Q176 130 216 118" stroke="#a5301c" stroke-width="17"/><path d="M124 78Q176 30 216 42" stroke="#c23b23" stroke-width="17"/></g><circle cx="126" cy="80" r="11" fill="#1d1c1a"/>'),
"t-pistola":_s('<path d="M58 34h112q16 0 16 16v22h-46l-10 62h-34l8-62H58z" fill="#c8904b"/><rect x="34" y="28" width="30" height="104" rx="4" fill="#4b4741"/><rect x="26" y="128" width="46" height="9" rx="3" fill="#1d1c1a"/><circle cx="82" cy="112" r="24" fill="#6b665e"/><circle cx="82" cy="112" r="9" fill="#d8d3ca"/><path d="M186 58h26" stroke="#2f5d7c" stroke-width="12" stroke-linecap="round"/><path d="M134 78q-12 6-9 20" stroke="#1d1c1a" stroke-width="5" fill="none"/>'),
"t-martillo":_s('<path d="M70 132L150 52" stroke="#c8904b" stroke-width="17" stroke-linecap="round"/><path d="M126 34l22-16 46 44-16 22-14-10-18-2-14-16z" fill="#6b757b"/><path d="M130 32Q104 22 86 40l10 8q14-8 30 4z" fill="#8b949a"/>'),
"t-pala":_s('<path d="M214 24L96 98" stroke="#aab3b8" stroke-width="11" stroke-linecap="round"/><path d="M116 72l22 34-62 38-34-50z" fill="#c23b23"/><path d="M42 94l-15 10 9 4-4 9 10 2-3 10 11 0-1 10 12-3 15 8z" fill="#5b5750"/><path d="M206 12l20 30" stroke="#1d1c1a" stroke-width="11" stroke-linecap="round"/>'),
"t-chalk":_s('<path d="M96 40h74q26 0 26 40t-26 40H96L62 92V68z" fill="#2f5d7c"/><circle cx="146" cy="80" r="21" fill="#dfe7eb"/><path d="M146 80l16-16" stroke="#1d1c1a" stroke-width="7" stroke-linecap="round"/><path d="M62 80H14" stroke="#c23b23" stroke-width="5"/><path d="M14 80v18h12" stroke="#5b5750" stroke-width="5" fill="none"/><path d="M8 140h224" stroke="#c23b23" stroke-width="4" stroke-dasharray="14 3"/>'),
"t-navaja":_s('<g transform="rotate(-22 120 80)"><path d="M70 62h138q12 0 12 18t-12 18H78z" fill="#e0a500"/><path d="M70 62l8 36-54-4z" fill="#aab3b8"/><path d="M112 62h40v9h-40z" fill="#1d1c1a"/><path d="M46 78l4 18" stroke="#6b757b" stroke-width="2"/></g>'),
"t-iman":_s('<path d="M196 14L128 98" stroke="#4b4741" stroke-width="9" stroke-linecap="round"/><path d="M178 8h34" stroke="#1d1c1a" stroke-width="10" stroke-linecap="round"/><rect x="42" y="94" width="156" height="25" rx="5" fill="#c23b23"/><circle cx="40" cy="116" r="17" fill="#1d1c1a"/><circle cx="200" cy="116" r="17" fill="#1d1c1a"/><g stroke="#6b757b" stroke-width="4" stroke-linecap="round"><path d="M74 122v18M66 122h16M112 122v18M104 122h16M154 122v18M146 122h16"/></g>'),
"t-blower":_s('<path d="M112 74L20 104l5 20 98-20z" fill="#4b4741"/><rect x="98" y="50" width="88" height="70" rx="22" fill="#d8742c"/><circle cx="142" cy="88" r="20" fill="#1d1c1a"/><path d="M110 50q30-34 72 2" stroke="#1d1c1a" stroke-width="11" fill="none" stroke-linecap="round"/><g fill="#6d8f4e"><path d="M10 130q8-8 14 0-8 8-14 0zM30 142q8-8 14 0-8 8-14 0z"/></g>'),
"t-luz":_s('<path d="M60 150V14M30 34h60" stroke="#7a5a3a" stroke-width="10" stroke-linecap="round"/><path d="M34 28Q130 62 232 22M86 28Q160 56 232 34" stroke="#1d1c1a" stroke-width="3" fill="none"/><path d="M152 60l-22 38h18l-10 34 34-46h-19l12-26z" fill="#e0a500" stroke="#1d1c1a" stroke-width="3" stroke-linejoin="round"/>'),
pitch:_s('<path d="M20 134L120 30l100 104z" fill="#6d675c"/><path d="M120 134V48M120 134H36" stroke="#ffdf7a" stroke-width="5" stroke-dasharray="9 6"/><text x="68" y="128" font-size="24" font-weight="700" fill="#fff">12</text><text x="127" y="100" font-size="24" font-weight="700" fill="#fff">8</text>'),
square:_s('<rect x="66" y="14" width="112" height="112" fill="#6d675c"/><g stroke="#4a463f" stroke-width="3"><path d="M66 36.400h112M66 58.800h112M66 81.200h112M66 103.600h112"/></g><rect x="66" y="14" width="112" height="112" fill="none" stroke="#c8904b" stroke-width="5"/><text x="122" y="150" text-anchor="middle" font-size="22" font-weight="700" fill="#1d1c1a">10 pies</text><text x="56" y="78" text-anchor="end" font-size="22" font-weight="700" fill="#1d1c1a">10</text>'),
caulk:_s('<g transform="rotate(-18 120 80)"><path d="M58 62h128v36H58z" fill="#e9e6e0"/><path d="M58 70L18 78v4l40 8z" fill="#c8904b"/><rect x="84" y="62" width="70" height="36" fill="#2f5d7c"/><path d="M54 104h140l-6 34h-20l2-24" stroke="#c23b23" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M186 80h42" stroke="#6b665e" stroke-width="7" stroke-linecap="round"/></g>')
};
/* Juego de fotos. z = zonas donde vale el toque: [x,y,radio] o un contorno [[x,y],...], en % de la foto */
const FOTOS={
que:[
["obra-ridge.jpg",[
 ["el hueco del ridge",[[[47,24],[54,24],[57,50],[61,76],[66,100],[52,100],[51,78],[49,50]]],"Por aquí sale el aire caliente. No se tapa con underlayment."],
 ["el underlayment",[[[54,0],[100,0],[100,100],[65,100],[59,70],[55,30]]],"Es la capa gris sintética."],
 ["el deck",[[[0,46],[14,44],[32,46],[44,48],[50,55],[53,100],[0,100]]],"Es la madera del techo. Aquí es OSB."],
 ["el rollo de ice & water",[[[23,12],[30,4],[42,8],[50,22],[49,34],[43,47],[35,48],[31,38]]],"Se pega solo. Va en valley, tubos y chimenea."]]],
["obra-dripedge.jpg",[
 ["el drip edge",[[[48,0],[55,0],[54,100],[45,100]]],"Es el metal blanco de la orilla. El agua cae al gutter y no a la madera."],
 ["el gutter",[[[54,0],[65,0],[84,100],[53,100]]],"Recoge el agua que baja del techo."],
 ["el ice & water",[[[0,0],[49,0],[46,100],[0,100]]],"Llega hasta el drip edge."],
 ["la escalera",[[[68,0],[79,0],[100,56],[100,76],[88,50]]],"Pasa 3 pies arriba de la orilla para bajar seguro."]]],
["obra-arnes.jpg",[
 ["a la persona con arnés",[[[52,16],[68,16],[70,50],[52,48]]],"Lo trae puesto y conectado a la cuerda."],
 ["los coil nails",[[[18,66],[40,66],[40,100],[18,100]]],"Son los clavos en rollo para la pistola."],
 ["el underlayment",[[[36,12],[52,18],[53,46],[70,50],[100,92],[98,100],[41,100],[40,68],[18,66],[8,92],[24,48]]],"Ya tapa casi toda la madera."]]],
["obra-madera.jpg",[
 ["el hueco en el deck",[[[5,47],[36,26],[82,60],[74,97],[30,66]]],"Peligro de caída. Se avisa y se cubre."],
 ["un truss",[[[20,34],[28,31],[80,71],[78,80]]],"Es la madera que sostiene el deck."],
 ["la madera nueva que va a tapar",[[[30,20],[59,7],[82,22],[64,45]]],"Se corta a la medida y se clava a los trusses."]]],
["obra-anillo.jpg",[
 ["dónde se engancha la cuerda",[[47,62,11]],"En el D-ring, el anillo de la espalda."]]],
["metal-guardas.jpg",[
 ["un snow guard",[[18.500,69,5],[38.300,61,5],[46.600,51,5],[61.300,45,5],[76.300,34,5],[86.500,26,5]],"Detienen la nieve para que no caiga de golpe."]],"m"],
["metal-rojo.jpg",[
 ["la chimenea",[[[61,14],[73,14],[73,31],[61,31]]],"Lleva flashing por los cuatro lados."],
 ["las ventanas del dormer",[[[20,42],[40,42],[40,58],[20,58]]],"El dormer es el cuarto que sale del techo. Donde topa con el techo va flashing."]],"m"]
],
mal:[
["boot1.jpg",[["Toque por dónde entra el agua",[[[30,42],[48,38],[48,64],[70,64],[72,50],[80,56],[78,74],[60,82],[42,80],[31,66]]],"La goma se rompió y quedó un hueco junto al tubo. Se cambia el boot completo."]]],
["boot2.jpg",[["Toque lo que está mal",[[[26,56],[84,56],[74,76],[56,90],[28,90]]],"El sello se subió y dejó un hueco abajo. Se cambia el boot."]]],
["boot3.jpg",[["Toque lo que está mal",[[[20,46],[38,46],[40,74],[52,80],[64,74],[66,46],[76,54],[74,86],[50,96],[24,86]]],"El collar está seco y abierto. El agua entra junto al tubo."]]],
["obra-boot-viejo.jpg",[["Toque lo que hicieron mal",[[[38,54],[50,34],[66,46],[82,84],[82,100],[40,100],[47,78]]],"Lo taparon con tar en vez de cambiar la pieza. El tar se seca y se abre con el sol."]]],
["obra-plywood.jpg",[["Toque la madera que más se mojó",[[[8,68],[60,58],[72,70],[86,96],[10,82]]],"Las manchas negras son de agua que entró muchas veces. Hay que buscar de dónde viene."]]],
["obra-tearoff.jpg",[["Este deck todavía no está listo. Toque algo que falta quitar",[[15,21,7],[22,3,6],[2,25,5],[6,41,5],[46,38,6],[63,42,8],[73,52,7],[84,61,7],[94,43,7],[88,35,6],[94,12,8],[30,92,6],[87,83,8],[7,67,5],[4,96,5]],"Queda felt viejo pegado. Se raspa y se hunden los clavos antes de tapar."]]],
["obra-madera.jpg",[["Toque el peligro",[[[5,47],[36,26],[82,60],[74,97],[30,66]]],"Un hueco abierto en el deck. Avise, y se cubre con madera firme antes de seguir."]]]
]};
/* Encuesta de la primera semana. o = opciones [texto, inglés para la oficina, 1 si la oficina debe llamar] */
const ENCUESTA={
1:{t:"Primer día en el campo",p:[
 ["how","¿Cómo le fue hoy?","How did it go",[["Bien","Good"],["Más o menos","So-so"],["Mal","Bad",1]]],
 ["taught","¿Alguien le enseñó en persona la escalera y el arnés?","Taught ladder and harness in person",[["Sí, las dos","Both"],["Solo una","Only one",1],["No","No",1]]],
 ["safe","¿Se sintió seguro trabajando?","Felt safe",[["Sí","Yes"],["A ratos no","Not always",1],["No","No",1]]],
 ["learned","¿Qué hizo y qué aprendió hoy?","What they did and learned"],
 ["unclear","¿Qué no entendió, o qué quiere que le expliquen otra vez?","What was not clear"]]},
3:{t:"Tercer día",p:[
 ["how","¿Cómo le va con el crew?","How it is going with the crew",[["Bien","Good"],["Más o menos","So-so"],["Mal","Bad",1]]],
 ["explain","Cuando le piden algo, ¿le explican cómo?","Someone explains the work",[["Casi siempre","Almost always"],["A veces","Sometimes"],["Casi nunca","Almost never",1]]],
 ["safe","¿Se sintió seguro trabajando?","Felt safe",[["Sí","Yes"],["A ratos no","Not always",1],["No","No",1]]],
 ["words","¿Qué palabra o herramienta le pidieron que no conocía?","Word or tool they did not know"],
 ["missing","¿Qué le faltó a este entrenamiento?","What the training was missing"]]},
5:{t:"Fin de la primera semana",p:[
 ["how","¿Cómo le fue en su primera semana?","How the first week went",[["Bien","Good"],["Más o menos","So-so"],["Mal","Bad",1]]],
 ["next","¿Qué quiere aprender primero?","Wants to learn next",[["Shingle","Shingle"],["Metal","Metal"],["Reparaciones","Repairs"],["Lo que haga falta","Whatever is needed"]]],
 ["safe","¿Se sintió seguro trabajando?","Felt safe",[["Sí","Yes"],["A ratos no","Not always",1],["No","No",1]]],
 ["hard","¿Qué fue lo más difícil?","Hardest part"],
 ["change","¿Qué cambiaría para el siguiente que empiece?","What they would change"]]}
};
