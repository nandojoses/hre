// Videos con paradas. id = video de YouTube. de/a = segundos donde empieza y termina el tramo.
// p = [segundo donde se detiene, pregunta, [respuestas], explicación]. La primera respuesta es la correcta; la página las mezcla.
const YT_A={id:"p0VM9L-0SYE",por:"The Excellent Laborer",dob:true};   // tiene audio en español
const VIDEOS={
arnes:{...YT_A,de:3914,a:4072,t:"Cómo se pone el arnés y dónde va el ancla",p:[
  [4001,"¿En qué parte del arnés se engancha la cuerda?",["En el anillo de metal de la espalda","En la correa del pecho","En el cinturón de herramienta"],"El anillo de la espalda reparte la fuerza en todo el cuerpo si usted se cae."],
  [4030,"¿A qué atornilló el ancla?",["Al truss, a través de la madera del techo","Solo al plywood","Al gutter"],"El plywood solo no aguanta una caída. Los tornillos tienen que llegar al truss o rafter."],
  [4056,"La cuerda trae una parte envuelta en plástico. ¿Para qué sirve?",["Se abre en una caída y absorbe el golpe","Para que se vea nueva","Para guardar los clavos"],"No le quite la envoltura. Si ya se abrió, ese equipo no se vuelve a usar."]]},
pistola:{...YT_A,de:449,a:608,t:"Cómo se carga y se ajusta la pistola de clavos",p:[
  [563,"Él no lo menciona, pero usted sí lo hace siempre. ¿Qué hace antes de cargar o desatorar la pistola?",["Desconecto la manguera de aire","Subo la presión","Aprieto el gatillo para probar"],"Sin aire no hay disparo. Es regla en nuestro crew, aunque en un video no la vea."],
  [600,"Hace calor y los clavos atraviesan el shingle. ¿Qué se ajusta?",["La presión del compresor y después la profundidad de la pistola","El color de los shingles","Nada, se tapan con la otra fila"],"Primero baje la presión. Si sigue igual, ajuste la profundidad en la pistola."]]},
underlayment:{...YT_A,de:23,a:448,t:"Underlayment, ice & water y por qué el clavo lleva tapa",p:[
  [108,"¿Para qué lleva una tapa el clavo del underlayment?",["Para sujetar más superficie y que el viento no lo rompa","Para que se vea desde la calle","Para que pese más"],"Un clavo solo aprieta un puntito. La tapa de 1 pulgada reparte la fuerza."],
  [179,"¿Cómo sabe dónde va cada clavo?",["Sigo las marcas impresas en el rollo","Donde caiga","Solo en las cuatro esquinas"],"Muchos rollos traen marcas. Si va a quedar descubierto o viene viento, se ponen más juntos: pregunte al líder."],
  [224,"Él usa una máquina que pone grapas con tapa. ¿Con qué sujetamos nosotros el underlayment?",["Con cap nails","Con grapas solas","Con caulk"],"En Highest Roofing usamos cap nails. La grapa sola rompe la hoja y deja pasar agua."],
  [236,"¿Para qué sirve la línea de arriba del rollo?",["Marca hasta dónde monta la siguiente fila","Ahí se corta el rollo","Es solo la marca de la fábrica"],"La fila de arriba siempre monta sobre la de abajo. Así el agua baja por encima."],
  [444,"Donde se juntan, ¿cuál queda encima?",["El underlayment queda encima del ice & water","El ice & water queda encima del underlayment","Se dejan separados"],"El agua baja del underlayment al ice & water y de ahí al gutter."]]},
dripedge:{...YT_A,de:609,a:996,t:"Drip edge en el eave y en el rake",p:[
  [728,"Él puso primero el ice & water y luego metió el drip edge por debajo. Dice que al revés sale mejor. ¿Cuál es nuestro orden en el eave?",["Primero drip edge, después ice & water","Primero shingles, después drip edge","En el eave no va drip edge"],"Así no hay que levantar el ice & water, que ya está pegado."],
  [746,"¿Cuánto monta una pieza de drip edge sobre la otra?",["Entre 1 y 1½ pulgadas","Nada, solo se tocan","Un pie"],"Si solo se tocan, el metal se mueve con el calor y queda un hueco."],
  [860,"¿Cada cuánto clava el drip edge?",["Cada 12 pulgadas, más o menos","Cada 5 pies","Solo en las puntas"],"Si queda suelto, el viento lo levanta."]]},
starter:{...YT_A,de:996,a:1341,t:"Starter: goma hacia afuera y quiebres alternados",p:[
  [1096,"¿Hacia dónde va la tira de goma del starter?",["Hacia la orilla del techo","Hacia el ridge","Hacia abajo, contra la madera"],"Esa goma pega el primer shingle en la orilla, donde el viento empuja más."],
  [1258,"¿Por qué cortó el primer starter?",["Para que el quiebre no caiga donde cae el quiebre del shingle","Para gastar menos clavos","Porque venía roto"],"Es la misma regla que repetimos en Highest Roofing. Si los quiebres coinciden, el agua pasa derecho."],
  [1336,"¿Por qué lado se corta un shingle con navaja?",["Por atrás, donde no hay granos","Por el frente","Da igual"],"Por atrás corta fácil y la navaja dura más."]]},
shingles:{...YT_A,de:1341,a:1792,t:"Primeras filas, exposure y dónde va el clavo",p:[
  [1504,"¿Qué es el exposure?",["La parte del shingle que queda a la vista","El sol que recibe el techo","El largo del clavo"],"En el TAMKO Heritage son 5⅝ pulgadas. Otra marca puede ser distinta."],
  [1556,"¿Por qué clava sobre la raya del common bond?",["Porque ahí el clavo agarra las dos capas del shingle","Porque se ve más bonito","Porque ahí es más blando"],"Más arriba agarra una sola capa. Más abajo queda a la vista."],
  [1772,"Levantó un shingle para revisar. ¿Qué no debe ver en el quiebre?",["Un clavo","La raya de pintura","La fila de abajo"],"Un clavo en el quiebre es una gotera. El agua entra por el quiebre y encuentra el hoyo."]]},
linea:{...YT_A,de:2112,a:2408,t:"Chalk line: cómo se corrige una fila torcida",p:[
  [2171,"¿Cómo revisa si las filas van derechas?",["Mido desde el ridge en tres puntos: las dos puntas y el centro","Miro desde la calle al final","Cuento los shingles"],"Si las tres medidas no son casi iguales, la fila se está torciendo."],
  [2394,"La fila ya va torcida un cuarto de pulgada. ¿Qué hace?",["Marco una chalk line y corrijo poco a poco en las siguientes filas","La corrijo toda en una sola fila","Sigo igual"],"Si lo corrige de golpe, se nota desde la calle."]]},
rapido:{...YT_A,de:2734,a:3042,t:"Trabajo en equipo: tender y clavar rápido",p:[
  [2801,"Él tiende los shingles boca abajo, uno sobre otro. ¿Por qué?",["Para que no se peguen con el calor y sea fácil agarrarlos","Para que no se mojen","Para contarlos"],"Con sol fuerte la goma se activa y los shingles se pegan entre ellos."],
  [2854,"Después del primer clavo deja unas 13 pulgadas sin clavar. ¿Por qué?",["Porque ahí va a caer el quiebre de la fila de arriba","Para ahorrar clavos","Porque la pistola no llega"],"Todo clavo debe quedar tapado por un shingle completo, nunca debajo de un quiebre."],
  [3037,"¿Cómo ayuda más un ayudante aquí?",["Tiende los shingles adelante para que el instalador solo clave","Se sienta hasta que lo llamen","Clava en el otro lado sin avisar"],"Él dice que con un ayudante así el techo sale en la mitad del tiempo. Ese ayudante es usted."]]},
ridge:{...YT_A,de:3054,a:3904,t:"El corte del ridge, el vent y los caps",p:[
  [3078,"¿Por qué se deja un hueco abierto en el ridge?",["Para que salga el aire caliente del ático","Para ahorrar madera","Para amarrar la cuerda"],"El aire entra por el soffit y sale por el ridge. Si tapa el hueco, el calor y la humedad dañan el techo."],
  [3328,"Los caps empiezan de un lado del techo. ¿Cómo decide cuál?",["Que el viento más común pase por encima de los quiebres","Del lado de la calle","Del lado de la escalera"],"Si el viento pega contra el quiebre, levanta el cap."],
  [3641,"¿Qué hace antes de clavar el ridge vent?",["Corto el underlayment que tapa el hueco","Lleno el hueco con caulk","Pongo otra capa de underlayment"],"Si el hueco queda tapado, el vent no sirve."],
  [3743,"¿Por qué clava este vent con martillo y no con pistola?",["Porque la pistola puede atravesar el plástico","Porque hace menos ruido","Porque los clavos son de otro color"],"Use también los clavos largos que vienen con el vent, si el fabricante los pide."]]},
boot:{...YT_A,de:2409,a:2716,t:"Cómo se instala un pipe boot",p:[
  [2536,"La base del pipe boot, ¿dónde va?",["Encima del shingle de abajo y debajo de los de arriba","Debajo de todos los shingles","Encima de todos los shingles"],"Es la misma idea de siempre: la pieza de arriba tapa a la de abajo."],
  [2550,"¿Por qué clava el boot a mano?",["Para no dañar la base con la pistola","Porque se acabó el aire","Para que tarde más"],"Una base quebrada gotea aunque sea nueva."],
  [2715,"¿Para qué amarra una bolsa de basura al techo?",["Para que los recortes no vuelen a la yarda","Para sentarse","Para guardar los clavos buenos"],"La yarda del cliente y la del vecino también son parte del trabajo."]]},
dia:{id:"FVO0u-g0IaM",por:"Roofing First Person",de:0,a:925,t:"Un techo completo en un día, visto desde los ojos del roofer",p:[
  [40,"Usted va a subir. ¿Qué revisa primero?",["Cables arriba, piso firme, distancia 4 a 1 y 3 pies arriba del eave","Solo que la escalera sea larga","Nada, si otro ya subió"],"Lo aprendió en la lección 2. Se revisa cada vez que se mueve la escalera."],
  [135,"Ya se ve la madera. ¿Qué busca?",["Madera oscura, blanda o con hoyos, y clavos salidos","El color de la madera","La marca de los shingles viejos"],"Si encuentra daño: pare, tome foto y avise."],
  [174,"Mire al trabajador cerca de la orilla. ¿Qué le falta para trabajar con nosotros?",["Arnés conectado a un ancla","Una gorra","Más clavos"],"En este video no se ve protección contra caídas. En Highest Roofing, a 6 pies o más nadie trabaja así."],
  [200,"Está poniendo ice & water. ¿Cómo debe estar la madera?",["Seca y limpia","Mojada para que pegue","Con aserrín"],"Con polvo o agua no pega."],
  [232,"Este crew sujeta el underlayment con grapas. ¿Qué hacemos nosotros?",["Usamos cap nails","Usamos grapas más grandes","No lo sujetamos"],"Las grapas rompen la hoja y no tapan el hoyo. Nosotros usamos cap nails siempre."],
  [492,"El pipe boot va sobre los shingles de abajo. ¿Qué sigue?",["Los shingles de arriba tapan la parte alta de la base","Llenar todo de caulk","Dejarlo a la vista"],"La parte alta queda tapada. La parte de abajo queda encima."],
  [826,"Va a poner el ridge vent. ¿Qué tiene que haber debajo?",["Un hueco abierto para que salga el aire","Dos capas de underlayment","Un shingle entero"],"Sin hueco no hay ventilación."]]}
};
/* Video de bienvenida en la página de inicio. Ponga aquí el id del video de YouTube (puede ser "no listado"). Vacío = no sale */
const BIENVENIDA={id:"",quien:"Fernando"};
