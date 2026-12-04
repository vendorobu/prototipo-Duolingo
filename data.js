/* ==========================================================================
   YO VIVO EN GRATITUD — BASE DE DATOS (7 CAMINOS · 21 CÁPSULAS · 105 LECCIONES)
   Inspirado en "El Poder de la Gratitud" y regulación emocional cotidiana
   ========================================================================== */

const MOOD_OPTIONS = [
  { id: 'calma', emoji: '🌿', label: 'Calma', reply: 'Gracias por notarlo. Aprovechemos esta serenidad para entrenar tu mirada.' },
  { id: 'cansancio', emoji: '😮‍💨', label: 'Cansancio', reply: 'Tiene sentido sentirte así. Hoy iremos sin prisa y con cero exigencia.' },
  { id: 'inquietud', emoji: '🌊', label: 'Inquietud', reply: 'Notar la inquietud ya es un paso regulador. No hace falta resolverla ahora mismo.' },
  { id: 'frustracion', emoji: '🔥', label: 'Frustración', reply: 'Validado. La frustración suele avisar que algo importante te importa o te sobrepasó.' },
  { id: 'entusiasmo', emoji: '☀️', label: 'Entusiasmo', reply: 'Qué bueno registrarlo. Observar lo que nos energiza también entrena la mente.' }
];

const PATH_DEFINITIONS = [
  {
    id: 1,
    code: 'C1',
    title: 'Despertar la Mirada Agradecida',
    subtitle: 'El poder de notar lo que ya sostiene tu día',
    colorMain: '#4E9A68',
    colorDark: '#38774E',
    colorLight: '#E8F5EC',
    mascotMsg: '¡Hola! Completa las 5 lecciones de cada cápsula para encender tu Cápsula Dorada.',
    guideIntro: 'El poder de la gratitud comienza al salir del piloto automático. No se trata de fingir alegría, sino de entrenar la atención para ver lo que también existe en tu día.',
    guideBullets: [
      '• Cada cápsula tiene 5 lecciones/talleres prácticos.',
      '• Al terminar las 5 lecciones de una cápsula, ganas tu Cápsula Dorada.',
      '• Si eliges una respuesta no reguladora, la repasamos al final sin castigos.'
    ],
    capsules: [
      {
        id: 'cap-1-1',
        icon: '🌅',
        title: 'Despertar sin Prisa',
        subtitle: 'Primeros minutos y claridad emocional',
        lessons: [
          {
            id: '1.1.1',
            kind: 'Micro-lección',
            icon: '☀️',
            title: 'De la alarma al presente',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada forma de empezar la mañana con su efecto cotidiano:',
            pairs: [
              { left: 'Revisar preocupaciones antes de abrir los ojos', right: 'Activa tensión temprana' },
              { left: 'Tomar un respiro consciente en la cama', right: 'Abre espacio mental' },
              { left: 'Nombrar un detalle simple del cuarto', right: 'Ancla en el presente' }
            ],
            matchInsight: 'Empezar con una micro-pausa cambia el tono desde el que miras el resto de la jornada.',
            scenario: 'Suena la alarma y ya recuerdas tres pendientes pesados. ¿Qué respuesta es más reguladora?',
            options: [
              { text: 'Respirar hondo, notar el cansancio real y elegir un solo primer paso amable.', adaptive: true, feedback: '¡Muy bien! Reconocer lo que sientes sin castigarte ordena la mañana.' },
              { text: 'Castigarme mentalmente por no haber dormido más.', adaptive: false, feedback: 'La culpa matutina gasta energía antes de empezar. Vamos a repasarla al final.' },
              { text: 'Saltar de golpe a mirar noticias tensas.', adaptive: false, feedback: 'Cargar tensión externa de inmediato eleva el estrés. Lo veremos en el repaso.' }
            ],
            gratitudeSuggestions: ['poder abrir los ojos hoy', 'la suavidad de mi almohada', 'un momento de calma al despertar'],
            bridgeAction: 'Mañana, antes de tocar el teléfono, haz una respiración lenta y nombra una cosa simple.'
          },
          {
            id: '1.1.2',
            kind: 'Taller',
            icon: '🧭',
            title: '¿Enojo o saturación?',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Distinguir la emoción exacta evita reaccionar a ciegas. Une cada señal:',
            pairs: [
              { left: 'Me molesta cualquier ruido leve', right: 'Saturación acumulada' },
              { left: 'Siento rabia ante una falta de respeto', right: 'Límite vulnerado' },
              { left: 'Siento vacío al recordar un cierre', right: 'Nostalgia' }
            ],
            matchInsight: 'Poner nombre preciso a lo que sientes reduce la intensidad del impulso.',
            scenario: 'Sientes irritabilidad súbita a media mañana. ¿Cuál es el primer paso más sano?',
            options: [
              { text: 'Estallar con quien esté cerca.', adaptive: false, feedback: 'Descargar en otro no alivia el fondo del malestar. Lo repasaremos al cierre.' },
              { text: 'Preguntarme si estoy cansado o si necesito poner un límite claro.', adaptive: true, feedback: '¡Exacto! Distinguir necesidad y emoción te da elección.' },
              { text: 'Tragarme todo y fingir que nada pasa.', adaptive: false, feedback: 'Callar por presión interna suele acumular resentimiento. Volveremos a esto.' }
            ],
            gratitudeSuggestions: ['darme cuenta de mi irritación', 'tener agua fresca cerca', 'poder hacer una pausa breve'],
            bridgeAction: 'Hoy pregúntate 3 segundos: "¿Estoy enojado o estoy cansado?"'
          },
          {
            id: '1.1.3',
            kind: 'Micro-lección',
            icon: '🫀',
            title: 'El cuerpo habla primero',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada pista física con el estado que suele acompañar:',
            pairs: [
              { left: 'Mandíbula apretada', right: 'Esfuerzo o tensión retenida' },
              { left: 'Suspiro profundo', right: 'Descarga o alivio' },
              { left: 'Nudo en el estómago', right: 'Inquietud o anticipación' }
            ],
            matchInsight: 'Tu cuerpo es un radar temprano de bienestar o sobrecarga.',
            scenario: 'Notas los hombros subidos mientras trabajas o estudias. ¿Qué haces?',
            options: [
              { text: 'Bajar los hombros, soltar la mandíbula y exhalar suave.', adaptive: true, feedback: '¡Gran hábito! Una exhalación larga calma el sistema nervioso.' },
              { text: 'Exigirme aguantar hasta terminar todo.', adaptive: false, feedback: 'Ignorar el cuerpo suele pasar factura más tarde. Lo repasaremos.' },
              { text: 'Culparme por estar tenso.', adaptive: false, feedback: 'Juzgar la tensión agrega más tensión. Practiquémoslo de nuevo al final.' }
            ],
            gratitudeSuggestions: ['que mi cuerpo me avise a tiempo', 'poder estirar el cuello', 'respirar aire fresco'],
            bridgeAction: 'Suelta los hombros cada vez que cambies de tarea hoy.'
          },
          {
            id: '1.1.4',
            kind: 'Taller',
            icon: '🌗',
            title: 'Sentir dos cosas a la vez',
            duration: '2 min',
            ce: 15,
            matchIntro: 'En la vida real conviven emociones distintas. Une cada combinación:',
            pairs: [
              { left: 'Alegría por un paso nuevo + temor a lo desconocido', right: 'Ilusión con cautela' },
              { left: 'Cariño por alguien + cansancio por ayudar', right: 'Afecto con fatiga' },
              { left: 'Alivio tras un cierre + tristeza suave', right: 'Transición emocional' }
            ],
            matchInsight: 'Cambiar el "pero" por un "y" amplía tu comprensión sin negar nada.',
            scenario: 'Estás feliz por un plan pero cansado por la semana. ¿Cómo lo expresas mejor?',
            options: [
              { text: 'Decir que no tengo derecho a estar cansado porque es algo bueno.', adaptive: false, feedback: 'Negar una parte de lo que sientes no la desaparece. Lo repasaremos.' },
              { text: 'Reconocer: "Me alegra el plan Y también noto mi cansancio".', adaptive: true, feedback: '¡Excelente! Sostener ambas verdades es madurez emocional.' },
              { text: 'Cancelar todo por culpa de sentirme así.', adaptive: false, feedback: 'A veces basta bajar el ritmo sin borrar lo valioso. Lo veremos al final.' }
            ],
            gratitudeSuggestions: ['poder sentir matices reales', 'un momento de ternura conmigo', 'tener planes que me importan'],
            bridgeAction: 'Usa hoy la frase: "Siento ____ Y también agradezco ____".'
          },
          {
            id: '1.1.5',
            kind: 'Taller de Cierre',
            icon: '✨',
            title: 'Cierre consciente del día',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada práctica nocturna con lo que aporta:',
            pairs: [
              { left: 'Anotar un detalle concreto del día', right: 'Cierra con perspectiva' },
              { left: 'Soltar pendientes que no se resuelven hoy', right: 'Libera la mente' },
              { left: 'Aceptar el día tal como fue', right: 'Cultiva paz realista' }
            ],
            matchInsight: 'Al completar esta 5.ª lección, tu primera cápsula se vuelve Dorada.',
            scenario: 'Termina el día y solo lograste resolver lo básico. ¿Cómo cierras?',
            options: [
              { text: 'Repasar solo lo que faltó hacer y dormir frustrado.', adaptive: false, feedback: 'Cerrar solo con el déficit alimenta el desánimo. Lo repasaremos.' },
              { text: 'Reconocer lo que sí sostuve hoy y agradecer un detalle real.', adaptive: true, feedback: '¡Hermoso cierre! Lo básico bien cuidado también cuenta.' },
              { text: 'Quedarme desvelado dándole vueltas al mañana.', adaptive: false, feedback: 'El descanso nocturno repara mejor cuando soltamos control. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['haber llegado al final del día', 'un instante de paz hoy', 'la oportunidad de descansar'],
            bridgeAction: 'Al acostarte hoy, nombra una cosa pequeña que sí estuvo bien.'
          }
        ]
      },
      {
        id: 'cap-1-2',
        icon: '🔍',
        title: 'La Lupa de lo Concreto',
        subtitle: 'De frases vagas a gratitud específica',
        lessons: [
          {
            id: '1.2.1',
            kind: 'Micro-lección',
            icon: '🔎',
            title: 'Adiós al piloto automático',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une la frase vaga con su versión concreta:',
            pairs: [
              { left: '"Agradezco todo"', right: '"Agradezco el café tibio de esta mañana"' },
              { left: '"Agradezco mi familia"', right: '"Agradezco la llamada corta de mi mamá"' },
              { left: '"Agradezco el trabajo"', right: '"Agradezco haber terminado ese informe"' }
            ],
            matchInsight: 'La gratitud específica crea una imagen clara y real en tu memoria.',
            scenario: 'Quieres agradecer algo de hoy pero sientes que escribes por costumbre. ¿Qué haces?',
            options: [
              { text: 'Escribir una frase genérica sin pensarla.', adaptive: false, feedback: 'El piloto automático pasa de largo. Lo repasaremos al final.' },
              { text: 'Elegir un momento exacto y describir qué ocurrió.', adaptive: true, feedback: '¡Así es! Lo concreto despierta gratitud genuina.' },
              { text: 'Dejarlo en blanco y sentir culpa.', adaptive: false, feedback: 'Sin culpa: basta un detalle pequeño. Practiquémoslo de nuevo al cierre.' }
            ],
            gratitudeSuggestions: ['un sabor que disfruté hoy', 'una frase amable que escuché', 'un minuto de tranquilidad'],
            bridgeAction: 'Escribe hoy una gratitud con nombre, lugar o momento exacto.'
          },
          {
            id: '1.2.2',
            kind: 'Taller',
            icon: '☕',
            title: 'Saborear 20 segundos',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Saborear es detenerse a disfrutar lo bueno mientras ocurre. Une cada acción:',
            pairs: [
              { left: 'Dejar el celular a un lado al comer', right: 'Atención plena al sabor' },
              { left: 'Escuchar una canción favorita sin prisa', right: 'Disfrute consciente' },
              { left: 'Sentir el sol o la brisa un momento', right: 'Conexión sensorial' }
            ],
            matchInsight: 'No necesitas horas libres: 20 segundos de atención plena nutren el ánimo.',
            scenario: 'Estás tomando algo que te gusta mientras revisas mensajes apurado. ¿Qué eliges?',
            options: [
              { text: 'Pausar 20 segundos, mirar la taza y saborear con calma.', adaptive: true, feedback: '¡Qué buen reset! Pequeñas pausas cambian el ritmo del día.' },
              { text: 'Tragar rápido para seguir scrolleando.', adaptive: false, feedback: 'La prisa borra el disfrute. Lo veremos en el repaso.' },
              { text: 'Pensar que disfrutar un segundo es perder tiempo.', adaptive: false, feedback: 'Disfrutar lo sano recarga energía. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['20 segundos de calma real', 'el aroma o sabor de algo rico', 'un respiro en medio de la tarea'],
            bridgeAction: 'Haz hoy una pausa de 20 segundos saboreando algo cotidiano.'
          },
          {
            id: '1.2.3',
            kind: 'Micro-lección',
            icon: '🫧',
            title: 'Lo que funciona en silencio',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Muchas cosas nos ayudan sin hacer ruido. Únelas:',
            pairs: [
              { left: 'Un trayecto sin tráfico pesado', right: 'Tiempo ganado sin estrés' },
              { left: 'Conexión estable para estudiar o trabajar', right: 'Continuidad práctica' },
              { left: 'Una prenda cómoda en día fresco', right: 'Confort silencioso' }
            ],
            matchInsight: 'Notar lo que funciona evita vivir solo pendiente de lo que falla.',
            scenario: 'Un trámite que parecía complicado salió a la primera. ¿Cómo reaccionas?',
            options: [
              { text: 'Pasar directo a otra queja sin reconocer el alivio.', adaptive: false, feedback: 'Ignorar lo que salió bien refuerza el sesgo negativo. Lo repasaremos.' },
              { text: 'Notar el alivio y agradecer que fluyó sin tropiezos.', adaptive: true, feedback: '¡Excelente! Celebrar lo que fluye fortalece la calma.' },
              { text: 'Desconfiar pensando que algo malo vendrá luego.', adaptive: false, feedback: 'Anticipar problemas daña el presente. Practiquémoslo al final.' }
            ],
            gratitudeSuggestions: ['algo que salió bien hoy', 'un trayecto o tarea sin contratiempos', 'contar con lo necesario para hoy'],
            bridgeAction: 'Identifica hoy una cosa que funcionó sin darte problemas.'
          },
          {
            id: '1.2.4',
            kind: 'Taller',
            icon: '🧩',
            title: 'Pequeñas victorias reales',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada paso pequeño con su valor:',
            pairs: [
              { left: 'Responder un mensaje pendiente difícil', right: 'Alivio de carga mental' },
              { left: 'Ordenar un rincón del escritorio', right: 'Sensación de orden' },
              { left: 'Tomar agua cuando sentía sed', right: 'Autocuidado básico' }
            ],
            matchInsight: 'Los grandes cambios se sostienen con micro-pasos visibles.',
            scenario: 'Solo pudiste avanzar un 20% de una tarea grande. ¿Cómo lo miras?',
            options: [
              { text: 'Desvalorarlo porque no está terminado al 100%.', adaptive: false, feedback: 'Todo o nada suele frenar el avance. Lo repasaremos al cierre.' },
              { text: 'Agradecer ese 20% avanzado como un paso real.', adaptive: true, feedback: '¡Así es! Cada paso cuenta cuando avanzas a tu ritmo.' },
              { text: 'Abandonar el proyecto por frustración.', adaptive: false, feedback: 'Un paso pequeño sigue siendo movimiento. Lo veremos en el repaso.' }
            ],
            gratitudeSuggestions: ['un avance pequeño que logré hoy', 'haber dado un paso aunque fuera corto', 'mi constancia paso a paso'],
            bridgeAction: 'Celebra hoy un avance pequeño sin exigirte perfección.'
          },
          {
            id: '1.2.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Mi lupa de gratitud diaria',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada momento del día con una pregunta de gratitud concreta:',
            pairs: [
              { left: 'Al empezar el día', right: '¿Qué detalle simple me acompaña hoy?' },
              { left: 'A mitad de jornada', right: '¿Qué cosa pequeña funcionó bien?' },
              { left: 'Al terminar el día', right: '¿Qué instante real merezco recordar?' }
            ],
            matchInsight: 'Al terminar esta 5.ª lección, esta cápsula se vuelve Dorada.',
            scenario: 'Alguien te pregunta qué agradeces hoy y sientes que es un día normal. ¿Qué respondes?',
            options: [
              { text: 'Decir que nada porque no pasó nada especial.', adaptive: false, feedback: 'Los días normales guardan detalles valiosos. Lo repasaremos.' },
              { text: 'Compartir un momento sencillo y real que disfruté hoy.', adaptive: true, feedback: '¡Qué claridad! Lo cotidiano bien mirado es un tesoro.' },
              { text: 'Exagerar algo para sonar más positivo.', adaptive: false, feedback: 'La verdad sencilla siempre pesa más que la exageración. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['descubrir valor en lo sencillo', 'este momento de práctica', 'un detalle real de mi día'],
            bridgeAction: 'Elige una de las 3 preguntas de la lupa para usarla hoy.'
          }
        ]
      },
      {
        id: 'cap-1-3',
        icon: '🌱',
        title: 'Gratitud Sin Máscaras',
        subtitle: 'Honestidad emocional frente al positivismo forzado',
        lessons: [
          {
            id: '1.3.1',
            kind: 'Micro-lección',
            icon: '🎭',
            title: 'Gratitud real vs. máscara',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une la expresión forzada con la mirada honesta:',
            pairs: [
              { left: '"Debo sonreír aunque esté roto"', right: 'Fingir bienestar por presión' },
              { left: '"Estoy triste, y agradezco este abrazo"', right: 'Gratitud honesta y situada' },
              { left: '"No puedo quejarme"', right: 'Silenciar una necesidad real' }
            ],
            matchInsight: 'La gratitud auténtica nunca exige tapar tu dolor ni tu cansancio.',
            scenario: 'Estás pasando por un momento difícil y alguien te dice que solo pienses en positivo. ¿Qué piensas?',
            options: [
              { text: 'Que sentir tristeza está mal y debo ocultarla.', adaptive: false, feedback: 'Ocultar el dolor no lo sana. Lo repasaremos al final.' },
              { text: 'Que puedo honrar mi tristeza y, si nace, notar algún apoyo real.', adaptive: true, feedback: '¡Exacto! Verdad emocional y gratitud pueden convivir.' },
              { text: 'Que la gratitud no sirve para nada.', adaptive: false, feedback: 'Bien usada, respeta tu dolor y suma sostén. Lo veremos en el repaso.' }
            ],
            gratitudeSuggestions: ['poder ser honesto con lo que siento', 'un apoyo genuino que tengo', 'no tener que fingir hoy'],
            bridgeAction: 'Hoy evita forzar una sonrisa si por dentro necesitas calma.'
          },
          {
            id: '1.3.2',
            kind: 'Taller',
            icon: '⚖️',
            title: 'El poder de la palabra "Y"',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada frase rígida con una más flexible:',
            pairs: [
              { left: '"Estoy cansado, PERO no debería"', right: '"Estoy cansado Y necesito descansar"' },
              { left: '"Tuve un mal día, PERO todo mal"', right: '"Tuve un reto hoy Y este rato me da respiro"' },
              { left: '"Me preocupa algo, PERO no puedo sentir"', right: '"Siento inquietud Y puedo respirar despacio"' }
            ],
            matchInsight: 'El "Y" suma realidades; el "PERO" suele anular una de ellas.',
            scenario: '¿Qué frase refleja mejor equilibrio emocional en un día cargado?',
            options: [
              { text: '"Hoy fue pesado Y agradezco haber podido conversar con alguien."', adaptive: true, feedback: '¡Muy bien! Reconoces el peso y el respiro al mismo tiempo.' },
              { text: '"No estoy cansado porque no quiero."', adaptive: false, feedback: 'Negar el cansancio no quita el agotamiento. Lo repasaremos.' },
              { text: '"Todo es un desastre sin solución."', adaptive: false, feedback: 'Generalizar aumenta el agobio. Practiquémoslo de nuevo al cierre.' }
            ],
            gratitudeSuggestions: ['poder decir "Y" en vez de juzgarme', 'un momento de alivio hoy', 'mi capacidad de notar lo bueno'],
            bridgeAction: 'Escribe o di hoy una frase usando "Y" para unir emoción y gratitud.'
          },
          {
            id: '1.3.3',
            kind: 'Micro-lección',
            icon: '🛡️',
            title: 'Sin culpa por días lentos',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada creencia exigente con una más amable:',
            pairs: [
              { left: '"Si no rindo al 100%, no valgo"', right: 'Exigencia rígida' },
              { left: '"Hoy voy más despacio y está bien"', right: 'Ritmo humano' },
              { left: '"Descansar es perder el tiempo"', right: 'Creencia agotadora' }
            ],
            matchInsight: 'El valor de una persona no depende de su productividad diaria.',
            scenario: 'Hoy avanzaste poco por cansancio físico o mental. ¿Cómo te hablas?',
            options: [
              { text: 'Con amabilidad: hoy el ritmo es más lento y aun así valgo.', adaptive: true, feedback: '¡Gran cuidado! Tratar tu ritmo con respeto sostiene tu salud.' },
              { text: 'Insultándome por no haber hecho más.', adaptive: false, feedback: 'El maltrato interno solo cansa más. Lo repasaremos al final.' },
              { text: 'Prometiéndome castigarme mañana.', adaptive: false, feedback: 'El castigo no enseña bienestar. Volveremos a esto en el repaso.' }
            ],
            gratitudeSuggestions: ['respetar mi ritmo de hoy', 'un descanso breve sin culpa', 'tener paciencia conmigo'],
            bridgeAction: 'Si hoy vas lento, permítete hacerlo sin reproches.'
          },
          {
            id: '1.3.4',
            kind: 'Taller',
            icon: '🪞',
            title: 'Mirar sin juzgar',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une la observación juzgona con la observación amable:',
            pairs: [
              { left: '"Soy un desastre por sentir miedo"', right: '"Estoy sintiendo miedo ante este cambio"' },
              { left: '"Qué débil soy por llorar"', right: '"Estoy liberando tristeza acumulda"' },
              { left: '"Siempre me enojo por tonterías"', right: '"Estoy reaccionando con irritación"' }
            ],
            matchInsight: 'Observar una emoción sin etiqueta destructiva baja la vergüenza.',
            scenario: 'Sientes miedo antes de una conversación importante. ¿Qué postura ayuda más?',
            options: [
              { text: 'Notar el miedo con curiosidad y respirar antes de hablar.', adaptive: true, feedback: '¡Muy bien! Observar sin juzgar te da serenidad.' },
              { text: 'Sentir vergüenza por tener miedo.', adaptive: false, feedback: 'La vergüenza suma peso extra. Lo repasaremos al cierre.' },
              { text: 'Fingir que no me importa en absoluto.', adaptive: false, feedback: 'Esconder lo que importa desconecta de tus valores. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['poder observar lo que siento', 'la valentía de intentarlo', 'un respiro antes de actuar'],
            bridgeAction: 'Hoy describe una emoción tuya sin usar palabras como "mal", "débil" o "tonto".'
          },
          {
            id: '1.3.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Graduación del Camino 1',
            duration: '3 min',
            ce: 25,
            matchIntro: 'Une cada pilar del Camino 1 con su significado:',
            pairs: [
              { left: 'Claridad emocional', right: 'Saber qué siento y qué necesito' },
              { left: 'Gratitud concreta', right: 'Notar lo real y específico' },
              { left: 'Honestidad sin culpa', right: 'Cuidarme sin fingir ni juzgarme' }
            ],
            matchInsight: 'Al completar esta lección, logras tu Cápsula Dorada y abres el Camino 2.',
            scenario: '¿Qué te llevas de este primer camino de gratitud?',
            options: [
              { text: 'Agradecer con honestidad y cuidar mi ritmo sin culpa.', adaptive: true, feedback: '¡Felicidades! Has consolidado las bases de Yo Vivo en Gratitud.' },
              { text: 'Que solo debo agradecer cuando todo sale perfecto.', adaptive: false, feedback: 'La gratitud vive también en lo imperfecto. Lo repasaremos.' },
              { text: 'Que debo ignorar mis emociones difíciles.', adaptive: false, feedback: 'Escuchar tus emociones es parte del camino. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['haber completado el Camino 1', 'mi claridad emocional hoy', 'cada paso que he dado'],
            bridgeAction: 'Celebra haber completado este tramo y avanza al Camino 2 cuando gustes.'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    code: 'C2',
    title: 'Gratitud en Días Difíciles',
    subtitle: 'Anclas de calma cuando el ánimo pesa o hay tormenta',
    colorMain: '#E08E26',
    colorDark: '#B56E14',
    colorLight: '#FDF3E2',
    mascotMsg: 'Cuando el día se nubla, buscamos anclas pequeñas y reales. ¡Vamos por tu próxima Cápsula Dorada!',
    guideIntro: 'En los momentos duros no se trata de forzar felicidad: se trata de encontrar un punto de apoyo pequeño que evite que el malestar te arrastre por completo.',
    guideBullets: [
      '• Anclas mínimas: un vaso de agua, un asiento cómodo, un mensaje.',
      '• Validar antes de buscar gratitud.',
      '• Respetar los días de poca energía.'
    ],
    capsules: [
      {
        id: 'cap-2-1',
        icon: '🌧️',
        title: 'Anclas en la Tormenta',
        subtitle: 'Sostenerte cuando hay presión o tristeza',
        lessons: [
          {
            id: '2.1.1',
            kind: 'Micro-lección',
            icon: '⚓',
            title: 'Un ancla de 10 segundos',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada situación difícil con un ancla concreta:',
            pairs: [
              { left: 'Mente acelerada por preocupaciones', right: 'Sentir los pies apoyados en el suelo' },
              { left: 'Frío o malestar corporal', right: 'Una bebida tibia o abrigo suave' },
              { left: 'Sensación de soledad', right: 'Recordar a alguien que te quiere bien' }
            ],
            matchInsight: 'Un ancla sencilla no borra el problema, pero te devuelve a tierra.',
            scenario: 'Estás abrumado por varios problemas a la vez. ¿Cuál es un primer paso realista?',
            options: [
              { text: 'Intentar resolver los cinco problemas en un minuto.', adaptive: false, feedback: 'Querer abarcarlo todo de golpe suele aumentar el bloqueo. Repasemos luego.' },
              { text: 'Hacer una pausa, elegir un ancla física y atender una sola cosa.', adaptive: true, feedback: '¡Muy bien! Bajar el ritmo permite pensar con más claridad.' },
              { text: 'Culparme por sentirme abrumado.', adaptive: false, feedback: 'La autocrítica no reduce el agobio. Lo veremos en el repaso.' }
            ],
            gratitudeSuggestions: ['tener un lugar donde sentarme tranquilo', 'poder respirar despacio ahora', 'un pequeño apoyo disponible'],
            bridgeAction: 'Elige hoy un ancla física y úsala si sientes tensión.'
          },
          {
            id: '2.1.2',
            kind: 'Taller',
            icon: '🌦️',
            title: 'Validar antes de agradecer',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada frase apresurada con una validación humana:',
            pairs: [
              { left: '"Deja de preocuparte"', right: '"Veo que esto te importa y te genera tensión"' },
              { left: '"No es nada"', right: '"Para ti sí tiene peso hoy y es válido"' },
              { left: '"Anímate ya"', right: '"Hoy tu ánimo está bajo; vamos despacio"' }
            ],
            matchInsight: 'Validar lo que duele hace que la gratitud posterior se sienta real.',
            scenario: 'Recibiste una mala noticia y sientes el pecho pesado. ¿Qué te dices?',
            options: [
              { text: 'Que no debo sentir tristeza porque hay cosas peores.', adaptive: false, feedback: 'Comparar dolores suele invalidar el tuyo. Lo repasaremos al final.' },
              { text: 'Que es normal que me duela hoy y puedo darme espacio.', adaptive: true, feedback: '¡Exacto! Validar tu dolor es el primer acto de cuidado.' },
              { text: 'Pretender que no me afectó en nada.', adaptive: false, feedback: 'Tapar el golpe no ayuda a procesarlo. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['darme permiso de sentir lo que duele', 'un gesto de comprensión', 'mi capacidad de aguante'],
            bridgeAction: 'Hoy valida tu emoción antes de pedirte ver el lado positivo.'
          },
          {
            id: '2.1.3',
            kind: 'Micro-lección',
            icon: '🪫',
            title: 'Gratitud de batería baja',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada nivel de energía con su práctica adecuada:',
            pairs: [
              { left: 'Batería al 15%', right: 'Agradecer poder acostarme o descansar' },
              { left: 'Batería al 50%', right: 'Agradecer un avance pequeño y real' },
              { left: 'Batería al 90%', right: 'Agradecer y compartir aprecio con alguien' }
            ],
            matchInsight: 'Adaptar la práctica a tu energía evita que la gratitud se vuelva otra tarea pesada.',
            scenario: 'Llegas agotado y con poca energía mental. ¿Qué opción encaja mejor?',
            options: [
              { text: 'Escribir una lista larga y exigente.', adaptive: false, feedback: 'Exigirte de más cuando estás agotado pesa doble. Lo repasaremos.' },
              { text: 'Agradecer una sola cosa mínima como tener cama o silencio.', adaptive: true, feedback: '¡Perfecto! En batería baja, lo mínimo es suficiente.' },
              { text: 'Sentirme mal por no tener ganas de escribir.', adaptive: false, feedback: 'No tener ganas a veces es solo cansancio. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder descansar esta noche', 'un espacio silencioso', 'hacer solo lo esencial hoy'],
            bridgeAction: 'Mide tu energía hoy y ajusta tu gratitud a tu nivel real.'
          },
          {
            id: '2.1.4',
            kind: 'Taller',
            icon: '🪵',
            title: 'Soltar lo que no controlo',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Separa lo que está en tus manos de lo que no:',
            pairs: [
              { left: 'Mi respiración y cómo respondo', right: 'Dentro de mi control' },
              { left: 'El clima o el humor de otros', right: 'Fuera de mi control' },
              { left: 'Agradecer un detalle real de hoy', right: 'Dentro de mi control' }
            ],
            matchInsight: 'Soltar lo incontrolable libera energía para lo que sí puedes cuidar.',
            scenario: 'Un plan cambió por lluvia o tráfico fuera de tu control. ¿Qué haces?',
            options: [
              { text: 'Pelearme con lo que no puedo cambiar y amargarme todo el día.', adaptive: false, feedback: 'Luchar contra lo incontrolable agota. Lo repasaremos al final.' },
              { text: 'Aceptar el cambio y buscar un plan o ancla alternativa.', adaptive: true, feedback: '¡Gran flexibilidad! Adaptarte sin perder la calma es fuerza real.' },
              { text: 'Dar por perdido todo el día.', adaptive: false, feedback: 'Aún queda espacio para rescatar algo sano. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['poder adaptarme a lo imprevisto', 'un plan B tranquilo', 'este instante presente'],
            bridgeAction: 'Hoy suelta una preocupación que dependa solo de factores externos.'
          },
          {
            id: '2.1.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Refugio en medio del ruido',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada elemento de refugio emocional con su efecto:',
            pairs: [
              { left: 'Una pausa de 1 minuto', right: 'Frena la reacción automática' },
              { left: 'Una palabra amable hacia mí', right: 'Baja la dureza interna' },
              { left: 'Un ancla de gratitud real', right: 'Recuerda lo que sí sostiene' }
            ],
            matchInsight: '¡Cápsula Dorada desbloqueada! Ya tienes herramientas para días tormentosos.',
            scenario: '¿Qué te ayuda más cuando sientes que todo va demasiado rápido?',
            options: [
              { text: 'Detenerme un instante, respirar y anclarme en algo concreto.', adaptive: true, feedback: '¡Así es! Pequeñas pausas crean refugio en medio del ruido.' },
              { text: 'Acelerar más y no detenerme a sentir.', adaptive: false, feedback: 'Correr sin pausa suele aumentar el desgaste. Lo repasaremos.' },
              { text: 'Asumir que nunca podré calmarme.', adaptive: false, feedback: 'La calma se entrena paso a paso. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['tener herramientas de calma', 'un instante de refugio hoy', 'mi voluntad de cuidarme'],
            bridgeAction: 'Ten a mano tu ancla favorita para cuando el día se ponga pesado.'
          }
        ]
      },
      {
        id: 'cap-2-2',
        icon: '🩹',
        title: 'Autocompasión y Consuelo',
        subtitle: 'Tratarte con la ternura que das a otros',
        lessons: [
          {
            id: '2.2.1',
            kind: 'Micro-lección',
            icon: '💛',
            title: 'Como a un buen amigo',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une la crítica dura con una respuesta compasiva:',
            pairs: [
              { left: '"Qué torpe fui al equivocarme"', right: '"Me equivoqué; es humano y puedo aprender"' },
              { left: '"No debería estar tan cansado"', right: '"He cargado bastante; merezco descanso"' },
              { left: '"Qué mal me salió esto"', right: '"Fue un intento difícil; veamos qué sirve"' }
            ],
            matchInsight: 'Hablar con compasión no justifica errores: ayuda a aprender sin destruirte.',
            scenario: 'Cometiste un error frente a otros y sientes vergüenza. ¿Cómo te hablas?',
            options: [
              { text: 'Decirme que soy un desastre y repetir el error en mi mente.', adaptive: false, feedback: 'Machacar el error solo aumenta el sufrimiento. Repasemos luego.' },
              { text: 'Reconocer el error con calma y pensar cómo repararlo o ajustarlo.', adaptive: true, feedback: '¡Muy bien! Responsabilidad amable sin humillación.' },
              { text: 'Fingir que no importa nada.', adaptive: false, feedback: 'Aprender de lo ocurrido también nos hace crecer. Lo veremos al final.' }
            ],
            gratitudeSuggestions: ['poder aprender de mis errores', 'tratarme con más amabilidad', 'una segunda oportunidad'],
            bridgeAction: 'Hoy habla contigo como le hablarías a un amigo querido.'
          },
          {
            id: '2.2.2',
            kind: 'Taller',
            icon: '🕊️',
            title: 'Perdonar el ritmo imperfecto',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une el perfeccionismo con una actitud más sana:',
            pairs: [
              { left: 'Esperar hacerlo todo perfecto a la primera', right: 'Genera ansiedad y bloqueo' },
              { left: 'Aceptar que el progreso es gradual', right: 'Sostiene la constancia' },
              { left: 'Agradecer lo hecho hoy', right: 'Fortalece el ánimo' }
            ],
            matchInsight: 'Lo hecho con calma y verdad vale más que lo pospuesto por miedo a fallar.',
            scenario: 'Dudas en empezar algo porque no te sale perfecto desde el inicio. ¿Qué haces?',
            options: [
              { text: 'Empezar con un borrador sencillo y agradecer el primer paso.', adaptive: true, feedback: '¡Excelente! Empezar imperfecto abre camino.' },
              { text: 'No empezar nada hasta tenerlo perfecto.', adaptive: false, feedback: 'Esperar perfección suele paralizar. Lo repasaremos al cierre.' },
              { text: 'Criticarme antes de intentarlo.', adaptive: false, feedback: 'Anticipar el fracaso frena tu impulso. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['animarme a dar un primer paso', 'aceptar mis imperfecciones', 'un avance real hoy'],
            bridgeAction: 'Haz hoy algo sin buscar que salga perfecto.'
          },
          {
            id: '2.2.3',
            kind: 'Micro-lección',
            icon: '🍵',
            title: 'Cuidados pequeños que sanan',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada cuidado básico con su beneficio:',
            pairs: [
              { left: 'Dormir a una hora razonable', right: 'Regula el humor y la atención' },
              { left: 'Comer algo nutritivo sin prisa', right: 'Sostiene la energía física' },
              { left: 'Salir a tomar aire unos minutos', right: 'Despeja la mente' }
            ],
            matchInsight: 'Los cuidados básicos son el cimiento invisible del bienestar.',
            scenario: 'Llevas horas sin parar y notas la cabeza pesada. ¿Qué eliges?',
            options: [
              { text: 'Tomar agua, estirar el cuerpo y descansar 5 minutos.', adaptive: true, feedback: '¡Qué buen cuidado! Cinco minutos de pausa rinden mucho.' },
              { text: 'Seguir forzándome hasta agotarme del todo.', adaptive: false, feedback: 'Agotarte no te acerca a estar mejor. Lo repasaremos.' },
              { text: 'Sentirme culpable por necesitar descanso.', adaptive: false, feedback: 'Necesitar descanso es humano. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['poder cuidar mi cuerpo hoy', 'un vaso de agua o comida sana', 'un respiro de aire fresco'],
            bridgeAction: 'Elige hoy un cuidado físico básico y agradécelo al hacerlo.'
          },
          {
            id: '2.2.4',
            kind: 'Taller',
            icon: '🌿',
            title: 'Gratitud por haber resistido',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada etapa difícil superada con lo que dejó:',
            pairs: [
              { left: 'Una semana de mucha carga', right: 'Resistencia y aprendizaje' },
              { left: 'Una decisión difícil tomada', right: 'Claridad y valentía' },
              { left: 'Un momento de duda', right: 'Mayor escucha interna' }
            ],
            matchInsight: 'Mirar hacia atrás y ver que seguiste adelante es una forma profunda de gratitud.',
            scenario: 'Miras una época pasada que fue dura para ti. ¿Qué puedes reconocer?',
            options: [
              { text: 'Que logré atravesarla paso a paso y hoy sigo aquí.', adaptive: true, feedback: '¡Qué reconocimiento tan valioso! Seguir adelante también es logro.' },
              { text: 'Que no sirvió de nada haberla pasado.', adaptive: false, feedback: 'Incluso los tramos duros dejan señales de fortaleza. Repasemos luego.' },
              { text: 'Exigirme haberlo hecho mejor en el pasado.', adaptive: false, feedback: 'Juzgar el pasado con el diario del lunes no ayuda. Lo veremos al cierre.' }
            ],
            gratitudeSuggestions: ['haber salido adelante en días duros', 'mi capacidad de sostenerme', 'lo que aprendí del camino'],
            bridgeAction: 'Agradece hoy una prueba pasada que ya lograste atravesar.'
          },
          {
            id: '2.2.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Ternura que se queda contigo',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada hábito de autocompasión con su resultado:',
            pairs: [
              { left: 'Tono amable al equivocarme', right: 'Menos vergüenza y más aprendizaje' },
              { left: 'Descanso sin culpa', right: 'Energía más estable' },
              { left: 'Gratitud realista', right: 'Esperanza serena' }
            ],
            matchInsight: '¡Cápsula Dorada conseguida! La autocompasión hace sostenible la gratitud.',
            scenario: '¿Qué frase resume mejor este taller de autocompasión?',
            options: [
              { text: 'Puedo equivocarme o cansarme y aun así tratarme con respeto.', adaptive: true, feedback: '¡Exacto! Respetarte es la base de una gratitud sana.' },
              { text: 'Solo merezco amabilidad si todo me sale bien.', adaptive: false, feedback: 'La amabilidad no es un premio por perfección. Lo repasaremos.' },
              { text: 'Criticarme fuerte me hace mejor persona.', adaptive: false, feedback: 'La dureza constante suele desgastar. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['la amabilidad que me ofrezco', 'poder empezar de nuevo', 'este momento de calma'],
            bridgeAction: 'Regálate hoy una palabra amable cuando notes cansancio o duda.'
          }
        ]
      },
      {
        id: 'cap-2-3',
        icon: '🌅',
        title: 'Reencuadre Sin Forzar',
        subtitle: 'Abrir ángulos nuevos sin negar la realidad',
        lessons: [
          {
            id: '2.3.1',
            kind: 'Micro-lección',
            icon: '🪟',
            title: 'Cambiar el ángulo de la ventana',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une el enfoque estrecho con un ángulo más amplio:',
            pairs: [
              { left: '"Hoy todo salió mal por un retraso"', right: '"Hubo un retraso, pero varias cosas sí funcionaron"' },
              { left: '"No sé hacer esto todavía"', right: '"Estoy aprendiendo esto paso a paso"' },
              { left: '"Qué pérdida de tiempo"', right: '"¿Qué puedo rescatar o ajustar de esto?"' }
            ],
            matchInsight: 'Reencuadrar no es inventar fantasías: es ver el cuadro completo.',
            scenario: 'Un plan se canceló a última hora y sientes frustración. ¿Cómo reencuadras?',
            options: [
              { text: 'Aceptar la frustración del cambio y ver si este tiempo libre me sirve para descansar.', adaptive: true, feedback: '¡Qué buen giro! Aprovechar el espacio sin negar la molestia.' },
              { text: 'Decir que no me importa nada cuando sí me molestó.', adaptive: false, feedback: 'Negar lo que sientes no aclara el panorama. Lo repasaremos.' },
              { text: 'Quedarme rumiando la cancelación toda la tarde.', adaptive: false, feedback: 'Dar vueltas sin salida agota el ánimo. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['un espacio inesperado de calma', 'mi flexibilidad ante cambios', 'poder elegir cómo seguir'],
            bridgeAction: 'Hoy busca un ángulo distinto ante una pequeña contrariedad.'
          },
          {
            id: '2.3.2',
            kind: 'Taller',
            icon: '🌱',
            title: 'La semilla en lo difícil',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada reto con una pregunta útil:',
            pairs: [
              { left: 'Un conflicto de comunicación', right: '¿Qué necesito pedir o aclarar con calma?' },
              { left: 'Una semana saturada', right: '¿Qué puedo soltar o delegar?' },
              { left: 'Una meta que cuesta', right: '¿Cuál es el paso más pequeño de hoy?' }
            ],
            matchInsight: 'Hacerte preguntas útiles convierte el agobio en dirección.',
            scenario: 'Sientes que una situación te supera. ¿Qué pregunta te ayuda más?',
            options: [
              { text: '"¿Qué es lo único pequeño que puedo cuidar en los próximos 10 minutos?"', adaptive: true, feedback: '¡Claro y práctico! Ir de 10 en 10 minutos baja la presión.' },
              { text: '"¿Por qué siempre me pasa esto?"', adaptive: false, feedback: 'La queja circular suele dejar sin salida. Lo repasaremos al final.' },
              { text: '"¿Cómo hago para no sentir nada?"', adaptive: false, feedback: 'Apagar emociones no resuelve la raíz. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['tener claridad para dar un paso pequeño', 'un momento de lucidez hoy', 'mi deseo de estar mejor'],
            bridgeAction: 'Hazte hoy una pregunta constructiva frente a un reto.'
          },
          {
            id: '2.3.3',
            kind: 'Micro-lección',
            icon: '🕯️',
            title: 'Una chispa de luz real',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada momento cotidiano con una chispa real:',
            pairs: [
              { left: 'Una risa espontánea', right: 'Alivio y conexión' },
              { left: 'Una buena noticia pequeña', right: 'Impulso suave' },
              { left: 'Una palabra de aliento', right: 'Cercanía humana' }
            ],
            matchInsight: 'Las chispas reales suelen ser breves: notarlas es lo que las multiplica.',
            scenario: 'En medio de un día gris aparece un detalle amable o gracioso. ¿Qué haces?',
            options: [
              { text: 'Dejarlo pasar sin registrarlo.', adaptive: false, feedback: 'Dejar pasar lo bueno sin notarlo debilita el hábito. Lo repasaremos.' },
              { text: 'Notarlo con agrado y guardarlo en mi bitácora o mente.', adaptive: true, feedback: '¡Eso es! Registrar la chispa prolonga su efecto.' },
              { text: 'Restarle valor porque el resto del día fue duro.', adaptive: false, feedback: 'Una chispa pequeña sigue siendo luz real. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['una sonrisa o chispa real hoy', 'un detalle que me alegró un momento', 'poder notar lo bueno'],
            bridgeAction: 'Guarda hoy una chispa pequeña que haya iluminado tu día.'
          },
          {
            id: '2.3.4',
            kind: 'Taller',
            icon: '🧭',
            title: 'Paciencia con el proceso',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada metáfora con la paciencia emocional:',
            pairs: [
              { left: 'Regar una planta', right: 'Cuidado constante sin exigir que crezca en un día' },
              { left: 'Caminar en neblina', right: 'Avanzar paso a paso viendo lo cercano' },
              { left: 'Afinar un instrumento', right: 'Ajustes suaves con el tiempo' }
            ],
            matchInsight: 'La madurez emocional se construye con repetición amable, no con prisa.',
            scenario: 'Sientes impaciencia porque un cambio personal toma más tiempo del esperado. ¿Qué eliges?',
            options: [
              { text: 'Sostener la constancia suave y agradecer lo que ya voy avanzando.', adaptive: true, feedback: '¡Muy bien! La paciencia amable protege tu proceso.' },
              { text: 'Tirar la toalla porque no cambió todo en dos días.', adaptive: false, feedback: 'Abandonar por prisa frena lo sembrado. Lo repasaremos al final.' },
              { text: 'Exigirme resultados inmediatos.', adaptive: false, feedback: 'Los procesos humanos tienen sus tiempos. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['tener paciencia con mi proceso', 'el avance silencioso de esta semana', 'un paso más hoy'],
            bridgeAction: 'Practica hoy paciencia con un proceso que requiera tiempo.'
          },
          {
            id: '2.3.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada del Camino 2',
            duration: '3 min',
            ce: 25,
            matchIntro: 'Une cada aprendizaje del Camino 2 con su práctica:',
            pairs: [
              { left: 'Anclas mínimas', right: 'Sostén en días pesados' },
              { left: 'Autocompasión', right: 'Trato amable ante errores' },
              { left: 'Reencuadre honesto', right: 'Ver más allá del agobio' }
            ],
            matchInsight: '¡Felicidades! Completaste el Camino 2 y sumaste otra Cápsula Dorada.',
            scenario: '¿Qué has descubierto sobre la gratitud en días difíciles?',
            options: [
              { text: 'Que acompaña sin forzar y ayuda a encontrar puntos de apoyo reales.', adaptive: true, feedback: '¡Exacto! Gratitud y realismo van de la mano.' },
              { text: 'Que solo sirve cuando no tengo problemas.', adaptive: false, feedback: 'En los retos bien llevados también aporta claridad. Lo repasaremos.' },
              { text: 'Que debo ignorar mis emociones para agradecer.', adaptive: false, feedback: 'Escuchar lo que sientes es parte del cuidado. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['haber completado el Camino 2', 'mis anclas de calma', 'este momento de paz'],
            bridgeAction: 'Explora el Camino 3 cuando quieras seguir entrenando tu gratitud.'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    code: 'C3',
    title: 'Gratitud en los Vínculos',
    subtitle: 'Apreciar a quienes nos rodean y cultivar relaciones sanas',
    colorMain: '#3E82B8',
    colorDark: '#2A618E',
    colorLight: '#E8F2FA',
    mascotMsg: '¡Bienvenido al Camino 3! Expresar gratitud con palabras claras acerca y fortalece los vínculos.',
    guideIntro: 'Muchas veces sentimos afecto o gratitud hacia alguien, pero lo guardamos por dentro. Nombrar el gesto concreto y su impacto transforma la convivencia.',
    guideBullets: [
      '• Gratitud específica: qué hizo la persona y cómo te impactó.',
      '• Notar los cuidados cotidianos que suelen pasar desapercibidos.',
      '• Agradecer y poner límites sanos con respeto.'
    ],
    capsules: [
      {
        id: 'cap-3-1',
        icon: '🤝',
        title: 'Palabras que Agradecen de Verdad',
        subtitle: 'De un "gracias" rápido a un aprecio claro',
        lessons: [
          {
            id: '3.1.1',
            kind: 'Micro-lección',
            icon: '💬',
            title: 'Acción + impacto en mí',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada mensaje con su estilo:',
            pairs: [
              { left: '"Gracias"', right: 'Cortés pero breve' },
              { left: '"Gracias por escucharme hoy, me sentí acompañado"', right: 'Aprecio con impacto emocional' },
              { left: '"Te debo una"', right: 'Lo vuelve deuda o compromiso' }
            ],
            matchInsight: 'Decir qué hizo el otro y cómo te ayudó hace que el agradecimiento se sienta real.',
            scenario: 'Un compañero o amigo te dio una mano en algo importante. ¿Qué le dices?',
            options: [
              { text: '"Gracias por ayudarme con eso, me dio mucha tranquilidad hoy."', adaptive: true, feedback: '¡Qué mensaje tan cálido y claro! Reconoce el gesto y su efecto.' },
              { text: '"Bueno, ya era hora."', adaptive: false, feedback: 'Ese tono resta calidez al vínculo. Lo repasaremos al final.' },
              { text: 'No decir nada asumiendo que ya lo sabe.', adaptive: false, feedback: 'Expresarlo en palabras multiplica el encuentro. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['una ayuda real que recibí', 'alguien que me escuchó hoy', 'poder expresar gratitud con claridad'],
            bridgeAction: 'Di hoy un "gracias" sumando cómo te hizo sentir el gesto.'
          },
          {
            id: '3.1.2',
            kind: 'Taller',
            icon: '👀',
            title: 'Cuidados que pasan desapercibidos',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada gesto cotidiano con lo que aporta:',
            pairs: [
              { left: 'Preparar comida o dejar algo listo', right: 'Cuidado práctico diario' },
              { left: 'Preguntar "¿cómo estás?" con interés', right: 'Presencia afectiva' },
              { left: 'Cumplir un acuerdo a tiempo', right: 'Confianza compartida' }
            ],
            matchInsight: 'Hacer visible lo cotidiano evita dar por sentada la presencia de otros.',
            scenario: 'Notas que alguien en casa o en el trabajo hizo un detalle silencioso que te facilitó el día. ¿Qué haces?',
            options: [
              { text: 'Agradecerle ese detalle en concreto.', adaptive: true, feedback: '¡Gran gesto! Reconocer lo invisible nutre la confianza.' },
              { text: 'Ignorarlo porque "así debe ser".', adaptive: false, feedback: 'Dar por hecho todo empobrece el vínculo. Lo repasaremos.' },
              { text: 'Buscarle algún defecto al detalle.', adaptive: false, feedback: 'Enfocarse en el fallo opaca el cuidado. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['un cuidado cotidiano que noté hoy', 'la presencia de alguien cercano', 'un gesto amable sin pedirlo'],
            bridgeAction: 'Observa hoy un cuidado silencioso de otra persona y nómbralo.'
          },
          {
            id: '3.1.3',
            kind: 'Micro-lección',
            icon: '👂',
            title: 'Escuchar para agradecer mejor',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada actitud de escucha con su efecto:',
            pairs: [
              { left: 'Escuchar sin interrumpir', right: 'Genera seguridad y confianza' },
              { left: 'Mirar a los ojos o prestar atención real', right: 'Valida a la otra persona' },
              { left: 'Interrumpir para dar consejos rápidos', right: 'A veces apura o desconecta' }
            ],
            matchInsight: 'Escuchar bien también es una forma de agradecer la historia del otro.',
            scenario: 'Alguien cercano te cuenta algo que le preocupa. ¿Cómo respondes primero?',
            options: [
              { text: 'Escuchar con atención antes de apresurarme a dar consejos.', adaptive: true, feedback: '¡Muy bien! Escuchar primero abre un espacio seguro.' },
              { text: 'Mirar el teléfono mientras habla.', adaptive: false, feedback: 'La distracción hace sentir poco valorado al otro. Lo repasaremos.' },
              { text: 'Minimizar su tema de inmediato.', adaptive: false, feedback: 'Minimizar corta la confianza. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['poder escuchar con calma', 'una conversación sincera', 'sentirme escuchado'],
            bridgeAction: 'Regala hoy 3 minutos de escucha plena sin mirar pantallas.'
          },
          {
            id: '3.1.4',
            kind: 'Taller',
            icon: '🌉',
            title: 'Gratitud al reparar un roce',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada paso al reparar un desacuerdo:',
            pairs: [
              { left: 'Reconocer mi parte sin excusas', right: 'Abre el diálogo' },
              { left: 'Agradecer la disposición a conversar', right: 'Fortalece el lazo' },
              { left: 'Buscar un acuerdo justo', right: 'Cuida la relación' }
            ],
            matchInsight: 'Agradecer al otro por conversar tras un roce ayuda a sanar la distancia.',
            scenario: 'Tuviste un malentendido con alguien querido y ya ambos están más calmos. ¿Qué haces?',
            options: [
              { text: 'Hablar con serenidad, asumir mi parte y agradecer poder aclararlo.', adaptive: true, feedback: '¡Qué madurez! Reparar con gratitud sana el vínculo.' },
              { text: 'Mantener el hielo por orgullo.', adaptive: false, feedback: 'El orgullo prolonga la distancia. Lo repasaremos al cierre.' },
              { text: 'Echarle toda la culpa al otro sin escuchar.', adaptive: false, feedback: 'Culpar en bloque cierra el puente. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['poder conversar y aclarar', 'la paciencia en mis vínculos', 'un paso de cercanía'],
            bridgeAction: 'Si hubo tensión con alguien, busca un momento sereno para acercarte.'
          },
          {
            id: '3.1.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Palabras Vivas',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada práctica relacional con lo que cultiva:',
            pairs: [
              { left: 'Aprecio específico', right: 'Conexión auténtica' },
              { left: 'Escucha presente', right: 'Confianza mutua' },
              { left: 'Reparación serena', right: 'Vínculos resilientes' }
            ],
            matchInsight: '¡Cápsula Dorada lograda! Tus palabras agradecidas tienen poder real.',
            scenario: '¿Qué hace que un agradecimiento llegue de verdad a otra persona?',
            options: [
              { text: 'Que sea sincero, concreto y reconozca lo que aportó.', adaptive: true, feedback: '¡Exacto! La sinceridad concreta toca el corazón.' },
              { text: 'Que sea exagerado o por compromiso.', adaptive: false, feedback: 'Lo forzado se nota y pierde fuerza. Lo repasaremos.' },
              { text: 'Guardarlo siempre en silencio.', adaptive: false, feedback: 'Compartir el aprecio también hace bien. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['las personas que me acompañan', 'poder decir lo que aprecio', 'un vínculo valioso'],
            bridgeAction: 'Comparte hoy un mensaje o palabra de gratitud con alguien real.'
          }
        ]
      },
      {
        id: 'cap-3-2',
        icon: '🌿',
        title: 'Límites Sanos y Gratitud',
        subtitle: 'Cuidarte en relación sin resentimiento',
        lessons: [
          {
            id: '3.2.1',
            kind: 'Micro-lección',
            icon: '🛑',
            title: 'Decir "no" con respeto',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une el estilo de límite con su resultado:',
            pairs: [
              { left: '"No puedo hoy, pero te apoyo mañana"', right: 'Límite claro y amable' },
              { left: 'Decir "sí" agotado y luego quejarse', right: 'Genera desgaste y rencor' },
              { left: 'Responder con brusquedad', right: 'Suele tensar el vínculo' }
            ],
            matchInsight: 'Poner límites sanos protege tu paz para poder estar bien con los demás.',
            scenario: 'Te piden algo que hoy no puedes asumir sin descuidar tu descanso. ¿Qué haces?',
            options: [
              { text: 'Explicar con calma que hoy no llego y agradecer que hayan contado conmigo.', adaptive: true, feedback: '¡Muy bien! Pones límite con claridad y respeto.' },
              { text: 'Aceptar a regañadientes y resentirme.', adaptive: false, feedback: 'Aceptar desde el agobio lastima ambos lados. Lo repasaremos.' },
              { text: 'Desaparecer sin avisar.', adaptive: false, feedback: 'Avisar con claridad cuida la confianza. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder poner límites con calma', 'respetar mi tiempo y energía', 'la claridad en mis acuerdos'],
            bridgeAction: 'Practica hoy expresar una necesidad o límite con tono amable.'
          },
          {
            id: '3.2.2',
            kind: 'Taller',
            icon: '⚖️',
            title: 'Dar sin vaciarte',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada forma de dar con su efecto a largo plazo:',
            pairs: [
              { left: 'Ayudar desde un margen sano', right: 'Sostiene el bienestar' },
              { left: 'Vaciarme por completo por miedo a decepcionar', right: 'Lleva al agotamiento' },
              { left: 'Agradecer lo que sí puedo aportar', right: 'Mantiene el equilibrio' }
            ],
            matchInsight: 'Cuidar tu propia base te permite dar de forma más sana y duradera.',
            scenario: 'Sientes que estás dando más de lo que tu energía permite esta semana. ¿Qué ajustas?',
            options: [
              { text: 'Revisar qué puedo pausar y pedir apoyo o descanso.', adaptive: true, feedback: '¡Gran cuidado! Dar también requiere sostenerse.' },
              { text: 'Seguir agotándome hasta caer.', adaptive: false, feedback: 'El agotamiento extremo no ayuda a nadie. Lo repasaremos al final.' },
              { text: 'Culpar a los demás por pedir.', adaptive: false, feedback: 'Pedir no es el problema; no avisar lo que puedes sí. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['cuidar mi energía para poder estar', 'un momento para mí hoy', 'la honestidad sobre lo que puedo dar'],
            bridgeAction: 'Revisa hoy si estás cargando algo que conviene equilibrar.'
          },
          {
            id: '3.2.3',
            kind: 'Micro-lección',
            icon: '🫂',
            title: 'Pedir ayuda también es sano',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada creencia sobre pedir ayuda con una mirada realista:',
            pairs: [
              { left: '"Pedir ayuda es mostrar debilidad"', right: 'Creencia que aísla' },
              { left: '"Pedir apoyo a tiempo es sabiduría"', right: 'Mirada que fortalece' },
              { left: '"Agradecer el apoyo recibido"', right: 'Cierra el gesto con calidez' }
            ],
            matchInsight: 'No tienes que cargar todo solo; pedir ayuda y agradecerla construye comunidad.',
            scenario: 'Una tarea o situación se te está haciendo pesada y alguien puede orientarte. ¿Qué haces?',
            options: [
              { text: 'Pedir ayuda con claridad y agradecer su tiempo.', adaptive: true, feedback: '¡Muy bien! Pedir y agradecer son señales de madurez.' },
              { text: 'Sufir en silencio para demostrar que puedo solo.', adaptive: false, feedback: 'Cargarlo todo en soledad desgasta innecesariamente. Repasemos luego.' },
              { text: 'Exigir ayuda como obligación.', adaptive: false, feedback: 'Pedir con amabilidad abre mejores puertas. Lo veremos al cierre.' }
            ],
            gratitudeSuggestions: ['poder pedir apoyo cuando lo necesito', 'quienes me tienden la mano', 'aprender a no cargar todo solo'],
            bridgeAction: 'Si hoy necesitas orientación o apoyo, pídelo de forma clara.'
          },
          {
            id: '3.2.4',
            kind: 'Taller',
            icon: '🌱',
            title: 'Gratitud por lo que cada quien es',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada rasgo distinto en otros con su valor:',
            pairs: [
              { left: 'Alguien más calmado que yo', right: 'Puede aportar serenidad en momentos tensos' },
              { left: 'Alguien más práctico y ordenado', right: 'Puede ayudar a aterrizar ideas' },
              { left: 'Alguien más expresivo', right: 'Puede poner palabras al afecto' }
            ],
            matchInsight: 'Apreciar las diferencias en otros reduce la exigencia de que todos sean iguales.',
            scenario: 'Alguien cercano reacciona de forma distinta a ti ante un mismo tema. ¿Cómo lo miras?',
            options: [
              { text: 'Reconocer su perspectiva diferente y buscar qué podemos aprender o acordar.', adaptive: true, feedback: '¡Gran apertura! Las diferencias también enriquecen.' },
              { text: 'Pensar que su forma de sentir es absurda.', adaptive: false, feedback: 'Descalificar suele generar choque. Lo repasaremos al final.' },
              { text: 'Enfadarme porque no piensa idéntico a mí.', adaptive: false, feedback: 'Cada persona procesa a su manera. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['la diversidad en quienes me rodean', 'aprender de otras miradas', 'un encuentro respetuoso hoy'],
            bridgeAction: 'Nota hoy una cualidad valiosa en alguien distinto a ti.'
          },
          {
            id: '3.2.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Límites con Calma',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada clave de vínculos sanos con su efecto:',
            pairs: [
              { left: 'Límites claros', right: 'Evitan el resentimiento' },
              { left: 'Apoyo mutuo', right: 'Alivia el camino' },
              { left: 'Gratitud sincera', right: 'Mantiene viva la cercanía' }
            ],
            matchInsight: '¡Nueva Cápsula Dorada! Límites claros y gratitud hacen los vínculos más sanos.',
            scenario: '¿Qué relación existe entre límites sanos y gratitud?',
            options: [
              { text: 'Poner límites sanos me permite agradecer y dar sin resentimiento.', adaptive: true, feedback: '¡Exacto! Cuando te cuidas, tu gratitud es más libre.' },
              { text: 'Poner límites significa dejar de querer a las personas.', adaptive: false, feedback: 'Un límite sano cuida el vínculo, no lo destruye. Lo repasaremos.' },
              { text: 'Debo decir siempre que sí para que me quieran.', adaptive: false, feedback: 'Decir siempre que sí termina agotándote. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['cuidar mis vínculos con respeto', 'tener claridad en mis límites', 'un momento de paz relacional'],
            bridgeAction: 'Aplica hoy un límite suave o un gesto de aprecio sincero.'
          }
        ]
      },
      {
        id: 'cap-3-3',
        icon: '💌',
        title: 'Memoria y Aprecio Profundo',
        subtitle: 'Honrar a quienes han dejado huella en tu vida',
        lessons: [
          {
            id: '3.3.1',
            kind: 'Micro-lección',
            icon: '📖',
            title: 'Huellas que nos forman',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada tipo de huella con un recuerdo concreto:',
            pairs: [
              { left: 'Un consejo que me marcó', right: 'Guía práctica en momentos de duda' },
              { left: 'Un gesto de cuidado en la infancia o juventud', right: 'Semilla de afecto' },
              { left: 'Una conversación honesta', right: 'Momento de claridad' }
            ],
            matchInsight: 'Recordar con gratitud lo que nos formó fortalece nuestra identidad.',
            scenario: 'Viene a tu mente alguien que te ayudó en una etapa importante. ¿Qué puedes hacer?',
            options: [
              { text: 'Recordar con gratitud qué aprendí o recibí de esa experiencia.', adaptive: true, feedback: '¡Hermoso recuerdo! Honrar lo recibido da raíz.' },
              { text: 'Ignorar el recuerdo sin más.', adaptive: false, feedback: 'Detenerse un instante en lo bueno recibido nutre el ánimo. Repasemos.' },
              { text: 'Lamentar que no haya sido perfecto.', adaptive: false, feedback: 'Lo valioso de un gesto no exige perfección. Lo veremos al cierre.' }
            ],
            gratitudeSuggestions: ['una enseñanza que recibí', 'alguien que marcó positivamente mi camino', 'un recuerdo que me da abrigo'],
            bridgeAction: 'Piensa hoy en alguien que haya dejado una huella sana en tu vida.'
          },
          {
            id: '3.3.2',
            kind: 'Taller',
            icon: '🕊️',
            title: 'Gratitud en la distancia o ausencia',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada vivencia con una forma serena de recordarla:',
            pairs: [
              { left: 'Amistad a la distancia', right: 'Agradecer los momentos compartidos y el cariño' },
              { left: 'Persona que ya no está', right: 'Recordar con ternura lo que aportó' },
              { left: 'Etapa que terminó', right: 'Agradecer lo vivido sin quedarme atrapado' }
            ],
            matchInsight: 'La gratitud permite recordar con cariño sin negar la nostalgia o la ausencia.',
            scenario: 'Sientes nostalgia al recordar a alguien querido que está lejos o ya partió. ¿Cómo lo acompañas?',
            options: [
              { text: 'Permitir la nostalgia suave y agradecer el afecto que quedó.', adaptive: true, feedback: '¡Qué ternura! Nostalgia y gratitud pueden caminar juntas.' },
              { text: 'Obligarme a no extrañar nunca.', adaptive: false, feedback: 'Extrañar es natural cuando hubo vínculo. Lo repasaremos al final.' },
              { text: 'Quedarme solo en el lamento.', adaptive: false, feedback: 'Honrar lo vivido ayuda a seguir caminando. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['el cariño que permanece en mi memoria', 'momentos compartidos valiosos', 'poder recordar con paz'],
            bridgeAction: 'Dedica hoy un pensamiento sereno a alguien importante en tu historia.'
          },
          {
            id: '3.3.3',
            kind: 'Micro-lección',
            icon: '✉️',
            title: 'El efecto de una nota breve',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada parte de una nota de gratitud con su función:',
            pairs: [
              { left: 'Saludo cercano', right: 'Abre el mensaje con calidez' },
              { left: 'Detalle concreto', right: 'Muestra atención real' },
              { left: 'Cómo me hizo sentir', right: 'Comparte el impacto emocional' }
            ],
            matchInsight: 'Una nota breve enviada hoy puede acompañar a otra persona durante semanas.',
            scenario: 'Tienes 2 minutos para escribirle algo agradecido a alguien. ¿Cómo lo haces?',
            options: [
              { text: 'Escribir 2 o 3 líneas honestas sobre algo concreto que hizo o es.', adaptive: true, feedback: '¡Simple y poderoso! Pocas palabras sinceras bastan.' },
              { text: 'Esperar a tener un texto largo y perfecto algún día.', adaptive: false, feedback: 'Esperar perfección suele hacer que nunca se envíe. Lo repasaremos.' },
              { text: 'Enviar solo un reenvío sin palabra propia.', adaptive: false, feedback: 'Una frase tuya da mucho más calor humano. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder alegrar el día de alguien', 'un mensaje sincero', 'la cercanía humana'],
            bridgeAction: 'Envía o anota hoy una frase de aprecio para alguien.'
          },
          {
            id: '3.3.4',
            kind: 'Taller',
            icon: '🌱',
            title: 'Sembrar gratitud en el entorno',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada gesto en tu entorno con su impacto:',
            pairs: [
              { left: 'Saludar con amabilidad', right: 'Suaviza el ambiente cotidiano' },
              { left: 'Reconocer el trabajo de otros', right: 'Fomenta respeto y cooperación' },
              { left: 'Mantener un tono sereno', right: 'Ayuda a bajar la tensión grupal' }
            ],
            matchInsight: 'Cada gesto amable cambia un poquito el clima del lugar donde estás.',
            scenario: 'El ambiente de tu grupo o familia está tenso. ¿Qué micro-gesto puedes aportar?',
            options: [
              { text: 'Responder con calma y reconocer un esfuerzo real.', adaptive: true, feedback: '¡Gran aporte! La serenidad contagia más de lo que creemos.' },
              { text: 'Sumarme al tono tenso y quejarme más fuerte.', adaptive: false, feedback: 'Sumar tensión sube el ruido. Lo repasaremos al final.' },
              { text: 'Creer que nada de lo que haga importa.', adaptive: false, feedback: 'Cada gesto cuenta en la convivencia. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['aportar calma a mi entorno', 'un saludo o gesto amable hoy', 'la convivencia cotidiana'],
            bridgeAction: 'Aporta hoy un gesto amable en tu casa, estudio o trabajo.'
          },
          {
            id: '3.3.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada del Camino 3',
            duration: '3 min',
            ce: 25,
            matchIntro: 'Une cada pilar del Camino 3 con su fruto:',
            pairs: [
              { left: 'Aprecio concreto', right: 'Vínculos más cercanos' },
              { left: 'Límites sanos', right: 'Relaciones sin desgaste' },
              { left: 'Memoria agradecida', right: 'Raíz y sentido compartido' }
            ],
            matchInsight: '¡Felicidades! Completaste el Camino 3 y ganaste tu Cápsula Dorada.',
            scenario: '¿Qué aprendiste sobre la gratitud en las relaciones?',
            options: [
              { text: 'Que agradecer de forma clara y cuidar límites sanos fortalece los vínculos.', adaptive: true, feedback: '¡Exacto! Afecto claro y límites sanos van de la mano.' },
              { text: 'Que debo callar mis límites para no incomodar.', adaptive: false, feedback: 'Callar tus límites te agota y daña la relación. Lo repasaremos.' },
              { text: 'Que las personas adivinan lo que agradezco.', adaptive: false, feedback: 'Ponerlo en palabras siempre aclara y acerca. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['haber completado el Camino 3', 'mis vínculos significativos', 'este momento de gratitud'],
            bridgeAction: 'Sigue avanzando al Camino 4 cuando estés listo.'
          }
        ]
      }
    ]
  },
  {
    id: 4,
    code: 'C4',
    title: 'El Cuerpo y el Momento Presente',
    subtitle: 'Habitar el aquí y ahora con gratitud sensorial',
    colorMain: '#D66454',
    colorDark: '#A94638',
    colorLight: '#FCECE9',
    mascotMsg: '¡Llegamos al Camino 4! Volver al cuerpo y al presente es una de las formas más directas de calmar la mente.',
    guideIntro: 'La mente suele viajar al pasado o al futuro y generar ansiedad. El cuerpo siempre está en el presente: agradecer una sensación o pausa te trae de vuelta.',
    guideBullets: [
      '• El presente ocurre en tu respiración y tus sentidos.',
      '• Agradecer el cuerpo no exige perfección física.',
      '• Micro-pausas corporales regulan el estrés diario.'
    ],
    capsules: [
      {
        id: 'cap-4-1',
        icon: '🫁',
        title: 'Respirar y Volver a Tierra',
        subtitle: 'Calma corporal en pocos segundos',
        lessons: [
          {
            id: '4.1.1',
            kind: 'Micro-lección',
            icon: '🌬️',
            title: 'El poder de exhalar suave',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada fase de respiración con su efecto:',
            pairs: [
              { left: 'Inhalar sin forzar', right: 'Recibe aire con suavidad' },
              { left: 'Exhalar un poco más largo', right: 'Ayuda a soltar tensión' },
              { left: 'Notar el ritmo natural', right: 'Conecta con el presente' }
            ],
            matchInsight: 'No necesitas respiraciones complicadas: una exhalación suave ya ayuda a bajar revoluciones.',
            scenario: 'Sientes el corazón acelerado por un momento tenso. ¿Qué haces primero?',
            options: [
              { text: 'Hacer dos respiraciones lentas alargando la exhalación.', adaptive: true, feedback: '¡Muy bien! Alargar la exhalación ayuda a calmar.' },
              { text: 'Contener la respiración y apretar los dientes.', adaptive: false, feedback: 'Contener el aire suele aumentar la tensión. Lo repasaremos.' },
              { text: 'Exigirme calmarme al instante sin respirar.', adaptive: false, feedback: 'El cuerpo necesita un momento para bajar el ritmo. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['poder respirar ahora mismo', 'una pausa para calmarme', 'sentir el aire entrando y saliendo'],
            bridgeAction: 'Haz hoy 3 respiraciones lentas antes de responder algo tenso.'
          },
          {
            id: '4.1.2',
            kind: 'Taller',
            icon: '⚓',
            title: 'Sentidos abiertos al presente',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada sentido con un ancla del entorno:',
            pairs: [
              { left: 'Vista', right: 'Observar una luz, color o forma cercana' },
              { left: 'Oído', right: 'Escuchar un sonido real de este lugar' },
              { left: 'Tacto', right: 'Sentir la textura de la ropa o la silla' }
            ],
            matchInsight: 'Los sentidos sacan a la mente de los pensamientos repetitivos.',
            scenario: 'Tu cabeza está dando vueltas a un pendiente. ¿Cómo vuelves al presente?',
            options: [
              { text: 'Notar 2 cosas que veo y 2 cosas que escucho aquí y ahora.', adaptive: true, feedback: '¡Simple y efectivo! Los sentidos anclan al instante.' },
              { text: 'Seguir dándole vueltas sin parar.', adaptive: false, feedback: 'Dar vueltas sin ancla cansa la mente. Lo repasaremos al final.' },
              { text: 'Frustrarme por estar distraído.', adaptive: false, feedback: 'Distraerse pasa; volver con calma es la clave. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['un sonido o luz agradable hoy', 'estar presente en este instante', 'poder volver a tierra'],
            bridgeAction: 'Usa hoy tus sentidos durante 15 segundos para volver al presente.'
          },
          {
            id: '4.1.3',
            kind: 'Micro-lección',
            icon: '🦶',
            title: 'Pies en la tierra',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada postura con su sensación de apoyo:',
            pairs: [
              { left: 'Apoyar ambas plantas en el piso', right: 'Sensación de sostén y estabilidad' },
              { left: 'Caminar despacio unos pasos', right: 'Descarga suave de tensión' },
              { left: 'Sentarse con respaldo cómodo', right: 'Permite soltar esfuerzo innecesario' }
            ],
            matchInsight: 'Sentir el apoyo del suelo recuerda que no tienes que sostenerlo todo en el aire.',
            scenario: 'Estás de pie o sentado sintiendo inestabilidad emocional. ¿Qué puedes probar?',
            options: [
              { text: 'Sentir el contacto de mis pies en el suelo y respirar.', adaptive: true, feedback: '¡Buen anclaje! Sentir el apoyo da firmeza.' },
              { text: 'Ignorar el cuerpo y seguir corriendo.', adaptive: false, feedback: 'Correr sin base suele aumentar el cansancio. Lo repasaremos.' },
              { text: 'Juzgarme por estar nervioso.', adaptive: false, feedback: 'El juicio agrega más peso. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['sentir firmeza bajo mis pies', 'un momento de estabilidad', 'mi cuerpo sosteniéndome'],
            bridgeAction: 'Nota hoy el apoyo de tus pies en el suelo al menos una vez.'
          },
          {
            id: '4.1.4',
            kind: 'Taller',
            icon: '⏳',
            title: 'Solo este momento',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une la preocupación por el futuro con una mirada presente:',
            pairs: [
              { left: '"¿Y si pasa algo la próxima semana?"', right: '"En este momento estoy a salvo y puedo atender hoy"' },
              { left: '"Tengo demasiado por delante"', right: '"Solo necesito dar el siguiente paso"' },
              { left: '"Ya pasó lo de ayer"', right: '"Hoy tengo un espacio nuevo para cuidar"' }
            ],
            matchInsight: 'Vivir este momento reduce el peso de futuros imaginarios.',
            scenario: 'Empiezas a preocuparte por cosas que aún no ocurren. ¿Cómo te anclas?',
            options: [
              { text: 'Volver a lo que sí está pasando ahora mismo y a un paso pequeño.', adaptive: true, feedback: '¡Muy bien! El presente es el único lugar donde puedes actuar.' },
              { text: 'Ensayar escenarios catastróficos en la mente.', adaptive: false, feedback: 'Ensayar catástrofes agota sin resolver. Lo repasaremos al final.' },
              { text: 'Reprocharme por preocuparme.', adaptive: false, feedback: 'La culpa no calma el futuro. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['este momento presente', 'tener claridad para el paso de hoy', 'un respiro ahora mismo'],
            bridgeAction: 'Cuando notes ansiedad por el futuro, vuelve a lo que ocurre ahora.'
          },
          {
            id: '4.1.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Presencia Serena',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada práctica de presencia con su beneficio:',
            pairs: [
              { left: 'Respiración suave', right: 'Calma fisiológica' },
              { left: 'Sentidos atentos', right: 'Anclaje real' },
              { left: 'Gratitud del momento', right: 'Claridad y serenidad' }
            ],
            matchInsight: '¡Cápsula Dorada obtenida! Estar presente hace más viva la gratitud.',
            scenario: '¿Qué te ayuda más a volver al aquí y ahora?',
            options: [
              { text: 'Respirar lento y notar lo que percibo en este instante.', adaptive: true, feedback: '¡Exacto! El presente siempre está disponible.' },
              { text: 'Pensar en diez cosas a la vez.', adaptive: false, feedback: 'La dispersión cansa. Lo repasaremos al final.' },
              { text: 'Exigirme no tener pensamientos.', adaptive: false, feedback: 'Los pensamientos pasan; tú decides dónde poner tu atención. Repasemos.' }
            ],
            gratitudeSuggestions: ['mi capacidad de volver al presente', 'este respiro consciente', 'la calma de este instante'],
            bridgeAction: 'Usa hoy una pausa de presencia antes de iniciar una actividad.'
          }
        ]
      },
      {
        id: 'cap-4-2',
        icon: '🏃',
        title: 'Agradecer el Cuerpo Real',
        subtitle: 'Respeto corporal más allá de comparaciones',
        lessons: [
          {
            id: '4.2.1',
            kind: 'Micro-lección',
            icon: '🫀',
            title: 'Funciones que nos sostienen',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada función corporal con su aporte diario:',
            pairs: [
              { left: 'Respirar y latir', right: 'Sostienen la vida sin pedir permiso' },
              { left: 'Moverme o descansar', right: 'Permiten transitar el día' },
              { left: 'Sentir calor, frío o alivio', right: 'Nos conectan con el mundo' }
            ],
            matchInsight: 'Agradecer lo que el cuerpo hace por ti promueve respeto y cuidado.',
            scenario: 'Te comparas físicamente con otros y sientes descontento. ¿Qué eliges?',
            options: [
              { text: 'Recordar que mi cuerpo es mi casa y agradecer lo que me permite vivir hoy.', adaptive: true, feedback: '¡Qué mirada tan sana! Respetar tu cuerpo cambia el trato.' },
              { text: 'Maltratarme o despreciarme por comparaciones.', adaptive: false, feedback: 'Compararse con ideales irreales lastima. Lo repasaremos.' },
              { text: 'Ignorar lo que mi cuerpo necesita.', adaptive: false, feedback: 'Cuidar el cuerpo es un acto de gratitud. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['que mi cuerpo me sostiene cada día', 'poder sentir y moverme', 'cuidarme sin compararme'],
            bridgeAction: 'Agradece hoy una función real de tu cuerpo.'
          },
          {
            id: '4.2.2',
            kind: 'Taller',
            icon: '🛌',
            title: 'Escuchar el cansancio físico',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada señal de cansancio con una respuesta sana:',
            pairs: [
              { left: 'Párpados pesados y falta de foco', right: 'Pausa o sueño reparador' },
              { left: 'Rigidez por estar sentado', right: 'Estiramiento suave' },
              { left: 'Agotamiento sostenido', right: 'Bajar el ritmo sin culpa' }
            ],
            matchInsight: 'El cansancio es una señal de cuidado, no un defecto personal.',
            scenario: 'Tienes sueño o agotamiento pero sientes presión por seguir. ¿Qué haces?',
            options: [
              { text: 'Evaluar qué es urgente y darme un descanso real.', adaptive: true, feedback: '¡Muy bien! Descansar a tiempo previene el desborde.' },
              { text: 'Tomar más café e ignorar el límite del cuerpo.', adaptive: false, feedback: 'Tapar el cansancio solo lo aplaza. Lo repasaremos al final.' },
              { text: 'Sentirme culpable por cansarme.', adaptive: false, feedback: 'Cansarse es humano. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['escuchar cuando necesito descansar', 'un momento de reposo', 'cuidar mi salud física'],
            bridgeAction: 'Respeta hoy una señal de cansancio de tu cuerpo.'
          },
          {
            id: '4.2.3',
            kind: 'Micro-lección',
            icon: '🚶',
            title: 'Movimiento amable',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada movimiento suave con su sensación:',
            pairs: [
              { left: 'Caminar unos minutos', right: 'Renueva el aire y la mente' },
              { left: 'Estirar brazos y espalda', right: 'Alivia rigidez acumulada' },
              { left: 'Moverme a mi ritmo', right: 'Respeta mi energía actual' }
            ],
            matchInsight: 'El movimiento amable acompaña el ánimo sin exigir castigos físicos.',
            scenario: 'Pasaste mucho tiempo quieto y sientes pesadez. ¿Qué eliges?',
            options: [
              { text: 'Levantarme, estirar suavemente y caminar un poco.', adaptive: true, feedback: '¡Excelente! Un movimiento suave despierta el cuerpo.' },
              { text: 'Exigirme una rutina extrema de golpe.', adaptive: false, feedback: 'La exigencia brusca puede generar rechazo. Lo repasaremos.' },
              { text: 'Quedarme rígido quejándome.', adaptive: false, feedback: 'Un pequeño estiramiento ya ayuda. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder moverme con libertad', 'estirar mi cuerpo hoy', 'sentir alivio físico'],
            bridgeAction: 'Haz hoy un estiramiento o caminata breve con atención.'
          },
          {
            id: '4.2.4',
            kind: 'Taller',
            icon: '💧',
            title: 'Nutrirme con presencia',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada hábito de nutrición con su efecto:',
            pairs: [
              { left: 'Tomar agua durante el día', right: 'Hidrata y refresca' },
              { left: 'Comer sin culpa ni prisa', right: 'Favorece la digestión y calma' },
              { left: 'Agradecer el alimento', right: 'Conecta con el sustento diario' }
            ],
            matchInsight: 'Alimentarte con calma es una forma diaria de agradecer el sustento.',
            scenario: 'Estás comiendo apurado frente a una pantalla. ¿Qué micro-cambio puedes hacer?',
            options: [
              { text: 'Bajar el ritmo unos minutos y notar el sabor de lo que como.', adaptive: true, feedback: '¡Muy bien! Comer con calma nutre más.' },
              { text: 'Comer con culpa por lo que elijo.', adaptive: false, feedback: 'La culpa no nutre; la conciencia tranquila sí. Lo repasaremos.' },
              { text: 'Saltarme comidas por descuido o prisa.', adaptive: false, feedback: 'Cuidar tus horarios básicos es importante. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['tener alimento disponible hoy', 'comer con mayor calma', 'cuidar mi organismo'],
            bridgeAction: 'Agradece hoy una comida o bebida tomándola con calma.'
          },
          {
            id: '4.2.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Hogar en el Cuerpo',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada actitud hacia el cuerpo con su fruto:',
            pairs: [
              { left: 'Respeto corporal', right: 'Menos comparación y más cuidado' },
              { left: 'Escucha del cansancio', right: 'Descanso oportuno' },
              { left: 'Gratitud física', right: 'Aprecio por lo que me sostiene' }
            ],
            matchInsight: '¡Cápsula Dorada lograda! Cuidar tu cuerpo es cuidar tu capacidad de vivir en gratitud.',
            scenario: '¿Qué significa agradecer tu cuerpo de forma sana?',
            options: [
              { text: 'Valorar lo que hace por mí y atender sus necesidades con respeto.', adaptive: true, feedback: '¡Exacto! Respeto y cuidado son la mejor gratitud física.' },
              { text: 'Exigirle perfección constante.', adaptive: false, feedback: 'La perfección no existe; el cuidado sí. Lo repasaremos.' },
              { text: 'Ignorarlo hasta que duela mucho.', adaptive: false, feedback: 'Escuchar a tiempo evita dolores mayores. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['mi cuerpo y su capacidad de sostenerme', 'cuidarme con respeto', 'este momento de bienestar'],
            bridgeAction: 'Sigue con la última cápsula del Camino 4 cuando gustes.'
          }
        ]
      }
    ]
  }
{
        id: 'cap-4-3',
        icon: '🌻',
        title: 'Gratitud en el Entorno Cotidiano',
        subtitle: 'Habitar tus espacios con calma y aprecio',
        lessons: [
          {
            id: '4.3.1',
            kind: 'Micro-lección',
            icon: '🏡',
            title: 'Un rincón que me da calma',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada espacio o detalle del entorno con su efecto:',
            pairs: [
              { left: 'Ventana con luz o aire natural', right: 'Abre sensación de amplitud' },
              { left: 'Pequeño orden en mi espacio de trabajo', right: 'Reduce ruido visual' },
              { left: 'Un objeto con significado afectivo', right: 'Acompaña con calidez' }
            ],
            matchInsight: 'Crear un pequeño rincón de calma ayuda a regular el ánimo en casa o en el trabajo.',
            scenario: 'Tu espacio está desordenado y sientes dispersión. ¿Qué micro-acción ayuda más?',
            options: [
              { text: 'Ordenar solo un espacio pequeño de 30 cm y respirar.', adaptive: true, feedback: '¡Qué buen inicio! Un metro cuadrado de orden ya se siente distinto.' },
              { text: 'Agobiarme porque falta ordenar toda la casa de golpe.', adaptive: false, feedback: 'Querer hacerlo todo de golpe suele frenar. Lo repasaremos al final.' },
              { text: 'Quedarme irritado por el desorden sin hacer nada.', adaptive: false, feedback: 'Un paso pequeñísimo cambia el entorno. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['un rincón tranquilo en mi día', 'la luz natural que entra hoy', 'poder ordenar un pequeño espacio'],
            bridgeAction: 'Cuida hoy un detalle pequeño de tu espacio cotidiano.'
          },
          {
            id: '4.3.2',
            kind: 'Taller',
            icon: '🌳',
            title: 'La naturaleza como pausa',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada elemento natural con la calma que evoca:',
            pairs: [
              { left: 'Hojas movidas por el viento', right: 'Ritmo suave y natural' },
              { left: 'Cielo al atardecer', right: 'Transición y cierre del día' },
              { left: 'Plantas o tierra', right: 'Crecimiento lento y firme' }
            ],
            matchInsight: 'Mirar algo vivo o natural ayuda a bajar la fatiga mental de las pantallas.',
            scenario: 'Llevas horas mirando pantallas con cansancio visual. ¿Qué haces?',
            options: [
              { text: 'Mirar a lo lejos o hacia alguna planta o cielo durante 30 segundos.', adaptive: true, feedback: '¡Gran descanso visual y mental! Cambiar el foco descansa los ojos.' },
              { text: 'Seguir pegado a la pantalla hasta dolerme la cabeza.', adaptive: false, feedback: 'Forzar la vista agota más rápido. Lo repasaremos al cierre.' },
              { text: 'Pensar que no tengo tiempo ni para mirar por la ventana.', adaptive: false, feedback: 'Treinta segundos caben en cualquier jornada. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['ver el cielo o una planta hoy', 'descansar la vista de las pantallas', 'un aire fresco breve'],
            bridgeAction: 'Hoy dedica 30 segundos a observar algo de la naturaleza o el cielo.'
          },
          {
            id: '4.3.3',
            kind: 'Micro-lección',
            icon: '🔔',
            title: 'Pausas entre actividades',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une la transición brusca con una transición consciente:',
            pairs: [
              { left: 'Saltar de una tarea tensa a otra sin pausa', right: 'Arrastra tensión acumulada' },
              { left: 'Hacer 2 respiraciones al cambiar de tarea', right: 'Limpia el cambio de ritmo' },
              { left: 'Agradecer lo cerrado antes de iniciar lo nuevo', right: 'Da cierre mental' }
            ],
            matchInsight: 'Marcar pequeñas fronteras entre actividades evita vivir en una carrera continua.',
            scenario: 'Terminas una actividad pesada y debes empezar otra. ¿Qué haces?',
            options: [
              { text: 'Tomar 20 segundos para soltar hombros, respirar y empezar con calma.', adaptive: true, feedback: '¡Muy bien! Esa micro-transición cuida tu energía.' },
              { text: 'Arrancar con rabia y prisa hacia lo siguiente.', adaptive: false, feedback: 'Llevar prisa de una tarea a otra cansa doble. Lo repasaremos.' },
              { text: 'Quedarme paralizado quejándome.', adaptive: false, feedback: 'Una pausa breve ayuda a retomar con claridad. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder hacer pausas entre tareas', 'cerrar un momento antes de empezar otro', 'mi ritmo al cambiar de actividad'],
            bridgeAction: 'Haz hoy una pausa breve antes de cambiar de actividad.'
          },
          {
            id: '4.3.4',
            kind: 'Taller',
            icon: '🕯️',
            title: 'Gratitud por lo simple de cada día',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada cosa simple con su valor en la vida diaria:',
            pairs: [
              { left: 'Agua potable disponible', right: 'Cuidado esencial diario' },
              { left: 'Un techo o refugio', right: 'Seguridad básica' },
              { left: 'Un momento de silencio', right: 'Espacio para escucharte' }
            ],
            matchInsight: 'Agradecer lo básico enraíza la gratitud en hechos reales y cercanos.',
            scenario: '¿Qué ocurre cuando dejamos de dar por hecho las cosas simples de cada día?',
            options: [
              { text: 'Aumenta la sensación de sostén y calma cotidiana.', adaptive: true, feedback: '¡Exacto! Lo simple bien mirado da paz profunda.' },
              { text: 'Nos volvemos conformistas y dejamos de crecer.', adaptive: false, feedback: 'Agradecer lo simple no frena crecer; da base sana. Lo repasaremos.' },
              { text: 'Dejamos de notar nuestros problemas reales.', adaptive: false, feedback: 'Gratitud y realismo conviven con claridad. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['las cosas simples que me sostienen', 'un espacio seguro hoy', 'este momento de calma'],
            bridgeAction: 'Nombra hoy una cosa básica y cotidiana que agradezcas tener.'
          },
          {
            id: '4.3.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada del Camino 4',
            duration: '3 min',
            ce: 25,
            matchIntro: 'Une cada clave del Camino 4 con su aporte:',
            pairs: [
              { left: 'Respiración y presente', right: 'Calma en el aquí y ahora' },
              { left: 'Respeto al cuerpo', right: 'Cuidado sin exigencia absurda' },
              { left: 'Entorno y pausas', right: 'Espacios que acompañan' }
            ],
            matchInsight: '¡Felicidades! Completaste el Camino 4 y sumaste otra Cápsula Dorada.',
            scenario: '¿Cómo llevas el Camino 4 a tu vida diaria?',
            options: [
              { text: 'Volviendo al cuerpo, a mi respiración y a pausas breves de gratitud.', adaptive: true, feedback: '¡Qué gran práctica! Tu cuerpo es un aliado diario.' },
              { text: 'Esperando tener vacaciones largas para respirar.', adaptive: false, feedback: 'Las micro-pausas son posibles en medio del día. Lo repasaremos.' },
              { text: 'Ignorando mi cuerpo hasta cansarme.', adaptive: false, feedback: 'Escuchar el cuerpo es parte del autocuidado. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['haber completado el Camino 4', 'mi conexión con el presente', 'este paso de bienestar'],
            bridgeAction: 'Avanza al Camino 5 cuando estés listo para explorar propósito y valores.'
          }
        ]
      }
    ]
  },
  {
    id: 5,
    code: 'C5',
    title: 'Propósito, Valores y Dirección',
    subtitle: 'Conectar la gratitud con lo que realmente importa en tu vida',
    colorMain: '#7E68AF',
    colorDark: '#5D4A8A',
    colorLight: '#F0ECF8',
    mascotMsg: '¡Llegamos al Camino 5! Aquí unimos lo que sientes y agradeces con tus valores más profundos.',
    guideIntro: 'La gratitud cobra sentido profundo cuando se enlaza con aquello que valoras: la familia, el aprendizaje, la honestidad, la creatividad o el servicio.',
    guideBullets: [
      '• Tus emociones señalan valores que quieres cuidar.',
      '• Agradecer aprendizajes y dirección personal.',
      '• Avanzar con intención sin perder la amabilidad.'
    ],
    capsules: [
      {
        id: 'cap-5-1',
        icon: '🧭',
        title: 'Emociones como Brújula de Valores',
        subtitle: 'Descubrir qué defiendes cuando sientes',
        lessons: [
          {
            id: '5.1.1',
            kind: 'Micro-lección',
            icon: 'compass',
            title: 'Detrás de cada emoción hay un valor',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada emoción con el valor que suele señalar:',
            pairs: [
              { left: 'Frustración ante la deshonestidad', right: 'Valor de verdad y respeto' },
              { left: 'Alegría al aprender algo nuevo', right: 'Valor de curiosidad y crecimiento' },
              { left: 'Tristeza por distancia con seres queridos', right: 'Valor de afecto y pertenencia' }
            ],
            matchInsight: 'Comprender el valor detrás de la emoción convierte el malestar en orientación.',
            scenario: 'Sientes molestia porque en un proyecto no se respeta el esfuerzo de nadie. ¿Qué valor está en juego?',
            options: [
              { text: 'El respeto y la justicia en el trabajo compartido.', adaptive: true, feedback: '¡Exacto! Identificar el valor te da claridad para actuar.' },
              { text: 'Que debo rendirme y no importarme nada.', adaptive: false, feedback: 'Reconocer tus valores ayuda a cuidarte. Lo repasaremos.' },
              { text: 'Que todo es un ataque personal.', adaptive: false, feedback: 'Separar hechos y valores da más serenidad. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['tener valores claros que me guían', 'reconocer lo que me importa', 'actuar con mayor coherencia'],
            bridgeAction: 'Identifica hoy un valor que se haya activado en tu día.'
          },
          {
            id: '5.1.2',
            kind: 'Taller',
            icon: '🌱',
            title: 'Gratitud por lo que me inspira',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada fuente de inspiración con lo que despierta:',
            pairs: [
              { left: 'Una historia o lectura significativa', right: 'Nueva perspectiva' },
              { left: 'Alguien coherente y amable', right: 'Ejemplo inspirador' },
              { left: 'Un proyecto con sentido', right: 'Motivación interna' }
            ],
            matchInsight: 'Notar lo que nos inspira ayuda a elegir mejor hacia dónde caminar.',
            scenario: 'Algo o alguien te inspira a ser mejor persona hoy. ¿Qué haces?',
            options: [
              { text: 'Agradecer esa inspiración y elegir una acción pequeña coherente.', adaptive: true, feedback: '¡Muy bien! La inspiración cobra vida en pasos pequeños.' },
              { text: 'Compararme y sentirme inferior.', adaptive: false, feedback: 'La inspiración no es para castigarte. Lo repasaremos al final.' },
              { text: 'Olvidarlo al minuto siguiente.', adaptive: false, feedback: 'Registrar lo que inspira nutre el rumbo. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['algo que me inspiró hoy', 'tener deseos sanos de crecer', 'un ejemplo positivo'],
            bridgeAction: 'Anota hoy algo o alguien que te haya inspirado.'
          },
          {
            id: '5.1.3',
            kind: 'Micro-lección',
            icon: '🎯',
            title: 'Metas con alma y sin agobio',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada estilo de meta con su impacto:',
            pairs: [
              { left: 'Meta alineada con mis valores y ritmo', right: 'Sostiene motivación real' },
              { left: 'Exigencia rígida por aprobación externa', right: 'Genera desgaste y vacío' },
              { left: 'Agradecer cada avance del camino', right: 'Fortalece el ánimo' }
            ],
            matchInsight: 'Avanzar según tus valores cuida tu bienestar más que perseguir aplausos.',
            scenario: 'Tienes una meta importante pero sientes presión por cumplirla ya. ¿Cómo te organizas?',
            options: [
              { text: 'Definir un paso realista para hoy y agradecer el avance.', adaptive: true, feedback: '¡Gran enfoque! Paso a paso se construye con firmeza.' },
              { text: 'Exigirme lograrlo todo hoy mismo o sentirme mal.', adaptive: false, feedback: 'La presión extrema suele bloquear. Lo repasaremos.' },
              { text: 'Dejarlo abandonado por miedo.', adaptive: false, feedback: 'Un paso pequeño vence el bloqueo. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['tener una meta que me importa', 'avanzar a un ritmo humano', 'la claridad de este paso'],
            bridgeAction: 'Elige hoy un paso pequeño hacia algo que tenga sentido para ti.'
          },
          {
            id: '5.1.4',
            kind: 'Taller',
            icon: '🪞',
            title: 'Coherencia en lo cotidiano',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada valor cotidiano con una acción sencilla:',
            pairs: [
              { left: 'Honestidad', right: 'Decir la verdad con tacto y claridad' },
              { left: 'Cuidado', right: 'Atender a quien lo necesita o a mí mismo' },
              { left: 'Aprendizaje', right: 'Escuchar con mente abierta' }
            ],
            matchInsight: 'Los valores se viven en detalles diarios, no solo en grandes discursos.',
            scenario: 'Se presenta una decisión sencilla en tu día. ¿Cómo eliges con coherencia?',
            options: [
              { text: 'Preguntarme qué opción respeta mejor mis valores y mi paz.', adaptive: true, feedback: '¡Muy claro! Esa brújula simplifica decisiones.' },
              { text: 'Actuar solo por impulso o presión.', adaptive: false, feedback: 'Actuar solo por impulso a veces aleja de lo que importa. Repasemos.' },
              { text: 'Dudar eternamente sin decidir nada.', adaptive: false, feedback: 'Elegir con calma es parte del camino. Lo veremos al final.' }
            ],
            gratitudeSuggestions: ['poder elegir con coherencia', 'mis valores en lo cotidiano', 'un momento de claridad'],
            bridgeAction: 'Vive hoy un valor tuyo en una acción sencilla.'
          },
          {
            id: '5.1.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Brújula Viva',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada elemento de dirección con su efecto:',
            pairs: [
              { left: 'Valores claros', right: 'Dirección con sentido' },
              { left: 'Pasos realistas', right: 'Avance sostenible' },
              { left: 'Gratitud del proceso', right: 'Alegría en el camino' }
            ],
            matchInsight: '¡Cápsula Dorada desbloqueada! Tu gratitud ahora tiene rumbo y sentido.',
            scenario: '¿Qué hace que un objetivo se sienta más sano y sostenible?',
            options: [
              { text: 'Que nazca de mis valores y avance con amabilidad.', adaptive: true, feedback: '¡Exacto! Sentido y amabilidad sostienen el rumbo.' },
              { text: 'Que me haga despreciar todo lo que aún no logro.', adaptive: false, feedback: 'El desprecio propio agota el motor. Lo repasaremos.' },
              { text: 'Que dependa solo de la aprobación ajena.', adaptive: false, feedback: 'Tu brújula interna es la guía principal. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['tener dirección con sentido', 'cada paso que construyo', 'este momento de enfoque'],
            bridgeAction: 'Ten presente hoy tu brújula de valores al tomar decisiones.'
          }
        ]
      },
      {
        id: 'cap-5-2',
        icon: '📚',
        title: 'Aprender de Cada Experiencia',
        subtitle: 'Gratitud por las lecciones del camino',
        lessons: [
          {
            id: '5.2.1',
            kind: 'Micro-lección',
            icon: '💡',
            title: 'Qué me enseña este momento',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada situación con una pregunta de aprendizaje:',
            pairs: [
              { left: 'Un error o tropiezo', right: '¿Qué puedo ajustar la próxima vez?' },
              { left: 'Un logro inesperado', right: '¿Qué hábito o apoyo hizo posible esto?' },
              { left: 'Un momento de pausa', right: '¿Qué estaba necesitando realmente?' }
            ],
            matchInsight: 'Aprender de lo vivido convierte cada experiencia en sabiduría práctica.',
            scenario: 'Algo no salió como esperabas esta semana. ¿Cómo buscas aprendizaje sin culpa?',
            options: [
              { text: 'Preguntarme qué aprendí y qué puedo hacer distinto con calma.', adaptive: true, feedback: '¡Gran actitud! Aprender sin culpa libera energía.' },
              { text: 'Culparme y repetir la escena en mi cabeza.', adaptive: false, feedback: 'Culparte no enseña más; solo cansa. Lo repasaremos.' },
              { text: 'Negar que pasó algo que ajustar.', adaptive: false, feedback: 'Mirar con honestidad abre crecimiento. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['lo que aprendí esta semana', 'poder ajustar con calma', 'mi apertura para crecer'],
            bridgeAction: 'Busca hoy un aprendizaje útil en una experiencia reciente.'
          },
          {
            id: '5.2.2',
            kind: 'Taller',
            icon: '🌱',
            title: 'Gratitud por lo que estoy construyendo',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada hábito o proyecto en marcha con su valor:',
            pairs: [
              { left: 'Practicar gratitud unos minutos', right: 'Entrena mi atención diaria' },
              { left: 'Cuidar mis vínculos', right: 'Siembra cercanía duradera' },
              { left: 'Aprender algo nuevo', right: 'Amplía mis posibilidades' }
            ],
            matchInsight: 'Agradecer lo que está en construcción da ánimo antes de ver el resultado final.',
            scenario: 'Estás construyendo un hábito o proyecto que todavía está en proceso. ¿Cómo lo miras?',
            options: [
              { text: 'Agradecer lo que ya estoy sembrando y seguir con constancia amable.', adaptive: true, feedback: '¡Muy bien! Honrar lo que crece motiva a continuar.' },
              { text: 'Despreciarlo porque aún no está terminado.', adaptive: false, feedback: 'Todo proceso empieza pequeño. Lo repasaremos al final.' },
              { text: 'Compararme con el punto final de otros.', adaptive: false, feedback: 'Cada proceso tiene su propia historia. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['lo que estoy construyendo paso a paso', 'mi constancia amable', 'este avance real'],
            bridgeAction: 'Agradece hoy algo que esté creciendo poco a poco en tu vida.'
          },
          {
            id: '5.2.3',
            kind: 'Micro-lección',
            icon: '🔄',
            title: 'Volver a empezar sin drama',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada reacción ante un corte de hábito con una opción sana:',
            pairs: [
              { left: '"Ya fallé un día, todo se arruinó"', right: 'Pensamiento de todo o nada' },
              { left: '"Hoy retomo con calma desde donde estoy"', right: 'Continuidad flexible' },
              { left: '"Agradezco volver a intentarlo"', right: 'Actitud constructiva' }
            ],
            matchInsight: 'Volver a empezar es parte natural de cualquier práctica humana.',
            scenario: 'Dejaste de hacer algo que te hacía bien durante unos días. ¿Cómo retomas?',
            options: [
              { text: 'Retomar hoy mismo con un paso pequeño y sin culpa.', adaptive: true, feedback: '¡Exacto! Retomar sin drama es la clave de la constancia.' },
              { text: 'Sentirme culpable y postergarlo semanas.', adaptive: false, feedback: 'La culpa alarga la pausa. Lo repasaremos.' },
              { text: 'Decir que ya no sirve intentarlo.', adaptive: false, feedback: 'Siempre puedes volver a empezar hoy. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder volver a empezar hoy', 'no juzgarme al retomar', 'mi disposición a intentar'],
            bridgeAction: 'Si hoy necesitas retomar algo bueno para ti, hazlo sin culpa.'
          },
          {
            id: '5.2.4',
            kind: 'Taller',
            icon: '🧩',
            title: 'Sabiduría de los cambios',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada cambio vital con una mirada agradecida:',
            pairs: [
              { left: 'Mudanza, cambio de rol o etapa', right: 'Aprender a adaptarme y descubrir recursos' },
              { left: 'Cierre de una etapa', right: 'Agradecer lo vivido y abrir espacio' },
              { left: 'Inicio de algo nuevo', right: 'Curiosidad y paso a paso' }
            ],
            matchInsight: 'En cada cambio hay algo que se suelta y algo nuevo que puede agradecer.',
            scenario: 'Estás atravesando un cambio en tu vida. ¿Qué ayuda a transitarlo mejor?',
            options: [
              { text: 'Agradecer lo que me sostuvo antes y abrirme a aprender lo nuevo.', adaptive: true, feedback: '¡Hermoso equilibrio! Honrar el origen y mirar adelante.' },
              { text: 'Resistirme a cualquier ajuste con rigidez.', adaptive: false, feedback: 'La rigidez suele hacer más duro el cambio. Lo repasaremos.' },
              { text: 'Pensar que no tengo recursos para adaptarme.', adaptive: false, feedback: 'Ya has superado otros cambios antes. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['mi capacidad de adaptarme', 'lo vivido en etapas anteriores', 'este nuevo aprendizaje'],
            bridgeAction: 'Reconoce hoy un cambio y una fortaleza tuya ante él.'
          },
          {
            id: '5.2.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Sabiduría del Camino',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada hábito de aprendizaje con su fruto:',
            pairs: [
              { left: 'Pregunta de aprendizaje', right: 'Claridad sin culpa' },
              { left: 'Apreciar lo que crece', right: 'Motivación serena' },
              { left: 'Retomar sin drama', right: 'Constancia real' }
            ],
            matchInsight: '¡Cápsula Dorada lograda! Cada experiencia puede convertirse en aprendizaje.',
            scenario: '¿Qué actitud te ayuda más cuando algo no sale como esperabas?',
            options: [
              { text: 'Observar qué puedo aprender y seguir adelante con calma.', adaptive: true, feedback: '¡Exacto! Aprender con calma transforma tropiezos en experiencia.' },
              { text: 'Castigarme sin parar.', adaptive: false, feedback: 'Castigarte no aporta claridad. Lo repasaremos.' },
              { text: 'Cerrar los ojos y no mirar nada.', adaptive: false, feedback: 'Mirar con honestidad permite crecer. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['aprender de lo que vivo', 'mi serenidad al ajustar', 'este momento de crecimiento'],
            bridgeAction: 'Usa hoy una mirada de aprendizaje ante una situación cotidiana.'
          }
        ]
      },
      {
        id: 'cap-5-3',
        icon: '🌟',
        title: 'Gratitud y Esperanza Realista',
        subtitle: 'Mirar hacia adelante con pies en la tierra',
        lessons: [
          {
            id: '5.3.1',
            kind: 'Micro-lección',
            icon: '🌅',
            title: 'Esperanza realista vs. ilusión vacía',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Distingue la esperanza realista de otras posturas:',
            pairs: [
              { left: 'Esperanza realista', right: 'Confío en dar pasos y pedir apoyo sabiendo que hay retos' },
              { left: 'Ilusión mágica', right: 'Esperar que todo cambie sin hacer nada' },
              { left: 'Desesperanza total', right: 'Creer que nada bueno es posible' }
            ],
            matchInsight: 'La esperanza realista reconoce los retos y confía en el cuidado y el esfuerzo sano.',
            scenario: 'Ante un futuro incierto, ¿qué mirada es más saludable?',
            options: [
              { text: 'Reconocer la incertidumbre y confiar en mis pasos diarios y apoyos.', adaptive: true, feedback: '¡Muy bien! Esa es esperanza con pies en la tierra.' },
              { text: 'Decir que no pasará nada difícil nunca.', adaptive: false, feedback: 'Negar retos puede generar golpe de realidad. Lo repasaremos.' },
              { text: 'Rendirme antes de intentar.', adaptive: false, feedback: 'Rendirse de antemano cierra posibilidades. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['una mirada de esperanza realista', 'los apoyos con los que cuento', 'poder dar un paso hoy'],
            bridgeAction: 'Elige hoy una pequeña razón realista para mirar adelante con calma.'
          },
          {
            id: '5.3.2',
            kind: 'Taller',
            icon: '📝',
            title: 'Carta breve a mi yo futuro',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada mensaje a tu yo futuro con su tono:',
            pairs: [
              { left: '"Recuerda cuidarte y no juzgarte tan duro"', right: 'Cálido y protector' },
              { left: '"Agradece los pasos pequeños que diste"', right: 'Reconocedor y sereno' },
              { left: '"Si te cansas, respira y pide ayuda"', right: 'Sabio y humano' }
            ],
            matchInsight: 'Hablarle con afecto a tu yo futuro fortalece el vínculo contigo mismo.',
            scenario: 'Si pudieras dejarle una nota de gratitud a tu yo de la próxima semana, ¿qué diría?',
            options: [
              { text: 'Que siga avanzando a su ritmo, agradeciendo lo real y descansando cuando toque.', adaptive: true, feedback: '¡Qué buen mensaje! Cuidarte a futuro empieza hoy.' },
              { text: 'Que nunca se permita cansarse ni equivocarse.', adaptive: false, feedback: 'Exigir perfección inhumana lastima. Lo repasaremos al final.' },
              { text: 'Que ignore sus emociones.', adaptive: false, feedback: 'Escuchar tus emociones es parte del cuidado. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['cuidar a mi yo de la próxima semana', 'mi constancia hasta aquí', 'este instante presente'],
            bridgeAction: 'Guarda hoy una frase de ánimo y gratitud para tu próxima semana.'
          },
          {
            id: '5.3.3',
            kind: 'Micro-lección',
            icon: '🕊️',
            title: 'Agradecer la vida ordinaria',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada momento ordinario con lo que aporta:',
            pairs: [
              { left: 'Una tarde tranquila', right: 'Recuperación y calma' },
              { left: 'Una comida compartida o sencilla', right: 'Cuidado y encuentro' },
              { left: 'Un despertar sin urgencia extrema', right: 'Respiro cotidiano' }
            ],
            matchInsight: 'La mayor parte de la vida ocurre en lo ordinario: aprender a agradecerlo transforma el día.',
            scenario: '¿Por qué vale la pena entrenar la gratitud en lo ordinario?',
            options: [
              { text: 'Porque ahí ocurre la mayor parte de mi vida cotidiana.', adaptive: true, feedback: '¡Exacto! Lo ordinario es donde vivimos cada día.' },
              { text: 'Porque lo ordinario no tiene valor alguno.', adaptive: false, feedback: 'Lo ordinario sostiene toda nuestra vida. Lo repasaremos.' },
              { text: 'Solo para presumir en redes.', adaptive: false, feedback: 'La gratitud genuina es para vivirla, no para presumir. Repasemos.' }
            ],
            gratitudeSuggestions: ['la belleza de lo ordinario', 'un momento tranquilo hoy', 'poder estar aquí'],
            bridgeAction: 'Agradece hoy un instante ordinario sin buscar nada extraordinario.'
          },
          {
            id: '5.3.4',
            kind: 'Taller',
            icon: '🌿',
            title: 'Gratitud que se vuelve hábito',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada clave de hábito con su función:',
            pairs: [
              { left: 'Asociar gratitud a un momento fijo', right: 'Facilita recordarlo' },
              { left: 'Mantenerlo breve (1 a 2 minutos)', right: 'Evita que se vuelva pesado' },
              { left: 'Practicarlo con amabilidad', right: 'Sostiene el hábito en el tiempo' }
            ],
            matchInsight: 'Un hábito breve y amable dura mucho más que una rutina larga y rígida.',
            scenario: '¿Cuál es la mejor forma de sostener este hábito en tu semana?',
            options: [
              { text: 'Hacerlo breve, honesto y sin culpa si un día descanso.', adaptive: true, feedback: '¡Así se sostiene un hábito! Brevedad y amabilidad.' },
              { text: 'Exigirme sesiones largas y abandonar si fallo un día.', adaptive: false, feedback: 'La rigidez suele romper el hábito. Lo repasaremos al final.' },
              { text: 'Hacerlo solo cuando estoy de excelente humor.', adaptive: false, feedback: 'También en días neutros o difíciles aporta calma. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['construir un hábito amable', 'mi constancia sin presión', 'este momento de práctica'],
            bridgeAction: 'Elige un momento del día para hacer tu check-in de gratitud.'
          },
          {
            id: '5.3.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada del Camino 5',
            duration: '3 min',
            ce: 25,
            matchIntro: 'Une cada pilar del Camino 5 con su fruto:',
            pairs: [
              { left: 'Brújula de valores', right: 'Dirección con sentido' },
              { left: 'Aprendizaje sin culpa', right: 'Crecimiento sereno' },
              { left: 'Esperanza realista', right: 'Confianza con pies en la tierra' }
            ],
            matchInsight: '¡Felicidades! Completaste el Camino 5 y sumaste otra Cápsula Dorada.',
            scenario: '¿Qué une propósito y gratitud en la vida diaria?',
            options: [
              { text: 'Agradecer lo real mientras avanzo con amabilidad hacia lo que me importa.', adaptive: true, feedback: '¡Exacto! Propósito y gratitud se potencian juntos.' },
              { text: 'Vivir siempre insatisfecho con lo que tengo.', adaptive: false, feedback: 'La insatisfacción constante agota. Lo repasaremos.' },
              { text: 'Desconocer lo que valoro.', adaptive: false, feedback: 'Conocer tus valores te da rumbo. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['haber completado el Camino 5', 'mi dirección y calma', 'este paso del camino'],
            bridgeAction: 'Sigue al Camino 6 para profundizar en abundancia real y desapego sano.'
          }
        ]
      }
    ]
  },
  {
    id: 6,
    code: 'C6',
    title: 'Abundancia Real y Suficiencia',
    subtitle: 'Salir de la comparación constante y reconocer lo suficiente',
    colorMain: '#2E9E8B',
    colorDark: '#1F7466',
    colorLight: '#E4F6F3',
    mascotMsg: '¡Vamos al Camino 6! La abundancia real empieza cuando reconoces lo suficiente hoy sin compararte.',
    guideIntro: 'Vivimos rodeados de comparaciones que hacen sentir que siempre falta algo. Reconocer lo suficiente no apaga tus metas: te da paz para disfrutar lo que ya existe.',
    guideBullets: [
      '• Suficiencia: notar lo que ya tienes y te sostiene hoy.',
      '• Menos comparación, más presencia en tu propia historia.',
      '• Compartir con generosidad desde lo que sí tienes.'
    ],
    capsules: [
      {
        id: 'cap-6-1',
        icon: '💎',
        title: 'Lo Suficiente Hoy',
        subtitle: 'Frenar la carrera de "nunca es suficiente"',
        lessons: [
          {
            id: '6.1.1',
            kind: 'Micro-lección',
            icon: '⚖️',
            title: 'Escasez vs. suficiencia',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada mirada con su efecto en el ánimo:',
            pairs: [
              { left: 'Mirar solo lo que falta', right: 'Genera inquietud y carencia' },
              { left: 'Notar lo que sí me sostiene hoy', right: 'Abre calma y suficiencia' },
              { left: 'Tener metas sin despreciar el presente', right: 'Equilibrio sano' }
            ],
            matchInsight: 'Reconocer lo suficiente hoy te da serenidad mientras construyes lo que deseas.',
            scenario: 'Sientes que "nunca avanzas lo bastante" aunque tienes cosas valiosas en marcha. ¿Qué miras?',
            options: [
              { text: 'Reconocer lo que sí tengo y funciona hoy, y dar un paso tranquilo.', adaptive: true, feedback: '¡Muy bien! Suficiencia y avance pueden ir juntos.' },
              { text: 'Sentir que todo lo que tengo no vale nada.', adaptive: false, feedback: 'Desvalorar lo actual roba paz. Lo repasaremos.' },
              { text: 'Compararme con alguien que va en otra etapa.', adaptive: false, feedback: 'Cada camino tiene tiempos distintos. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['lo que ya es suficiente en mi día', 'un apoyo o recurso real que tengo', 'este instante de calma'],
            bridgeAction: 'Nombra hoy una cosa que ya tienes y que te da tranquilidad.'
          },
          {
            id: '6.1.2',
            kind: 'Taller',
            icon: '🚫',
            title: 'Soltar la trampa de compararme',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une el efecto de compararte con una respuesta más sana:',
            pairs: [
              { left: 'Comparar mi detrás de cámaras con el escaparate ajeno', right: 'Genera desánimo injusto' },
              { left: 'Volver a mi propio ritmo y valores', right: 'Devuelve claridad' },
              { left: 'Agradecer mi propio camino', right: 'Fortalece la autoestima' }
            ],
            matchInsight: 'Compararte con el exterior de otros suele medirte con una regla equivocada.',
            scenario: 'Al mirar redes o conversaciones sientes que otros van más adelante que tú. ¿Qué haces?',
            options: [
              { text: 'Cerrar la comparación, respirar y enfocarme en mi propio paso real.', adaptive: true, feedback: '¡Gran decisión! Tu camino es tuyo.' },
              { text: 'Sentirme menos valioso por ir a otro ritmo.', adaptive: false, feedback: 'Tu valor no se mide en comparación. Lo repasaremos.' },
              { text: 'Seguir comparándome hasta sentirme mal.', adaptive: false, feedback: 'Soltar ese ciclo cuida tu ánimo. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['mi propio ritmo de vida', 'no tener que competir con nadie', 'lo que sí estoy construyendo'],
            bridgeAction: 'Hoy evita compararte y agradece un avance propio.'
          },
          {
            id: '6.1.3',
            kind: 'Micro-lección',
            icon: '🎁',
            title: 'Generosidad desde lo que tengo',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada forma de compartir con su sentido:',
            pairs: [
              { left: 'Compartir una palabra amable o escucha', right: 'Generosidad cotidiana accesible' },
              { left: 'Ayudar desde un margen sano', right: 'Aporta sin vaciarme' },
              { left: 'Agradecer lo que puedo dar', right: 'Cultiva sentido de comunidad' }
            ],
            matchInsight: 'La generosidad no exige grandes riquezas: empieza con presencia y buen trato.',
            scenario: '¿Cómo puedes ser generoso hoy sin agotarte?',
            options: [
              { text: 'Ofreciendo un gesto amable, escucha o ayuda que sí esté a mi alcance.', adaptive: true, feedback: '¡Qué linda forma de aportar! Pequeños gestos suman mucho.' },
              { text: 'Dando todo lo que no tengo por miedo o culpa.', adaptive: false, feedback: 'Dar desde el vacío desgasta. Lo repasaremos.' },
              { text: 'Creer que no tengo nada bueno para aportar.', adaptive: false, feedback: 'Siempre hay algo sencillo y humano que sumar. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['poder aportar un gesto amable', 'la calidez que comparto', 'un encuentro sano hoy'],
            bridgeAction: 'Haz hoy un gesto generoso sencillo y real.'
          },
          {
            id: '6.1.4',
            kind: 'Taller',
            icon: '🌱',
            title: 'Agradecer sin apego ansioso',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada actitud con una gratitud serena:',
            pairs: [
              { left: 'Disfrutar lo bueno presente', right: 'Gratitud viva y abierta' },
              { left: 'Vivir con miedo constante a perderlo', right: 'Tensión y ansiedad' },
              { left: 'Agradecer cada día tal como viene', right: 'Libertad interior' }
            ],
            matchInsight: 'Agradecer con libertad permite disfrutar lo presente sin vivir en miedo.',
            scenario: 'Disfrutas un momento lindo pero aparece el temor de que acabe pronto. ¿Qué eliges?',
            options: [
              { text: 'Disfrutar este momento aquí y agradecerlo mientras está presente.', adaptive: true, feedback: '¡Exacto! Habitar el presente honra el momento.' },
              { text: 'Arruinar el instante pensando en cuando termine.', adaptive: false, feedback: 'Anticipar el final roba el disfrute actual. Lo repasaremos.' },
              { text: 'No disfrutar por miedo a perder.', adaptive: false, feedback: 'Amar o disfrutar con calma es parte de vivir. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['disfrutar este momento presente', 'la paz de este instante', 'poder estar aquí'],
            bridgeAction: 'Disfruta hoy un momento agradable sin anticipar que termine.'
          },
          {
            id: '6.1.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Suficiencia Serena',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada clave de abundancia real con su efecto:',
            pairs: [
              { left: 'Ver lo suficiente hoy', right: 'Calma interior' },
              { left: 'Soltar comparación', right: 'Libertad personal' },
              { left: 'Compartir con medida', right: 'Vínculos sanos' }
            ],
            matchInsight: '¡Cápsula Dorada lograda! La suficiencia real da paz aquí y ahora.',
            scenario: '¿Qué es vivir en abundancia real desde una mirada sana?',
            options: [
              { text: 'Reconocer lo que ya me sostiene, cuidar mis pasos y compartir con amabilidad.', adaptive: true, feedback: '¡Muy bien! Eso es abundancia real y serena.' },
              { text: 'Acumular cosas sin disfrutar nunca.', adaptive: false, feedback: 'Tener sin disfrutar no da paz. Lo repasaremos.' },
              { text: 'Medir mi vida comparándome con otros.', adaptive: false, feedback: 'Tu medida es tu propio bienestar y valores. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['sentir suficiencia en lo sencillo', 'mi calma actual', 'este paso del camino'],
            bridgeAction: 'Practica hoy mirar lo suficiente en tu día.'
          }
        ]
      },
      {
        id: 'cap-6-2',
        icon: '🕰️',
        title: 'El Valor del Tiempo',
        subtitle: 'Agradecer y cuidar cómo habitas tus horas',
        lessons: [
          {
            id: '6.2.1',
            kind: 'Micro-lección',
            icon: '⏳',
            title: 'Tiempo de calidad vs. reloj apurado',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada forma de usar el tiempo con su resultado:',
            pairs: [
              { left: 'Hacer muchas cosas sin presencia', right: 'Sensación de tiempo vacío o apurado' },
              { left: 'Elegir un momento con atención real', right: 'Sensación de tiempo pleno' },
              { left: 'Respetar pausas breves', right: 'Sostiene la energía' }
            ],
            matchInsight: 'El valor de un rato no depende solo de cuántos minutos dura, sino de tu presencia.',
            scenario: 'Sientes que el día se te fue volando sin haber disfrutado nada. ¿Qué ajustas?',
            options: [
              { text: 'Elegir un momento breve de hoy para estar presente y agradecerlo.', adaptive: true, feedback: '¡Muy bien! Un momento presente recupera el sentido del día.' },
              { text: 'Culparme por cómo pasó el reloj.', adaptive: false, feedback: 'La culpa no devuelve las horas. Lo repasaremos.' },
              { text: 'Acelerar todavía más.', adaptive: false, feedback: 'Acelerar más suele aumentar la prisa. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['un momento de presencia real hoy', 'poder elegir cómo usar este rato', 'un respiro en mi agenda'],
            bridgeAction: 'Regálate hoy un rato breve con atención plena.'
          },
          {
            id: '6.2.2',
            kind: 'Taller',
            icon: '📅',
            title: 'Decir "sí" a lo que importa',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada elección de tiempo con su efecto:',
            pairs: [
              { left: 'Priorizar lo esencial del día', right: 'Menos dispersión' },
              { left: 'Decir "no" a lo que satura sin sentido', right: 'Más espacio vital' },
              { left: 'Agradecer lo completado', right: 'Cierre tranquilo' }
            ],
            matchInsight: 'Elegir a qué le dices "sí" define cómo se siente tu semana.',
            scenario: 'Tienes la agenda cargada de compromisos menores. ¿Qué eliges?',
            options: [
              { text: 'Revisar qué es realmente importante hoy y liberar lo que no urge.', adaptive: true, feedback: '¡Gran claridad! Elegir lo esencial cuida tu tiempo.' },
              { text: 'Aceptar todo y quejarme de no tener tiempo.', adaptive: false, feedback: 'Aceptar todo sin filtro agota. Lo repasaremos.' },
              { text: 'Postergar todo por agobio.', adaptive: false, feedback: 'Un paso claro a la vez ordena mejor. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['poder priorizar lo importante', 'un espacio libre hoy', 'mi claridad para elegir'],
            bridgeAction: 'Elige hoy una cosa esencial a la que darle prioridad.'
          },
          {
            id: '6.2.3',
            kind: 'Micro-lección',
            icon: '🌙',
            title: 'El tiempo de descanso',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada tipo de descanso con su beneficio:',
            pairs: [
              { left: 'Dormir bien', right: 'Repara cuerpo y mente' },
              { left: 'Pausar sin pantallas un rato', right: 'Descansa la atención' },
              { left: 'Estar a solas en calma', right: 'Ordena el mundo interno' }
            ],
            matchInsight: 'El descanso no es un premio sobrante: es parte necesaria del tiempo vivido.',
            scenario: 'Sientes cansancio mental pero te cuesta parar. ¿Qué te dices?',
            options: [
              { text: 'Parar unos minutos es cuidar mi energía para seguir bien.', adaptive: true, feedback: '¡Exacto! Parar a tiempo es inteligencia emocional.' },
              { text: 'Descansar solo cuando me enferme o colapse.', adaptive: false, feedback: 'Esperar al colapso tiene un costo alto. Lo repasaremos.' },
              { text: 'Sentirme culpable por descansar.', adaptive: false, feedback: 'Descansar es necesario y humano. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder descansar cuando lo necesito', 'un momento sin exigencias', 'cuidar mi tiempo de reposo'],
            bridgeAction: 'Honra hoy un momento de descanso real.'
          },
          {
            id: '6.2.4',
            kind: 'Taller',
            icon: '🌱',
            title: 'Gratitud por los comienzos nuevos',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada nuevo comienzo con una actitud agradecida:',
            pairs: [
              { left: 'Un nuevo día', right: 'Oportunidad de empezar con calma' },
              { left: 'Una nueva etapa', right: 'Espacio para aprender y crecer' },
              { left: 'Una nueva decisión sana', right: 'Cuidado activo hacia mí' }
            ],
            matchInsight: 'Cada nuevo momento ofrece la posibilidad de elegir con más conciencia.',
            scenario: '¿Qué puedes agradecer ante un nuevo comienzo o etapa?',
            options: [
              { text: 'La posibilidad de dar un paso nuevo con más aprendizaje y calma.', adaptive: true, feedback: '¡Qué apertura! Cada comienzo trae su semilla.' },
              { text: 'Temer el cambio sin ver nada bueno.', adaptive: false, feedback: 'Es normal sentir cautela, y también hay apertura. Repasemos.' },
              { text: 'Exigirme que sea perfecto desde el día uno.', adaptive: false, feedback: 'Todo comienzo se va asentando poco a poco. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['la oportunidad de empezar de nuevo', 'un paso fresco hoy', 'mi disposición a aprender'],
            bridgeAction: 'Agradece hoy una posibilidad nueva o un buen comienzo.'
          },
          {
            id: '6.2.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Tiempo con Sentido',
            duration: '3 min',
            ce: 20,
            matchIntro: 'Une cada clave del uso del tiempo con su fruto:',
            pairs: [
              { left: 'Presencia en lo que hago', right: 'Días más plenos' },
              { left: 'Prioridades claras', right: 'Menos agobio' },
              { left: 'Descanso respetado', right: 'Energía sostenida' }
            ],
            matchInsight: '¡Cápsula Dorada obtenida! Habitar el tiempo con presencia transforma el día.',
            scenario: '¿Cómo cuidas mejor tu tiempo en la vida diaria?',
            options: [
              { text: 'Eligiendo lo esencial, haciendo pausas y estando presente en lo que importa.', adaptive: true, feedback: '¡Exacto! Tiempo y presencia se cuidan juntos.' },
              { text: 'Viviendo siempre corriendo sin pausa.', adaptive: false, feedback: 'Correr sin pausa agota el ánimo. Lo repasaremos.' },
              { text: 'Llenando el tiempo de culpas por lo no hecho.', adaptive: false, feedback: 'La culpa no ordena el tiempo. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['habitar mi tiempo con más calma', 'un momento valioso hoy', 'este paso del camino'],
            bridgeAction: 'Sigue a la última cápsula del Camino 6 cuando gustes.'
          }
        ]
      },
      {
        id: 'cap-6-3',
        icon: '✨',
        title: 'Gratitud en lo Cotidiano Compartido',
        subtitle: 'Apreciar la comunidad y lo que construimos juntos',
        lessons: [
          {
            id: '6.3.1',
            kind: 'Micro-lección',
            icon: '🤝',
            title: 'Redes que sostienen',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada tipo de apoyo con su valor:',
            pairs: [
              { left: 'Amistad o familia cercana', right: 'Afecto y cercanía' },
              { left: 'Compañeros o equipo', right: 'Colaboración y metas compartidas' },
              { left: 'Comunidad o vecinos', right: 'Convivencia y apoyo mutuo' }
            ],
            matchInsight: 'Reconocer las redes que nos rodean reduce la sensación de estar solos.',
            scenario: '¿Qué puedes hacer hoy para honrar una red o vínculo sano?',
            options: [
              { text: 'Agradecer un detalle o presencia real de alguien de mi entorno.', adaptive: true, feedback: '¡Muy bien! Reconocer lo compartido fortalece los lazos.' },
              { text: 'Asumir que nadie me apoya nunca.', adaptive: false, feedback: 'Generalizar el aislamiento duele más. Lo repasaremos.' },
              { text: 'Esperar siempre sin dar nada.', adaptive: false, feedback: 'Los vínculos sanos crecen con reciprocidad amable. Repasemos.' }
            ],
            gratitudeSuggestions: ['una persona que suma a mi vida', 'el apoyo mutuo', 'un encuentro amable hoy'],
            bridgeAction: 'Reconoce hoy a alguien que forme parte de tu red de apoyo.'
          },
          {
            id: '6.3.2',
            kind: 'Taller',
            icon: '🍽️',
            title: 'Compartir mesa o momento',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada momento compartido con su calidez:',
            pairs: [
              { left: 'Compartir una comida', right: 'Pausa y encuentro humano' },
              { left: 'Reír juntos por algo sencillo', right: 'Alivio y cercanía' },
              { left: 'Conversar sin prisa', right: 'Conexión auténtica' }
            ],
            matchInsight: 'Los momentos compartidos sencillos suelen ser los más recordados.',
            scenario: 'Compartes un rato o comida con alguien. ¿Cómo lo disfrutas más?',
            options: [
              { text: 'Estando presente en la conversación y agradeciendo el momento.', adaptive: true, feedback: '¡Qué buen momento! La presencia hace el encuentro.' },
              { text: 'Mirando el teléfono todo el rato.', adaptive: false, feedback: 'Estar ausente en la pantalla enfría el encuentro. Lo repasaremos.' },
              { text: 'Quejándome de todo el entorno.', adaptive: false, feedback: 'La queja constante empaña la compañía. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['un momento compartido hoy', 'una risa o charla sincera', 'la compañía cercana'],
            bridgeAction: 'Disfruta hoy un momento compartido con atención.'
          },
          {
            id: '6.3.3',
            kind: 'Micro-lección',
            icon: '🌱',
            title: 'Gratitud por lo que otros construyeron antes',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada comodidad cotidiana con el trabajo humano detrás:',
            pairs: [
              { left: 'Un libro, canción o enseñanza', right: 'Creatividad y conocimiento compartido' },
              { left: 'Un camino, transporte o servicio', right: 'Esfuerzo colectivo que facilita el día' },
              { left: 'Una receta o tradición', right: 'Memoria y cuidado transmitido' }
            ],
            matchInsight: 'Notar el esfuerzo de tantas personas detrás de lo cotidiano amplía la gratitud.',
            scenario: 'Disfrutas una canción, lectura o servicio que te ayuda hoy. ¿Qué notas?',
            options: [
              { text: 'Que detrás hay trabajo, cuidado o creatividad de personas que aportaron.', adaptive: true, feedback: '¡Qué perspectiva tan amplia! Eso conecta con lo humano.' },
              { text: 'Nada, lo doy todo por hecho.', adaptive: false, feedback: 'Mirar un poco más allá enriquece la gratitud. Lo repasaremos.' },
              { text: 'Quejarme de cualquier detalle menor.', adaptive: false, feedback: 'Reconocer lo útil no impide mejorar lo que toque. Repasemos luego.' }
            ],
            gratitudeSuggestions: ['una canción, lectura o idea que disfruté', 'el trabajo humano que facilita mi día', 'lo compartido'],
            bridgeAction: 'Agradece hoy algo creado o cuidado por otras personas.'
          },
          {
            id: '6.3.4',
            kind: 'Taller',
            icon: '💛',
            title: 'Recibir gratitud con apertura',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une la forma de recibir un "gracias" con su efecto:',
            pairs: [
              { left: '"Con gusto, me alegra haberte ayudado"', right: 'Recibe y comparte calidez' },
              { left: '"No fue nada, no importa"', right: 'A veces minimiza el propio esfuerzo' },
              { left: 'Agradecer también el aprecio del otro', right: 'Cierra el ciclo con cercanía' }
            ],
            matchInsight: 'Recibir un agradecimiento con sencillez también es parte del ciclo de la gratitud.',
            scenario: 'Alguien te agradece por algo que hiciste. ¿Cómo respondes?',
            options: [
              { text: 'Aceptarlo con sencillez: "Me alegra haber podido ayudarte".', adaptive: true, feedback: '¡Muy bien! Recibir con apertura honra el vínculo.' },
              { text: 'Restarle importancia de forma brusca o dudar de que sea verdad.', adaptive: false, feedback: 'Descartar el aprecio ajeno corta el encuentro. Lo repasaremos.' },
              { text: 'Sentirme incómodo hasta rechazarlo.', adaptive: false, feedback: 'Dejar entrar un gesto amable también entrena el bienestar. Repasemos.' }
            ],
            gratitudeSuggestions: ['poder ayudar a alguien', 'recibir un gesto amable', 'la calidez mutua'],
            bridgeAction: 'Si hoy alguien te agradece algo, recíbelo con apertura.'
          },
          {
            id: '6.3.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada del Camino 6',
            duration: '3 min',
            ce: 25,
            matchIntro: 'Une cada pilar del Camino 6 con su fruto:',
            pairs: [
              { left: 'Suficiencia y sin comparación', right: 'Paz en mi propio camino' },
              { left: 'Tiempo con presencia', right: 'Días más vivos' },
              { left: 'Gratitud compartida', right: 'Comunidad más cálida' }
            ],
            matchInsight: '¡Felicidades! Completaste el Camino 6 y sumaste otra Cápsula Dorada.',
            scenario: '¿Qué resume el Camino 6 de Yo Vivo en Gratitud?',
            options: [
              { text: 'Reconocer lo suficiente hoy, cuidar el tiempo y agradecer lo compartido.', adaptive: true, feedback: '¡Exacto! Suficiencia, presencia y vínculo hacen el camino.' },
              { text: 'Vivir comparándome sin parar.', adaptive: false, feedback: 'Compararse apaga la paz propia. Lo repasaremos.' },
              { text: 'Creer que nunca es suficiente nada.', adaptive: false, feedback: 'Notar lo suficiente da calma y claridad. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['haber completado el Camino 6', 'mi paz en lo cotidiano', 'este avance del camino'],
            bridgeAction: 'Prepárate para el Camino 7: Legado Vivo y Gratitud Permanente.'
          }
        ]
      }
    ]
  },
  {
    id: 7,
    code: 'C7',
    title: 'Legado Vivo y Gratitud Permanente',
    subtitle: 'Integrar la gratitud como postura vital sostenible en tu día a día',
    colorMain: '#C96A3B',
    colorDark: '#9B4C25',
    colorLight: '#FDEFE8',
    mascotMsg: '¡Último camino! Aquí integramos todo lo aprendido para que la gratitud viva en tu día a día.',
    guideIntro: 'Vivir en gratitud no significa no sentir dolor, cansancio o rabia: significa tener una raíz serena que te ayuda a volver a lo esencial y a cuidar lo que importa.',
    guideBullets: [
      '• Integración: unir emociones, regulación y gratitud real.',
      '• Legado cotidiano: cómo influye tu forma de estar con otros.',
      '• Sostenibilidad: practicar sin culpa ni rigidez.'
    ],
    capsules: [
      {
        id: 'cap-7-1',
        icon: '🌳',
        title: 'Raíces que Sostienen',
        subtitle: 'Integrar emociones y gratitud en la vida real',
        lessons: [
          {
            id: '7.1.1',
            kind: 'Micro-lección',
            icon: '🌱',
            title: 'Una raíz en días buenos y difíciles',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada momento de vida con su práctica:',
            pairs: [
              { left: 'Día luminoso', right: 'Saborear y compartir gratitud' },
              { left: 'Día nublado', right: 'Validar, respirar y buscar un ancla mínima' },
              { left: 'Día neutro', right: 'Notar lo simple que sí funciona' }
            ],
            matchInsight: 'La gratitud madura se adapta a cualquier clima emocional sin perder su raíz.',
            scenario: '¿Cómo se ve una gratitud madura en la vida cotidiana?',
            options: [
              { text: 'Acompaña tanto días alegres como días difíciles con honestidad y calma.', adaptive: true, feedback: '¡Exacto! Esa es una gratitud madura y real.' },
              { text: 'Solo aparece cuando todo va perfecto.', adaptive: false, feedback: 'Si solo aparece en lo perfecto, es frágil. Lo repasaremos.' },
              { text: 'Niega las emociones difíciles.', adaptive: false, feedback: 'Honrar lo difícil es parte del cuidado. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['mi raíz de calma', 'poder sostener distintos días', 'este momento de claridad'],
            bridgeAction: 'Observa hoy qué emoción predomina y acompáñala con tu práctica.'
          },
          {
            id: '7.1.2',
            kind: 'Taller',
            icon: '🔁',
            title: 'El ciclo completo de 2 minutos',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Ordena los pasos del ciclo breve de gratitud:',
            pairs: [
              { left: 'Paso 1: Nombrar cómo estoy', right: 'Claridad y validación' },
              { left: 'Paso 2: Respirar o soltar tensión', right: 'Calma del cuerpo' },
              { left: 'Paso 3: Anclar un detalle real', right: 'Gratitud situada' }
            ],
            matchInsight: 'En 2 minutos puedes pasar del ruido a una mirada más serena y clara.',
            scenario: 'Tienes solo 2 minutos libres al terminar tu jornada. ¿Cómo los aprovechas mejor?',
            options: [
              { text: 'Nombrar cómo estoy, respirar suave y registrar una gratitud concreta.', adaptive: true, feedback: '¡Qué buen cierre diario! Dos minutos bien habitados.' },
              { text: 'Seguir revisando pendientes estresantes.', adaptive: false, feedback: 'Cerrar el día con tensión prolonga el desgaste. Lo repasaremos.' },
              { text: 'Sentirme mal si no tengo 30 minutos.', adaptive: false, feedback: 'Dos minutos reales valen mucho más que nada. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['poder hacer un cierre de 2 minutos', 'mi claridad al terminar el día', 'un detalle real de hoy'],
            bridgeAction: 'Haz hoy tu ciclo de 2 minutos antes de descansar.'
          },
          {
            id: '7.1.3',
            kind: 'Micro-lección',
            icon: '🛡️',
            title: 'Frente a la culpa y la rigidez',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada trampa habitual con su antídoto:',
            pairs: [
              { left: 'Culpa por descansar o fallar', right: 'Amabilidad y permiso humano' },
              { left: 'Rigidez de "todo o nada"', right: 'Flexibilidad paso a paso' },
              { left: 'Exigencia de perfección', right: 'Presencia honesta' }
            ],
            matchInsight: 'La flexibilidad y la amabilidad hacen que este camino sea tuyo de por vida.',
            scenario: 'Un día no hiciste tu práctica de gratitud porque estabas agotado. ¿Qué haces?',
            options: [
              { text: 'Aceptarlo sin culpa y volver cuando tenga espacio.', adaptive: true, feedback: '¡Muy bien! Cero culpa, siempre bienvenida.' },
              { text: 'Reprocharme y abandonar el camino.', adaptive: false, feedback: 'El reproche no ayuda a volver. Lo repasaremos.' },
              { text: 'Fingir que sí lo hice.', adaptive: false, feedback: 'La honestidad contigo es lo que vale. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['tratarme sin culpa', 'volver a mi ritmo cuando lo necesito', 'mi paz interior'],
            bridgeAction: 'Elimina hoy la culpa de tu práctica de bienestar.'
          },
          {
            id: '7.1.4',
            kind: 'Taller',
            icon: '🧭',
            title: 'Llevarlo a mis conversaciones',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada hábito conversacional con su efecto:',
            pairs: [
              { left: 'Agradecer con claridad lo recibido', right: 'Fortalece la confianza' },
              { left: 'Hablar desde "yo siento" y "yo agradezco"', right: 'Evita reproches innecesarios' },
              { left: 'Escuchar antes de juzgar', right: 'Abre diálogo real' }
            ],
            matchInsight: 'La gratitud también se nota en cómo conversamos y cuidamos el tono.',
            scenario: 'Estás a punto de entrar en una conversación delicada. ¿Qué ayuda más?',
            options: [
              { text: 'Respirar, hablar con claridad y reconocer lo que sí valoro.', adaptive: true, feedback: '¡Gran tono! Claridad y aprecio abren mejores acuerdos.' },
              { text: 'Atacar o ponerme a la defensiva de entrada.', adaptive: false, feedback: 'La defensiva suele cerrar el diálogo. Lo repasaremos.' },
              { text: 'Callar todo acumulando rencor.', adaptive: false, feedback: 'Expresar con respeto es más sano. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['comunicarme con mayor claridad', 'un diálogo respetuoso hoy', 'mi serenidad al hablar'],
            bridgeAction: 'Cuida hoy el tono de una conversación importante.'
          },
          {
            id: '7.1.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Raíces Vivas',
            duration: '3 min',
            ce: 25,
            matchIntro: 'Une cada aprendizaje central con su sentido:',
            pairs: [
              { left: 'Emoción nombrada', right: 'Claridad y regulación' },
              { left: 'Gratitud concreta', right: 'Ancla real en el día' },
              { left: 'Amabilidad sin culpa', right: 'Constancia sostenible' }
            ],
            matchInsight: '¡Cápsula Dorada lograda! Has consolidado las raíces de Yo Vivo en Gratitud.',
            scenario: '¿Cuál es el núcleo de Yo Vivo en Gratitud?',
            options: [
              { text: 'Vivir con mayor presencia, claridad emocional y gratitud honesta cada día.', adaptive: true, feedback: '¡Exacto! Ese es el sentido profundo del camino.' },
              { text: 'Vivir fingiendo que nunca pasa nada difícil.', adaptive: false, feedback: 'La gratitud honesta no niega lo real. Lo repasaremos.' },
              { text: 'Perseguir puntos sin llevarlo a la vida.', adaptive: false, feedback: 'La vida real fuera de la pantalla es lo que importa. Repasemos.' }
            ],
            gratitudeSuggestions: ['las raíces que he fortalecido', 'mi claridad emocional', 'este momento de gratitud'],
            bridgeAction: 'Lleva hoy esta raíz de calma a tus actividades reales.'
          }
        ]
      },
      {
        id: 'cap-7-2',
        icon: '🌻',
        title: 'Legado Cotidiano',
        subtitle: 'Qué huella de calidez dejas en tu entorno',
        lessons: [
          {
            id: '7.2.1',
            kind: 'Micro-lección',
            icon: '🕯️',
            title: 'La huella de los gestos pequeños',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada gesto cotidiano con la huella que deja:',
            pairs: [
              { left: 'Una palabra de aliento a tiempo', right: 'Acompaña y da fuerza a otro' },
              { left: 'Un trato respetuoso', right: 'Siembra dignidad y calma' },
              { left: 'Un agradecimiento sincero', right: 'Hace sentir visible a quien ayuda' }
            ],
            matchInsight: 'Tu legado diario se construye con pequeños tratos humanos repetidos.',
            scenario: '¿Qué huella sencilla quieres dejar hoy en quienes te rodean?',
            options: [
              { text: 'Trato respetuoso, escucha real y un agradecimiento honesto.', adaptive: true, feedback: '¡Qué huella tan valiosa! Lo humano deja marca.' },
              { text: 'Apuro constante e indiferencia.', adaptive: false, feedback: 'La prisa indiferente enfría el encuentro. Lo repasaremos.' },
              { text: 'Crítica dura sin cuidado.', adaptive: false, feedback: 'La crítica sin cuidado suele herir. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder dejar un gesto amable hoy', 'la cercanía que cultivo', 'un encuentro valioso'],
            bridgeAction: 'Deja hoy un gesto amable en al menos una interacción.'
          },
          {
            id: '7.2.2',
            kind: 'Taller',
            icon: '🌱',
            title: 'Multiplicar lo bueno sin forzar',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada forma de compartir gratitud con su efecto:',
            pairs: [
              { left: 'Contar algo bueno que noté hoy', right: 'Invita a mirar con calidez' },
              { left: 'Agradecer un esfuerzo ajeno', right: 'Reconoce y anima' },
              { left: 'Escuchar lo que otros agradecen', right: 'Amplía la empatía' }
            ],
            matchInsight: 'Compartir gratitud de forma natural inspira sin presionar a nadie.',
            scenario: 'Alguien te cuenta un problema y tú quieres aportar calidez sin sonar forzado. ¿Qué haces?',
            options: [
              { text: 'Escuchar primero, validar su sentir y acompañar con presencia.', adaptive: true, feedback: '¡Muy bien! Escuchar y validar siempre van primero.' },
              { text: 'Decirle de golpe que solo agradezca y ya.', adaptive: false, feedback: 'Pedir gratitud de golpe en medio del dolor puede sonar duro. Repasemos.' },
              { text: 'Cambiar de tema para evitar su malestar.', adaptive: false, feedback: 'Evitar el malestar del otro puede hacerle sentir solo. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['poder acompañar con empatía', 'una escucha sincera', 'la calidez compartida'],
            bridgeAction: 'Escucha hoy con atención antes de opinar o dar consejos.'
          },
          {
            id: '7.2.3',
            kind: 'Micro-lección',
            icon: '🏡',
            title: 'Gratitud en el hogar y el trabajo',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada espacio con una práctica agradecida:',
            pairs: [
              { left: 'En casa', right: 'Reconocer cuidados y momentos de descanso' },
              { left: 'En el estudio o trabajo', right: 'Agradecer aprendizajes y colaboración' },
              { left: 'En el trayecto', right: 'Notar pausas y seguridad básica' }
            ],
            matchInsight: 'Llevar la gratitud a distintos espacios integra tu vida en vez de dividirla.',
            scenario: '¿Cómo puedes hacer presente la gratitud tanto en lo laboral/académico como en lo personal?',
            options: [
              { text: 'Notando un detalle real en cada ámbito sin exigir perfección.', adaptive: true, feedback: '¡Gran integración! Cada espacio tiene algo que agradecer.' },
              { text: 'Vivir desconectado en un espacio y agotado en el otro.', adaptive: false, feedback: 'Buscar equilibrio entre espacios cuida tu salud. Lo repasaremos.' },
              { text: 'Creer que en el trabajo o estudio solo cabe la queja.', adaptive: false, feedback: 'También en el trabajo o estudio hay aprendizajes y apoyos. Repasemos.' }
            ],
            gratitudeSuggestions: ['un apoyo o aprendizaje de hoy', 'mi espacio cotidiano', 'poder equilibrar mis días'],
            bridgeAction: 'Agradece hoy algo de tu espacio personal y algo de tu jornada.'
          },
          {
            id: '7.2.4',
            kind: 'Taller',
            icon: '📖',
            title: 'Mi frase ancla personal',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada necesidad con una frase ancla:',
            pairs: [
              { left: 'Cuando hay prisa', right: '"Respiro un instante y elijo con calma"' },
              { left: 'Cuando hay cansancio', right: '"Hoy avanzo a mi ritmo y agradezco lo mínimo real"' },
              { left: 'Cuando hay duda', right: '"Vuelvo a mis valores y a un paso pequeño"' }
            ],
            matchInsight: 'Tener una frase ancla breve ayuda a recordarte quién quieres ser en el momento.',
            scenario: '¿Cuál de estas frases ancla resuena más contigo hoy?',
            options: [
              { text: 'Una frase breve, honesta y amable que pueda recordar fácilmente.', adaptive: true, feedback: '¡Exacto! Lo breve es lo que recordamos en la vida real.' },
              { text: 'Una frase larga y difícil de recordar.', adaptive: false, feedback: 'En momentos reales conviene algo simple y claro. Lo repasaremos.' },
              { text: 'Una frase llena de castigo hacia mí.', adaptive: false, feedback: 'La dureza no sostiene el bienestar. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['tener una frase que me recuerde calma', 'mi claridad interior', 'este instante presente'],
            bridgeAction: 'Elige hoy tu frase ancla y repítela en un momento clave.'
          },
          {
            id: '7.2.5',
            kind: 'Taller de Cierre',
            icon: '👑',
            title: 'Cápsula Dorada: Legado de Calma',
            duration: '3 min',
            ce: 25,
            matchIntro: 'Une cada hábito final con lo que construye:',
            pairs: [
              { left: 'Trato respetuoso diario', right: 'Entornos más humanos' },
              { left: 'Escucha presente', right: 'Vínculos más firmes' },
              { left: 'Frase ancla serena', right: 'Claridad en momentos clave' }
            ],
            matchInsight: '¡Cápsula Dorada lograda! Ya estás muy cerca de completar todo el recorrido.',
            scenario: '¿Qué hace que la gratitud transforme de verdad la vida cotidiana?',
            options: [
              { text: 'Practicarla con honestidad, constancia amable y presencia real.', adaptive: true, feedback: '¡Así es! La práctica cotidiana honesta marca la diferencia.' },
              { text: 'Leerla una vez y no llevarla a los gestos diarios.', adaptive: false, feedback: 'La práctica viva es la que transforma. Lo repasaremos.' },
              { text: 'Usarla para negar lo que duele.', adaptive: false, feedback: 'La gratitud sana respeta tus emociones. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['haber completado esta cápsula', 'los gestos amables que cultivo', 'este avance real'],
            bridgeAction: 'Lleva hoy tu frase ancla a una situación concreta.'
          }
        ]
      },
      {
        id: 'cap-7-3',
        icon: '👑',
        title: 'Vivir en Gratitud Cada Día',
        subtitle: 'Cierre de los 7 caminos · 105 lecciones completadas',
        lessons: [
          {
            id: '7.3.1',
            kind: 'Micro-lección',
            icon: '🌅',
            title: 'Gratitud como lente diaria',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada momento del día con una mirada agradecida:',
            pairs: [
              { left: 'Al despertar', right: 'Un respiro y un primer paso con calma' },
              { left: 'A mitad del día', right: 'Reconocer lo que sí está funcionando' },
              { left: 'Al caer la noche', right: 'Agradecer un detalle real y soltar el día' }
            ],
            matchInsight: 'Cuando la gratitud se vuelve lente diaria, se integra con naturalidad.',
            scenario: '¿Cómo mantienes viva la gratitud cuando termina el prototipo o la semana?',
            options: [
              { text: 'Con check-ins breves, honestos y sin culpa en mi vida cotidiana.', adaptive: true, feedback: '¡Exacto! Sencillo, real y sostenible.' },
              { text: 'Con una rutina perfecta imposible de sostener.', adaptive: false, feedback: 'Lo imposible suele abandonarse rápido. Lo repasaremos.' },
              { text: 'Esperando tener tiempo libre infinito.', adaptive: false, feedback: 'Un minuto real cabe en el día a día. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['mi capacidad de mantener este hábito', 'un detalle real de hoy', 'la calma de este momento'],
            bridgeAction: 'Haz hoy un check-in breve al cerrar tu jornada.'
          },
          {
            id: '7.3.2',
            kind: 'Taller',
            icon: '🌿',
            title: 'Celebrar todo lo recorrido',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada habilidad entrenada con su valor:',
            pairs: [
              { left: 'Nombrar emociones con precisión', right: 'Mayor autoconocimiento' },
              { left: 'Buscar anclas en días difíciles', right: 'Mayor resiliencia amable' },
              { left: 'Expresar gratitud concreta', right: 'Vínculos más cercanos' }
            ],
            matchInsight: 'Reconocer tu propio recorrido fortalece tu confianza para seguir cuidándote.',
            scenario: 'Al mirar todo lo que has practicado, ¿qué conviene reconocer?',
            options: [
              { text: 'Cada paso que di con honestidad, aunque haya tenido pausas o retos.', adaptive: true, feedback: '¡Qué gran reconocimiento! Todo paso honesto suma.' },
              { text: 'Solo enfocárme en lo que me falta por mejorar.', adaptive: false, feedback: 'Reconocer lo avanzado también es salud emocional. Lo repasaremos.' },
              { text: 'Minimizar mi esfuerzo.', adaptive: false, feedback: 'Tu constancia merece ser vista con respeto. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['todo lo que he ido entrenando', 'mi constancia amable', 'este momento de cierre'],
            bridgeAction: 'Reconoce hoy un avance tuyo de estas semanas.'
          },
          {
            id: '7.3.3',
            kind: 'Micro-lección',
            icon: '🤝',
            title: 'Gratitud que se comparte en el mundo',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada acción diaria con el mundo que ayuda a construir:',
            pairs: [
              { left: 'Tratar con respeto y paciencia', right: 'Espacios más seguros' },
              { left: 'Agradecer aportes concretos', right: 'Reconocimiento mutuo' },
              { left: 'Cuidarme sin culpa', right: 'Presencia más serena para otros' }
            ],
            matchInsight: 'Cuando te cuidas con amabilidad, estás en mejor disposición para cuidar y agradecer.',
            scenario: '¿Qué impacto tiene cuidarte bien en tu forma de estar con los demás?',
            options: [
              { text: 'Me permite estar más presente, paciente y disponible con respeto.', adaptive: true, feedback: '¡Muy bien! Cuidarte bien mejora tu presencia.' },
              { text: 'No tiene ningún efecto en mi convivencia.', adaptive: false, feedback: 'Nuestro estado interno influye mucho en cómo convivimos. Repasemos.' },
              { text: 'Significa olvidarme de los demás.', adaptive: false, feedback: 'Cuidarte y cuidar vínculos pueden equilibrarse. Repasemos al cierre.' }
            ],
            gratitudeSuggestions: ['poder estar más presente para otros', 'la calidez en mis relaciones', 'este momento de paz'],
            bridgeAction: 'Comparte hoy una palabra o gesto de aprecio genuino.'
          },
          {
            id: '7.3.4',
            kind: 'Taller',
            icon: '✨',
            title: 'Gratitud por este instante',
            duration: '2 min',
            ce: 15,
            matchIntro: 'Une cada pausa de gratitud con lo que abre:',
            pairs: [
              { left: 'Respirar este aire', right: 'Presencia en el ahora' },
              { left: 'Notar un detalle real', right: 'Gratitud sin adornos' },
              { left: 'Aceptar el momento tal como es', right: 'Serenidad interior' }
            ],
            matchInsight: 'Este instante es siempre un buen lugar para volver a respirar y agradecer.',
            scenario: 'En este mismo momento, ¿qué puedes agradecer con sencillez?',
            options: [
              { text: 'Este tiempo que me dediqué para mirar con calma y honestidad.', adaptive: true, feedback: '¡Qué hermoso cierre de ejercicio! Este instante cuenta.' },
              { text: 'Nada hasta que todo sea perfecto.', adaptive: false, feedback: 'Siempre hay algo sencillo que notar hoy. Lo repasaremos.' },
              { text: 'Preocuparme por lo que no he hecho.', adaptive: false, feedback: 'Este instante merece su propia pausa. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['este tiempo que me dediqué', 'mi calma en este instante', 'poder vivir en gratitud'],
            bridgeAction: 'Toma hoy una respiración lenta y agradece este instante.'
          },
          {
            id: '7.3.5',
            kind: 'Gran Cierre',
            icon: '👑',
            title: '¡Yo Vivo en Gratitud! (105 Lecciones)',
            duration: '3 min',
            ce: 30,
            matchIntro: 'Une cada gran eje de "Yo Vivo en Gratitud" con su esencia:',
            pairs: [
              { left: 'Claridad y emociones', right: 'Escucharme sin juzgarme' },
              { left: 'Gratitud concreta', right: 'Ver lo real y suficiente cada día' },
              { left: 'Constancia amable', right: 'Avanzar sin culpa ni prisa' }
            ],
            matchInsight: '¡Has completado la última cápsula del recorrido! Puedes repetir cualquier cápsula para reforzarla.',
            scenario: '¿Qué eliges llevar contigo desde hoy en "Yo Vivo en Gratitud"?',
            options: [
              { text: 'Una mirada agradecida, honesta y amable en mis días reales.', adaptive: true, feedback: '¡Felicidades! Has recorrido los 7 caminos de Yo Vivo en Gratitud.' },
              { text: 'Culpa y exigencia constante.', adaptive: false, feedback: 'La culpa no es parte de este camino; la amabilidad sí. Repasemos.' },
              { text: 'Olvidar lo aprendido al cerrar la pantalla.', adaptive: false, feedback: 'Lo valioso vive en tus gestos diarios. Repasemos al final.' }
            ],
            gratitudeSuggestions: ['haber recorrido este camino de gratitud', 'cada aprendizaje vivido', 'seguir cultivando calma y gratitud'],
            bridgeAction: 'Sigue practicando un detalle real de gratitud en tu vida diaria.'
          }
        ]
      }
    ]
  }
];
