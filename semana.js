/* La semana de 40 horas. Cada día suma 8 horas de trabajo (480 minutos) más el almuerzo.
   Bloque: m=minutos, k=tipo (p página, t taller, r repaso, e examen, d descanso, c almuerzo),
   t=título, l=número de lección que se abre, h=qué hacer, ok=cuándo está bien, g=nota para el entrenador.
   l:"esp" abre la especialidad del puesto. por:{11,12,13}=cambia según el puesto (11 ayudante, 12 instalador, 13 técnico).
   Las horas se calculan solas desde INICIO. Si cambia minutos, cada día debe seguir sumando 480. */
const INICIO = 7*60;
const SEMANA = [
{ id:"lunes", d:"Lunes", t:"Seguridad primero", img:"obra-arnes.jpg",
  meta:"Al salir hoy sabe usar una escalera y ponerse el arnés sin ayuda.",
  mat:["Casco, lentes, guantes, chaleco y arnés para cada persona","3 escaleras. Una con un defecto marcado, solo para revisar","Techo de práctica con su ancla, línea y rope grab","Cuerda y cubeta para subir herramienta","Extinguidor, botiquín y la camioneta cargada","2 bundles, agua fría y sombra"],
  b:[
  {m:30,k:"t",t:"Bienvenida y equipo",h:["Conozca a su entrenador y guarde el teléfono de la oficina.","Reciba casco, lentes, guantes, chaleco y arnés. Revise que todo sea de su talla.","Aprenda dónde están el baño, el agua, el botiquín, el extinguidor y la salida."],ok:"Enseña dónde están el botiquín, el extinguidor y la salida sin preguntar.",g:"Pregunte a cada uno qué ha hecho antes. Así sabe a quién poner más atención en la pistola y en la escalera."},
  {m:40,k:"p",t:"Lección 1",l:1},
  {m:35,k:"t",t:"Recorrido de la camioneta y el taller",h:["Recorra la camioneta, el trailer y los estantes con el entrenador.","Toque cada cosa y diga su nombre: 20 en total.","Cierre los ojos. El entrenador pide 5 y usted dice dónde están."],ok:"Encuentra 5 cosas en 2 minutos.",g:"Diga cada nombre en español y en inglés. Los va a necesitar el martes."},
  {m:45,k:"p",t:"Lección 2",l:2},
  {m:15,k:"d",t:"Descanso"},
  {m:75,k:"t",t:"Escaleras",h:["Revise 3 escaleras y encuentre la dañada.","Levante la escalera con un compañero, camine y póngala contra el techo de práctica o la pared.","Mida 4 a 1 y suba la parte de arriba 3 pies sobre la orilla. Amárrela.","Suba y baje de frente, 10 veces, con 3 puntos de contacto.","Suba una herramienta con cuerda y cubeta."],ok:"La pone y la sube bien 3 veces seguidas sin que nadie lo corrija.",g:"Usted sostiene la base las primeras veces. Si alguien sube con algo en la mano, pare y empiece otra vez la cuenta de 3."},
  {m:30,k:"t",t:"Buscar cables",h:["Salga y mire arriba. Señale cada cable que vea.","Escoja dónde pondría una escalera en este edificio y explique por qué.","Practique cómo cargarla acostada, entre dos."],ok:"Señala todos los cables antes de tocar la escalera.",g:"Escoja un lugar con cables a la vista, pero no levante ninguna escalera cerca de ellos."},
  {m:30,k:"c",t:"Almuerzo"},
  {m:50,k:"p",t:"Lección 3",l:3},
  {m:70,k:"t",t:"El arnés y la línea",h:["Revise etiquetas, costuras, hebillas y anillos.","Póngaselo 5 veces. Un compañero lo revisa cada vez.","Conecte la línea al ancla y a la espalda.","Camine por el techo de práctica y mueva el rope grab para que no quede cuerda floja.","Diga dónde iría el ancla en una casa y por qué."],ok:"Se lo pone solo en menos de 3 minutos y queda ajustado.",g:"El techo de práctica es bajo. Sirve para practicar la conexión, no para probar caídas: nadie se cuelga ni salta."},
  {m:15,k:"d",t:"Descanso"},
  {m:45,k:"t",t:"Emergencias",h:["Practique una llamada al 911: dirección, qué pasó y cuántos heridos.","Un compañero actúa confundido por el calor. Haga todos los pasos.","Un compañero “cayó” y quedó colgado en su arnés. Diga quién llama al 911, quién trae la escalera y quién se queda hablando con él.","Diga cuál es el punto de reunión."],ok:"Da la dirección completa y actúa sin esperar instrucciones.",g:"Use un teléfono apagado. Una persona colgada en un arnés es una emergencia de minutos: explique el plan de rescate de Highest Roofing antes de practicar."},
  {m:20,k:"t",t:"Levantar sin lastimarse",h:["Levante un bundle con las piernas y camine 20 pies.","Gire con los pies, no con la cintura.","Hágalo también entre dos."],ok:"Lo hace 5 veces con la espalda derecha."},
  {m:10,k:"r",t:"Repaso y firmas",h:["Diga una cosa que hoy va a hacer distinto.","Pida la firma de las lecciones 1, 2 y 3."],g:"Firme las lecciones 2 y 3 solo si lo vio hacerlo bien. Sin esas firmas no sube mañana al techo de práctica."}
  ]},
{ id:"martes", d:"Martes", t:"Herramientas y tear-off", img:"obra-tearoff.jpg",
  meta:"Al salir hoy usa la pistola con seguridad, conoce los materiales por su nombre y quita un techo en orden.",
  mat:["Compresor, manguera, 1 pistola por cada 2 personas y clavos","Tabla de 2x6 o plywood de sobra para cada uno","Cinta, chalk line, navaja con hoja de gancho, flat bar, martillo y pala de tear-off","Techo de práctica cubierto con shingles viejos o de la clase anterior","Un pedazo de plywood para reemplazar","Lonas, trailer o bote de basura e imán"],
  b:[
  {m:20,k:"r",t:"Repaso del lunes",h:["Póngase el arnés y revise el de un compañero.","Conteste 10 preguntas rápidas de escaleras y arnés."],ok:"8 de 10 bien.",g:"Haga las preguntas de los exámenes 2 y 3 en voz alta. Quien falle una de seguridad, la muestra con el equipo."},
  {m:45,k:"p",t:"Lección 4",l:4},
  {m:70,k:"t",t:"La pistola de clavos",h:["Con la manguera desconectada: cargue, descargue y saque un clavo trabado.","Conecte. Ponga 10 clavos, uno por uno, con el entrenador al lado.","Cambie la presión y mire la diferencia: hundido, levantado y al ras.","Ponga 40 clavos más sobre una línea."],ok:"9 de cada 10 clavos quedan derechos y al ras, y el dedo está fuera del gatillo al caminar.",g:"Una persona clava y otra mira. Todos con lentes. Si alguien apunta a otra persona o destraba con aire, para por hoy con la pistola."},
  {m:15,k:"d",t:"Descanso"},
  {m:45,k:"p",t:"Lección 5",l:5},
  {m:45,k:"t",t:"Carrera de materiales",h:["Ponga cinta con el nombre en cada parte del techo de práctica: ridge, eave, rake, valley.","El entrenador pide un material en inglés y usted lo trae.","Ponga las capas en orden sobre una mesa: madera, ice & water, underlayment, starter, shingle, ridge cap."],ok:"Trae 10 materiales de 10 y ordena las capas sin ayuda.",g:"Pida como se pide en el trabajo: “Bring me a roll of ice and water”."},
  {m:30,k:"t",t:"Medir, marcar y cortar",h:["Mida y marque 5 medidas en una tabla.","Haga una chalk line derecha con un compañero.","Corte 5 shingles por atrás con la hoja de gancho. Corte hacia afuera de su cuerpo."],ok:"Las medidas quedan a menos de 1/8 de pulgada y el corte es derecho.",g:"Guantes puestos y la otra mano fuera del camino de la navaja."},
  {m:30,k:"c",t:"Almuerzo"},
  {m:45,k:"p",t:"Lección 6",l:6},
  {m:30,k:"t",t:"Proteger la casa",h:["Haga de cuenta que el taller es la casa del cliente. Escoja qué cubrir.","Ponga las lonas, plywood debajo del trailer y cierre la zona de basura."],ok:"No queda nada descubierto donde puede caer basura.",g:"Ponga una planta, una silla y una caja que haga de aire acondicionado."},
  {m:75,k:"t",t:"Tear-off en el techo de práctica",h:["Arnés puesto y zona cerrada.","Empiece en el ridge y baje.","Quite el underlayment y saque o hunda todos los clavos.","Busque madera dañada, tome foto y avise.","Cambie un pedazo de plywood con el entrenador.","Barra el deck."],ok:"Pasa la mano con guante por el deck y no encuentra ningún clavo.",g:"Máximo 3 personas en el techo de práctica. Marque un pedazo de madera como “podrida” antes de empezar para ver si paran y avisan."},
  {m:15,k:"d",t:"Descanso"},
  {m:30,k:"t",t:"Subir y repartir bundles",h:["Pase los bundles de mano en mano, del piso al techo de práctica. No suba la escalera con uno en el hombro.","Repártalos a lo largo del ridge y asegúrelos."],ok:"Ningún bundle resbala y el peso queda repartido.",g:"Explique cómo sube el material su crew en una casa: elevador, entrega en el techo o a mano."},
  {m:15,k:"r",t:"Imán, limpieza y firmas",h:["Pase el imán en dos direcciones y guarde la herramienta.","Pida la firma de las lecciones 4, 5 y 6."]}
  ]},
{ id:"miercoles", d:"Miércoles", t:"Dejar el techo seco", img:"obra-traslape.jpg",
  meta:"Al salir hoy pone las capas que protegen la casa y sabe cubrir un techo cuando viene lluvia.",
  mat:["Drip edge: 2 piezas de 10 pies por equipo, tijera de metal y guantes","1 rollo de ice & water y 1 de underlayment sintético","Cap nails y su martillo o pistola","Starter y 1 bundle de shingles","Una grapadora, solo para la prueba de jalón","Manguera de agua y una lona con tablas"],
  b:[
  {m:20,k:"r",t:"Repaso del martes",h:["Nombre las capas en orden, sin ver.","Muestre cómo carga y destraba la pistola."],ok:"Desconecta el aire antes de destrabar."},
  {m:60,k:"p",t:"Lección 7: lección y videos",l:7,h:["Vea la lección y los videos. El examen es después del almuerzo."]},
  {m:70,k:"t",t:"Drip edge",h:["Mida, corte y ponga el drip edge del eave.","Doble y cierre una esquina de eave con rake.","Deshágala y repítala: 3 esquinas cada uno."],ok:"No se ve luz en la esquina y las piezas se montan para que el agua siga bajando.",g:"El metal corta. Guantes siempre. En el eave el drip edge va debajo del underlayment y en el rake va encima."},
  {m:15,k:"d",t:"Descanso"},
  {m:60,k:"t",t:"Ice & water",h:["Barra y seque el deck.","Ponga una pieza en el eave entre dos personas: alinee, despegue y alise.","Ponga una pieza centrada en el valley de práctica."],ok:"Queda sin arrugas y pegada en toda la orilla.",g:"Si se arruga, enseñe a cortar y parchar. En el valley no va ningún cap nail en el centro."},
  {m:45,k:"t",t:"Underlayment con cap nails",h:["Extienda el rollo derecho, con la marca de overlap.","Ponga los cap nails en las marcas del rollo.","Traslape la segunda fila sobre la primera."],ok:"Todas las tapas quedan planas, sin hundir y sin levantar.",g:"Aquí no hay grapas. Es regla de la compañía."},
  {m:30,k:"c",t:"Almuerzo"},
  {m:35,k:"t",t:"Prueba de jalón y de agua",h:["Clave un pedazo de underlayment con grapas y otro con cap nails. Jale los dos.","Moje el techo de práctica con la manguera, de abajo hacia arriba. Mire por debajo."],ok:"Explica con sus palabras por qué usamos cap nails.",g:"Si entra agua, mejor: busquen juntos por dónde. Seque el techo antes de que alguien se suba."},
  {m:60,k:"t",t:"Starter y primera fila",h:["Ponga el starter en el eave y en el rake.","Ponga la primera fila de shingles.","Revise que las juntas no coincidan con las del starter."],ok:"Ninguna junta coincide y la orilla queda pareja."},
  {m:40,k:"p",t:"Lección 7: práctica, caso y examen",l:7},
  {m:15,k:"d",t:"Descanso"},
  {m:40,k:"t",t:"Viene lluvia",h:["El entrenador avisa que llueve en 15 minutos y hay madera descubierta.","En equipo: decidan quién hace qué y cubran el techo.","Repítanlo. La segunda vez debe salir más rápido."],ok:"Queda cubierto en 15 minutos, con la orilla de arriba asegurada.",g:"Con el techo mojado o rayos no se sube. Dígalo claro: aquí se practica en seco."},
  {m:20,k:"r",t:"Repaso y firmas",h:["Pase el imán y guarde todo.","Pida la firma de la lección 7."]}
  ]},
{ id:"jueves", d:"Jueves", t:"Shingles y detalles", img:"obra-hip.jpg",
  meta:"Al salir hoy pone shingles derechos, corta un valley y pone un pipe boot y step flashing.",
  mat:["4 a 6 bundles de shingles por equipo y ridge caps","Envolturas de 2 marcas distintas","Caja de valley: dos tablas de 4x4 pies unidas en ángulo","1 pipe boot y 6 piezas de step flashing por equipo","Un boot viejo o roto para enseñar","Tablas de 4x4 pies para la práctica de clavos"],
  b:[
  {m:20,k:"r",t:"Repaso del miércoles",h:["Muestre cómo cierra una esquina de drip edge.","Diga dónde va y dónde no va un cap nail."],ok:"Contesta sin ver el teléfono."},
  {m:70,k:"p",t:"Lección 8: lección y videos",l:8,h:["Vea la lección y los videos. El examen es después del almuerzo."]},
  {m:60,k:"t",t:"El clavo perfecto",h:["Lea dos envolturas y marque la zona de clavos de cada marca.","Ponga 10 shingles en su tabla con 4 clavos.","Ponga 5 más con 6 clavos.","Cambie de tabla con un compañero, busque los malos y corríjanlos."],ok:"Por lo menos 36 de los primeros 40 clavos están en la zona y al ras.",g:"Levante los shingles y cuente en voz alta. Marque los malos con crayón y deje que él diga qué pasó."},
  {m:15,k:"d",t:"Descanso"},
  {m:105,k:"t",t:"Shingles en el techo de práctica",h:["Marque las chalk lines.","Ponga por lo menos 6 filas en equipo: uno clava, uno acerca material y uno revisa.","Cambien de puesto cada 2 filas.","Baje y mire desde lejos si están derechas."],ok:"Filas a menos de 1/4 de pulgada de la línea y juntas alternadas como dice la envoltura.",g:"El que revisa para el trabajo si ve un clavo malo. Así aprende que cualquiera puede parar."},
  {m:30,k:"c",t:"Almuerzo"},
  {m:30,k:"p",t:"Lección 8: práctica, caso y examen",l:8},
  {m:60,k:"t",t:"Valley y ridge",h:["Haga un valley cerrado con corte en la caja de práctica.","Mida que no haya clavos a menos de 6 pulgadas del centro.","Ponga 6 ridge caps."],ok:"El corte es derecho y no hay ningún clavo cerca del centro.",g:"Enseñe closed-cut, que es el método de la guía de Highest Roofing."},
  {m:45,k:"p",t:"Lección 9",l:9},
  {m:15,k:"d",t:"Descanso"},
  {m:45,k:"t",t:"Pipe boot y step flashing",h:["Ponga un boot en el tubo: la base sobre el shingle de abajo y los de arriba encima.","Ponga 3 piezas de step flashing, una por fila, contra la pared de práctica.","Tome fotos de antes y después."],ok:"El agua de la manguera pasa por encima y nada entra por debajo.",g:"Pida que expliquen por dónde baja el agua, pieza por pieza."},
  {m:15,k:"r",t:"Repaso y firmas",h:["Pase el imán y guarde todo.","Pida la firma de las lecciones 8 y 9."]}
  ]},
{ id:"viernes", d:"Viernes", t:"Su puesto y las pruebas", img:"casa.jpg",
  meta:"Hoy practica lo de su puesto y demuestra lo que aprendió en la semana.",
  mat:["Techo de práctica con una sección abierta","Material para la práctica de cada puesto","30 clavos pintados para esconder","8 a 10 fotos con errores, impresas o en el teléfono","Una hoja por persona para calificar las 5 estaciones","Constancias listas para firmar"],
  b:[
  {m:15,k:"r",t:"Repaso del jueves",h:["Diga las 3 reglas que más le costaron.","Revise su lista: ¿qué firma le falta?"],g:"Use la primera práctica del día para lo que falte firmar."},
  {m:60,k:"p",t:"Su especialidad",l:"esp"},
  {m:75,k:"t",t:"Práctica de su puesto",por:{
    11:{h:["Usted abastece a dos instaladores por 45 minutos.","Tenga abierto el siguiente bundle antes de que lo pidan.","Mantenga limpio el piso y cerrada la zona de caída.","Cuente el material que queda y diga si alcanza."],ok:"Ningún instalador se queda esperando material."},
    12:{h:["Haga solo una sección: starter, 4 filas y un corte de valley.","Revise sus propios clavos antes de llamar al entrenador.","Ponga step flashing en 4 filas contra la pared de práctica."],ok:"El entrenador levanta 5 shingles y no encuentra más de 1 clavo malo."},
    13:{h:["El entrenador esconde una falla en el techo de práctica. Encuéntrela con preguntas y con la manguera.","Repárela y tome fotos.","Explíquele al “cliente” lo que encontró y escriba el reporte."],ok:"Encuentra la falla sin cambiar piezas buenas y no da precios."}},
    g:"Si tiene un solo puesto en la clase, haga las tres prácticas en orden: abastecer, instalar y reparar. Para el técnico, corte un boot o levante una pieza de step flashing antes de la clase."},
  {m:15,k:"d",t:"Descanso"},
  {m:60,k:"p",t:"Lección 10",l:10,h:["Haga la lección, la práctica y el caso. El examen final es después del almuerzo."]},
  {m:45,k:"t",t:"Limpieza contra reloj",h:["El entrenador escondió 30 clavos pintados. Encuéntrelos con el imán.","Practique las fotos de las 5 etapas con el techo de práctica.","Haga el recorrido final como si el cliente estuviera viendo."],ok:"Encuentra los 30 clavos y no deja nada en el piso.",g:"Cuente los clavos antes y después. No abra la puerta del taller hasta tener los 30."},
  {m:30,k:"c",t:"Almuerzo"},
  {m:60,k:"e",t:"Examen final",l:10,h:["Son 20 preguntas de toda la semana y tiene 30 minutos.","Con el tiempo que sobre, repase con el entrenador las que falló."],ok:"16 de 20."},
  {m:90,k:"e",t:"Prueba práctica: 5 estaciones",h:["Escalera: la revisa, la pone y la amarra.","Arnés: se lo pone y se conecta.","Underlayment: pone una hoja con 10 cap nails.","Shingles: 4 shingles y 1 step flashing en 10 minutos.","Errores: encuentra los problemas en 8 a 10 fotos en 5 minutos."],ok:"Escalera y arnés sin ningún error. Las otras tres, con no más de una corrección cada una.",g:"No ayude ni dé pistas. Si falla la escalera o el arnés, practique y repita hoy mismo. Sin esas dos no va al campo."},
  {m:15,k:"d",t:"Descanso"},
  {m:30,k:"r",t:"Conversación uno a uno",h:["Hable con el entrenador o con Fernando: qué hace bien y qué va a mejorar.","Pregunte lo que quiera de la primera semana en el campo."],g:"Califique los 5 hábitos del 1 al 5 en la pestaña Firmas. Dé un ejemplo de la semana por cada número."},
  {m:15,k:"r",t:"Constancia y primer día en el campo",h:["Reciba su constancia firmada.","Sepa a qué hora llega el lunes, con qué crew y qué lleva."],g:"Asígnele una persona del crew para sus primeros días."}
  ]}
];
/* Día extra de metal. No cuenta en las 40 horas: se da a quien va a trabajar en techos de metal. */
const METAL = { id:"metal", d:"Metal", t:"Standing seam y TUFF-RIB", img:"metal-guardas.jpg", extra:true,
  meta:"Un día de 8 horas para quien ya terminó la semana y va a trabajar en techos de metal.",
  mat:["4 paneles standing seam de 4 a 6 pies, con clips y tornillos","2 paneles TUFF-RIB de 4 a 6 pies","1 rollo de high-temp ice & water y uno normal, para comparar etiquetas","Z-bars, cinta butyl, sellador y un pedazo de ridge cap","Inside y outside closures","Tornillos de madera con washer y tornillos de lap","2 snow guards con abrazadera para ese seam","Tijeras de metal, hemming tool, taladro con clutch y guantes contra cortes"],
  b:[
  {m:20,k:"r",t:"Repaso de seguridad",h:["Revise y póngase el arnés.","Diga cuándo no se sube a un techo de metal."],ok:"Menciona metal mojado, escarcha, rocío y viento.",g:"Tenga las muestras de 24, 26 y 29 gauge en la mesa para que las toquen al llegar."},
  {m:60,k:"p",t:"Metal 1: Standing seam",l:14},
  {m:60,k:"t",t:"Leer, medir y contar",h:["Ordene las muestras de la más gruesa a la más delgada sin ver la etiqueta.","Lea dos rollos de ice & water y diga cuál es high-temp.","Calcule los paneles para techos de 24, 30 y 41 pies de ancho con coverage de 16 pulgadas.","Marque la escuadra del techo de práctica con 3-4-5."],ok:"Contesta 18, 23 y 31 paneles.",g:"24 pies son 288 pulgadas: 18 paneles. 30 pies son 360: 22.5, sube a 23. 41 pies son 492: 30.75, sube a 31."},
  {m:15,k:"d",t:"Descanso"},
  {m:60,k:"t",t:"Cortar y doblar",h:["Corte un panel con tijera y barra la rebaba.","Haga el doblez de abajo que abraza el metal del eave.","Doble hacia arriba la punta que va en el ridge."],ok:"El corte es derecho, sin rayas, y el doblez engancha.",g:"Guantes contra cortes todo el tiempo. Practique primero en un pedazo que sobre."},
  {m:55,k:"t",t:"Paneles y clips",h:["Ponga high-temp, el metal del eave y la línea del primer panel.","Enganche el primer panel y ponga sus clips.","Trabe dos paneles más. Mida arriba y abajo."],ok:"Las medidas de arriba y abajo son iguales, con menos de 1/8 de pulgada de diferencia.",g:"Use la distancia entre clips del manual del panel que ustedes compran."},
  {m:30,k:"c",t:"Almuerzo"},
  {m:45,k:"p",t:"Metal 2: TUFF-RIB",l:15},
  {m:60,k:"t",t:"TUFF-RIB: 20 tornillos",h:["Ponga dos paneles con el lap del lado correcto.","Ponga inside closure en el eave.","Ponga 20 tornillos: 16 en lo plano y 4 en el lap.","Ponga uno flojo y uno pasado a propósito. Mójelos y mire."],ok:"18 de 20 quedan con la goma pareja.",g:"Revise cada goma con el dedo. Que ellos digan cuál está mal antes que usted."},
  {m:15,k:"d",t:"Descanso"},
  {m:60,k:"t",t:"Z-bar y ridge",h:["Corte dos Z-bars para que entren justas entre los seams.","Ponga cinta butyl, la Z-bar y el sellador en las orillas.","Ponga el ridge cap.","Haga la prueba de agua con la manguera, hacia arriba."],ok:"No entra agua por el ridge.",g:"Quite una Z-bar y repita la prueba. Ver entrar el agua enseña más que explicarlo."},
  {m:20,k:"t",t:"Snow guards",h:["Ponga dos snow guards con la herramienta y el apriete del fabricante.","Salga y señale dónde los pondría en este edificio y por qué."],ok:"No se mueven con la mano y el seam no quedó dañado."},
  {m:10,k:"r",t:"Limpieza y firma",h:["Barra toda la rebaba.","Pida la firma de metal."]}
  ]};
/* Página del entrenador (solo se ve con el código de maestro) */
const GUIA = [
 {h:"Cómo funciona la semana", ul:["40 horas: cerca de 11 y media en la página, con videos, preguntas y exámenes. El resto es en el taller, con repasos y pruebas.","De 7:00 a 3:30, con 30 minutos de almuerzo que no cuentan y dos descansos de 15 que sí.","Un entrenador puede con 1 a 4 personas. Con más, pida otra persona para la pistola y las escaleras.","Cada persona marca lo que hace en su teléfono. Usted firma en la hoja de Google solo lo que vio.","Los tiempos y metas son un punto de partida. Cámbielos según su crew."]},
 {h:"Quién puede enseñar", p:["OSHA pide que el entrenamiento de escaleras y de protección contra caídas lo dé una persona competente en ese tema, en un idioma que el trabajador entienda. Para protección contra caídas también pide guardar una constancia escrita con el nombre del trabajador, la fecha y la firma del entrenador o del empleador.","La página ayuda a explicar, pero no reemplaza a esa persona. Guarde la constancia firmada."]},
 {h:"El techo de práctica", p:["Un techo bajo, de una sola agua, donde todos practican sin estar a la altura de una casa. Que lo arme alguien del crew con experiencia y que pruebe que está firme antes de subir."], ul:["Deck de 8x8 pies: 2 hojas de plywood sobre un marco de 2x6 con patas y refuerzos cruzados.","Pendiente 6/12. La orilla de abajo a 1 pie del piso y la de arriba a menos de 5.","Un pedazo de tubo de plomería que salga por el deck, para el pipe boot.","Una pared de 2 pies de alto en un lado, para el step flashing.","Un ancla atornillada al marco, solo para practicar la conexión.","Aparte, la caja de valley: dos tablas de 4x4 pies unidas en ángulo.","Máximo 3 personas arriba."], alto:"Aunque es bajo: casco y lentes para todos, y nada de juegos arriba."},
 {h:"Si todavía no hay techo de práctica", p:["Puede empezar con hojas de plywood de 4x8 recargadas y bien aseguradas sobre un marco bajo. Alcanza para clavos, underlayment, drip edge, shingles y flashing. El tear-off se practica en una tabla con shingles viejos."]},
 {h:"Cada clase prepara la siguiente", p:["El viernes el techo de práctica queda cubierto. La próxima clase lo quita el martes. La primera vez, cúbralo usted antes del martes con shingles que hayan sobrado."]},
 {h:"Si alguien va atrasado", ul:["Lo de seguridad no se salta: lecciones 2 y 3, escalera y arnés.","Si falla un examen tres veces, le llega un correo. Repase con él las preguntas que falló.","Use el repaso de la mañana siguiente para firmar lo que faltó."]}
];
