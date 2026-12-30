/* Contenido del entrenamiento. Un objeto por día. Para cambiar una regla, cambie el texto aquí.
   Bloques de lección: h=título, p=párrafos, ul=lista, ol=pasos, nums=[número, texto], img=[archivo, pie], imgs=[...],
   si/no=comparación, ej=ejemplo del trabajo, alto=regla de seguridad.
   q: pregunta, a: opciones, c: índice correcto, w: por qué. */
const DIAS = [
{ n:1, t:"Bienvenido al crew", s:"Su trabajo, su día y lo que esperamos", min:30, img:"casa2.jpg",
  meta:"Saber qué hace un ayudante, cómo es un día normal y qué nos hace confiar en usted.",
  leccion:[
   {h:"Usted hace posible el trabajo", p:["En Highest Roofing & Exteriors cambiamos techos en el Valle de Shenandoah. Nuestro lema es “Cambiamos techos, cambiamos vidas”.","El ayudante prepara el sitio, protege la casa, quita el techo viejo, sube el material, ayuda al instalador y deja todo limpio. Si usted hace bien su parte, el crew entero trabaja más seguro y más rápido."]},
   {h:"Un día normal", ol:["Llega a la oficina o al sitio a tiempo, listo para trabajar.","Ayuda a cargar la camioneta y el trailer.","En la casa: lonas primero, después escaleras y equipo de seguridad.","Quita el techo viejo y saca la basura.","Acerca material y ayuda al instalador.","Al final: techo cubierto, imán por el patio, herramienta limpia y guardada."]},
   {h:"Lo que buscamos en usted", ul:["Llega a tiempo y listo cuando el crew sale.","Sigue las reglas de seguridad sin que se lo recuerden.","Cuida la casa, los carros y el jardín del cliente.","Escucha y sigue instrucciones en un crew pequeño.","Tiene disposición de subir material y trabajar en techo inclinado."], p:["Lo demás se lo enseñamos: tear-off, escaleras, arnés, nombres de materiales y limpieza."]},
   {h:"Hasta dónde puede crecer", nums:[["1","Ayudante: prepara, carga, limpia y aprende"],["2","Instalador: pone underlayment, shingles y flashing"],["3","Técnico de servicio: encuentra y repara goteras"],["4","Líder o foreman: dirige el crew"]]},
   {h:"Ropa, zapatos y vehículos", img:["letrero.jpg","Letrero de patio de Highest Roofing. Siempre va uno en la camioneta para ponerlo en el sitio."], ul:["Use la ropa de la compañía en todos los trabajos: camisa, gorra o suéter.","Zapatos con suela de buen agarre. Nada de suela lisa.","La camioneta siempre lleva los magnetos de Highest Roofing.","Cinturón de seguridad para todos en la camioneta."]},
   {h:"Si va a faltar", p:["Avise a la oficina por lo menos una semana antes de su cita y traiga una prueba. Si es una emergencia, no hay problema: llame lo antes posible al (540) 560-9727."], alto:"Faltar sin avisar no se permite. Todo el crew cuenta con usted."}
  ],
  juego:{tipo:"ordenar-si", t:"¿Sí o no?", i:"Toque Sí si es lo correcto en nuestro crew. Toque No si no lo es.", items:[
    ["Llegar con tiempo y listo para salir",1,"La camioneta sale a la hora. Llegar a tiempo es parte del trabajo."],
    ["Usar su propia camisa con otro logo porque la otra está sucia",0,"Use siempre la ropa de Highest Roofing."],
    ["Preguntar cuando no entiende una instrucción",1,"Preguntar evita accidentes y errores caros."],
    ["Quitar los magnetos de la camioneta para que no se rayen",0,"Los magnetos van siempre."],
    ["Avisar con una semana que tiene una cita médica",1,"Así la oficina puede organizar el crew."],
    ["Subir al techo el primer día sin instrucciones",0,"Primero escaleras y protección contra caídas, con firma del supervisor."]]},
  caso:{t:"Son las 6:40 y su carro no prende", x:"El crew sale a las 7:00. ¿Qué hace primero?", o:[["Llamo a la oficina o al líder ahora mismo",1,"Bien. Con 20 minutos el crew puede pasar por usted o reorganizarse."],["Espero a ver si prende y llego cuando pueda",0,"El crew se queda esperando sin saber. Llame primero, arregle después."],["Mando un texto al mediodía para explicar",0,"Ya es tarde. Eso cuenta como faltar sin avisar."]]},
  abierta:"En el crew, el líder a veces cambia la manera de hacer algo a media tarea. Cuéntenos de una vez que un jefe, maestro o entrenador le pidió hacer algo distinto a como usted lo hacía. ¿Qué hizo?",
  campo:["Conoció a su líder y guardó el teléfono de la oficina","Recorrió la camioneta: extinguidor, botiquín, arnés, casco, lentes, guantes, chaleco","Ayudó a cargar la camioneta y el trailer","Explicó con sus palabras qué hace un ayudante"],
  quiz:[
   {q:"¿Cuál es la primera tarea al llegar a la casa del cliente?",a:["Poner las lonas para proteger la propiedad","Empezar a quitar shingles","Subir todo el material","Pasar el imán"],c:0,w:"Primero se protege la propiedad. Después van las escaleras y el tear-off."},
   {q:"Tiene una cita en 10 días. ¿Qué hace?",a:["Aviso a la oficina con una semana o más y llevo una prueba","Aviso el mismo día en la mañana","Le digo a un compañero para que él avise","No aviso porque es personal"],c:0,w:"La regla es avisar a la oficina mínimo una semana antes y traer una prueba."},
   {q:"¿Qué zapatos usa para trabajar en el techo?",a:["Zapatos con suela de buen agarre","Botas con suela lisa y gastada","Sandalias si hace calor","Cualquiera, no importa"],c:0,w:"El agarre evita resbalones y también cuida el shingle."},
   {q:"No entendió lo que pidió el líder. ¿Qué hace?",a:["Pregunto antes de empezar","Hago lo que me imagino","Espero a que otro lo haga","Digo que sí y sigo"],c:0,w:"Una pregunta toma segundos. Un error puede causar un accidente o una gotera."},
   {q:"¿Qué debe llevar siempre la camioneta?",a:["Los magnetos de Highest Roofing y un letrero de patio","Solo gasolina","Música alta para que nos conozcan","Nada en especial"],c:0,w:"Los magnetos van siempre, y el letrero se pone en cada sitio."},
   {q:"¿Cuál es el camino para crecer en el crew?",a:["Ayudante, instalador, técnico de servicio, líder","Solo por años de trabajo","Pidiendo el puesto el primer día","No hay manera de crecer"],c:0,w:"Se crece mostrando seguridad, calidad y responsabilidad en cada etapa."}]
},
{ n:2, t:"Escaleras y cables", s:"Subir y bajar sin accidentes", min:40, img:"errores.jpg", todo:true,
  meta:"Colocar una escalera bien, revisar cables eléctricos y subir con tres puntos de contacto.",
  leccion:[
   {h:"Cuatro números que no se olvidan", nums:[["4 : 1","Por cada 4 pies de largo, 1 pie separada de la pared"],["3 pies","La escalera pasa 3 pies arriba de la orilla del techo"],["3 puntos","Dos manos y un pie, o dos pies y una mano, siempre tocando"],["10 pies","Distancia mínima de los cables eléctricos"]], p:["Ejemplo: si la escalera trabaja a 20 pies de largo, la base va a 5 pies de la pared."]},
   {h:"Primero mire hacia arriba", p:["Antes de levantar una escalera, mire si hay cables. El más peligroso es el que llega del poste a la casa, porque pasa justo cerca del eave.","Una escalera de metal conduce la electricidad. Si hay riesgo de tocar electricidad, se usa una de fiberglass."], alto:"Si la escalera puede tocar un cable, no la levante. Llame al líder."},
   {h:"Revísela antes de usarla", ul:["Peldaños completos, sin grasa ni lodo.","Rieles sin rajaduras ni dobleces.","Seguros y patas de goma en buen estado."], p:["Si algo está roto, póngale una etiqueta que diga “NO USAR”, sáquela del trabajo y avise."]},
   {h:"Cómo colocarla", ol:["Busque piso firme y plano. Nunca sobre cajas, bloques sueltos o tierra blanda.","Levántela con ayuda si es larga.","Ponga la base a la distancia 4 a 1.","Súbala hasta que pase 3 pies del techo.","Amárrela arriba y asegure la base.","Ponga una barrera si hay puerta, entrada o paso de gente."]},
   {h:"Cómo subir y bajar", si:["De frente a la escalera","Una persona a la vez","Herramienta en el cinturón o subida con cuerda","El cuerpo entre los dos rieles"], no:["Subir con un bundle que le quita el equilibrio","Mover la escalera con alguien arriba","Pararse en el último escalón de una escalera de tijera","Subir con zapatos mojados o llenos de lodo"]},
   {h:"Cuándo no se sube", ul:["Lluvia, hielo, escarcha o rocío en el techo.","Viento fuerte.","No hay un lugar firme para la escalera.","Usted se siente mareado o enfermo."]}
  ],
  juego:{tipo:"angulo", t:"Ponga la escalera en su lugar", i:"Mueva la base hasta la distancia correcta. Son tres casas."},
  juego2:{tipo:"fotoerror", t:"Encuentre los peligros", i:"Esta foto la usamos en nuestra reunión de seguridad. Toque los 4 peligros.", img:"errores.jpg", alt:"Dos hombres trabajan en el techo de una casita de madera con escaleras, junto a un poste de luz", pts:[
     [28,25,15,"Sin arnés en el techo","Está arriba, cerca de la orilla, y no se ve arnés ni cuerda."],
     [68,79,14,"Un hombre deteniendo la escalera","La base está sobre pasto y depende de que él la detenga. La escalera se amarra y se asegura."],
     [46,60,10,"Escalera demasiado acostada","La base está muy lejos de la pared. Debe ir 4 a 1 para que no se resbale."],
     [69,14,12,"Poste y cable eléctrico","Hay un poste de luz junto a la casa. Se revisan los cables antes de levantar una escalera."]]},
  caso:{t:"El cable pasa cerca del eave", x:"El líder le pide poner la escalera de aluminio en la esquina. Usted ve que el cable de la casa pasa a unos 4 pies de ahí. ¿Qué hace?", o:[["Me detengo y le digo al líder que hay un cable cerca",1,"Correcto. Se busca otro lado de la casa. Usted tiene derecho a parar un trabajo peligroso."],["La pongo rápido y con cuidado",0,"Una escalera de metal que toca un cable puede matar en un segundo."],["Muevo el cable con un palo de madera",0,"Nunca toque ni mueva un cable. Llame al líder."]]},
  abierta:"Este trabajo tiene escaleras, orillas y basura que cae. Cuéntenos de una vez que vio a alguien haciendo algo peligroso, en el trabajo, la escuela o un equipo. ¿Qué hizo usted?",
  campo:["Revisó una escalera y nombró 3 cosas que hay que mirar","Miró arriba y señaló los cables de la casa","Puso la escalera a 4 a 1 y 3 pies arriba del techo","Subió y bajó de frente con 3 puntos de contacto","Subió herramienta con cuerda, no en la mano"],
  quiz:[
   {q:"La escalera trabaja a 16 pies de largo. ¿A qué distancia de la pared va la base?",a:["4 pies","1 pie","8 pies","16 pies"],c:0,w:"16 dividido entre 4 son 4 pies."},
   {q:"¿Cuánto debe pasar la escalera arriba de la orilla del techo?",a:["3 pies","Nada, justo a la orilla","6 pulgadas","1 pie"],c:0,w:"Los 3 pies le dan de dónde agarrarse al pasar de la escalera al techo."},
   {q:"¿Qué hace antes de levantar cualquier escalera?",a:["Mirar arriba y buscar cables eléctricos","Subir las herramientas","Quitarse los guantes","Llamar al cliente"],c:0,w:"El cable que llega a la casa pasa cerca del eave. Se mira siempre primero."},
   {q:"Encuentra un peldaño rajado. ¿Qué hace?",a:["Le pongo “NO USAR”, la saco del trabajo y aviso","La uso solo hoy","Le pongo tape","La dejo para que otro decida"],c:0,w:"Una escalera dañada sale del trabajo hasta que esté reparada."},
   {q:"¿Qué son tres puntos de contacto?",a:["Dos manos y un pie, o dos pies y una mano, en la escalera","Tres personas deteniendo la escalera","Tres cuerdas amarradas","Tres peldaños por paso"],c:0,w:"Siempre tres partes del cuerpo tocando mientras sube o baja."},
   {q:"Hay rocío en el techo en la mañana. ¿Qué hace?",a:["Espero la decisión del líder y no subo hasta que esté seco","Subo despacio","Subo descalzo para sentir mejor","Subo primero para probar"],c:0,w:"Un techo mojado resbala, sobre todo el de metal."}]
},
{ n:3, t:"Protección contra caídas", s:"El arnés, el ancla y las emergencias", min:45, img:"arnes.jpg", pos:"8% 50%", todo:true,
  meta:"Revisar, ponerse y conectar un arnés, y saber qué hacer si alguien se cae o se enferma.",
  leccion:[
   {h:"La regla de los 6 pies", nums:[["6 pies","De altura o más: protección contra caídas"],["5,000 lb","Lo que debe aguantar el ancla por cada trabajador"],["6 min","Meta para rescatar a alguien colgado del arnés"]], alto:"Sin arnés, no se trabaja. Es regla de OSHA y de Highest Roofing, y no se negocia."},
   {h:"Las tres partes: A, B y C", img:["arnes-abc.jpg","A = ancla. B = arnés de cuerpo completo. C = conector (cuerda o línea)."], ul:["A, ancla: va a un rafter o truss, nunca solo a la madera del techo, a un gutter o a un tubo.","B, arnés: de cuerpo completo. El cinturón solo está prohibido porque lastima.","C, conector: la cuerda o línea con gancho de seguro doble."]},
   {h:"Así se ve en un trabajo real", img:["arnes.jpg","Casco, lentes, guantes y arnés conectado por la espalda a una línea."], p:["El gancho va al anillo de la espalda, entre los hombros. La línea queda corta y sin nudos para que no llegue a la orilla."]},
   {h:"Póngaselo bien", ol:["Revise costuras, correas, hebillas y ganchos. Si está roto, no lo use.","Tómelo del anillo de la espalda y sacúdalo.","Póngaselo como un chaleco.","Cierre las correas de las piernas.","Cierre la correa del pecho.","Ajústelo: deben caber cuatro dedos estirados, no el puño.","Conecte la línea y jale para probar."]},
   {h:"Techo de metal y techo viejo", img:["metal.jpg","En metal mojado se resbala aun con buenos zapatos."], ul:["No camine en metal mojado.","Trate un skylight como un hoyo: no lo pise ni se siente en él.","Los hoyos se tapan, se aseguran y se marcan “HOYO” o “HOLE”.","Si la madera se siente blanda, salga y avise."]},
   {h:"Calor y frío", ul:["Agua, descanso y sombra. Si es nuevo, su cuerpo necesita días para acostumbrarse.","Aviso de calor: dolor de cabeza, mareo, calambres, náusea.","Emergencia: confusión, desmayo o piel muy caliente. Llame al 911, bájela a la sombra si es seguro y enfríela con agua o hielo. No la deje sola.","Aviso de frío: temblor que no para, habla rara, torpeza. Lleve a la persona a un lugar caliente y pida ayuda."]},
   {h:"Si hay una emergencia", ol:["Pare el trabajo.","Si es de vida o muerte, llame al 911 y después al líder.","Baje por la escalera segura más cercana con 3 puntos de contacto.","Vaya al punto de reunión para que lo cuenten.","No regrese hasta que la oficina o los bomberos lo autoricen."], p:["Cualquier golpe o herida se reporta de inmediato, aunque parezca pequeño."]}
  ],
  juego:{tipo:"orden", t:"Póngase el arnés en orden", i:"Toque los pasos en el orden correcto.", pasos:["Revisar costuras, hebillas y ganchos","Tomarlo del anillo de la espalda y sacudirlo","Ponérselo como un chaleco","Cerrar las correas de las piernas","Cerrar la correa del pecho","Ajustar todo","Conectar la línea y probarla"]},
  caso:{t:"“Son cinco minutos nada más”", x:"Un compañero sube a recoger una herramienta sin arnés. Le dice que usted haga lo mismo para terminar rápido. ¿Qué hace?", o:[["No subo sin arnés y le aviso al líder",1,"Correcto. Uno también se cae en una tarea de cinco minutos. Avisar cuida a su compañero."],["Subo rápido y con cuidado",0,"La caída no toma cinco minutos. Toma un segundo."],["Subo yo sin arnés para que él no vuelva a subir",0,"Ahora hay dos personas en peligro."]]},
  abierta:"Es una tarde de mucho calor. Un compañero en el techo empieza a actuar confundido y lo que dice no tiene sentido. ¿Qué hace usted, paso por paso?",
  campo:["Revisó un arnés y encontró las etiquetas y costuras","Se puso el arnés sin ayuda y quedó ajustado","Mostró dónde va el ancla y por qué","Conectó la línea y la probó","Dijo cuál es el punto de reunión del sitio y a quién llamar"],
  quiz:[
   {q:"¿Desde qué altura se necesita protección contra caídas?",a:["6 pies","10 pies","15 pies","Solo en casas de dos pisos"],c:0,w:"Desde 6 pies. Casi cualquier techo ya pasa esa altura."},
   {q:"¿Dónde se fija el ancla?",a:["En un rafter o truss","Solo en el plywood","En el gutter","En un tubo de ventilación"],c:0,w:"El ancla debe aguantar 5,000 libras. La madera del techo sola no aguanta."},
   {q:"Su arnés tiene una costura rota. ¿Qué hace?",a:["No lo uso y se lo entrego al líder","Lo uso solo hoy","Le hago un nudo","Lo cambio con un compañero"],c:0,w:"Equipo dañado sale del trabajo."},
   {q:"¿Dónde se conecta la línea en el arnés?",a:["En el anillo de la espalda, entre los hombros","En el pecho de la camisa","En el cinturón de herramientas","En la correa de una pierna"],c:0,w:"El anillo de la espalda lo mantiene derecho si se cae."},
   {q:"Un compañero está confundido, con la piel muy caliente. ¿Qué hace primero?",a:["Llamo al 911 y empiezo a enfriarlo","Lo dejo descansar solo","Le doy un café","Espero a la hora de comida"],c:0,w:"Puede ser golpe de calor. Es una emergencia de vida o muerte."},
   {q:"¿Cómo se trata un skylight?",a:["Como un hoyo: no se pisa ni se sienta uno","Como parte firme del techo","Se puede pisar en los bordes","Se usa para apoyar material"],c:0,w:"Un skylight se puede romper con el peso de una persona."}]
},
{ n:4, t:"Herramientas y pistola de clavos", s:"Usarlas bien y guardarlas mejor", min:35, img:"pistola.jpg",
  meta:"Conocer las herramientas del ayudante y manejar la pistola de clavos sin accidentes.",
  leccion:[
   {h:"Lo que va a usar", ul:["Pala de techo (roofing shovel): levanta shingles y clavos.","Barra (pry bar): saca clavos y piezas de metal.","Navaja (utility knife): corta shingles y underlayment. Corte lejos de su cuerpo.","Elevador de material (ladder hoist): sube bundles. Nadie se para abajo.","Lonas, soplador e imán con ruedas.","Pistola de clavos, manguera y compresor."]},
   {h:"Protección personal", nums:[["Ojos","Lentes de seguridad siempre que se corta o clava"],["Oídos","Protección cerca del compresor y la sierra"],["Manos","Guantes para tear-off y metal"],["Cabeza","Casco cuando hay gente trabajando arriba"]]},
   {h:"La pistola de clavos", img:["pistola.jpg","Guante, mano lejos de la punta y pistola plana sobre el shingle."], si:["Dedo fuera del gatillo hasta que la punta toque el shingle","Gatillo secuencial: primero apoya, luego dispara","Desconectar el aire para destrabar, cargar o dejarla","La otra mano lejos de la punta"], no:["Apuntar a una persona, aunque esté sin aire","Amarrar o quitar el seguro de la punta","Bajarla del techo jalando la manguera","Caminar con el dedo en el gatillo"], p:["Los estudios de seguridad encuentran el doble de riesgo de herida con el gatillo de contacto que con el secuencial."]},
   {h:"Compresor, generador y gasolina", ul:["La gasolina se guarda lejos del compresor y del generador.","Apague y deje enfriar antes de poner gasolina.","No use el generador dentro de un garaje: el humo mata.","Cables y mangueras fuera del paso y de la orilla."]},
   {h:"Al terminar el día", ol:["Limpie la herramienta.","Busque daños: hoja gastada, cable roto, cuerda deshilachada.","Avise si algo está mal. No lo guarde roto.","Póngala en su lugar, lista para mañana.","Cierre con llave la camioneta y el trailer."], ej:"El manual de la compañía lo dice claro: si usted usa una herramienta, esa herramienta es su responsabilidad."}
  ],
  juego:{tipo:"ordenar-si", t:"¿Seguro o peligroso?", i:"Toque Sí si es seguro. Toque No si es peligroso.", items:[
    ["Desconectar el aire para sacar un clavo trabado",1,"Siempre. La pistola puede disparar mientras la destraba."],
    ["Caminar por el techo con el dedo en el gatillo",0,"Si se tropieza, dispara."],
    ["Bajar la pistola jalándola de la manguera",0,"Puede dispararse o caerle a alguien."],
    ["Usar lentes aunque el trabajo sea corto",1,"Un clavo que rebota no avisa."],
    ["Poner gasolina con el generador prendido",0,"La gasolina prende con el motor caliente."],
    ["Avisar que la extensión tiene el cable pelado",1,"Así se cambia antes de que alguien reciba una descarga."],
    ["Pararse debajo del elevador para guiar la carga",0,"Nadie va debajo de una carga."]]},
  caso:{t:"La pistola se trabó", x:"Un clavo quedó atorado y el instalador tiene prisa. Le pasa la pistola conectada para que la arregle. ¿Qué hace primero?", o:[["Desconecto la manguera de aire",1,"Correcto. Sin aire no hay disparo. Después se destraba."],["Golpeo la punta contra la madera",0,"Con aire conectado puede disparar."],["Meto el dedo para jalar el clavo",0,"Es una de las heridas más comunes."]]},
  abierta:"El camión dejó los bundles en la entrada y no hay grúa para subirlos. El crew los necesita en el techo. ¿Cómo los sube y dónde los pone?",
  campo:["Nombró 6 herramientas y para qué sirven","Conectó y desconectó la manguera de aire correctamente","Mostró la pistola con el dedo fuera del gatillo","Clavó 10 clavos en una tabla con lentes puestos","Limpió y guardó toda la herramienta del día"],
  quiz:[
   {q:"¿Qué hace antes de destrabar una pistola de clavos?",a:["Desconecto el aire","Aprieto el gatillo","Bajo la presión un poco","Le pongo aceite"],c:0,w:"Sin aire, no hay disparo accidental."},
   {q:"¿Cuándo pone el dedo en el gatillo?",a:["Cuando la punta ya está sobre el shingle","Desde que agarro la pistola","Mientras camino","Cuando cargo los clavos"],c:0,w:"Primero se apoya, después se dispara."},
   {q:"¿Cuál gatillo es más seguro?",a:["El secuencial","El de contacto","Los dos son iguales","Sin seguro en la punta"],c:0,w:"El de contacto tiene cerca del doble de riesgo de herida."},
   {q:"Se acabó la gasolina del generador. ¿Qué hace?",a:["Lo apago, lo dejo enfriar y luego le pongo","Le pongo con el motor prendido para no perder tiempo","Le pongo apenas se apaga","Lo muevo al garaje"],c:0,w:"El motor caliente puede prender la gasolina."},
   {q:"Al guardar ve un cable pelado. ¿Qué hace?",a:["Aviso al líder y no lo guardo como si estuviera bien","Lo guardo y mañana veo","Lo tapo con lodo","No es mi herramienta"],c:0,w:"El que la usa revisa y avisa."},
   {q:"¿Cómo baja herramienta del techo?",a:["Con cuerda y cubeta, o en el cinturón","La tiro al pasto","Jalando la manguera","Se la lanzo a un compañero"],c:0,w:"Nada se tira ni se lanza."}]
},
{ n:5, t:"Las partes del techo", s:"Hable el idioma del crew", min:35, img:"partes.jpg",
  meta:"Reconocer cada parte del techo por su nombre, en español y en inglés.",
  leccion:[
   {h:"Por qué usamos los nombres en inglés", p:["En el material, en la orden de trabajo y en la tienda los nombres vienen en inglés. Si le piden “step flashing” y usted trae “drip edge”, el trabajo se para."]},
   {h:"El techo completo", img:["partes.jpg","Toque la foto para verla más grande. Es la misma que usamos en la guía del cliente."], tabla:[["Ridge","La línea más alta, donde se juntan dos lados"],["Hip","Esquina que sale hacia afuera"],["Valley","Donde se juntan dos lados hacia adentro. Aquí corre más agua"],["Eave","Orilla de abajo, donde va el gutter"],["Rake","Orilla inclinada de los lados"],["Gable","Pared en forma de triángulo"],["Soffit","Parte de abajo del alero. Por aquí entra el aire"]]},
   {h:"Las capas, de abajo hacia arriba", img:["capas.jpg","Cada capa cubre a la de abajo para que el agua baje por encima."], tabla:[["Deck","La madera: plywood u OSB"],["Drip edge","Metal en la orilla que tira el agua al gutter"],["Ice & water","Membrana que pega. Va en eaves y valleys"],["Underlayment","Capa sintética sobre todo el techo"],["Starter","Primera tira en las orillas"],["Shingles","Lo que se ve y recibe el agua"],["Ridge vent","Salida del aire caliente"],["Ridge cap","Shingles que tapan el ridge"]]},
   {h:"Otras piezas que le van a pedir", tabla:[["Pipe boot","Sello alrededor de un tubo"],["Step flashing","Metal en forma de L contra una pared"],["Bundle","Paquete de shingles"],["Square","100 pies cuadrados de techo"],["Pitch","La inclinación. 6/12 sube 6 por cada 12"],["Tear-off","Quitar el techo viejo"]], ej:"“Tráeme un bundle y dos pipe boots de 3 pulgadas al lado del valley.” Hoy va a entender toda esa frase."}
  ],
  juego:{tipo:"puntos", t:"¿Dónde está?", i:"Lea el nombre y toque la letra correcta en la foto.", img:"partes-juego.jpg", alt:"Casa con partes del techo descubiertas", pts:[["A",67.5,6.8,"Ridge","La línea más alta del techo."],["B",40.8,23.6,"Hip","La esquina que sale hacia afuera."],["C",62.4,29.3,"Shingles","La capa que recibe el agua."],["D",57,51,"Underlayment","La capa sintética gris."],["E",37.3,57,"Deck","La madera del techo."],["F",43.8,46,"Valley","La canal donde se juntan dos lados."],["G",87,50,"Gable","La pared en triángulo."],["H",12.1,65,"Eave","La orilla de abajo."]]},
  caso:{t:"“Trae ice & water para el valley”", x:"El instalador pide ice & water. En el trailer hay dos rollos: uno liviano que no pega y otro pesado con plástico atrás. ¿Cuál lleva?", o:[["El pesado con plástico atrás, porque ese pega",1,"Correcto. El ice & water se pega a la madera. El liviano es underlayment."],["El liviano, porque es más fácil de subir",0,"Ese es underlayment. No sella el valley."],["Los dos, para que él escoja",0,"Pierde tiempo y fuerza. Si duda, lea la etiqueta o pregunte."]]},
  campo:["Señaló en una casa real: ridge, valley, eave, rake y gable","Trajo del trailer 5 materiales que le pidieron por su nombre en inglés","Leyó la etiqueta de un bundle y dijo marca y color","Explicó el orden de las capas"],
  quiz:[
   {q:"¿Qué es el valley?",a:["Donde se juntan dos lados del techo hacia adentro","La línea más alta","La pared en triángulo","La orilla de abajo"],c:0,w:"Por el valley corre más agua que por cualquier otra parte."},
   {q:"¿Qué es el deck?",a:["La madera sobre la que va todo el techo","El shingle","El gutter","El metal de la orilla"],c:0,w:"Es el plywood u OSB. En el tear-off llegamos hasta ahí."},
   {q:"¿Cuánto es un square?",a:["100 pies cuadrados de techo","Un paquete de shingles","10 pies cuadrados","Una hoja de plywood"],c:0,w:"El techo se mide y se compra por squares."},
   {q:"¿Para qué sirve el drip edge?",a:["Para tirar el agua al gutter y proteger la orilla","Para dejar salir el aire","Para sujetar la escalera","Para adornar"],c:0,w:"Sin drip edge el agua regresa y pudre la madera."},
   {q:"¿Qué va alrededor de un tubo en el techo?",a:["Pipe boot","Ridge cap","Starter","Soffit"],c:0,w:"El pipe boot sella alrededor del tubo."},
   {q:"¿Por dónde sale el aire caliente del ático?",a:["Ridge vent","Eave","Deck","Drip edge"],c:0,w:"El aire entra por el soffit y sale por el ridge vent."}]
},
{ n:6, t:"Preparar y quitar el techo viejo", s:"Lonas, material y tear-off", min:45, img:"lonas.jpg",
  meta:"Proteger la casa, mover material sin lastimarse y hacer un tear-off ordenado.",
  leccion:[
   {h:"Proteja antes de tocar el techo", img:["lonas.jpg","Equipo para proteger el patio: postes, mallas y tubos."], ol:["Pida permiso para mover carros, parrillas y muebles. Recuérdele al cliente cubrir lo que tiene en el ático.","Cubra plantas, deck, patio y aire acondicionado con lonas.","Instale el sistema de protección (Catch-All) si se lo asignan.","Ponga el trailer de basura cerca, sin tapar la salida, con plywood debajo para no marcar la entrada.","Marque la zona donde cae basura. Nadie pasa: ni gente, ni mascotas, ni carros."]},
   {h:"Cargar sin lastimarse", p:["Un bundle puede pesar entre 50 y 80 libras. Las piernas levantan, no la espalda."], si:["Doble las rodillas y mantenga la carga pegada al cuerpo","Pida ayuda o use el elevador si es mucho","Gire con los pies"], no:["Doblar la espalda y jalar","Girar la cintura con la carga","Cargar dos bundles para impresionar"]},
   {h:"Material en el techo", ul:["Reparta los bundles a lo largo del ridge. No los amontone en un solo punto: el deck se puede romper.","Asegúrelos para que no resbalen.","Al moverse en la pendiente, cargue el material del lado de abajo de su cuerpo.","Si la madera está blanda, no ponga peso ahí."]},
   {h:"El tear-off paso a paso", ol:["Arnés puesto y zona de abajo cerrada.","Empiece arriba, en el ridge, y trabaje hacia abajo.","Meta la pala debajo del shingle y levante con clavos y todo.","Quite también el underlayment viejo.","Saque o hunda todo clavo que quede.","Baje la basura al trailer durante el día, no al final.","Barra el deck: sin basura, sin nieve, sin agua."], alto:"No quite más techo del que puede cubrir hoy. La basura se baja a tiempo para que no nos agarre la noche."},
   {h:"Encontró madera podrida", p:["Madera oscura, blanda o que se hunde es daño. No la tape."], ol:["Pare en esa parte.","Tome una foto clara.","Avise al líder. La oficina llama al cliente.","Se cambia solo cuando el cliente aprueba el change order."], ej:"Así trabajamos con los clientes: si hay daño escondido, primero se le enseñan las fotos y se habla del costo. Nadie cambia madera sin permiso."}
  ],
  juego:{tipo:"orden", t:"Ordene el tear-off", i:"Toque los pasos en el orden correcto.", pasos:["Cubrir plantas, deck y aire acondicionado","Cerrar la zona donde cae la basura","Ponerse y conectar el arnés","Quitar shingles empezando en el ridge","Quitar underlayment y clavos","Revisar si hay madera podrida","Barrer el deck"]},
  caso:{t:"Son las 3:00 y viene lluvia", x:"Falta quitar un lado entero del techo. El otro lado está con la madera descubierta. ¿Qué hace el crew?", o:[["Para el tear-off y cubre lo que está abierto",1,"Correcto. Nunca se abre más techo si no se puede cubrir. Primero se protege la casa."],["Quita rápido el otro lado para adelantar",0,"Ahora la casa entera está abierta con lluvia en camino."],["Se va y espera que no llueva",0,"Un techo abierto con lluvia puede dañar toda la casa. No se permite."]]},
  abierta:"Explique cómo prepara una casa antes de empezar el tear-off, desde proteger el patio hasta poner el trailer de basura.",
  campo:["Puso lonas sobre plantas, deck y aire acondicionado","Cargó y repartió bundles a lo largo del ridge","Hizo tear-off de una sección empezando arriba","Sacó o hundió todos los clavos","Encontró o describió madera dañada y tomó foto"],
  quiz:[
   {q:"¿Por dónde empieza el tear-off?",a:["Por el ridge, hacia abajo","Por el eave, hacia arriba","Por el centro","Por donde sea"],c:0,w:"Así la basura baja y usted trabaja sobre madera limpia."},
   {q:"¿Dónde pone los bundles en el techo?",a:["Repartidos a lo largo del ridge","Todos juntos en una esquina","En la orilla del eave","Sobre el skylight"],c:0,w:"Repartir el peso evita que el deck se rompa."},
   {q:"Encuentra madera podrida. ¿Qué hace?",a:["Paro, tomo foto y aviso","La cambio de una vez","La tapo con underlayment","Le digo el precio al cliente"],c:0,w:"El cliente tiene que aprobar el trabajo extra primero."},
   {q:"¿Cuánto techo se quita en un día?",a:["Solo lo que se puede cubrir ese mismo día","Todo, siempre","La mitad de la casa","Lo que pida el cliente"],c:0,w:"Nunca se deja un techo abierto."},
   {q:"¿Qué se hace con los clavos que quedan en el deck?",a:["Se sacan o se hunden","Se dejan","Se cubren con lona","Se doblan hacia arriba"],c:0,w:"Un clavo salido rompe el underlayment y el shingle nuevo."},
   {q:"¿Cómo levanta un bundle?",a:["Con las piernas y la carga pegada al cuerpo","Con la espalda doblada","Girando la cintura","De un jalón"],c:0,w:"Cuide su espalda. La necesita toda la vida."}]
},
{ n:7, t:"Dejar el techo seco", s:"Drip edge, ice & water, underlayment y starter", min:45, img:"dripedge.jpg",
  meta:"Ayudar a poner las capas que protegen la casa y conocer las reglas de Highest Roofing.",
  leccion:[
   {h:"Una sola idea: el agua baja por encima", p:["Cada capa de arriba tapa a la de abajo. Si una pieza queda al revés, el agua se mete por debajo y llega a la madera."]},
   {h:"Drip edge", img:["dripedge.jpg","Esquina con drip edge, fascia y soffit. Las esquinas van bien cerradas."], tabla:[["En el eave","Debajo del underlayment"],["En el rake","Encima del underlayment"]], alto:"Regla de Highest Roofing: esquinas del drip edge bien cerradas."},
   {h:"Ice & water", ul:["Va en eaves, valleys y alrededor de tubos, chimeneas y skylights.","La madera debe estar seca y limpia o no pega.","Alinee primero, quite el plástico después.","Trabajen dos: uno sostiene, otro despega y aplana."]},
   {h:"Underlayment", ul:["Se empieza abajo y se sube fila por fila.","La fila de arriba monta sobre la de abajo. Siga las líneas del rollo.","Que quede plano, sin arrugas.","No lo pise si está mojado o suelto."]},
   {h:"Starter: aquí se equivocan muchos", ul:["Va en eaves y rakes, bien derecho.","Si usamos starter de shingle, la junta del starter no puede caer donde cae la junta del shingle.","Como ese starter no pega, póngale clavo a 2 o 3 pulgadas de la orilla.","Si es Quick Starter, el clavo va arriba."], ej:"Si las dos juntas caen en el mismo lugar, el agua pasa derecho hasta la madera. Por eso lo repetimos en cada reunión."},
   {h:"Si no se termina hoy", p:["El techo se queda cubierto con underlayment o lona bien amarrada. Un techo abierto no se deja nunca, ni una noche."]}
  ],
  juego:{tipo:"orden", t:"Construya el techo", i:"Toque las capas en el orden en que se ponen.", pasos:["Deck limpio y seco","Drip edge en el eave","Ice & water en eave y valley","Underlayment, de abajo hacia arriba","Drip edge en el rake","Starter en las orillas","Shingles","Ridge vent y ridge cap"]},
  caso:{t:"El drip edge quedó encima", x:"Usted ve que en el eave pusieron el drip edge encima del underlayment. Ya van a empezar los shingles. ¿Qué hace?", o:[["Aviso ahora, antes de que lo tapen",1,"Correcto. Arreglarlo ahora toma minutos. Con shingles encima toma horas."],["No digo nada, soy nuevo",0,"Su aviso vale igual que el de todos."],["Le pongo caulk y ya",0,"El caulk no corrige una capa al revés."]]},
  campo:["Ayudó a poner drip edge con esquinas cerradas","Limpió la madera y ayudó a poner ice & water en un valley","Extendió underlayment derecho y con overlap","Puso starter sin que coincidan las juntas","Dejó una sección cubierta al final del día"],
  quiz:[
   {q:"En el eave, ¿dónde va el drip edge?",a:["Debajo del underlayment","Encima del underlayment","Encima de los shingles","No lleva"],c:0,w:"En el eave va debajo, para que el agua caiga al gutter."},
   {q:"En el rake, ¿dónde va el drip edge?",a:["Encima del underlayment","Debajo del underlayment","Debajo del deck","Dentro del gutter"],c:0,w:"En los lados va encima, para que el viento no meta agua."},
   {q:"¿Dónde lleva ice & water?",a:["Eaves, valleys y alrededor de tubos y chimeneas","Solo en el ridge","En las paredes","En ninguna parte si hace calor"],c:0,w:"Son los lugares donde más agua se junta."},
   {q:"¿Desde dónde se empieza el underlayment?",a:["Desde abajo hacia arriba","Desde el ridge hacia abajo","De lado a lado sin orden","Desde el centro"],c:0,w:"Así la fila de arriba tapa a la de abajo."},
   {q:"Con starter de shingle, ¿qué se revisa?",a:["Que su junta no caiga donde cae la junta del shingle","Que sea de otro color","Que no lleve clavos","Que quede torcido"],c:0,w:"Es regla de Highest Roofing. Juntas iguales causan goteras."},
   {q:"Termina el día y falta una parte. ¿Qué hace el crew?",a:["La cubre con underlayment o lona","La deja abierta si no hay nubes","Pone unas tablas","Le avisa al cliente y se va"],c:0,w:"Nunca un techo abierto."}]
},
{ n:8, t:"Shingles y clavos", s:"El clavo bien puesto hace el techo", min:45, img:"pistola.jpg",
  meta:"Poner shingles derechos y reconocer un clavo bueno y cinco clavos malos.",
  leccion:[
   {h:"Tres números", nums:[["4","Clavos mínimo por shingle"],["6","Clavos en techo empinado o con viento, o si el fabricante lo pide"],["0","Clavos a la vista en el shingle terminado"]], p:["Antes de empezar, lea la hoja de instalación que viene en el bundle. Cada marca es distinta."]},
   {h:"En la línea de clavos", img:["pistola.jpg","La pistola va sobre la zona marcada del shingle."], p:["El shingle trae marcada la zona de clavos. Muy arriba no agarra las dos capas y el viento lo arranca. Muy abajo queda a la vista y gotea."]},
   {h:"Clavo parejo", si:["Derecho","Al ras del shingle","Dentro de la zona marcada","Entra hasta la madera firme"], no:["Hundido: rompe el shingle","Levantado: rompe el de arriba","Chueco: corta el shingle","Alto o bajo: no sujeta o gotea"], p:["Si la pistola hunde los clavos, baje la presión del compresor. Si los deja levantados, súbala. Pruebe primero en una tabla."]},
   {h:"Filas derechas", ul:["Marque con chalk line y siga la línea.","Alterne las juntas como indica el fabricante.","Mezcle bundles para que el color quede parejo.","Pare y mire desde lejos cada pocas filas."]},
   {h:"Cómo ayuda usted al instalador", ul:["Tenga el siguiente bundle abierto y cerca.","Recoja plásticos y recortes antes de que resbalen.","Cuide que la manguera no jale a nadie.","Si ve un clavo malo, márquelo y avise."], ej:"Un clavo malo se saca, se sella el hoyo y se pone uno bueno al lado. No se deja para después."}
  ],
  juego:{tipo:"clavos", t:"Inspector de clavos", i:"Mire cada clavo de lado y de frente. ¿Está bien o cuál es el problema?"},
  caso:{t:"Los clavos se están hundiendo", x:"Lleva dos filas ayudando y nota que las cabezas rompen el shingle. ¿Qué hace?", o:[["Aviso para bajar la presión y corregir esas filas",1,"Correcto. Se ajusta el compresor y se arreglan los clavos hundidos."],["Sigo, ya se va a tapar con la otra fila",0,"Tapado sigue roto. El viento arranca ese shingle."],["Pongo menos clavos",0,"Menos clavos sujeta menos. El problema es la presión."]]},
  campo:["Marcó una chalk line derecha","Puso 4 shingles en una tabla con clavos en la zona correcta","Ajustó la presión hasta que el clavo quedó al ras","Mantuvo material listo para el instalador una hora","Encontró un clavo malo y explicó cómo se corrige"],
  quiz:[
   {q:"¿Cuántos clavos lleva un shingle como mínimo?",a:["4","2","3","8"],c:0,w:"Cuatro es el mínimo. Seis en techo empinado o con viento."},
   {q:"¿Cuándo se usan 6 clavos?",a:["Techo empinado, mucho viento o si el fabricante lo pide","Solo en verano","Solo en garajes","Nunca"],c:0,w:"Seis clavos sujetan mejor donde hay más fuerza."},
   {q:"El clavo rompe el shingle. ¿Cuál es la causa más común?",a:["Demasiada presión en el compresor","Poca presión","Clavos nuevos","Shingles limpios"],c:0,w:"Baje la presión y pruebe en una tabla."},
   {q:"¿Dónde va el clavo?",a:["En la zona marcada del shingle","En la parte que se ve","En la orilla de arriba","Donde sea más fácil"],c:0,w:"Ahí agarra las capas y queda tapado."},
   {q:"¿Para qué sirve la chalk line?",a:["Para que las filas queden derechas","Para marcar dónde almorzar","Para sellar el valley","Para medir el viento"],c:0,w:"Una fila torcida se ve desde la calle."},
   {q:"Un clavo quedó levantado. ¿Qué pasa si se deja?",a:["Rompe el shingle de arriba","Se baja solo","No pasa nada","Ayuda a la ventilación"],c:0,w:"Con el calor, el shingle de arriba se marca y se rompe."}]
},
{ n:9, t:"Flashing, goteras y reparaciones", s:"El trabajo del técnico de servicio", min:45, img:"boot1.jpg",
  meta:"Encontrar de dónde viene una gotera y conocer las reparaciones más comunes.",
  leccion:[
   {h:"Casi siempre es un detalle", p:["Las goteras casi nunca salen del centro del techo. Salen de tubos, chimeneas, paredes y valleys, donde el techo se corta. Por eso el flashing se revisa siempre."]},
   {h:"Pipe boots dañados", imgs:[["boot1.jpg","Goma rota alrededor del tubo"],["boot2.jpg","El sello se subió y dejó un hueco"],["boot3.jpg","Collar abierto y seco"],["boot-ok.jpg","Así debe quedar: sellado y plano"]], p:["El sol seca la goma. Se cambia el boot completo, metido debajo de los shingles de arriba."]},
   {h:"Step flashing", ul:["Una pieza por cada fila de shingles.","Se mete junto con el shingle, no después.","Nunca una sola pieza larga."], alto:"El caulk ayuda, pero no reemplaza el metal. Nunca use solo caulk."},
   {h:"Cómo buscar una gotera", ol:["Pregunte al cliente: ¿dónde sale?, ¿desde cuándo?, ¿con viento o con cualquier lluvia?","Mire la mancha adentro y, si puede, el ático.","Busque más arriba de la mancha. El agua camina por la madera antes de caer.","Revise primero tubos, chimenea, paredes y valleys.","Tome fotos antes de tocar nada.","Repare según la orden de trabajo.","Tome fotos después y limpie."]},
   {h:"Reparar un shingle", ol:["Con cuidado, despegue el shingle de arriba.","Saque los clavos del dañado y retírelo.","Meta el nuevo en la misma línea.","Clave en la zona marcada y pegue con sellador lo que levantó."], p:["En frío el shingle se quiebra. Trabaje despacio y pregunte si conviene esperar."]},
   {h:"Usted está solo frente al cliente", si:["Saludar, presentarse y decir qué va a revisar","Mostrar fotos de lo que encontró","“Déjeme llamar a la oficina” si piden algo extra"], no:["Dar precios","Prometer garantía o fechas","Subir solo y sin que nadie sepa"]}
  ],
  juego:{tipo:"juzgar", t:"¿Bueno o dañado?", i:"Mire la foto y decida.", items:[
    ["boot3.jpg","Pipe boot sobre shingle café",["Está bien","Collar abierto: hay que cambiarlo","Solo necesita pintura"],1,"El collar está abierto y seco. El agua entra junto al tubo."],
    ["boot-ok.jpg","Pipe boot con base de metal",["Está bien","Falta el sello","Hay que quitarlo"],0,"El sello abraza el tubo y la base queda plana, debajo de los shingles de arriba."],
    ["boot2.jpg","Tubo con sello levantado",["Está bien","Es normal en invierno","El sello se subió: hay un hueco"],2,"El sello ya no toca la base. Se cambia el boot."],
    ["boot1.jpg","Goma rota alrededor de un tubo",["Goma rota: cambiar el boot","Está bien","Ponerle mucho caulk y ya"],0,"Solo caulk dura poco. Se cambia completo."]]},
  caso:{t:"La mancha está en la sala", x:"El cliente señala una mancha en el techo de la sala. Arriba de ese punto los shingles se ven perfectos. ¿Dónde busca?", o:[["Más arriba en la pendiente, en tubos, valley o pared",1,"Correcto. El agua entra arriba, corre por la madera y cae más abajo."],["Cambio los shingles justo arriba de la mancha",0,"Va a cambiar shingles buenos y la gotera sigue."],["Pongo caulk por todas partes",0,"El caulk esconde el problema unos meses."]]},
  campo:["Revisó 3 pipe boots reales y dijo cuál cambiaría","Puso una pieza de step flashing con su shingle en una tabla","Cambió un shingle dañado con supervisión","Tomó fotos claras de antes y después","Practicó qué le dice al cliente al llegar"],
  quiz:[
   {q:"Hay una mancha en el techo de la sala. ¿Dónde busca la entrada del agua?",a:["Más arriba en la pendiente","Justo encima y nada más","Más abajo, en el gutter","En el piso"],c:0,w:"El agua corre hacia abajo por la madera antes de caer."},
   {q:"¿Cómo se pone el step flashing?",a:["Una pieza por fila, metida con el shingle","Una pieza larga de arriba abajo","Encima de todo al final","Solo con caulk"],c:0,w:"Cada pieza tira el agua sobre el shingle de abajo."},
   {q:"La goma del pipe boot está rota. ¿Qué hace?",a:["Cambio el boot","Lo lleno de caulk","Le pongo tape","Lo dejo"],c:0,w:"El caulk solo no es una reparación."},
   {q:"¿Qué hace antes de reparar?",a:["Tomar fotos","Cobrar","Quitar todo el techo","Pintar"],c:0,w:"Las fotos de antes y después protegen al cliente, a usted y a la compañía."},
   {q:"El cliente pregunta cuánto cuesta arreglar otra parte. ¿Qué dice?",a:["“Déjeme llamar a la oficina”","Le doy un precio barato","Le digo que es gratis","Le digo que no se puede"],c:0,w:"La oficina da los precios y hace los cambios por escrito."},
   {q:"¿De dónde vienen casi todas las goteras?",a:["De tubos, chimeneas, paredes y valleys","Del centro del techo","De las ventanas","Del ridge solamente"],c:0,w:"Son los lugares donde el techo se corta."}]
},
{ n:10, t:"Limpieza, fotos y examen final", s:"Cerrar bien el trabajo", min:60, img:"casa.jpg", final:true,
  meta:"Dejar la casa mejor de como la encontró y demostrar lo que aprendió en dos semanas.",
  leccion:[
   {h:"El patio es parte del trabajo", p:["Los clavos viejos caen en el pasto, las flores y la entrada. El cliente juzga todo el trabajo por lo que encuentra en el patio esa tarde."], ej:"Un cliente escribió en su reseña que quitamos un techo completo y que no cree haber encontrado ni un clavo en su entrada. Ese es el nivel que queremos siempre."},
   {h:"Limpieza en orden", ol:["Baje toda la basura del techo.","Limpie los gutters: granos, recortes y clavos.","Sacuda y doble las lonas. Revise que no caigan clavos.","Pase el imán por debajo de todo el techo: pasto, flores y entrada.","Páselo otra vez en la otra dirección.","Saque la última carga y revise que puertas, carros y pasillos queden libres.","Regrese muebles y parrilla a su lugar."], alto:"El imán se pasa todos los días, no solo el último."},
   {h:"Fotos de cada etapa", tabla:[["Tear-off","Techo viejo y madera descubierta"],["Underlayment","Techo cubierto, ice & water en eaves y valleys"],["Flashing","Step flashing, pipe boots y drip edge"],["Shingles","Filas y clavos a mitad del trabajo"],["Final","Techo terminado y sitio limpio"]], p:["Mándelas el mismo día por WhatsApp o texto, con la dirección del trabajo."]},
   {h:"Con el cliente", si:["Saludar con respeto","Cuidar plantas y paredes","Avisar de cualquier daño de inmediato"], no:["Hablar de precios o extras","Entrar a la casa sin permiso","Música alta, groserías, fumar, vapear, drogas o alcohol en el sitio"]},
   {h:"Antes de subirse a la camioneta", ul:["Techo cubierto, sin nada suelto.","Escaleras abajo y amarradas.","Herramienta contada y guardada.","Trailer cerrado y carga amarrada.","Un último vistazo al patio, caminando."]}
  ],
  juego:{tipo:"ordenar-si", t:"¿Listo para irnos?", i:"Toque Sí si el sitio está listo. Toque No si falta algo.", items:[
    ["Se pasó el imán en dos direcciones",1,"Dos pasadas cruzadas encuentran los que se escondieron."],
    ["Quedan granos y clavos en los gutters",0,"Los gutters se limpian siempre."],
    ["Rompimos una lámpara del patio y nadie avisó",0,"El daño se reporta de inmediato, con foto."],
    ["Las fotos finales ya se mandaron con la dirección",1,"El mismo día, con la dirección."],
    ["Una esquina quedó sin cubrir porque no va a llover",0,"Nunca un techo abierto."],
    ["La parrilla del cliente está de vuelta en su lugar",1,"Dejar todo como estaba, o mejor."]]},
  caso:{t:"Rompió una maceta", x:"Al bajar una lona rompió una maceta. El cliente no está. ¿Qué hace?", o:[["Tomo foto y aviso al líder de inmediato",1,"Correcto. La oficina habla con el cliente. La honestidad cuida la confianza."],["La escondo en la basura",0,"Cuando el cliente lo note, perdimos su confianza."],["Le dejo dinero al cliente en la puerta",0,"La intención es buena, pero la oficina lo arregla."]]},
  abierta:"Terminó un día de tear-off en una casa donde vive una familia. El crew ya se quiere ir. ¿Qué tiene que pasar antes?",
  campo:["Limpió gutters y pasó el imán en dos direcciones","Mandó fotos de las 5 etapas con la dirección","Prueba: 4 shingles con clavos y 1 step flashing en una tabla (10 minutos)","Prueba: encontró los errores en 8 a 10 fotos (5 minutos)","Recorrió el sitio con el líder antes de irse"],
  quiz:[
   {q:"¿Cuándo se pasa el imán?",a:["Todos los días, por todo lo que queda debajo del techo","Solo el último día","Solo en la entrada","Cuando el cliente lo pide"],c:0,w:"Un clavo en una llanta o en un pie cuesta caro."},
   {q:"¿Qué información va con las fotos?",a:["La dirección del trabajo","El precio","Su firma","El clima"],c:0,w:"Sin dirección la oficina no sabe de qué casa son."},
   {q:"El cliente pide que también arregle su gutter. ¿Qué hace?",a:["Le digo que voy a llamar a la oficina","Lo arreglo gratis","Le digo un precio","Le digo que no"],c:0,w:"Todo cambio se hace por escrito, con la oficina."},
   {q:"Dañó algo de la propiedad. ¿Qué hace?",a:["Tomo foto y aviso de inmediato","Espero a que lo noten","Lo tapo","Culpo al viento"],c:0,w:"Los daños se reportan de inmediato."},
   {q:"¿Qué se revisa en los gutters al final?",a:["Que no queden granos, recortes ni clavos","Que tengan agua","Que estén pintados","Nada"],c:0,w:"La basura tapa el gutter y el cliente lo nota en la primera lluvia."},
   {q:"¿Qué no se permite nunca en el sitio?",a:["Fumar, vapear, drogas o alcohol","Agua y sombra","Saludar al cliente","Hacer preguntas"],c:0,w:"Es regla fija de la compañía."}]
}
];
const PUESTOS=["Ayudante / Laborer","Instalador","Técnico de servicio y reparación"];
const EVAL=["Llega a tiempo y listo","Sigue las reglas de seguridad solo","Carga y trabaja en el techo","Cuida la casa del cliente","Sigue instrucciones"];
