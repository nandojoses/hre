/* Los casos reales, en los dos idiomas. n: módulo. Cada opción: [respuesta, 1 si es la correcta, por qué].
   Una correcta, dos que suenan bien pero fallan en algo, y una fácil. Después de cambiar algo: node herramientas/casos.js && node herramientas/ingles.js */
const CASOS={
1:{es:{t:"Son las 6:40 y su carro no prende",x:"El crew sale a las 7:00 y usted vive a 15 minutos. Su primo le dice que llega en 10 minutos para pasarle corriente. ¿Qué hace?",o:[
 ["Llamo al líder ahora y sigo tratando de llegar",1,"Correcto. Con 20 minutos el líder todavía puede pasar por usted o cambiar el plan. Si el carro prende, no se perdió nada."],
 ["Espero a mi primo y llamo a las 6:55 si no prendió",0,"Suena razonable, pero a las 6:55 ya nadie alcanza a hacer otro plan. Avise cuando sabe del problema, no cuando ya no hay salida."],
 ["Le mando un texto a un compañero para que él le avise al líder",0,"Su compañero va manejando o cargando la troca y tal vez no lo ve. El aviso es suyo, y se da llamando al líder o a la oficina."],
 ["Me regreso a dormir y mañana explico",0,"Eso es faltar sin avisar."]]},
 en:{t:"It's 6:40 and your car won't start",x:"The crew leaves at 7:00 and you live 15 minutes away. Your cousin says he can be there in 10 minutes to give you a jump. What do you do?",o:[
 ["Call the lead now and keep trying to get there",1,"Correct. With 20 minutes, the lead can still pick you up or change the plan. If the car starts, nothing was lost."],
 ["Wait for my cousin and call at 6:55 if it hasn't started",0,"It sounds reasonable, but at 6:55 it's too late for anyone to make another plan. Call when you know about the problem, not when you've run out of options."],
 ["Text a coworker so he can tell the lead",0,"Your coworker is driving or loading the truck and may not see it. It's on you to call the lead or the office."],
 ["Go back to bed and explain tomorrow",0,"That's a no call, no show."]]}},
2:{es:{t:"El cable pasa cerca del eave",x:"El líder le pide poner la escalera de aluminio en la esquina. Usted ve que el cable de la casa pasa a unos 4 pies de ahí. Del otro lado hay piso firme y no hay cables, pero queda más lejos del trailer. ¿Qué hace?",o:[
 ["Paro y le digo al líder que el otro lado está libre de cables",1,"Correcto. Se camina más, pero nadie trabaja a menos de 10 pies de un cable. Usted tiene derecho a parar un trabajo peligroso."],
 ["Cambio a la escalera de fiberglass y la pongo en la misma esquina",0,"La fiberglass es mejor, pero el cable sigue a 4 pies. Usted, el metal y la herramienta que suben por ahí también conducen. La regla de 10 pies no cambia."],
 ["La levanto despacio mientras un compañero vigila que no toque el cable",0,"La electricidad puede brincar sin que la escalera toque. Además, ahora hay dos personas en peligro."],
 ["Muevo el cable tantito con un palo seco",0,"Nunca toque ni mueva un cable, con nada."]]},
 en:{t:"The line runs close to the eave",x:"The lead asks you to set the aluminum ladder at the corner. You see the power line to the house passes about 4 feet from there. The other side has firm ground and no lines, but it's farther from the trailer. What do you do?",o:[
 ["Stop, show the lead the line, and tell him the other side is clear",1,"Correct. It's a longer walk, but nobody works within 10 feet of a line. You have the right to stop dangerous work."],
 ["Switch to the fiberglass ladder and set it at the same corner",0,"Fiberglass is better, but the line is still 4 feet away. You, the metal and the tools going up there conduct too. The 10-foot rule doesn't change."],
 ["Raise it slowly while a coworker watches that it doesn't touch the line",0,"Electricity can jump without the ladder touching. And now two people are in danger."],
 ["Push the line over a little with a dry stick",0,"Never touch or move a power line, with anything."]]}},
3:{es:{t:"“Son cinco minutos nada más”",x:"Quedó una herramienta arriba, cerca del ridge. Su arnés está en la troca, del otro lado de la casa. Un compañero ya subió sin el suyo y le dice: “Súbase así, estamos lejos de la orilla”. ¿Qué hace?",o:[
 ["Voy por mi arnés y le aviso al líder que hay alguien arriba sin el suyo",1,"Correcto. Usted sube protegido y su compañero también queda protegido. Avisar no es acusarlo, es cuidarlo."],
 ["Voy por mi arnés y subo conectado, sin decir nada para no meterlo en problemas",0,"Usted va bien, pero él sigue arriba sin nada. Si se cae, usted lo vio y se quedó callado."],
 ["Subo sin arnés, pero me quedo junto al ridge",0,"El ridge parece seguro, pero si se resbala no se queda ahí: se va hasta la orilla. A 6 pies o más se usa arnés en todo el techo."],
 ["Le digo que me aviente la herramienta",0,"Nada se avienta del techo. Y él sigue sin arnés."]]},
 en:{t:"“It's only five minutes”",x:"A tool got left on the roof, near the ridge. Your harness is in the truck, on the other side of the house. A coworker already went up without his and says: “Come up like that, we're far from the edge.” What do you do?",o:[
 ["Get my harness, and tell the lead someone is up there without one",1,"Correct. You go up protected and your coworker gets protected too. Speaking up isn't ratting him out, it's looking out for him."],
 ["Get my harness and go up connected, but say nothing so he doesn't get in trouble",0,"You're fine, but he's still up there with nothing. If he falls, you saw it and stayed quiet."],
 ["Go up without a harness, but stay right by the ridge",0,"The ridge feels safe, but if you slip you don't stop there: you slide to the edge. At 6 feet or higher you wear a harness anywhere on the roof."],
 ["Tell him to toss me the tool",0,"Nothing gets thrown off the roof. And he still has no harness."]]}},
4:{es:{t:"La pistola se trabó",x:"Un clavo quedó atorado y el instalador tiene prisa. Le pasa la pistola todavía conectada para que la arregle. El compresor está del otro lado de la casa. ¿Qué hace primero?",o:[
 ["Desconecto la manguera de la pistola, ahí mismo",1,"Correcto. Sin aire en la pistola no hay disparo, y toma dos segundos. Después se desatora."],
 ["Voy a apagar el compresor y regreso a desatorarla",0,"Va por buen camino, pero la manguera se queda con presión aunque el compresor esté apagado. La pistola todavía puede disparar. Lo que cuenta es desconectarla."],
 ["Apunto al piso, sin el dedo en el gatillo, y saco el clavo con unas pinzas",0,"Dedo fuera y apuntar abajo está bien, pero no basta. Al zafarse el clavo, la pistola con aire puede disparar."],
 ["Le doy unos golpes contra la madera",0,"Con aire conectado, un golpe puede dispararla."]]},
 en:{t:"The nail gun jammed",x:"A nail is stuck and the installer is in a hurry. He hands you the gun, still connected, to fix it. The compressor is on the other side of the house. What do you do first?",o:[
 ["Disconnect the hose from the gun, right there",1,"Correct. No air in the gun, no shot, and it takes two seconds. Then you clear the jam."],
 ["Go shut off the compressor, then come back and clear it",0,"You're on the right track, but the hose stays under pressure even with the compressor off. The gun can still fire. What counts is disconnecting it."],
 ["Point it at the ground, finger off the trigger, and pull the nail with pliers",0,"Finger off and pointed down is good, but it's not enough. When the nail comes free, a gun with air can fire."],
 ["Knock it against the wood a few times",0,"With the air connected, a knock can fire it."]]}},
5:{es:{t:"“Trae ice & water para el valley”",x:"El instalador lo espera arriba. En el trailer hay dos rollos sin etiqueta: uno liviano, liso por los dos lados, y otro pesado, con un plástico que se despega por atrás. ¿Cuál lleva?",o:[
 ["El pesado, porque el plástico de atrás me dice que ese pega",1,"Correcto. El ice & water se pega a la madera y por eso trae plástico. Esa pista le sirve aunque no haya etiqueta."],
 ["El liviano, porque también es para el agua y alcanza para más",0,"Los dos ayudan con el agua, pero el liviano es underlayment: no pega ni sella. En el valley, donde corre más agua, no basta."],
 ["El liviano y bastantes cap nails para sujetarlo bien en el valley",0,"Los cap nails son correctos para el underlayment, pero en el centro del valley cada clavo es una gotera."],
 ["Ninguno, le digo que no había",0,"Si no está seguro, pregunte. Siempre es mejor que adivinar o inventar."]]},
 en:{t:"“Bring ice & water for the valley”",x:"The installer is waiting for you up top. There are two rolls in the trailer with no label: a light one, smooth on both sides, and a heavy one with plastic that peels off the back. Which one do you take?",o:[
 ["The heavy one, because the plastic on the back tells me it sticks",1,"Correct. Ice & water sticks to the wood, and that's why it has the plastic. That clue works even with no label."],
 ["The light one, because it's for water too and it covers more",0,"Both help with water, but the light one is underlayment: it doesn't stick or seal. In the valley, where the most water runs, it's not enough."],
 ["The light one and plenty of cap nails to hold it down in the valley",0,"Cap nails are right for underlayment, but in the center of the valley every nail is a leak."],
 ["Neither one, I'll say there wasn't any",0,"If you're not sure, ask. It's always better than guessing or making something up."]]}},
6:{es:{t:"Son las 3:00 y viene lluvia",x:"El teléfono dice que llueve a las 4:30. Un lado del techo ya está en pura madera. El otro lado todavía tiene los shingles viejos, y quitarlos toma como una hora. ¿Qué hace el crew?",o:[
 ["Para el tear-off y cubre de una vez la madera descubierta",1,"Correcto. Los shingles viejos todavía protegen su lado. La madera no. Primero se protege la casa y mañana se sigue."],
 ["Se divide: unos quitan el otro lado y otros van cubriendo",0,"Parece que se avanza en las dos cosas, pero está abriendo más techo con lluvia en camino. Si llega antes, quedan dos lados abiertos."],
 ["Termina de quitar a las 4:00 y pone lonas en toda la casa",0,"En el papel alcanza. Pero la lluvia no llega a la hora exacta, y tapar una casa entera con viento toma más de media hora."],
 ["Espera a ver si de verdad llueve",0,"Cuando caigan las gotas ya es tarde. El agua entra a la casa en minutos."]]},
 en:{t:"It's 3:00 and rain is coming",x:"The phone says rain at 4:30. One side of the roof is already bare wood. The other side still has the old shingles, and tearing them off takes about an hour. What does the crew do?",o:[
 ["Stop the tear-off and cover the bare wood right now",1,"Correct. The old shingles still protect their side. The bare wood has nothing. Protect the house first and keep going tomorrow."],
 ["Split up: some tear off the other side while the rest cover",0,"It looks like progress on both, but you're opening more roof with rain on the way. If it comes early, two sides are open."],
 ["Finish the tear-off by 4:00 and tarp the whole house",0,"It works on paper. But rain doesn't show up right on time, and tarping a whole house in the wind takes more than half an hour."],
 ["Wait and see if it really rains",0,"Once the drops fall it's too late. Water gets into the house in minutes."]]}},
7:{es:{t:"El drip edge quedó encima",x:"Usted ve que en el eave pusieron el drip edge encima del underlayment. Ya van a empezar los shingles. El instalador tiene diez años en esto y usted dos semanas. ¿Qué hace?",o:[
 ["Le pregunto ahora al instalador si en el eave no va debajo",1,"Correcto. Una pregunta con respeto toma segundos, y arreglarlo ahora toma minutos. Con shingles encima toma horas."],
 ["Se lo digo al líder al final del día, para no parar el trabajo",0,"Está bien avisar, pero a esa hora ya está tapado con shingles. Lo que se ve mal se dice antes de taparlo."],
 ["Le pongo sealant en la orilla para que no entre el agua",0,"El sealant se seca y se abre. La capa sigue al revés, y el agua llega a la madera por debajo."],
 ["Nada. Con diez años, él ha de saber",0,"A cualquiera se le pasa algo. Su aviso vale igual que el de todos."]]},
 en:{t:"The drip edge ended up on top",x:"You see that on the eave they put the drip edge over the underlayment. They're about to start shingles. The installer has ten years doing this and you have two weeks. What do you do?",o:[
 ["Ask the installer now if it goes under on the eave",1,"Correct. A respectful question takes seconds, and fixing it now takes minutes. With shingles on top it takes hours."],
 ["Tell the lead at the end of the day, so the work doesn't stop",0,"It's good to say something, but by then it's covered with shingles. If something looks wrong, say it before it gets covered."],
 ["Put sealant along the edge so water can't get in",0,"Sealant dries out and opens up. The layer is still backwards, and water reaches the wood underneath."],
 ["Nothing. With ten years, he must know",0,"Anyone can miss something. When you speak up, it counts as much as anyone else."]]}},
8:{es:{t:"Los clavos se están hundiendo",x:"En la mañana los clavos quedaban bien. Ya calentó el sol, y en las últimas dos filas las cabezas están rompiendo el shingle. ¿Qué hace?",o:[
 ["Aviso para bajar la presión, probar en una tabla y arreglar esas dos filas",1,"Correcto. Se corrige la causa y también lo que ya quedó mal. Con el calor el shingle se ablanda, por eso cambió desde la mañana."],
 ["Aviso para bajar la presión y seguimos, porque esas filas ya se van a tapar",0,"Va a la mitad. De aquí en adelante queda bien, pero esas dos filas siguen rotas. El viento arranca esos shingles aunque no se vean."],
 ["Pido que pongan seis clavos en lugar de cuatro para que agarre mejor",0,"Seis clavos hundidos son seis hoyos rotos. El problema no es cuántos son, es la presión."],
 ["Sigo igual, así quedan más apretados",0,"Un clavo hundido ya rompió el shingle. No lo sujeta."]]},
 en:{t:"The nails are sinking",x:"This morning the nails were going in right. Now the sun has warmed things up, and on the last two rows the heads are breaking the shingle. What do you do?",o:[
 ["Say something so we lower the pressure, test on a board and fix those two rows",1,"Correct. You fix the cause and also what already went wrong. Heat softens the shingle, which is why it changed since the morning."],
 ["Say something so we lower the pressure, and keep going since those rows get covered",0,"That's halfway there. It'll be right from here on, but those two rows are still broken. The wind rips those shingles off even if you can't see them."],
 ["Ask them to use six nails instead of four so it holds better",0,"Six sunk nails are six broken holes. The problem isn't how many there are, it's the pressure."],
 ["Keep going, they're tighter that way",0,"A sunk nail already broke the shingle. It isn't holding it."]]}},
9:{es:{t:"La mancha está en la sala",x:"El cliente señala una mancha en el techo de la sala. Dice que solo gotea cuando llueve con viento. Justo arriba de ese punto los shingles se ven perfectos. ¿Dónde busca primero?",o:[
 ["Más arriba de la mancha: tubos, valley y paredes",1,"Correcto. El agua entra arriba, camina por la madera y cae más abajo. Y si solo pasa con viento, casi siempre es un detalle, no un shingle."],
 ["Justo arriba de la mancha: levanto unos shingles para ver la madera",0,"Es lo primero que uno piensa, pero el agua casi nunca cae derecho. Puede quebrar shingles buenos sin encontrar nada."],
 ["Más abajo, en el gutter, porque el agua siempre corre hacia abajo",0,"Es cierto que corre hacia abajo. Por eso la entrada tiene que estar más arriba de la mancha, no más abajo."],
 ["En ningún lado: pongo caulk donde se pueda y listo",0,"El caulk esconde el problema unos meses, y la gotera regresa."]]},
 en:{t:"The stain is in the living room",x:"The customer points to a stain on the living room ceiling. They say it only drips when it rains with wind. Right above that spot the shingles look perfect. Where do you look first?",o:[
 ["Higher up than the stain: pipes, valley and walls",1,"Correct. Water gets in up high, runs along the wood and drops lower down. And if it only happens with wind, it's almost always a detail, not a shingle."],
 ["Right above the stain: lift a few shingles to see the wood",0,"It's the first thing anyone thinks of, but water almost never drops straight down. You can crack good shingles and find nothing."],
 ["Lower down, at the gutter, because water always runs downhill",0,"It's true that it runs down. That's why it has to get in higher than the stain, not lower."],
 ["Nowhere: put caulk wherever I can and done",0,"Caulk hides the problem for a few months, and the leak comes back."]]}},
10:{es:{t:"Rompió una maceta",x:"Al bajar una lona rompió una maceta. Se ve vieja y barata, y el cliente no está. Falta una hora para terminar. ¿Qué hace?",o:[
 ["Tomo foto y le aviso al líder en ese momento",1,"Correcto. Toma un minuto, y la oficina le habla al cliente antes de que él la encuentre. La honestidad cuida la confianza."],
 ["Termino la hora que falta y aviso cuando ya nos vayamos",0,"Sí va a avisar, y eso es bueno. Pero en una hora el cliente puede llegar y verla primero. El daño se reporta de inmediato."],
 ["Compro una igual en la noche y la pongo mañana",0,"La intención es buena, pero el cliente la va a encontrar rota hoy, y tal vez no era tan barata. Eso lo decide la oficina."],
 ["La escondo en el trailer de basura",0,"Cuando el cliente lo note, perdimos su confianza."]]},
 en:{t:"You broke a flower pot",x:"While taking down a tarp you broke a flower pot. It looks old and cheap, and the customer isn't home. There's an hour of work left. What do you do?",o:[
 ["Take a photo and tell the lead right then",1,"Correct. It takes a minute, and the office calls the customer before they find it. Honesty protects their trust."],
 ["Finish the last hour and tell him when we're leaving",0,"You are going to say something, and that's good. But in an hour the customer could get home and see it first. Damage gets reported right away."],
 ["Buy one just like it tonight and put it out tomorrow",0,"You mean well, but the customer will find it broken today, and maybe it wasn't so cheap. The office decides that."],
 ["Hide it in the dump trailer",0,"When the customer notices, we've lost their trust."]]}},
14:{es:{t:"Falta una Z-bar",x:"Ya van a poner el ridge cap. Usted ve que entre dos seams no hay Z-bar, y en la troca ya no quedan. La orden pide Z-bar en todo el ridge. El instalador dice: “El cap lo tapa”. ¿Qué hace?",o:[
 ["Le aviso al líder y no se cierra hasta tener la pieza",1,"Correcto. El cap quita la lluvia que cae, pero la Z-bar detiene la que empuja el viento. Mientras llega la pieza, esa parte se deja protegida."],
 ["Lleno el hueco con bastante sealant y ya ponemos el cap",0,"Hoy se ve cerrado. Pero el metal crece y se encoge todos los días, y el sealant solo se abre."],
 ["Doblo hacia arriba la punta del panel y ponemos el cap sin la pieza",0,"Doblar la punta ayuda, y se hace antes de poner la Z-bar. Pero no la reemplaza: el hueco sigue abierto para el viento."],
 ["Nada, nadie lo va a ver desde abajo",0,"El cliente lo va a ver en la primera tormenta con viento."]]},
 en:{t:"A Z-bar is missing",x:"They're about to put on the ridge cap. You see there's no Z-bar between two seams, and there are none left in the truck. The work order calls for Z-bar along the whole ridge. The installer says: “The cap covers it.” What do you do?",o:[
 ["Tell the lead, and don't close it until we have the piece",1,"Correct. The cap keeps off rain that falls, but the Z-bar stops rain the wind pushes in. Until the piece gets here, that part stays protected."],
 ["Fill the gap with plenty of sealant and put the cap on",0,"It looks closed today. But metal grows and shrinks every day, and sealant alone opens up."],
 ["Bend up the end of the panel and put the cap on without the piece",0,"Bending up the end helps, and you do it before the Z-bar goes on. But it doesn't replace it: the gap is still open to the wind."],
 ["Nothing, nobody will see it from the ground",0,"The customer will see it in the first windy storm."]]}},
15:{es:{t:"Los paneles ya no van cuadrados",x:"Lleva seis paneles y le faltan doce. Mide, y arriba le falta media pulgada comparado con abajo. Los seis ya están atornillados. ¿Qué hace?",o:[
 ["Paro, aviso y lo corregimos poco a poco en los siguientes paneles",1,"Correcto. Media pulgada repartida entre varios paneles no se nota. Entre más espere, más se nota y más cuesta."],
 ["Jalo el siguiente panel media pulgada para quedar a mano de una vez",0,"La idea de corregir es buena, pero toda en un panel lo ondula y deja abierto el lap."],
 ["Pongo otros tres y vuelvo a medir, a ver si se compone",0,"Medir otra vez está bien, pero el error no se compone solo. Crece con cada panel."],
 ["Sigo, el rake lo tapa",0,"Al final del techo ya no es media pulgada, y se ve desde la calle."]]},
 en:{t:"The panels aren't square anymore",x:"You're six panels in, with twelve to go. You measure, and the top is half an inch short compared to the bottom. All six are already screwed down. What do you do?",o:[
 ["Stop, tell the lead, and correct it little by little",1,"Correct. Half an inch spread over several panels doesn't show. The longer you wait, the more it shows and the more it costs."],
 ["Pull the next panel half an inch to get even all at once",0,"Correcting it is the right idea, but doing it all in one panel makes it wavy and leaves the lap open."],
 ["Put on three more and measure again, to see if it evens out",0,"Measuring again is fine, but the error doesn't fix itself. It grows with every panel."],
 ["Keep going, the rake covers it",0,"By the end of the roof it isn't half an inch anymore, and you can see it from the street."]]}},
16:{es:{t:"El drip edge no alcanza el gutter",x:"Llegó el drip edge y baja solo 2 pulgadas. Lo presenta en el eave y no alcanza a tapar la orilla de atrás del gutter. Los paneles ya están en la yarda y el crew quiere empezar. ¿Qué hace?",o:[
 ["Paro ese lado y le enseño al líder que no tapa el gutter",1,"Correcto. Es lo primero que se pone y todo lo demás se engancha ahí. Cambiarlo después es quitar los paneles."],
 ["Lo bajo un poco hasta que alcance, y lo atornillo ahí",0,"Tapa el gutter, pero arriba ya no queda plano contra el deck. El panel hace una curva en la orilla y se ve desde la calle."],
 ["Lo pongo así y dejo los paneles un poco más largos",0,"Parece que el agua cae más adentro, pero la punta del panel tiene que abrazar el drip edge. Si queda larga, no engancha y el viento la levanta."],
 ["Lo pongo así, atrás del gutter nadie ve",0,"El agua se mete por atrás y pudre la fascia. Se ve en dos inviernos."]]},
 en:{t:"The drip edge doesn't reach the gutter",x:"The drip edge showed up and it only comes down 2 inches. You hold it on the eave and it doesn't cover the back edge of the gutter. The panels are already in the yard and the crew wants to start. What do you do?",o:[
 ["Stop on that side and show the lead it doesn't cover the gutter",1,"Correct. It goes on first and everything else hooks onto it. Changing it later means taking panels off."],
 ["Slide it down until it reaches, and screw it there",0,"It covers the gutter, but the top no longer sits flat on the deck. The panel curves at the edge and you can see it from the street."],
 ["Put it on as is and leave the panels a little longer",0,"It looks like the water lands farther in, but the end of the panel has to hook around the drip edge. If it's long, it doesn't hook and the wind lifts it."],
 ["Put it on as is, nobody looks behind the gutter",0,"Water gets behind it and rots the fascia. You'll see it in two winters."]]}}
};
module.exports=CASOS;
if(require.main===module){const fs=require('fs'),F=__dirname+'/../dias.js';let s=fs.readFileSync(F,'utf8').split('\n'),n=0,k=0;s=s.map(l=>{const m=l.match(/^\{ ?n:(\d+)/);if(m)n=+m[1];if(/^\s*caso:[{0]/.test(l)&&CASOS[n]){k++;return '  caso:'+JSON.stringify(CASOS[n].es)+(l.trimEnd().endsWith(',')?',':'')}return l});if(k!==Object.keys(CASOS).length)throw Error('casos: '+k);fs.writeFileSync(F,s.join('\n'));console.log('casos',k)}
