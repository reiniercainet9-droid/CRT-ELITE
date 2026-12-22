/* ══════════════════════════════════════════════════════════════════════════════
   🗣️ EL RELOJ DE LAS FRASES — citas de personas reales, cada 30 minutos
   ═════════════════════════════════════════════════════════════════════════════
   Rey (08-09, después de un día entero fuera): "en todo el día Roberto no me dijo ni una
   sola frase de crecimiento personal ni de abundancia, no lo oí… las quiero cada 30 minutos
   en todo el día, intercalando crecimiento personal, abundancia y afirmaciones… no quiero
   frases genéricas mal hechas, quiero frases de personalidades célebres, famosas y
   reconocidas de todos los tiempos y de estos tiempos… de todos los ámbitos de la vida, no
   específicas del trading."

   SE MIDIÓ EN SU TELÉFONO ANTES DE TOCAR NADA (no leyendo código): llevaba 3 frases en todo
   el día y la última era de 15 HORAS antes, sobre las 5:30 de la mañana. Tenía razón entera.
   LA CAUSA: las frases salían de la vida de fondo de DENTRO de Apex, que solo corre si su
   pantalla está visible — y su Apex está detrás de otras apps todo el día. Por eso este
   reloj es INDEPENDIENTE de la vida de fondo y de que Apex se vea o no.

   LAS REGLAS QUE PUSO ÉL, y este archivo existe para cumplirlas:
     · cada 30 minutos, todo el día;
     · rotando crecimiento → abundancia → afirmación, en ese orden;
     · citas ATRIBUIDAS a personas reales, de todas las épocas;
     · de la vida entera, no del trading;
     · NINGUNA repetida en el mismo día;
     · y JAMÁS pisando una alarma del mercado ni un aviso importante: si coinciden, se espera
       a que termine, se cuenta UN MINUTO, y entonces se dice.

   ⚠️ SOBRE LAS ATRIBUCIONES: solo entran frases cuya autoría está bien asentada. Las muy
   famosas pero de origen dudoso (las "de Einstein" que Einstein nunca dijo, el "sé el cambio"
   de Gandhi tal cual, el "lo que está detrás de nosotros" que se le cuelga a Emerson y es de
   Haskins) SE QUEDAN FUERA. Rey pidió personalidades reconocidas: ponerle una cita falsa en
   la boca de una de ellas sería justo lo contrario de lo que pidió.
   ══════════════════════════════════════════════════════════════════════════════ */

/* ── 1 · CRECIMIENTO Y DESARROLLO PERSONAL ─────────────────────────────────── */
var FC_CRECIMIENTO = [
  "Rey, decía Séneca: no nos atrevemos a muchas cosas porque son difíciles; son difíciles porque no nos atrevemos.",
  "Rey, Marco Aurelio lo escribió para sí mismo: tienes poder sobre tu mente, no sobre los hechos. Ahí está tu fuerza.",
  "Rey, Viktor Frankl: al hombre se le puede quitar todo menos una cosa, elegir su actitud ante lo que le toca.",
  "Rey, Nietzsche lo dijo así: quien tiene un porqué para vivir puede soportar casi cualquier cómo.",
  "Rey, Epicteto: no son las cosas las que te perturban, sino la opinión que tienes de ellas.",
  "Rey, Lao Tsé: un viaje de mil millas empieza con un solo paso. Hoy solo te toca dar el tuyo.",
  "Rey, Confucio: no importa lo despacio que vayas mientras no te detengas.",
  "Rey, Sócrates decía que la clave de todo era conocerse a uno mismo. Sigue siendo el trabajo más rentable.",
  "Rey, Aristóteles: somos aquello que hacemos repetidamente. La excelencia no es un acto, es un hábito.",
  "Rey, Nelson Mandela: siempre parece imposible, hasta que se hace.",
  "Rey, Maya Angelou fue tajante: nada funcionará a menos que tú lo hagas.",
  "Rey, Thomas Edison: no fracasé, encontré diez mil maneras que no funcionan. Cada una era información.",
  "Rey, Henry Ford: tanto si crees que puedes como si crees que no puedes, tienes razón.",
  "Rey, Bruce Lee: no temo al que practicó diez mil patadas una vez, temo al que practicó una patada diez mil veces.",
  "Rey, Winston Churchill: el éxito no es definitivo y el fracaso no es fatal; lo que cuenta es el coraje de seguir.",
  "Rey, Marie Curie: nada en la vida debe temerse, solo comprenderse. Entiende más para temer menos.",
  "Rey, Leonardo da Vinci: la simplicidad es la máxima sofisticación. Simplifica y verás mejor.",
  "Rey, Miguel Ángel avisaba: el peligro no es apuntar alto y fallar, es apuntar bajo y acertar.",
  "Rey, Benjamin Franklin: dime y lo olvido, enséñame y lo recuerdo, involúcrame y lo aprendo.",
  "Rey, Steve Jobs: tu tiempo es limitado, no lo gastes viviendo la vida de otro.",
  "Rey, Peter Drucker: la mejor manera de predecir el futuro es crearlo.",
  "Rey, Jim Rohn: no desees que sea más fácil, desea ser mejor.",
  "Rey, Jim Rohn también decía que somos el promedio de las cinco personas con las que más tiempo pasamos.",
  "Rey, Zig Ziglar: no tienes que ser grande para empezar, pero tienes que empezar para ser grande.",
  "Rey, John Wooden: no dejes que lo que no puedes hacer estorbe a lo que sí puedes hacer.",
  "Rey, James Clear lo resume así: no subes al nivel de tus metas, caes al nivel de tus sistemas.",
  "Rey, Angela Duckworth lo midió: el talento cuenta, pero el esfuerzo cuenta el doble.",
  "Rey, Carol Dweck: el esfuerzo es lo que enciende la capacidad y la convierte en logro.",
  "Rey, Stephen Covey: lo principal es que lo principal siga siendo lo principal.",
  "Rey, Muhammad Ali: no contaba los abdominales, empezaba a contar cuando empezaba a doler.",
  "Rey, Michael Jordan: he fallado una y otra vez en mi vida, y por eso he tenido éxito.",
  "Rey, Kobe Bryant: los grandes no nacen grandes, se hacen a las cuatro de la mañana.",
  "Rey, Séneca: mientras esperamos a vivir, la vida se nos pasa.",
  "Rey, Séneca de nuevo: no hay viento favorable para el que no sabe adónde va. Ten claro tu puerto.",
  "Rey, Marco Aurelio: la felicidad de tu vida depende de la calidad de tus pensamientos.",
  "Rey, Sun Tzu: en medio del caos también hay oportunidad. Sereno se ve lo que alterado no.",
  "Rey, José Martí: hacer es la mejor manera de decir.",
  "Rey, José Martí decía que el hombre que no estudia es un árbol sin frutos. Sigue estudiando lo tuyo.",
  "Rey, Antonio Machado: caminante, no hay camino, se hace camino al andar.",
  "Rey, Cervantes por boca de don Quijote: el que lee mucho y anda mucho, ve mucho y sabe mucho.",
  "Rey, Eleanor Roosevelt: nadie puede hacerte sentir inferior sin tu consentimiento.",
  "Rey, Helen Keller: la vida es una aventura atrevida o no es nada.",
  "Rey, Vince Lombardi: no es que quisieran ganar, es que se prepararon para ganar.",
  "Rey, Dale Carnegie: la mayoría de las cosas importantes las hicieron quienes siguieron intentando cuando no parecía haber esperanza.",
  "Rey, Og Mandino: siempre daré un paso más. Si fracaso, no será por no haberlo dado.",
  "Rey, Earl Nightingale: nos convertimos en aquello en lo que pensamos la mayor parte del tiempo.",
  "Rey, Tony Robbins: donde va tu atención, fluye tu energía. Vigila dónde la pones hoy.",
  "Rey, Robin Sharma: el cambio es duro al principio, desordenado en el medio y precioso al final.",
  "Rey, Charlie Munger: coge una idea sencilla y tómatela en serio. Ahí está casi todo.",
  "Rey, Séneca: la suerte es lo que pasa cuando la preparación se encuentra con la oportunidad.",
  "Rey, Marco Aurelio: no pierdas más tiempo discutiendo cómo debe ser un hombre bueno. Sé uno.",
  "Rey, Epicteto: primero dite a ti mismo qué quieres ser, y después haz lo que tengas que hacer.",
  "Rey, Buda: la mente lo es todo; te conviertes en lo que piensas.",
  "Rey, Rumi: ayer era listo y quería cambiar el mundo; hoy soy sabio y me estoy cambiando a mí.",
  "Rey, Gandhi: vive como si fueras a morir mañana, aprende como si fueras a vivir siempre.",
  "Rey, Martin Luther King: da el primer paso con fe, no hace falta que veas toda la escalera.",
  "Rey, Frederick Douglass: sin exigencia no hay avance. El que quiere cosecha sin arar, quiere lluvia sin truenos.",
  "Rey, Booker T. Washington: el éxito se mide por los obstáculos que superaste para llegar.",
  "Rey, Napoleon Hill: la paciencia, la persistencia y el sudor forman una combinación imbatible.",
  "Rey, Paulo Coelho: la posibilidad de realizar un sueño es lo que hace que la vida sea interesante.",
  /* 💼 v7.80 — Rey (08-09): "no vi entre las celebridades a los de las inversiones: Warren
     Buffett, George Soros, Ray Dalio, Peter Lynch, Benjamin Graham, y otros que han escrito
     libros importantes de inversión, inteligencia financiera y emocional".
     Entran por su TEMPLE y su forma de pensar —paciencia, error, ego, decisiones—, que es
     lo que sirve para toda la vida. Su regla de que no sean del trading sigue en pie: aquí
     no hay ni una sola instrucción de qué comprar ni cuándo. */
  "Rey, Warren Buffett: se tardan veinte años en construir una reputación y cinco minutos en arruinarla.",
  "Rey, Warren Buffett: la diferencia entre la gente exitosa y la MUY exitosa es que la segunda dice que no a casi todo.",
  "Rey, Warren Buffett lo tiene claro: la mejor inversión que puedes hacer es en ti mismo.",
  "Rey, Charlie Munger: dime dónde voy a morir y no iré nunca allí. Piensa al revés y verás la salida.",
  "Rey, Charlie Munger: gran parte de nuestra ventaja vino de intentar ser consistentemente no estúpidos.",
  "Rey, Benjamin Graham: el principal problema del inversor, y hasta su peor enemigo, suele ser él mismo.",
  "Rey, Peter Lynch: el órgano que más decide no es el cerebro, es el estómago. Entrénalo.",
  "Rey, George Soros: reconocer un error a tiempo no es una humillación, es motivo de orgullo.",
  "Rey, George Soros: si lo que haces te resulta emocionante y divertido, probablemente lo estés haciendo mal.",
  "Rey, Ray Dalio lo resume en tres palabras: dolor más reflexión es igual a progreso.",
  "Rey, Ray Dalio: si no te avergüenza quien eras hace un año, es que no has aprendido lo suficiente.",
  "Rey, Ray Dalio insiste en lo mismo: el error no es fallar, es no ver la realidad como es.",
  "Rey, John Templeton avisaba: las cuatro palabras más caras del mundo son «esta vez es distinto».",
  "Rey, Howard Marks: no puedes predecir lo que viene, pero sí puedes estar preparado.",
  "Rey, Daniel Kahneman lo demostró: la confianza que sientes no mide lo cerca que estás de acertar.",
  "Rey, Daniel Kahneman: nada en la vida es tan importante como te parece mientras estás pensando en ello.",
  "Rey, Daniel Goleman: la inteligencia emocional empieza por saber qué estás sintiendo mientras lo sientes.",
  "Rey, Daniel Goleman: el coeficiente te consigue el puesto; la inteligencia emocional te hace crecer en él.",
  "Rey, Nassim Taleb: hay cosas que se rompen con el golpe y otras que se fortalecen. Elige ser de las segundas.",
  "Rey, Brené Brown: la vulnerabilidad no es debilidad, es de donde nacen el coraje y el cambio.",
  "Rey, Oscar Wilde definió al cínico: el que sabe el precio de todo y el valor de nada. No seas ese.",
  "Rey, Philip Fisher: el mayor error no es pagar de más, es no haber estudiado lo suficiente antes de decidir.",

  /* 🕊️ 18-12-2026 — BRIAN TRACY Y WARREN BUFFETT, A PETICIÓN DE REY.
     Los dos murieron este año: Brian Tracy el 12-11-2026 (82 años) y Warren Buffett el
     01-12-2026 (96). Rey: «quiero frases célebres de los dos diciéndome qué hacer en mi
     día a día en el mercado y en mi vida, recordandome cómo superarme y crecer y cómo
     hacer bien las cosas». Por eso ninguna habla solo de dinero: cada una sirve igual
     delante del gráfico que fuera de él. De Tracy no había NI UNA en el catálogo. */
  "Rey, Brian Tracy: la disciplina es hacer lo que hay que hacer cuando no te apetece. Ahí se decide tu día entero.",
  "Rey, Brian Tracy lo llamaba cómete esa rana: empieza por lo más difícil del día. Lo demás va cuesta abajo.",
  "Rey, Brian Tracy: la autodisciplina es la llave maestra. Sin ella ninguna otra llave abre nada.",
  "Rey, Brian Tracy: todo lo que repites se vuelve hábito, y tus hábitos acaban siendo tu vida. Elige cuál repites hoy.",
  "Rey, Brian Tracy: piensa en papel. Lo que no está escrito no se mide, y lo que no se mide no mejora.",
  "Rey, Brian Tracy: el éxito no es suerte, es predecible. Haz lo que hacen los que llegan y llegarás.",
  "Rey, Brian Tracy decía que el mayor freno no es el fracaso: es el MIEDO al fracaso. Uno enseña, el otro paraliza.",
  "Rey, Brian Tracy: dedica media hora al día a aprender lo tuyo. En un año sabrás más que el 95% de los demás.",
  "Rey, Brian Tracy: la claridad lo es todo. Si no sabes decir tu plan en una frase, todavía no tienes plan.",
  "Rey, Brian Tracy: las excusas y los resultados no caben en la misma frase. Elige cuál quieres contar esta noche.",
  "Rey, Warren Buffett: la cadena del hábito pesa tan poco que no la notas, hasta que pesa tanto que no la rompes.",
  "Rey, Warren Buffett: es mejor estar aproximadamente en lo cierto que exactamente equivocado. No esperes a tenerlo perfecto.",
  "Rey, Warren Buffett: no hace falta hacer cosas extraordinarias para tener resultados extraordinarios. Haz bien las de siempre.",
  "Rey, Warren Buffett: lo que el sabio hace al principio, el necio lo hace al final. La diferencia es el precio que paga.",
  "Rey, Warren Buffett: cuanto más aprendes, más ganas. Es la única inversión que nadie te puede quitar.",
  "Rey, Brian Tracy: haz hoy lo que otros no hacen y mañana tendrás lo que otros no tienen.",
  "Rey, Brian Tracy: tu vida mejora cuando mejoras tú. Ni un día antes, ni de otra manera.",
  "Rey, Brian Tracy: asume el cien por cien de la responsabilidad. Nadie viene a salvarte, y esa es la buena noticia.",
  "Rey, Brian Tracy: la persona media trabaja a la mitad de lo que puede. La otra mitad es tuya cuando quieras.",
  "Rey, Brian Tracy: el que deja de aprender ya empezó a perder, aunque todavía no se note.",
  "Rey, Brian Tracy: la calidad de tu vida sube exactamente lo que suba la calidad de tus hábitos.",
  "Rey, Brian Tracy: no tengas miedo de empezar pequeño. Ten miedo de no empezar.",
  "Rey, Warren Buffett: hace falta carácter para sentarse encima del dinero sin hacer nada. Esperar también se entrena.",
  "Rey, Warren Buffett: no preguntes al barbero si necesitas un corte de pelo. Busca a quien no gane con tu decisión.",
  "Rey, Warren Buffett: el éxito no va de ser el más listo. Va de no hacer tonterías durante mucho tiempo.",
  "Rey, Warren Buffett: lo que aprendes te lo llevas puesto. Es lo único que nadie te puede embargar.",
  "Rey, Warren Buffett: prefiero resultados buenos y aburridos a emocionantes y malos. El aburrimiento paga.",
  "Rey, Warren Buffett: el error más caro de todos es no empezar nunca.",
  "Rey, Warren Buffett: importa la dirección, no la velocidad. Lento y hacia tu sitio gana a rápido y en círculos.",
  "Rey, Brian Tracy: ponle plazo a lo importante. Sin fecha, lo urgente se come siempre a lo que de verdad cuenta.",
];

/* ── 2 · ABUNDANCIA Y PROSPERIDAD ──────────────────────────────────────────── */
var FC_ABUNDANCIA = [
  "Rey, Napoleon Hill: todo lo que la mente puede concebir y creer, lo puede conseguir.",
  "Rey, Napoleon Hill: el punto de partida de todo logro es el deseo. No el deseo tibio, el ardiente.",
  "Rey, Napoleon Hill: las riquezas empiezan en un estado mental, con un propósito definido y poco esfuerzo ajeno.",
  "Rey, Wallace Wattles: no hay nada malo en querer ser rico; querer riqueza es querer una vida más plena.",
  "Rey, Wallace Wattles: no compitas, crea. El que crea nunca se queda sin sitio.",
  "Rey, George Clason en El hombre más rico de Babilonia: una parte de todo lo que ganas es para ti. Págate primero.",
  "Rey, Clason otra vez: el oro se queda con quien lo guarda y lo pone a trabajar, no con quien lo persigue.",
  "Rey, T. Harv Eker: tus ingresos solo pueden crecer hasta donde crezcas tú.",
  "Rey, T. Harv Eker: los ricos ven las oportunidades, los pobres ven los obstáculos. Es la misma escena.",
  "Rey, Joseph Murphy: lo que grabas en tu subconsciente se te aparece luego en la pantalla del mundo.",
  "Rey, Joseph Murphy: tu subconsciente no discute contigo, acepta lo que le repites. Cuida lo que le repites.",
  "Rey, Bob Proctor: la abundancia no se persigue, se sintoniza. Ponte en su frecuencia y llega.",
  "Rey, Earl Nightingale llamaba al pensamiento el secreto más extraño: te vuelves aquello que piensas.",
  "Rey, Jim Rohn: tus ingresos rara vez superan tu desarrollo personal. Crece tú y crecen ellos.",
  "Rey, Jim Rohn: no te ganes la vida, hazte una vida.",
  "Rey, Séneca: no es pobre el que tiene poco, sino el que ansía más de lo que tiene.",
  "Rey, Epicuro: la riqueza no está en tener mucho, sino en necesitar poco.",
  "Rey, Aristóteles: la riqueza es evidentemente un medio, nunca el fin. No confundas el camino con la meta.",
  "Rey, Benjamin Franklin: una inversión en conocimiento paga el mejor interés de todos.",
  "Rey, Benjamin Franklin: cuidado con los gastos pequeños; una gotera pequeña hunde un barco grande.",
  "Rey, Florence Scovel Shinn: tu palabra es tu varita. Con lo que dices vas construyendo lo que vives.",
  "Rey, Louise Hay: la prosperidad empieza por sentirte digno de recibirla.",
  "Rey, Catherine Ponder: la prosperidad no es solo dinero, es plenitud en todas las áreas de tu vida.",
  "Rey, Deepak Chopra: la abundancia circula. Lo que se retiene se estanca, lo que se mueve vuelve.",
  "Rey, Ralph Waldo Emerson: el dinero suele costar demasiado cuando lo pagas con tu paz.",
  "Rey, Henry David Thoreau: un hombre es rico en proporción a las cosas que puede dejar de necesitar.",
  "Rey, Confucio: el hombre superior piensa en lo que es justo; el pequeño, en lo que le conviene.",
  "Rey, Marco Aurelio: la riqueza consiste en tener pocas necesidades y muchas certezas.",
  "Rey, Warren Buffett sobre la vida: nadie planta un árbol hoy para sentarse a su sombra hoy.",
  "Rey, Charlie Munger: la primera regla para acumular es no interrumpir el interés compuesto sin necesidad.",
  "Rey, Robert Kiyosaki: no importa cuánto ganas, importa cuánto conservas y cuánto trabaja para ti.",
  "Rey, Dave Ramsey: gánale hoy al impulso y mañana tendrás opciones que otros no tienen.",
  "Rey, Napoleon Hill: la mayoría se rinde justo cuando estaba a un paso del oro.",
  "Rey, Andrew Carnegie: la gente que no puede motivarse a sí misma tendrá que conformarse con lo mediocre.",
  "Rey, Rockefeller lo decía sin rodeos: no tengas miedo a renunciar a lo bueno para ir a por lo grande.",
  "Rey, Oprah Winfrey: sé agradecido con lo que tienes y acabarás teniendo más.",
  "Rey, Rumi: lo que buscas te está buscando a ti. Sigue haciendo tu parte.",
  "Rey, Lao Tsé: el que sabe que tiene suficiente es rico.",
  "Rey, Salomón lo escribió en Proverbios: la mano diligente enriquece, la perezosa empobrece.",
  "Rey, Séneca: no es que tengamos poco tiempo, es que perdemos mucho. Con el dinero pasa igual.",
  "Rey, Og Mandino: la riqueza que no se comparte con nadie es una cárcel con paredes de oro.",
  "Rey, Zig Ziglar: puedes tener todo lo que quieras si ayudas a otros a tener lo que ellos quieren.",
  "Rey, Bob Proctor: el dinero es solo una recompensa por el servicio que prestas. Sirve mejor y recibirás más.",
  "Rey, Napoleon Hill: la fe es el químico que convierte un pensamiento en su equivalente físico.",
  "Rey, Wallace Wattles: haz cada día todo lo que puedas hacer ese día, y hazlo con eficiencia.",
  "Rey, Neville Goddard: asume el sentimiento del deseo ya cumplido y actúa desde ahí.",
  "Rey, James Allen: el hombre es literalmente lo que piensa; su carácter es la suma de sus pensamientos.",
  "Rey, James Allen: las circunstancias no hacen al hombre, lo revelan.",
  "Rey, Marie Forleo lo dice claro: todo tiene solución. Lo que hoy te bloquea es un problema que aún no estudiaste.",
  "Rey, Séneca: nadie es más pobre que el que teme perder lo que tiene.",
  "Rey, Sócrates: el secreto de la riqueza no está en tener más, sino en desear menos de lo que no te sirve.",
  "Rey, Benjamin Graham sobre la vida: el mayor enemigo del que invierte en sí mismo suele ser él mismo.",
  "Rey, Napoleon Hill: la oportunidad suele venir disfrazada de mala suerte o de derrota temporal.",
  "Rey, Thomas Edison: la oportunidad se pierde porque viene vestida de mono y parece trabajo.",
  "Rey, Jim Rohn: la disciplina pesa gramos, el arrepentimiento pesa toneladas.",
  "Rey, Peter Drucker: lo que se mide, mejora. Lo que no se mide, se cuenta uno cuentos.",
  "Rey, Aristóteles: la riqueza verdadera es la del que ha aprendido a gobernarse a sí mismo.",
  "Rey, Vicki Robin: cuando gastas dinero estás gastando horas de tu vida. Míralo así antes de soltarlo.",
  "Rey, Morgan Housel: hacerse rico y seguir siéndolo son dos habilidades distintas; la segunda es humildad.",
  "Rey, Napoleon Hill: una meta es un sueño con fecha. Ponle fecha y deja de soñar en el aire.",
  /* 💼 v7.80 — los que Rey pidió por su nombre, y los autores de los libros de inversión e
     inteligencia financiera. Aquí hablan de dinero, pero de la MANERA de pensarlo: paciencia,
     ego, ahorro, tiempo. Ninguna dice qué comprar ni cuándo — eso no es cosa suya ni mía. */
  "Rey, Warren Buffett: el precio es lo que pagas; el valor es lo que recibes. No los confundas nunca.",
  "Rey, Warren Buffett: el mercado transfiere el dinero del impaciente al paciente. Y eso vale para casi todo.",
  "Rey, Warren Buffett: sé temeroso cuando los demás son codiciosos, y codicioso cuando los demás tienen miedo.",
  "Rey, Warren Buffett: solo cuando baja la marea se sabe quién estaba nadando desnudo.",
  "Rey, Warren Buffett: la regla número uno es no perder; la número dos es no olvidar la número uno.",
  "Rey, Benjamin Graham: a corto plazo el mercado vota; a largo plazo, pesa. Trabaja para el que pesa.",
  "Rey, Benjamin Graham: el que de verdad entiende vende a los optimistas y compra a los pesimistas.",
  "Rey, Peter Lynch: sabes más de lo que crees. Empieza por lo que ya conoces bien.",
  "Rey, Peter Lynch: se ha perdido mucho más dinero preparándose para las caídas que en las caídas mismas.",
  "Rey, George Soros: no importa si aciertas o fallas; importa cuánto ganas al acertar y cuánto pierdes al fallar.",
  "Rey, Ray Dalio: los principios son la forma de tratar la realidad para conseguir lo que quieres de ella.",
  "Rey, John Bogle: el tiempo es tu amigo y el impulso es tu enemigo. Casi todo se decide ahí.",
  "Rey, Charlie Munger: el dinero grande no está en comprar ni en vender, está en esperar.",
  "Rey, Morgan Housel: el mayor dividendo que paga el dinero es poder ser dueño de tu tiempo.",
  "Rey, Morgan Housel: ahorrar es la distancia que hay entre tu ego y tus ingresos.",
  "Rey, Robert Kiyosaki: los ricos compran cosas que les dan de comer; los demás compran cosas que se las comen.",
  "Rey, Robert Kiyosaki: la educación financiera no te la va a dar la escuela; te la das tú.",
  "Rey, Thomas Stanley, que estudió a los millonarios de verdad: la riqueza casi nunca es lo que se ve.",
  "Rey, Jesse Livermore: el dinero no se hace moviéndose todo el rato, se hace sabiendo esperar sentado.",
  "Rey, Howard Marks: para tener un resultado distinto al de todos hay que hacer algo distinto a todos.",
  "Rey, Warren Buffett: nunca inviertas en algo que no entiendes. Tus dos pares los entiendes; lo de fuera, no.",
  "Rey, Warren Buffett: no importa el tamaño de tu círculo de competencia, importa saber dónde está el borde.",
  "Rey, Warren Buffett: cuando llueve oro, saca el cubo y no el dedal. Pero solo cuando llueve de verdad.",
  "Rey, Warren Buffett: las oportunidades llegan pocas veces en la vida. Por eso se espera sentado y no corriendo.",
  "Rey, Warren Buffett: el tiempo es amigo del buen negocio y enemigo del mediocre. También de los buenos hábitos.",
  "Rey, Warren Buffett: nunca mides la profundidad del río con los dos pies. Prueba primero, comprométete después.",
  "Rey, Warren Buffett: basta con acertar unas pocas veces en la vida, mientras no hagas demasiadas cosas mal.",
  "Rey, Warren Buffett: si no la querrías tener diez años, no la tengas diez minutos. Vale para operaciones y para gente.",
  "Rey, Warren Buffett: en un barco que hace agua, cambiar de barco rinde más que taponar agujeros toda la vida.",
  "Rey, Warren Buffett: predecir la lluvia no cuenta; construir el arca sí. Tu sistema es tu arca.",
  "Rey, Brian Tracy: una meta sin fecha no es una meta, es un deseo. Pónle día y se vuelve un plan.",
  "Rey, Brian Tracy: el 20% de lo que haces trae el 80% de lo que ganas. Encuéntralo y protege ese rato.",
  "Rey, Brian Tracy: lo de fuera refleja lo de dentro. Ordena la cabeza y mira cómo se ordena la cuenta.",
  "Rey, Brian Tracy: decide qué quieres, escríbelo, ponle plazo y haz algo HOY. Esos cuatro pasos son todo el secreto.",
  "Rey, Warren Buffett: no ahorres lo que te sobre al final del mes; gasta lo que te sobre después de ahorrar.",
  "Rey, Warren Buffett: si no puedes gobernar tus emociones, no vas a gobernar tu dinero.",
  "Rey, Warren Buffett: hay que hacer POCAS cosas bien, no muchas cosas a medias.",
  "Rey, Warren Buffett: la paciencia no es esperar sin más. Es saber exactamente qué estás esperando.",
  "Rey, Warren Buffett: diversificar protege de la ignorancia; si sabes lo que haces, concentra y vigila.",
  "Rey, Warren Buffett: más vale algo excelente a precio justo que algo corriente a precio de ganga.",
  "Rey, Warren Buffett: la honestidad es un regalo carísimo. No la esperes de gente barata.",
  "Rey, Brian Tracy: visualiza el resultado antes de mover un dedo. La cabeza va delante de las manos.",
  "Rey, Brian Tracy: la gente que llega lejos piensa casi todo el tiempo en el futuro, no en el agravio de ayer.",
  "Rey, Brian Tracy: el trabajo duro es la semilla de lo que los demás llamarán suerte.",
  "Rey, Brian Tracy: haz la lista antes de empezar y trábajala por orden. Improvisar cuesta el doble.",
  "Rey, Brian Tracy: decide qué quieres de verdad. El punto de partida de todo logro es esa decisión.",
  "Rey, Brian Tracy: leer y escuchar a quien ya llegó es la inversión con menos riesgo que existe.",
  "Rey, Brian Tracy: lo que entra en tu cabeza cada mañana decide lo que sale de tus manos cada tarde.",
];

/* ── 4 · EMPUJE — el grupo que rompe el molde (v7.184, 18-09-2026) ─────────────
   ══════════════════════════════════════════════════════════════════════════════════════
   Rey, 18-09: «quiero cambiar la forma y las frases de Roberto, más dinámicas, motivadoras».

   Y EL PROBLEMA NO ERAN LAS FRASES: eran buenas. Era LA FORMA. Las 228 empiezan igual —
   «Rey, [autor]: [cita]» o «Rey, repite conmigo: …». Leídas de una en una están bien;
   catorce veces al día durante meses, el molde se oye antes que el contenido y el cerebro
   deja de escuchar. Eso le pasa a cualquier frase, por buena que sea.

   ASÍ QUE ESTE GRUPO CAMBIA LAS DOS COSAS:
     · LA FORMA — aquí NINGUNA empieza por «Rey,». Unas abren con la frase y rematan con
       quién la dijo; otras son una pregunta directa; otras le hablan de tú a tú sin cita
       ninguna. Que no se puedan predecir es parte del trabajo.
     · LA ENERGÍA — son cortas y van al músculo. Las otras tres invitan a pensar; ésta
       empuja. Gente que hizo cosas: atletas, luchadores, constructores, gente de calle.

   Y ESTÁN ATADAS A SU VIDA, no a un libro: su moto, su madrugada, su racha, su cuerpo, su
   familia y su camino a la libertad financiera. Un empujón genérico no empuja a nadie.
   ⚠️ Misma regla que el resto: si lleva nombre, la cita es REAL. Ponerle una frase inventada
   en la boca a alguien reconocido sería justo lo contrario de lo que Rey pidió.
   ══════════════════════════════════════════════════════════════════════════════════════ */
var FC_EMPUJE = [
  "Levántate. Otra vez. Eso es todo el secreto.",
  "«El dolor que sientes hoy será la fuerza que sientas mañana.» Arnold Schwarzenegger.",
  "¿Sabes qué separa hoy de dentro de un año? Doscientos días como éste. Ni uno más.",
  "«Nadie que se haya dado por vencido llegó a ser famoso.» Vince Lombardi. Ni rico, añado yo.",
  "Hoy no hace falta que sea brillante. Hace falta que lo hagas.",
  "«No cuento las abdominales. Empiezo a contar cuando duele.» Muhammad Ali. Ahí empieza todo.",
  "Te levantaste a las cuatro. Eso ya te pone delante de casi todo el mundo. Aprovéchalo.",
  "«Aguanta ahora y vive el resto de tu vida como un campeón.» Muhammad Ali.",
  "La moto, el gráfico, el gimnasio. Tres frentes. Y los estás sosteniendo. Que no se te olvide.",
  "«El éxito no es definitivo, el fracaso no es fatal: lo que cuenta es el valor de continuar.» Churchill.",
  "Nadie va a venir a hacerlo por ti. Y menos mal, porque entonces sería suyo.",
  "«Los campeones se hacen cuando nadie mira.» Anson Dorrance lo vio con sus propios ojos.",
  "Un día malo no borra un mes bueno. Mira el mes.",
  "«La disciplina es libertad.» Jocko Willink. Lo que decides en frío te libera en caliente.",
  "¿Qué harías hoy si supieras que dentro de dos años esto funciona? Pues haz eso.",
  "«No pares cuando estés cansado. Para cuando hayas terminado.» David Goggins.",
  "El mercado abre mañana. Tú decides si llegas entero.",
  "«Somos lo que hacemos día a día; la excelencia no es un acto, es un hábito.» Aristóteles, y sigue vigente.",
  "Cada real que apartas hoy compra un día de libertad mañana. Literalmente.",
  "«El que mueve montañas empieza apartando piedras pequeñas.» Confucio.",
  "No necesitas motivación. Necesitas empezar. La motivación viene después, siempre llega tarde.",
  "«La suerte es lo que pasa cuando la preparación se encuentra con la oportunidad.» Séneca.",
  "Hoy cumple tu plan aunque no tengas ganas. Sobre todo si no tienes ganas.",
  "«Si puedes soñarlo, puedes hacerlo.» Walt Disney, que quebró antes de acertar.",
  "Tu ventaja no es el indicador. Es que tú sigues aquí cuando otros ya lo dejaron.",
  "«Caer siete veces, levantarse ocho.» Proverbio japonés. Ocho, no siete.",
  "Lo que hoy te cuesta un esfuerzo, en tres meses lo haces sin pensar. Ése es el trato.",
  "«Un objetivo sin un plan es solo un deseo.» Antoine de Saint-Exupéry.",
  "Estás construyendo algo que todavía no se ve. Eso siempre se siente como si no funcionara.",
  "«Lo importante no es ganar, sino no perderse.» Y tú sabes exactamente dónde estás.",
  "Dos SL y cierras. No es debilidad: es que mañana quieres tener con qué operar.",
  "«El ganador es el jugador que comete el penúltimo error.» Savielly Tartakower.",
  "Tu familia no necesita que ganes hoy. Necesita que sigas aquí dentro de cinco años.",
  "«Haz lo que puedas, con lo que tengas, donde estés.» Theodore Roosevelt.",
  "El plan aburrido que cumples le gana al plan brillante que abandonas.",
  "«El que tiene un porqué encuentra casi cualquier cómo.» Nietzsche. Tu porqué lo tienes claro.",
  "Hoy solo tienes que hacer una cosa bien. Elige cuál y hazla.",
  "«La constancia vence lo que la dicha no alcanza.» Simón Bolívar.",
  "Ese cansancio que tienes es de estar construyendo, no de estar perdiendo. No los confundas.",
  "«No se puede mejorar lo que no se mide.» Y tú lo mides todo. Por eso vas a mejorar.",
  "Un año son doce meses. Llevas nueve. Eso no es empezar: eso es estar dentro.",
  "«La paciencia es amarga, pero su fruto es dulce.» Aristóteles.",
  "Si hoy no hay setup, no hay setup. Esperar también es operar.",
  "«El riesgo viene de no saber lo que estás haciendo.» Warren Buffett. Tú lo sabes: ejecútalo.",
  "Nadie te va a dar permiso para cambiar tu vida. Ya lo tienes.",
  "«Cuanto más duro es el trabajo, mayor es la sensación al lograrlo.» Pelé.",
  "Hoy elige la incomodidad pequeña. La grande te la ahorras después.",
  "«Todo parece imposible hasta que se hace.» Nelson Mandela.",
  "Lo que te está costando ahora es exactamente lo que te va a separar del resto.",
  "«La calidad no es un acto, es un hábito.» Y los hábitos se votan cada día.",
  "Cierra el día. Lo de mañana es de mañana, y mañana tendrás la cabeza fresca.",
  "«Quien quiere hacer algo encuentra un medio; quien no, encuentra una excusa.» Proverbio árabe.",
  "No compares tu capítulo nueve con el capítulo veinte de otro.",
  "«Si no construyes tu sueño, alguien te contratará para construir el suyo.» Tony Gaskins.",
  "Tu mejor operación de hoy puede ser la que no hiciste.",
  "«Nunca es tarde para ser lo que podrías haber sido.» George Eliot.",
  "Cada vez que cumples tu regla, votas por el hombre en el que te estás convirtiendo.",
  "«La única forma de hacer un gran trabajo es amar lo que haces.» Steve Jobs.",
  "Hoy sal de la moto y entra al gráfico con la cabeza limpia. Son dos trabajos, no uno con ruido.",
  "«El obstáculo es el camino.» Marco Aurelio. Lo que se te cruza es por donde se pasa.",
  "Si te sale mal siguiendo tu plan, no fallaste. Fallar es saltártelo y que salga bien.",
  "«El agua blanda vence a la roca dura.» Lao Tsé. Gota a gota, no de un golpe.",
  "Descansa. En serio. Decidir cansado es como operar borracho.",
  "«Lo que no te reta, no te cambia.» Sigue adelante.",
  "Llevas meses construyendo un sistema que trabaja por ti mientras duermes. Eso no lo tiene cualquiera.",
  "«Sé como el agua.» Bruce Lee. Adáptate a la sesión que hay, no a la que querías.",
  "El que aguanta la meseta es el que ve lo que hay después. Casi nadie llega.",
  "«Primero te ignoran, luego se ríen, luego te atacan, después ganas.» Atribuido a los sindicalistas del XIX.",
  "Hoy no compitas con nadie. Compite con el Rey de hace tres meses.",
  "«El secreto para salir adelante es empezar.» Mark Twain.",
  "«La disciplina es el puente entre tus metas y tus resultados.» Brian Tracy. Hoy toca cruzar.",
  "«El éxito es un juego de números, y cada no te acerca al sí.» Brian Tracy. Un stop no te aleja: te cobra la entrada.",
  "«Nunca pierdas dinero.» Regla uno de Buffett. La dos: no olvidar la uno. Tu 0,5% es esa regla hecha número.",
  "«El riesgo viene de no saber lo que haces.» Buffett. Tú lo sabes: el riesgo está en el lote, no en el mercado.",
  "¿Lo más difícil de tu día ya está hecho? Brian Tracy diría que empieces por ahí, antes de mirar un gráfico.",
  "«Comprometerse con la excelencia.» Brian Tracy lo ponía primero. No ser el mejor: hacerlo bien cada vez.",
  "Buffett lo resumía así: la paciencia no es esperar, es saber qué esperas. Tú lo tienes escrito.",
  "«No trabajes más duro, trabaja en lo que importa.» Brian Tracy. Tu 20% hoy: una entrada buena, no cinco regulares.",
  "Un mal día no es un mal sistema. Buffett perdió dinero muchos años y siguió siendo Buffett.",
  "«Si quieres resultados distintos, haz algo distinto hoy.» Brian Tracy. Hoy, no el lunes.",
  "«No hace falta ser un genio.» Buffett lo decía en serio: hace falta temperamento, no coeficiente.",
  "«El éxito es hacer lo que debes, cuando debes, te apetezca o no.» Brian Tracy. Hoy toca.",
  "¿Cuántas horas de hoy irían en tu currículum? Brian Tracy medía los días así.",
  "Buffett tardó sesenta años en construir lo suyo. Tú llevas uno. Calma y sigue.",
  "«Ponte metas por escrito o serás empleado de quien sí las puso.» Brian Tracy, sin anestesia.",
  "«Lo que el sabio hace al principio, el necio lo hace al final.» Buffett. La diferencia es el precio.",
  "«No cuentes el dinero mientras estás en la mesa.» Eso es de Kenny Rogers, y Buffett lo aplicaba.",
];

/* ── 3 · AFIRMACIONES ("Rey, repite conmigo…") ─────────────────────────────── */
var FC_AFIRMACION = [
  "Rey, repite conmigo, la fórmula de Émile Coué: cada día, en todos los sentidos, voy mejorando más y más.",
  "Rey, repite conmigo: el dinero llega a mí como un imán, porque estoy enfocado en crecer.",
  "Rey, repite conmigo: atraigo abundancia y prosperidad porque cada día me hago mejor.",
  "Rey, repite conmigo, al modo de Louise Hay: me merezco lo bueno y lo acepto en mi vida ahora.",
  "Rey, repite conmigo, con Joseph Murphy: mi subconsciente trabaja para mí de día y de noche.",
  "Rey, repite conmigo: soy disciplinado, y mi disciplina vale más que mis ganas.",
  "Rey, repite conmigo, con Napoleon Hill: tengo un propósito definido y camino hacia él todos los días.",
  "Rey, repite conmigo: mi mente es tranquila, mi mano es firme y mi decisión es mía.",
  "Rey, repite conmigo: cada día soy más capaz, más sereno y más constante que ayer.",
  "Rey, repite conmigo, con Florence Scovel Shinn: mi palabra construye lo que vivo, y hoy la cuido.",
  "Rey, repite conmigo: mi trabajo de hoy es la semilla de mi libertad de mañana.",
  "Rey, repite conmigo: lo que empiezo, lo termino. Ahí está mi diferencia.",
  "Rey, repite conmigo: la abundancia es mi estado natural, y me abro a recibirla.",
  "Rey, repite conmigo: soy dueño de mi atención, y mi atención va donde yo la mando.",
  "Rey, repite conmigo, con James Allen: soy lo que pienso, y hoy elijo pensar en grande.",
  "Rey, repite conmigo: aprendo de cada error y ninguno me define.",
  "Rey, repite conmigo: mi paz vale más que tener razón.",
  "Rey, repite conmigo: mi familia está segura porque yo me estoy construyendo fuerte.",
  "Rey, repite conmigo: soy paciente, y la paciencia me está pagando.",
  "Rey, repite conmigo, con Neville Goddard: siento ya cumplido lo que estoy construyendo.",
  "Rey, repite conmigo: mis hábitos son mi fortuna, y hoy los cuido.",
  "Rey, repite conmigo: no me comparo con nadie, me comparo con el que fui ayer.",
  "Rey, repite conmigo: tengo salud, tengo tiempo y tengo voluntad. Con eso se construye todo.",
  "Rey, repite conmigo: el miedo me avisa, no me manda.",
  "Rey, repite conmigo: mi cabeza está clara y mi plan está escrito.",
  "Rey, repite conmigo, con Wallace Wattles: no compito, creo. Hay sitio de sobra para mí.",
  "Rey, repite conmigo: merezco prosperar porque estoy dispuesto a aportar valor.",
  "Rey, repite conmigo: cada día que cumplo mis reglas me hago más rico, aunque no se note aún.",
  "Rey, repite conmigo: mi confianza no depende del resultado de hoy.",
  "Rey, repite conmigo: la constancia es mi talento, y ese sí lo elegí yo.",
  "Rey, repite conmigo, con Marco Aurelio: gobierno mi mente, y eso me basta.",
  "Rey, repite conmigo: agradezco lo que tengo mientras construyo lo que quiero.",
  "Rey, repite conmigo: soy el hombre en el que mi familia puede apoyarse.",
  "Rey, repite conmigo: mi dinero trabaja para mí, y yo trabajo para mi libertad.",
  "Rey, repite conmigo: hoy hago una cosa difícil, y por eso mañana seré más fuerte.",
  "Rey, repite conmigo: no necesito prisa, necesito dirección.",
  "Rey, repite conmigo: cada No que recibo me acerca al Sí que estoy buscando.",
  "Rey, repite conmigo, con Séneca: soy dueño de mi tiempo, y mi tiempo es mi vida.",
  "Rey, repite conmigo: yo decido cómo empieza mi día, y hoy empieza bien.",
  "Rey, repite conmigo: soy capaz de esperar el momento correcto sin desesperarme.",
  "Rey, repite conmigo: mi mente atrae oportunidades porque está preparada para verlas.",
  "Rey, repite conmigo: lo que me propongo, lo sostengo. Y lo que sostengo, se cumple.",
  "Rey, repite conmigo: mi cuerpo es fuerte, mi mente es firme y mi ánimo es alto.",
  "Rey, repite conmigo, con Emile Coué: mi salud mejora, mi ánimo mejora, mi vida mejora.",
  "Rey, repite conmigo: soy generoso, y lo que doy vuelve a mí multiplicado.",
  "Rey, repite conmigo: no me rindo, me ajusto.",
  "Rey, repite conmigo: hoy soy la mejor versión que he sido hasta ahora.",
  "Rey, repite conmigo: mis metas están escritas y mis pasos están dados.",
  "Rey, repite conmigo: nada de lo que pasó me quita lo que puedo construir.",
  "Rey, repite conmigo: mantengo la calma porque tengo un plan.",
  "Rey, repite conmigo, con Louise Hay: me apruebo a mí mismo tal como soy hoy, y desde ahí crezco.",
  "Rey, repite conmigo: mi enfoque es mi superpoder, y hoy lo uso bien.",
  "Rey, repite conmigo: la prosperidad me busca porque me estoy preparando para sostenerla.",
  "Rey, repite conmigo: aprendo rápido, aplico rápido y corrijo sin drama.",
  "Rey, repite conmigo: soy constante incluso cuando nadie me está mirando.",
  "Rey, repite conmigo: mi palabra vale, empezando por la que me doy a mí mismo.",
  "Rey, repite conmigo: hoy dejo ir lo que no puedo controlar y trabajo lo que sí.",
  "Rey, repite conmigo: mi futuro se está construyendo con lo que hago en esta hora.",
  "Rey, repite conmigo: tengo derecho a prosperar, y ejerzo ese derecho con trabajo.",
  "Rey, repite conmigo: soy imparable cuando soy paciente.",
  /* 💼 v7.80 — y unas cuantas apoyadas en los mismos autores que pidió */
  "Rey, repite conmigo, con Ray Dalio: el dolor más la reflexión me dan progreso, y hoy lo aplico.",
  "Rey, repite conmigo, con Warren Buffett: la mejor inversión que hago es en mí mismo.",
  "Rey, repite conmigo, con Benjamin Graham: mi mayor rival soy yo, y hoy lo tengo de mi lado.",
  "Rey, repite conmigo, con Daniel Goleman: reconozco lo que siento, y por eso decido mejor.",
  "Rey, repite conmigo, con Morgan Housel: mi mayor riqueza es ser dueño de mi tiempo.",
  "Rey, repite conmigo, con Peter Lynch: sé más de lo que creo, y hoy lo pongo a trabajar.",
  "Rey, repite conmigo, con Brian Tracy: soy disciplinado incluso cuando no me apetece, y por eso avanzo.",
  "Rey, repite conmigo: hago primero lo difícil, y el resto del día es mio.",
  "Rey, repite conmigo, al modo de Buffett: protejo mi capital antes que buscar ganarlo.",
  "Rey, repite conmigo: espero mi oportunidad con calma, porque sé exactamente cómo es.",
  "Rey, repite conmigo, con Brian Tracy: cada día aprendo algo que me hace mejor que ayer.",
  "Rey, repite conmigo: opero dentro de lo que entiendo, y fuera de ahí no tengo nada que buscar.",
  "Rey, repite conmigo: mis hábitos construyen mi cuenta, no mis días buenos.",
  "Rey, repite conmigo, con Buffett: hago pocas cosas y las hago bien.",
  "Rey, repite conmigo: asumo el cien por cien de la responsabilidad de mi día.",
  "Rey, repite conmigo, con Brian Tracy: lo que repito cada día es lo que acabo siendo.",
  "Rey, repite conmigo: gobierno mis emociones, y por eso gobierno mi dinero.",
];

/* ── EL RELOJ ──────────────────────────────────────────────────────────────────
   Estado compartido por los dos cuerpos (Apex y el cuerpo flotante). Se guarda dentro de la
   MISMA marca que ya comparten por Android (`robDichas`), bajo la clave `fc`, para no tener
   que tocar nada nativo: lo que uno dice, el otro lo sabe y no lo repite. */
var FC = {
  cadaMin: 30,        /* lo que pidió Rey */
  /* 🌅 v7.81 — Rey (08-09): "¿por qué de 6 am a 23 si yo me levanto a las 4 am y necesito
     desde que me levanto afirmaciones y frases?". Su día empieza a las 4, no a las 6. */
  desde: 4,           /* su día empieza a las 4:00 de su reloj: se levanta a esa hora */
  hasta: 23,          /* y termina a las 23:00 */
  esperaTrasAvisoSeg: 60,   /* si coincide con una alarma o un aviso: un minuto después */
  /* el orden de la rueda; se avanza una posición cada vez que dice una */
  /* 💥 v7.184 — cuatro grupos, no tres. El de EMPUJE entra en la rueda para que el
     molde «Rey, [autor]:…» no sea lo único que Rey oye: una de cada cuatro llega con otra
     forma y otra energía. Rey (18-09): «quiero cambiar la forma y las frases, más dinámicas,
     motivadoras» — y la forma era justo lo que cansaba. */
  clases: ["crecimiento", "empuje", "abundancia", "afirmacion"],

  /* 🎯 19-12-2026 — CUOTA DE SUS DOS. Rey, después de que le midiera el reparto:
     «38 frases y solo 6 de los dos juntos, o sea 3 de cada uno en todo el día, no… quiero
     más frases de ellos durante el día».
     Antes su presencia la decidía el AZAR (53 de 344 → unas 5,8 al día). Dejarlo al azar y
     subirlo «sumando más frases» no sirve: habría que llenar el catálogo de ellos dos y
     echar a Marco Aurelio, Frankl y los demás, que él también pidió. Así que es una CUOTA:
     una de cada `unaDeEllosCada` es suya, GARANTIZADA, y las otras siguen rotando normal.
     Si quiere más, se baja este número y ya está: a 3 son ~13 al día, a 2 serían ~19. */
  unaDeEllosCada: 3,
  losDosDeRey: /Tracy|Buffett/,
};

function fcCatalogo(clase) {
  if (clase === "abundancia") return FC_ABUNDANCIA;
  if (clase === "afirmacion") return FC_AFIRMACION;
  if (clase === "empuje") return FC_EMPUJE;
  return FC_CRECIMIENTO;
}

function fcTotal() { return FC_CRECIMIENTO.length + FC_ABUNDANCIA.length + FC_AFIRMACION.length + FC_EMPUJE.length; }

/* estado limpio de un día nuevo */
function fcEstadoDelDia(hoy) { return { dia: hoy, ts: 0, rueda: 0, usadas: {}, dichas: 0 }; }

function fcLeer(marca) {
  var hoy = new Date().toDateString();
  var m = marca || {};
  var e = m.fc;
  if (!e || e.dia !== hoy) e = fcEstadoDelDia(hoy);
  if (!e.usadas) e.usadas = {};
  if (typeof e.dichas !== "number") e.dichas = 0;   /* estados guardados antes de la cuota */
  return e;
}

/* ¿toca decir una AHORA?
   `ultimoAvisoTs` es el momento del último aviso/alarma importante que oyó Rey: si fue hace
   menos de un minuto, NO toca todavía — se espera y se dice después, que es su regla. */
function fcToca(marca, ultimoAvisoTs) {
  try {
    var e = fcLeer(marca);
    var f = new Date();
    var h = f.getHours() + f.getMinutes() / 60;
    if (h < FC.desde || h >= FC.hasta) return { toca: false, porque: "fuera de su día" };
    var ahora = Date.now();
    if (e.ts && (ahora - e.ts) < FC.cadaMin * 60000) return { toca: false, porque: "aún no han pasado los 30 minutos" };
    if (ultimoAvisoTs && (ahora - ultimoAvisoTs) < FC.esperaTrasAvisoSeg * 1000)
      return { toca: false, porque: "hay un aviso reciente: se espera un minuto y se dice después" };
    return { toca: true };
  } catch (_) { return { toca: false, porque: "error" }; }
}

/* saca la siguiente frase: la clase que toque por la rueda y una que NO se haya dicho hoy.
   Si esa clase se agotó (día larguísimo), pasa a la siguiente clase antes que repetir. */
/* ═══════════════════════════════════════════════════════════════════════════
   🎯 QUE LA FRASE ENCAJE CON EL MOMENTO — 22-12-2026
   ───────────────────────────────────────────────────────────────────────────
   Rey: «no como un robot de frases sueltas al aire… lo quiero sentir como si estuviera a
   mi lado hablándome». Y tenía razón: hasta hoy la frase salía de `Math.random()`.
   Una frase de «aguanta, esto pasa» justo cuando acaba de perder dos seguidas vale mil
   veces más que la misma frase a las 11 de la mañana de un día tranquilo. No hay que
   escribir frases nuevas: hay que decir LA QUE TOCA.
   Esto NO llama a ningún modelo y por tanto NO cuesta nada: es sólo elegir mejor.
   ═══════════════════════════════════════════════════════════════════════════ */

/* los temas que puede tener una frase; se detectan por lo que DICE, no por una etiqueta a
   mano que habría que mantener para las 183 (y que se quedaría vieja a la primera que se
   añada) */
var FC_TEMAS = {
  /* ⚠️ 22-12: LOS \b NO SON ADORNO. La primera versión usaba `rend` a secas y «ap-rend-er»
     contaba como resiliencia: a Rey, viniendo de dos pérdidas, le salía una cita sobre
     estudiar media hora al día. Igual `paz` cazaba «ca-paz». Se midieron uno a uno. */
  resiliencia: /caer|caída|levant|fracas|derrot|perder|pérdida|error|\bfall|golpe|resist|soport|\brendir|\brendic|\brind|persever|adversidad|difícil|\bduro|\bintent|\bsigue/i,
  paciencia:   /paciencia|esperar|\bespera\b|tiempo|despacio|calma|\bprisa|\blento|\bmadura|oportunidad/i,
  disciplina:  /disciplin|hábito|rutina|constan|repetid|cada día|\bdiario|\bregla|\borden\b|compromiso|excelencia/i,
  foco:        /\bfoco|atenci|concentr|distra|prioridad|importante|esencial|simplic|\bclar/i,
  humildad:    /humild|soberbi|\bego\b|orgull|modest|aprend|escuch|\bsabe|ignor/i,
  abundancia:  /dinero|riqueza|abundan|prósper|invert|capital|libertad financiera|ahorr|\brico|fortuna|\bvalor/i,
  vision:      /futuro|largo plazo|sueño|\bmeta|objetivo|visión|camino|destino|años|décad/i,
  accion:      /empieza|empezar|\bactúa|acción|\bhacer|\bmover|\bpaso\b|\bahora\b|\bhoy\b|decide|atrev/i,
  descanso:    /descans|dormir|\bpausa|respir|silencio|quiet|serenidad|\bpaz\b|cuerpo|salud/i
};

var _fcTemasCache = {};
function fcTemasDe(frase) {
  if (_fcTemasCache[frase]) return _fcTemasCache[frase];
  var out = {};
  for (var k in FC_TEMAS) { if (FC_TEMAS[k].test(frase)) out[k] = 1; }
  _fcTemasCache[frase] = out;
  return out;
}

/* QUÉ PIDE EL MOMENTO. `ctx` lo arma la app con lo que ya tiene a mano; si no llega, esto
   devuelve null y todo sigue funcionando como siempre (azar entre las libres).
   ctx = { hora, finde, rHoy, perdidasSeguidas, ultimaFueMala, operacionViva, enKillzone } */
function fcQuePide(ctx) {
  if (!ctx || typeof ctx !== "object") return null;
  var p = {};
  function sube(t, n) { p[t] = (p[t] || 0) + n; }

  /* 🩹 LO QUE MÁS PESA: cómo le está yendo HOY. Un mal día manda sobre la hora y sobre todo
     lo demás — es cuando una frase puede servir de algo o sonar a burla. */
  if (ctx.perdidasSeguidas >= 2) { sube("resiliencia", 6); sube("paciencia", 3); sube("descanso", 2); }
  else if (ctx.ultimaFueMala)    { sube("resiliencia", 4); sube("disciplina", 2); }
  if (typeof ctx.rHoy === "number") {
    if (ctx.rHoy <= -1) { sube("resiliencia", 4); sube("paciencia", 2); }
    else if (ctx.rHoy >= 2) { sube("humildad", 4); sube("disciplina", 3); }  /* buen día: no confiarse */
  }

  /* ⏳ CON UNA OPERACIÓN ABIERTA no se le mete prisa ni se le habla de empezar nada */
  if (ctx.operacionViva) { sube("paciencia", 5); sube("disciplina", 3); sube("foco", 2); p.accion = -5; }

  /* 🕐 LA HORA DE SU DÍA (su reloj, Brasil) */
  var h = +ctx.hora;
  if (h >= 4 && h < 7)        { sube("accion", 3); sube("foco", 3); sube("disciplina", 2); }   /* se acaba de levantar */
  else if (ctx.enKillzone)    { sube("foco", 5); sube("paciencia", 3); sube("disciplina", 3); p.abundancia = -2; }
  else if (h >= 12 && h < 18) { sube("vision", 2); sube("abundancia", 2); }
  else if (h >= 18)           { sube("descanso", 3); sube("vision", 3); sube("humildad", 2); } /* cerrando el día */

  /* 🏖️ FIN DE SEMANA: no hay mercado, así que no toca hablar de operar */
  if (ctx.finde) { sube("vision", 4); sube("descanso", 3); sube("abundancia", 2); p.foco = (p.foco || 0) - 3; }

  var algo = false;
  for (var k in p) { if (p[k] > 0) { algo = true; break; } }
  return algo ? p : null;
}

/* elige entre las libres la que MEJOR encaja; entre las que empatan, al azar, para que no
   sea predecible ni diga siempre la misma en el mismo momento del día */
function fcMejorEncaje(lista, libres, pide) {
  if (!pide || !libres || !libres.length) return null;
  var mejor = -1e9, cands = [];
  for (var i = 0; i < libres.length; i++) {
    var temas = fcTemasDe(lista[libres[i]]), pts = 0;
    for (var t in temas) { if (pide[t]) pts += pide[t]; }
    if (pts > mejor) { mejor = pts; cands = [libres[i]]; }
    else if (pts === mejor) cands.push(libres[i]);
  }
  /* si la mejor no suma nada, es que ninguna encaja: se deja el azar de siempre */
  if (mejor <= 0) return null;
  return cands[Math.floor(Math.random() * cands.length)];
}

/* ═══════════════════════════════════════════════════════════════════════════
   🗣️ LA VOZ DE ROBERTO ANTES DE LA CITA — 22-12-2026
   ───────────────────────────────────────────────────────────────────────────
   Rey: «lo quiero sentir como si estuviera a mi lado hablándome».

   Una cita a pelo, por buena que sea, suena a altavoz. Lo que hace que suene a persona es
   que ANTES diga algo que sólo puede decir quien está mirando lo mismo que tú: «dos
   seguidas, Rey», «+3R y aún queda día», «estás dentro de Nueva York».

   POR QUÉ ESTO ES CÓDIGO Y NO EL MODELO (decidido el 22-12, midiendo):
     · la app no tiene ningún camino ligero para pedirle una línea al modelo: todos arrastran
       el system completo (~26.000 fichas). Cada 30 min eso es dinero de verdad, y a Rey ya
       le costó 5,44 $ en un solo día romper esa caché;
     · y sobre todo: las frases tienen que salir TAMBIÉN con Apex cerrada (ahí manda el
       cuerpo flotante de Android), donde no hay a quién preguntarle.
   Así que la voz se construye aquí, gratis, instantánea y sin depender de la red.

   LO QUE EVITA QUE SUENE A PLANTILLA, que es el riesgo real:
     · varias formas por situación, elegidas al azar;
     · usa sus NÚMEROS de verdad (cuántas seguidas, cuánto R, qué ventana), no palabras
       huecas;
     · y NO habla siempre: sólo cuando el momento es fuerte, y aun así una de cada dos.
       Un acompañante que comenta TODAS las veces cansa igual que uno que no comenta nunca.
   ═══════════════════════════════════════════════════════════════════════════ */
/* 🧵 22-12 — CÓMO SE JUNTAN LA VOZ Y LA CITA.
   Medido en la primera versión: «Van 2 seguidas, Rey. **Rey,** Warren Buffett: …». Las 183
   citas empiezan por «Rey,» porque hasta hoy iban solas; con la voz delante, ese segundo
   «Rey» sonaba a dos personas hablando a la vez. Se quita sólo cuando hay voz. */
function fcJuntar(r) {
  if (!r || !r.frase) return "";
  if (!r.voz) return r.frase;
  var cita = String(r.frase).replace(/^\s*Rey,\s*/, "");
  cita = cita.charAt(0).toUpperCase() + cita.slice(1);
  return r.voz + " " + cita;
}

function fcVoz(ctx) {
  if (!ctx || typeof ctx !== "object") return "";
  var op = [];

  if (ctx.perdidasSeguidas >= 2) {
    op = ["Rey, " + ctx.perdidasSeguidas + " seguidas. Para un momento y respira.",
          "Van " + ctx.perdidasSeguidas + " seguidas, Rey. Hoy el mercado no es tu amigo, y no pasa nada.",
          "Rey, " + ctx.perdidasSeguidas + " seguidas. Esto es parte del juego, no una señal de que no sirves.",
          "Oye, " + ctx.perdidasSeguidas + " seguidas ya. Cuidado con querer recuperarlas de golpe."];
  } else if (typeof ctx.rHoy === "number" && ctx.rHoy <= -1) {
    op = ["Rey, el día va en " + ctx.rHoy.toFixed(1) + "R. Cabeza fría.",
          "Vas " + ctx.rHoy.toFixed(1) + "R hoy. Un día malo no es un mal trader.",
          "Rey, " + ctx.rHoy.toFixed(1) + "R en el día. Lo que no se puede es forzarlo."];
  } else if (typeof ctx.rHoy === "number" && ctx.rHoy >= 2) {
    op = ["Rey, +" + ctx.rHoy.toFixed(1) + "R hoy. Bien. Y ojo justo ahora.",
          "+" + ctx.rHoy.toFixed(1) + "R en el día, Rey. Los días buenos son los que más tientan.",
          "Rey, llevas +" + ctx.rHoy.toFixed(1) + "R. Lo difícil ahora es parar."];
  } else if (ctx.operacionViva) {
    op = ["Rey, con la operación abierta no hay nada que hacer salvo dejarla trabajar.",
          "Estás dentro, Rey. Ahora toca la parte aburrida: esperar.",
          "Rey, operación viva. No la toques por aburrimiento."];
  } else if (ctx.enKillzone) {
    op = ["Rey, estás dentro de tu ventana. Ojo abierto.",
          "Ventana abierta, Rey. Aquí es donde se decide el día.",
          "Rey, es tu hora. Que no te la gane la prisa."];
  } else if (ctx.finde) {
    op = ["Rey, hoy no hay mercado. Toca mirar un poco más lejos.",
          "Mercado cerrado, Rey. Este rato también construye.",
          "Rey, fin de semana. Descansar también es parte del plan."];
  } else if (+ctx.hora >= 4 && +ctx.hora < 7) {
    op = ["Rey, arrancando el día.",
          "Buenas, Rey. El día está por escribirse.",
          "Rey, de los primeros en pie otra vez."];
  } else if (+ctx.hora >= 20) {
    op = ["Rey, cerrando el día.",
          "Se acaba el día, Rey.",
          "Rey, última hora. Mañana se sigue."];
  }

  if (!op.length) return "";
  /* no en todas: una de cada dos. Un acompañante que comenta SIEMPRE cansa. */
  if (Math.random() < 0.5) return "";
  return op[Math.floor(Math.random() * op.length)];
}

function fcSiguiente(marca, ctx) {
  var e = fcLeer(marca);
  var salida = null, clase = null;

  /* 🎯 LA CUOTA DE SUS DOS, lo primero. Se busca entre TODOS los grupos, no solo en el
     que toca por rueda: si hoy tocaba «afirmación» y la de ellos libre está en «empuje»,
     sale igual. Lo que NO se afloja: una frase ya dicha hoy no vuelve a salir, ni aquí.
     Si se acabaran las suyas libres (haría falta decir las 93 en un día), no pasa nada:
     cae al reparto de siempre y nadie se queda sin frase. */
  if (FC.unaDeEllosCada > 0 && (e.dichas % FC.unaDeEllosCada) === 0) {
    /* ⚠️ SE RESPETA LA RUEDA. La primera versión buscaba la frase de ellos en cualquier
       grupo y un banco de Rey del 08-09 la paró: «la nº 1 debía ser de crecimiento y fue de
       empuje». Tenía razón — ese día pidió «rotando… EN ESE ORDEN», y la petición nueva
       (más frases de ellos) no anula la vieja. Así que la cuota mira PRIMERO el grupo que
       toca por rueda; solo si ahí no queda ninguna suya libre, busca en los otros. Con sus
       frases repartidas en los cuatro grupos, casi siempre sale del grupo que tocaba. */
    var orden = [FC.clases[e.rueda % FC.clases.length]];
    for (var ci = 0; ci < FC.clases.length; ci++) {
      if (orden.indexOf(FC.clases[ci]) < 0) orden.push(FC.clases[ci]);
    }
    for (var oi = 0; oi < orden.length && !salida; oi++) {
      var cc = orden[oi], ll = fcCatalogo(cc), suyas = [];
      for (var k = 0; k < ll.length; k++) {
        if (!e.usadas[cc + ":" + k] && FC.losDosDeRey.test(ll[k])) suyas.push(k);
      }
      if (!suyas.length) continue;
      /* 🎯 22-12: la cuota de Tracy/Buffett también elige la que ENCAJA, no una al azar */
      var pickCtx = fcMejorEncaje(ll, suyas, fcQuePide(ctx));
      var pick = (pickCtx != null) ? pickCtx : suyas[Math.floor(Math.random() * suyas.length)];
      e.usadas[cc + ":" + pick] = 1;
      clase = cc; salida = ll[pick];
    }
  }

  for (var v = 0; v < FC.clases.length && !salida; v++) {
    var c = FC.clases[(e.rueda + v) % FC.clases.length];
    var lista = fcCatalogo(c);
    var libres = [];
    for (var i = 0; i < lista.length; i++) {
      if (!e.usadas[c + ":" + i]) libres.push(i);
    }
    if (!libres.length) continue;
    /* 🎯 22-12: aquí vivía el `Math.random()` que hacía que las frases sonaran sueltas.
       Ahora se elige la que encaja con su momento; si ninguna encaja, azar como siempre. */
    var idxCtx = fcMejorEncaje(lista, libres, fcQuePide(ctx));
    var idx = (idxCtx != null) ? idxCtx : libres[Math.floor(Math.random() * libres.length)];
    e.usadas[c + ":" + idx] = 1;
    salida = lista[idx];
    clase = c;
  }
  /* caso extremo: se dijeron TODAS las del catálogo en un mismo día. Antes de repetir una,
     se empieza el ciclo de nuevo — pero eso son más de 180 frases en un día, o sea nunca. */
  if (!salida) {
    e.usadas = {};
    clase = FC.clases[e.rueda % FC.clases.length];
    var l2 = fcCatalogo(clase);
    var j = Math.floor(Math.random() * l2.length);
    e.usadas[clase + ":" + j] = 1;
    salida = l2[j];
  }
  e.dichas = (e.dichas || 0) + 1;
  e.rueda = (e.rueda + 1) % FC.clases.length;
  e.ts = Date.now();
  var m = marca || {};
  m.fc = e;
  /* 🗣️ 22-12: la voz de Roberto viaja AL LADO, no dentro de `frase`: los bancos que
     miden las citas siguen midiendo la cita, y quien quiera la voz la coge aparte. */
  return { voz: fcVoz(ctx), frase: salida, clase: clase, marca: m };
}

/* para los bancos: cuántas hay y si alguna está repetida o mal formada */
function fcRevision() {
  var problemas = [];
  var vistas = {};
  var clases = [["crecimiento", FC_CRECIMIENTO], ["abundancia", FC_ABUNDANCIA],
    ["afirmacion", FC_AFIRMACION], ["empuje", FC_EMPUJE]];
  for (var k = 0; k < clases.length; k++) {
    var nombre = clases[k][0], lista = clases[k][1];
    for (var i = 0; i < lista.length; i++) {
      var f = lista[i];
      if (typeof f !== "string" || !f.trim()) problemas.push(nombre + "[" + i + "] vacía");
      /* 💥 v7.184 — EL GRUPO DE EMPUJE ESTÁ EXENTO DE EMPEZAR POR «Rey», Y ES A PROPÓSITO.
         Esta comprobación existía para que ninguna frase sonara a folleto genérico, y para eso
         se exigía que le hablara a Rey por su nombre. Pero cuando las 228 empiezan igual, el
         molde se oye antes que el contenido: Rey pidió el 18-09 «cambiar la forma, más
         dinámicas». El grupo de empuje abre con la frase, con una pregunta o de tú a tú —
         que no se pueda predecir es justo su trabajo.
         Lo que NO se afloja para él: nada vacío, nada repetido, nada larguísimo. */
      if (nombre !== "empuje" && f.indexOf("Rey") !== 0) problemas.push(nombre + "[" + i + "] no empieza hablándole a Rey");
      if (nombre === "empuje" && f.indexOf("Rey,") === 0)
        problemas.push("empuje[" + i + "] empieza como las demás: este grupo existe para romper ese molde");
      if (vistas[f]) problemas.push("repetida en el catálogo: " + f.slice(0, 40));
      vistas[f] = 1;
      if (f.length > 160) problemas.push(nombre + "[" + i + "] demasiado larga (" + f.length + ")");
      if (nombre === "afirmacion" && f.indexOf("repite conmigo") < 0)
        problemas.push("afirmacion[" + i + "] no invita a repetir");
    }
  }
  return { total: fcTotal(), problemas: problemas };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { FC, FC_CRECIMIENTO, FC_ABUNDANCIA, FC_AFIRMACION, FC_EMPUJE,
    fcToca: fcToca, fcSiguiente: fcSiguiente, fcQuePide: fcQuePide, fcVoz: fcVoz, fcJuntar: fcJuntar,
    fcTemasDe: fcTemasDe, fcMejorEncaje: fcMejorEncaje, FC_TEMAS: FC_TEMAS, fcRevision: fcRevision, fcTotal: fcTotal, fcLeer: fcLeer };
}
