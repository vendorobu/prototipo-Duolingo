/* ==========================================================================
   BASE DE DATOS PEDAGÓGICA Y CLÍNICA (5 UNIDADES · 15 MICRO-LECCIONES)
   Basada en el Informe de Consultoría Psicológica y Diseño de Producto
   ========================================================================== */

const MOOD_OPTIONS = [
  { id: 'calma', emoji: '🌿', label: 'Calma', reply: 'Gracias por notarlo. Aprovechemos esta serenidad para entrenar tu mirada.' },
  { id: 'cansancio', emoji: '😮‍💨', label: 'Cansancio', reply: 'Tiene sentido sentirte así. Hoy iremos sin prisa y con cero exigencia.' },
  { id: 'inquietud', emoji: '🌊', label: 'Inquietud', reply: 'Notar la inquietud ya es un paso regulador. No hace falta resolverla ahora mismo.' },
  { id: 'frustracion', emoji: '🔥', label: 'Frustración', reply: 'Validado. La frustración suele avisar que algo importante te importa o te sobrepasó.' },
  { id: 'entusiasmo', emoji: '☀️', label: 'Entusiasmo', reply: 'Qué bueno registrarlo. Observar lo que nos energiza también entrena la mente.' }
];

const UNITS = [
  {
    id: 1,
    code: 'U1',
    title: 'El Mapa de lo que Siento',
    subtitle: 'Alfabetización emocional y granularidad afectiva',
    colorMain: '#4E9A68',
    colorDark: '#38774E',
    colorLight: '#E8F5EC',
    mascotMsg: 'Ponerle nombre preciso a lo que sientes reduce la alarma del cerebro. ¡Empecemos paso a paso!',
    guideIntro: 'Antes de buscar gratitud profunda, necesitamos distinguir qué emoción real estamos habitando. Pasar de "estoy mal" a un matiz exacto cambia por completo cómo nos cuidamos.',
    guideBullets: [
      '• Granularidad emocional: diferenciar cansancio, frustración, nostalgia y saturación.',
      '• Escucha corporal: el cuerpo avisa antes que los pensamientos.',
      '• Emociones mixtas: es normal sentir alegría y tristeza al mismo tiempo.'
    ],
    lessons: [
      {
        id: '1.1',
        icon: '🧭',
        title: '¿Estoy enojado o saturado?',
        duration: '2 min',
        ce: 15,
        matchIntro: 'A veces llamamos enojo a lo que en realidad es agotamiento sensorial. Une cada señal con su estado:',
        pairs: [
          { left: 'Me molesta hasta el ruido de una cuchara', right: 'Saturación / Cansancio' },
          { left: 'Siento calor en el pecho por un acuerdo roto', right: 'Enojo / Límite vulnerado' },
          { left: 'Siento un vacío al recordar algo que ya pasó', right: 'Nostalgia / Tristeza' }
        ],
        matchInsight: '¡Exacto! Nombrar la emoción con precisión baja la activación de la amígdala cerebral. No es lo mismo necesitar descanso que necesitar poner un límite.',
        scenario: 'Llegas a casa tras un día largo y alguien te pide un favor urgente. Sientes un impulso brusco de contestar mal. ¿Cuál es el primer paso más regulador?',
        options: [
          {
            text: 'Reprimirlo, sonreír y decir que sí aunque por dentro explote.',
            adaptive: false,
            feedback: 'Complacer desde el agotamiento suele terminar en resentimiento. Tu cansancio también merece espacio.'
          },
          {
            text: 'Respirar 5 segundos, notar que es saturación y decir: "Dame 15 minutos para aterrizar y te ayudo".',
            adaptive: true,
            feedback: '¡Gran respuesta! Nombraste tu estado interno y pusiste un límite amable sin agredir.'
          },
          {
            text: 'Responder con sarcasmo para que noten que estoy ocupado.',
            adaptive: false,
            feedback: 'Es comprensible cuando estamos al límite, pero el sarcasmo suele escalar el conflicto en lugar de darte descanso.'
          }
        ],
        gratitudeSuggestions: ['haber llegado a casa a descansar', 'tener 5 minutos de silencio hoy', 'un café o comida caliente'],
        bridgeAction: 'Hoy, si sientes irritabilidad repentina, pregúntate 3 segundos: "¿Estoy enojado o estoy cansado?"'
      },
      {
        id: '1.2',
        icon: '🫀',
        title: 'Las señales silenciosas del cuerpo',
        duration: '2 min',
        ce: 15,
        matchIntro: 'Tu cuerpo traduce emociones antes de que las pongas en palabras. Une cada sensación física con su pista:',
        pairs: [
          { left: 'Hombros elevados y mandíbula apretada', right: 'Alerta o autoexigencia' },
          { left: 'Nudo en el estómago antes de hablar', right: 'Incertidumbre o miedo' },
          { left: 'Suspiro profundo al terminar una tarea', right: 'Alivio y descarga' }
        ],
        matchInsight: 'Observar la sensación física sin juzgarla evita que la mente invente historias catastróficas.',
        scenario: 'Notas que llevas una hora trabajando con los hombros tensos y respirando corto. ¿Qué micro-intervención ayuda mejor?',
        options: [
          {
            text: 'Exigirme terminar todo rápido para poder relajarme después.',
            adaptive: false,
            feedback: 'Posponer el registro corporal suele aumentar la fatiga acumulada al final del día.'
          },
          {
            text: 'Soltar los hombros, exhalar largo una vez y reconocer: "Estoy en modo alerta".',
            adaptive: true,
            feedback: '¡Muy bien! Una exhalación larga envía una señal directa de seguridad al sistema nervioso.'
          },
          {
            text: 'Ignorarlo porque "no tengo tiempo para sentir el cuerpo".',
            adaptive: false,
            feedback: 'Escuchar el cuerpo toma apenas 10 segundos y previene el desborde posterior.'
          }
        ],
        gratitudeSuggestions: ['que mi cuerpo me avisa cuando necesito pausa', 'poder estirar la espalda un momento', 'un vaso de agua fresca'],
        bridgeAction: 'Haz un escaneo rápido de tu mandíbula y hombros la próxima vez que mires el reloj.'
      },
      {
        id: '1.3',
        icon: '🌗',
        title: 'Emociones mixtas: sentir dos cosas',
        duration: '3 min',
        ce: 20,
        matchIntro: 'La madurez emocional permite sostener emociones opuestas sin anular ninguna. Une cada vivencia:',
        pairs: [
          { left: 'Cerrar una etapa querida para iniciar otra', right: 'Ilusión + Nostalgia' },
          { left: 'Ayudar a alguien cuando tú también estás cansado', right: 'Cariño + Agotamiento' },
          { left: 'Recibir una buena noticia en medio de un día difícil', right: 'Alivio + Vulnerabilidad' }
        ],
        matchInsight: 'Cambiar el "pero" por un "y" ("estoy cansado Y agradezco este momento") evita el positivismo tóxico.',
        scenario: 'Un amigo logra algo que tú también deseabas. Sientes alegría genuina por él y a la vez una punzada de inseguridad propia. ¿Qué es más sano?',
        options: [
          {
            text: 'Sentirme culpable y pensar que soy una mala persona por sentir envidia.',
            adaptive: false,
            feedback: 'La culpa secundaria castiga una emoción humana normal. Sentir inseguridad no borra tu cariño.'
          },
          {
            text: 'Aceptar ambas: celebrar su logro y notar con amabilidad qué deseo propio se activó en mí.',
            adaptive: true,
            feedback: '¡Exacto! Sostener ambas verdades te da claridad sin atacar tu autoestima.'
          },
          {
            text: 'Fingir indiferencia para no sentir nada.',
            adaptive: false,
            feedback: 'Apagar lo que duele también suele apagar la alegría compartida.'
          }
        ],
        gratitudeSuggestions: ['poder alegrarme por alguien querido', 'la honestidad conmigo mismo hoy', 'tener metas que me importan'],
        bridgeAction: 'Practica hoy la palabra "Y": "Hoy me siento ____ Y también agradezco ____".'
      }
    ]
  },
  {
    id: 2,
    code: 'U2',
    title: 'La Lupa de la Gratitud Cotidiana',
    subtitle: 'Especificidad atencional frente al sesgo de negatividad',
    colorMain: '#E08E26',
    colorDark: '#B56E14',
    colorLight: '#FDF3E2',
    mascotMsg: 'La gratitud genuina no es repetir frases bonitas: es enfocar la lupa en detalles pequeños y reales.',
    guideIntro: 'Nuestro cerebro está diseñado para detectar amenazas y olvidar lo que funciona bien. Entrenar la gratitud específica reequilibra la atención sin negar los problemas.',
    guideBullets: [
      '• De lo general a lo concreto: "gracias por el café que me preparó Ana" impacta más que "gracias por todo".',
      '• Gratitud por lo invisible: notar lo que hoy funcionó sin fricción.',
      '• Saboreo (Savoring): detenerse 20 segundos en algo agradable.'
    ],
    lessons: [
      {
        id: '2.1',
        icon: '🔍',
        title: 'De lo general a lo específico',
        duration: '2 min',
        ce: 15,
        matchIntro: 'El cerebro conecta emocionalmente con imágenes concretas, no con frases genéricas. Une el salto de calidad:',
        pairs: [
          { left: '"Agradezco por mi familia"', right: '"Agradezco el mensaje de voz de mi hermana hoy"' },
          { left: '"Agradezco tener trabajo"', right: '"Agradezco haber resuelto ese correo pendiente"' },
          { left: '"Agradezco el día de hoy"', right: '"Agradezco el sol tibio que entró por la ventana"' }
        ],
        matchInsight: 'Cuanto más específico es el recuerdo, mayor es la activación de circuitos reales de bienestar.',
        scenario: 'Tuviste un día pesado y quieres anotar algo de gratitud antes de dormir, pero sientes que "no pasó nada extraordinario". ¿Qué haces?',
        options: [
          {
            text: 'Escribir "gracias por la vida y el universo" en piloto automático.',
            adaptive: false,
            feedback: 'Las frases en piloto automático rara vez generan alivio emocional real.'
          },
          {
            text: 'Buscar un detalle mínimo de 10 segundos: una ducha tibia, una silla cómoda o una canción.',
            adaptive: true,
            feedback: '¡Así se entrena! La gratitud cotidiana vive en lo pequeño y verificable.'
          },
          {
            text: 'Forzarme a pensar que mi día fue maravilloso aunque no lo fuera.',
            adaptive: false,
            feedback: 'Forzar alegría invalida tu cansancio. Basta con un ancla pequeña.'
          }
        ],
        gratitudeSuggestions: ['el sabor de algo que comí hoy', 'una conversación breve y tranquila', 'tener un espacio donde descansar'],
        bridgeAction: 'Elige un objeto o gesto cotidiano hoy y descríbelo con 3 detalles concretos.'
      },
      {
        id: '2.2',
        icon: '🫧',
        title: 'Gratitud por lo invisible',
        duration: '2 min',
        ce: 15,
        matchIntro: 'Solemos notar las cosas solo cuando fallan. Une cada evento silencioso con su valor oculto:',
        pairs: [
          { left: 'El transporte llegó sin contratiempos', right: 'Continuidad y tiempo ganado' },
          { left: 'Nadie me interrumpió durante 30 minutos', right: 'Espacio mental protegido' },
          { left: 'Mi cuerpo digirió y respiró sin pedirme esfuerzo', right: 'Sostén biológico silencioso' }
        ],
        matchInsight: 'Reconocer lo que NO salió mal reduce la hipervigilancia constante.',
        scenario: 'Un trámite o reunión que temías salió sin problemas y siguió su curso normal. ¿Cómo aprovechar ese momento?',
        options: [
          {
            text: 'Pasar de inmediato a preocuparme por el siguiente pendiente.',
            adaptive: false,
            feedback: 'Saltar sin pausa mantiene al cerebro en modo alarma permanente.'
          },
          {
            text: 'Detenerme 10 segundos a notar: "Esto fluyó bien, puedo soltar la tensión de antes".',
            adaptive: true,
            feedback: '¡Excelente! Así le enseñas a tu mente a cerrar ciclos de estrés.'
          },
          {
            text: 'Pensar que seguro algo malo pasará después para compensar.',
            adaptive: false,
            feedback: 'Anticipar castigos roba la tranquilidad del presente.'
          }
        ],
        gratitudeSuggestions: ['un trámite o tarea que fluyó sin trabas', 'que el internet o la luz funcionaron hoy', 'no tener una urgencia médica hoy'],
        bridgeAction: 'Identifica hoy una cosa que funcionó en silencio sin darte problemas.'
      },
      {
        id: '2.3',
        icon: '☕',
        title: 'Saboreo (Savoring) de 30 segundos',
        duration: '2 min',
        ce: 20,
        matchIntro: 'Saborear es prolongar intencionalmente una experiencia agradable. Une cada ancla de saboreo:',
        pairs: [
          { left: 'Mirar una bebida caliente antes del primer sorbo', right: 'Anticipación consciente' },
          { left: 'Compartir una anécdota divertida con alguien', right: 'Amplificación relacional' },
          { left: 'Cerrar los ojos 15 segundos al terminar una jornada', right: 'Cierre y registro interno' }
        ],
        matchInsight: 'El saboreo transforma un instante fugaz en memoria emocional duradera.',
        scenario: 'Estás comiendo algo que te gusta mientras revisas notificaciones con prisa. ¿Cómo aplicar un micro-saboreo?',
        options: [
          {
            text: 'Dejar el teléfono boca abajo durante 3 bocados y prestar atención al sabor y la textura.',
            adaptive: true,
            feedback: '¡Exacto! Treinta segundos de presencia plena bastan para nutrir la mente.'
          },
          {
            text: 'Comer rápido para volver antes a responder mensajes.',
            adaptive: false,
            feedback: 'La multitarea constante diluye el disfrute de los descansos.'
          },
          {
            text: 'Sentirme culpable por descansar unos minutos.',
            adaptive: false,
            feedback: 'Descansar es parte del rendimiento y del equilibrio emocional.'
          }
        ],
        gratitudeSuggestions: ['30 segundos de calma sin pantallas', 'el aroma o sabor de algo que disfruté', 'una pausa breve en mitad del día'],
        bridgeAction: 'Regálate hoy 30 segundos sin pantalla mientras tomas agua, café o miras por la ventana.'
      }
    ]
  },
  {
    id: 3,
    code: 'U3',
    title: 'Días Nublados y Regulación Amable',
    subtitle: 'Aceptación radical y autocompasión en momentos difíciles',
    colorMain: '#3E82B8',
    colorDark: '#2A618E',
    colorLight: '#E8F2FA',
    mascotMsg: 'En los días grises no te pedimos sonreír a la fuerza: te acompañamos a sostenerte sin juzgarte.',
    guideIntro: 'Cuando atraviesas duelo, ansiedad o agotamiento, forzar la gratitud genera culpa. Aquí aplicamos la regla clínica de oro: validar primero, sostener después.',
    guideBullets: [
      '• Validar antes de resolver: lo que sientes tiene una razón.',
      '• Anclas mínimas: gratitud de supervivencia en medio de la tormenta.',
      '• Autocompasión: hablarte como le hablarías a un buen amigo.'
    ],
    lessons: [
      {
        id: '3.1',
        icon: '🌧️',
        title: 'Validar antes de resolver',
        duration: '2 min',
        ce: 15,
        matchIntro: 'Cuando alguien sufre, las frases rápidas suelen herir. Une cada respuesta invalidante con su alternativa empática:',
        pairs: [
          { left: '"No es para tanto, hay gente peor"', right: '"Tiene sentido que esto te duela hoy"' },
          { left: '"Tienes que pensar positivo ya"', right: '"Tómate un momento para sentir esto"' },
          { left: '"No deberías sentirte así"', right: '"Tu reacción muestra cuánto te importa"' }
        ],
        matchInsight: 'La validación emocional desactiva la lucha interna y abre espacio para pensar con calma.',
        scenario: 'Cometiste un error en un proyecto y sientes una mezcla de vergüenza y desánimo. ¿Qué diálogo interno te ayuda a regularte?',
        options: [
          {
            text: '"Siempre arruino todo, nunca aprendo."',
            adaptive: false,
            feedback: 'La autocrítica global paraliza y aumenta el cortisol en lugar de ayudarte a reparar.'
          },
          {
            text: '"Duele equivocarme y es humano. Voy a respirar y revisar qué puedo ajustar mañana."',
            adaptive: true,
            feedback: '¡Gran regulación! Validaste el malestar sin atacar tu valor como persona.'
          },
          {
            text: '"No pasa nada, me da igual todo."',
            adaptive: false,
            feedback: 'La desconexión aparente suele esconder frustración no procesada.'
          }
        ],
        gratitudeSuggestions: ['poder empezar de nuevo mañana', 'tener paciencia conmigo hoy', 'haber aprendido algo de un tropiezo'],
        bridgeAction: 'Si hoy algo sale mal, di en voz baja: "Esto es difícil ahora mismo, y puedo tratarme con amabilidad".'
      },
      {
        id: '3.2',
        icon: '⚓',
        title: 'Anclas mínimas en la tormenta',
        duration: '2 min',
        ce: 15,
        matchIntro: 'En días muy difíciles no buscamos grandes alegrías, sino anclas mínimas de sostén. Une cada ancla:',
        pairs: [
          { left: 'Día de mucha tristeza', right: 'Agradecer una manta, una ducha o poder llorar' },
          { left: 'Día de mucha ansiedad', right: 'Agradecer sentir los pies firmes en el suelo' },
          { left: 'Día de agotamiento extremo', right: 'Agradecer haber cumplido lo mínimo necesario' }
        ],
        matchInsight: 'Las anclas mínimas te mantienen conectado con la realidad sin exigirte fingir bienestar.',
        scenario: 'Hoy te sientes sin energía emocional y abres la app. ¿Cuál es la forma más honesta de practicar?',
        options: [
          {
            text: 'Elegir "Cansancio" y agradecer algo tan simple como poder acostarme temprano.',
            adaptive: true,
            feedback: '¡Exacto! Eso es gratitud realista y clínicamente respetuosa.'
          },
          {
            text: 'Cerrar la app con culpa porque no tengo ganas de escribir cosas inspiradoras.',
            adaptive: false,
            feedback: 'Aquí nunca necesitas inspiración forzada; tu honestidad es suficiente.'
          },
          {
            text: 'Inventar tres logros falsos para completar la pantalla.',
            adaptive: false,
            feedback: 'No necesitas actuar para nadie; este espacio es solo tuyo.'
          }
        ],
        gratitudeSuggestions: ['haber atravesado este día paso a paso', 'tener una cama o lugar seguro donde descansar', 'no tener que resolver toda mi vida hoy'],
        bridgeAction: 'En tu próximo momento difícil, busca solo un ancla física pequeña a tu alrededor.'
      },
      {
        id: '3.3',
        icon: '🤍',
        title: 'Hablarte como a un buen amigo',
        duration: '3 min',
        ce: 20,
        matchIntro: 'Solemos ser mucho más duros con nosotros mismos que con quienes queremos. Une el cambio de tono:',
        pairs: [
          { left: 'Voz crítica: "Qué lento soy"', right: 'Voz amiga: "Hoy estoy haciendo lo que puedo con mi energía"' },
          { left: 'Voz crítica: "No debería estar cansado"', right: 'Voz amiga: "Has cargado muchas cosas esta semana"' },
          { left: 'Voz crítica: "Nadie me entiende"', right: 'Voz amiga: "Necesito pedir apoyo claro hoy"' }
        ],
        matchInsight: 'La autocompasión activa sistemas de calma asociados a la oxitocina y reduce la evitación.',
        scenario: 'Un buen amigo te cuenta exactamente el problema que tú estás viviendo hoy. ¿Qué le dirías?',
        options: [
          {
            text: '"Pues espabila, no tienes derecho a sentirte así."',
            adaptive: false,
            feedback: 'Jamás le hablarías así a alguien que aprecias; tampoco lo mereces tú.'
          },
          {
            text: '"Te entiendo, ha sido pesado. Vamos paso a paso, aquí estoy."',
            adaptive: true,
            feedback: '¡Exacto! Ahora permítete recibir ese mismo tono amable hacia ti.'
          },
          {
            text: 'Cambiar de tema rápido para evitar la incomodidad.',
            adaptive: false,
            feedback: 'Acompañar con calidez transforma la experiencia del malestar.'
          }
        ],
        gratitudeSuggestions: ['poder tratarme con más suavidad hoy', 'tener personas que me escuchan', 'mi propia resiliencia en días lentos'],
        bridgeAction: 'Detecta una frase dura hacia ti hoy y reescríbela como se la dirías a un amigo querido.'
      }
    ]
  },
  {
    id: 4,
    code: 'U4',
    title: 'Gratitud Relacional y Empatía',
    subtitle: 'Reconocer el impacto de otros y expresar aprecio auténtico',
    colorMain: '#D66454',
    colorDark: '#A94638',
    colorLight: '#FCECE9',
    mascotMsg: 'La gratitud crece cuando cruza el puente hacia otra persona con palabras concretas.',
    guideIntro: 'Expresar gratitud específica fortalece los vínculos y reduce la sensación de aislamiento. No hace falta un discurso largo: basta nombrar el gesto y su efecto en ti.',
    guideBullets: [
      '• Lo que otros hacen en silencio por nosotros.',
      '• Fórmula de gratitud con impacto: Acción concreta + Cómo me hizo sentir.',
      '• Reparar y agradecer tras un desacuerdo.'
    ],
    lessons: [
      {
        id: '4.1',
        icon: '🤝',
        title: 'Lo que otros hacen en silencio',
        duration: '2 min',
        ce: 15,
        matchIntro: 'Muchos cuidados cotidianos ocurren sin aplausos. Une cada gesto silencioso con su impacto:',
        pairs: [
          { left: 'Alguien prepara algo o deja ordenado un espacio', right: 'Cuidado práctico cotidiano' },
          { left: 'Alguien te escucha sin interrumpir ni dar sermones', right: 'Presencia emocional segura' },
          { left: 'Alguien cumple su parte a tiempo en un equipo', right: 'Confianza y alivio mental' }
        ],
        matchInsight: 'Hacer visible el esfuerzo ajeno contrarresta la costumbre de dar por sentado a quienes nos rodean.',
        scenario: 'Notas que un compañero o familiar hizo un pequeño detalle práctico que facilitó tu mañana. ¿Qué haces?',
        options: [
          {
            text: 'Asumirlo en silencio porque "es su obligación".',
            adaptive: false,
            feedback: 'Dar por sentado lo cotidiano desgasta lentamente la calidez de los vínculos.'
          },
          {
            text: 'Mencionarlo hoy mismo con sencillez: "Oye, gracias por encargarte de eso, me alivió la mañana".',
            adaptive: true,
            feedback: '¡Gran gesto! Nombrar el efecto positivo multiplica la conexión mutua.'
          },
          {
            text: 'Esperar a fin de año para decir algo general.',
            adaptive: false,
            feedback: 'El aprecio oportuno tiene mucho más impacto emocional que el tardío.'
          }
        ],
        gratitudeSuggestions: ['el esfuerzo silencioso de alguien cercano', 'un trabajo bien hecho por otra persona hoy', 'sentirme acompañado en algo cotidiano'],
        bridgeAction: 'Observa hoy un detalle que alguien hizo sin pedir reconocimiento.'
      },
      {
        id: '4.2',
        icon: '💌',
        title: 'Cómo dar las gracias con impacto',
        duration: '2 min',
        ce: 15,
        matchIntro: 'Un "gracias" genérico se olvida rápido; uno específico se recuerda meses. Une cada mensaje con su fuerza:',
        pairs: [
          { left: '"Gracias por todo"', right: 'Cortés pero difuso' },
          { left: '"Gracias por escucharme ayer sin juzgarme, me sentí muy aliviado"', right: 'Acción + Impacto emocional' },
          { left: '"Te debo una"', right: 'Lo convierte en deuda en vez de vínculo' }
        ],
        matchInsight: 'Evita convertir la gratitud en deuda ("te debo una"); enfócala en el valor del gesto ("me ayudó mucho").',
        scenario: 'Quieres agradecerle a alguien que te ayudó esta semana. ¿Cuál mensaje tiene mayor calidez real?',
        options: [
          {
            text: '"Gracias por lo del otro día, ahí luego te compenso."',
            adaptive: false,
            feedback: 'Convertirlo en transacción reduce la cercanía emocional.'
          },
          {
            text: '"Quería agradecerte por tomarte el tiempo de explicarme eso; me dio mucha tranquilidad."',
            adaptive: true,
            feedback: '¡Exacto! Señalaste qué hizo y cómo impactó en tu bienestar.'
          },
          {
            text: 'Enviar solo un emoji rápido sin contexto.',
            adaptive: false,
            feedback: 'Un par de líneas específicas hacen toda la diferencia.'
          }
        ],
        gratitudeSuggestions: ['alguien que me brindó claridad o apoyo', 'una palabra oportuna que recibí', 'poder expresar aprecio sin vergüenza'],
        bridgeAction: 'Envía hoy un mensaje corto de 2 líneas agradeciendo un gesto concreto a alguien.'
      },
      {
        id: '4.3',
        icon: '🌉',
        title: 'Reparar y agradecer tras un roce',
        duration: '3 min',
        ce: 20,
        matchIntro: 'Los vínculos sanos no son los que nunca chocan, sino los que saben reparar. Une cada paso de reparación:',
        pairs: [
          { left: 'Reconocer tu parte sin excusas', right: 'Baja la defensividad del otro' },
          { left: 'Agradecer la disposición a hablarlo', right: 'Refuerza la seguridad del vínculo' },
          { left: 'Acordar una señal de pausa futura', right: 'Previene escaladas innecesarias' }
        ],
        matchInsight: 'Agradecer al otro por quedarse a conversar tras un malentendido consolida la confianza.',
        scenario: 'Tuviste un intercambio tenso con alguien querido y ambos ya están más calmados. ¿Cómo cerrar bien?',
        options: [
          {
            text: 'Hacer como que no pasó nada para evitar hablar de emociones.',
            adaptive: false,
            feedback: 'El silencio sin cierre suele dejar distancia emocional acumulada.'
          },
          {
            text: '"Disculpa mi tono de antes, estaba saturado. Gracias por tener paciencia y hablarlo conmigo."',
            adaptive: true,
            feedback: '¡Excelente reparación! Une responsabilidad personal y gratitud relacional.'
          },
          {
            text: 'Volver a repetir todos los argumentos para demostrar que tenía razón.',
            adaptive: false,
            feedback: 'En un vínculo querido, reparar la conexión importa más que ganar un debate.'
          }
        ],
        gratitudeSuggestions: ['la paciencia en mis relaciones cercanas', 'poder pedir disculpas y aprender', 'un vínculo donde se puede dialogar'],
        bridgeAction: 'Piensa en una relación que valoras y reconoce qué aporta a tu vida.'
      }
    ]
  },
  {
    id: 5,
    code: 'U5',
    title: 'Propósito y Perspectiva Vital',
    subtitle: 'Conectar tus emociones diarias con valores y dirección personal',
    colorMain: '#7E68AF',
    colorDark: '#5D4A8A',
    colorLight: '#F0ECF8',
    mascotMsg: 'Has recorrido todo el mapa. Ahora unimos lo que sientes y agradeces con lo que realmente te importa.',
    guideIntro: 'Nuestras emociones son una brújula: nos muestran qué valores queremos proteger. Integrar gratitud y propósito convierte el autocuidado en dirección de vida.',
    guideBullets: [
      '• Tus emociones señalan tus valores personales.',
      '• Agradecer tu propio esfuerzo sin perfeccionismo.',
      '• Tu brújula semanal de presencia real.'
    ],
    lessons: [
      {
        id: '5.1',
        icon: '🧭',
        title: 'Lo que mis emociones dicen de mis valores',
        duration: '2 min',
        ce: 15,
        matchIntro: 'Detrás de cada emoción recurrente suele haber un valor importante. Une la emoción con su brújula:',
        pairs: [
          { left: 'Frustración ante la injusticia o el desorden', right: 'Valor de respeto y claridad' },
          { left: 'Nostalgia al estar lejos de los tuyos', right: 'Valor de pertenencia y afecto' },
          { left: 'Entusiasmo al aprender algo nuevo', right: 'Valor de curiosidad y crecimiento' }
        ],
        matchInsight: 'Cuando entiendes qué valor protege tu emoción, dejas de pelear contra ella y empiezas a escucharla.',
        scenario: 'Sientes tristeza porque llevas semanas sin dedicar tiempo a un proyecto personal o hobby que amas. ¿Qué te dice esa emoción?',
        options: [
          {
            text: 'Que soy un fracaso por no organizarme.',
            adaptive: false,
            feedback: 'La culpa no organiza tu agenda; escuchar el valor detrás sí.'
          },
          {
            text: 'Que la creatividad y el tiempo propio son valores vitales para mí y merecen un bloque real.',
            adaptive: true,
            feedback: '¡Exacto! Transformaste la tristeza en dirección práctica.'
          },
          {
            text: 'Que debería renunciar a tener intereses propios.',
            adaptive: false,
            feedback: 'Nutrir lo que te da sentido sostiene tu bienestar a largo plazo.'
          }
        ],
        gratitudeSuggestions: ['tener intereses y valores que me mueven', 'darme cuenta a tiempo de lo que necesito', 'un pequeño espacio para mí esta semana'],
        bridgeAction: 'Elige un valor importante para ti (calma, familia, aprendizaje, honestidad) y honra ese valor con una acción de 10 minutos.'
      },
      {
        id: '5.2',
        icon: '🌱',
        title: 'Agradecer mi propio esfuerzo',
        duration: '2 min',
        ce: 15,
        matchIntro: 'Reconocer tu propio avance sin arrogancia ni autoexigencia fortalece la autoeficacia. Une cada reconocimiento:',
        pairs: [
          { left: 'Pausar antes de responder impulsivamente', right: 'Entrenamiento de autorregulación' },
          { left: 'Pedir ayuda cuando algo me sobrepasa', right: 'Valentía y humildad sana' },
          { left: 'Dedicar 2 minutos a observar cómo estoy', right: 'Compromiso real con mi bienestar' }
        ],
        matchInsight: 'El progreso emocional no es línea recta; cada vez que regresas a observar, ya estás avanzando.',
        scenario: 'Al mirar tu semana, notas que tuviste días buenos y días difíciles, pero practicaste escuchar tus emociones. ¿Cómo evaluarte?',
        options: [
          {
            text: 'Enfocarme solo en los dos días en que estuve de mal humor.',
            adaptive: false,
            feedback: 'El sesgo de negatividad borra tus avances si no los nombras.'
          },
          {
            text: 'Agradecer mi constancia amable y los momentos en que sí logré detenerme a respirar.',
            adaptive: true,
            feedback: '¡Muy bien! Reconocer lo construido consolida el hábito.'
          },
          {
            text: 'Exigirme no volver a sentir emociones incómodas nunca más.',
            adaptive: false,
            feedback: 'Sentir emociones incómodas es parte de estar vivo; lo que cambia es cómo las acompañas.'
          }
        ],
        gratitudeSuggestions: ['mi disposición a conocerme mejor', 'un momento esta semana en que me cuidé', 'la paciencia con mi propio proceso'],
        bridgeAction: 'Reconoce hoy una decisión pequeña pero sana que tomaste esta semana.'
      },
      {
        id: '5.3',
        icon: '✨',
        title: 'Mi brújula fuera de la pantalla',
        duration: '3 min',
        ce: 25,
        matchIntro: 'El éxito de esta práctica no se mide en puntos, sino en tu calidad de presencia en la vida real. Une cada puente:',
        pairs: [
          { left: 'Antes de responder un mensaje tenso', right: 'Respirar y nombrar mi estado' },
          { left: 'Al terminar la jornada laboral', right: 'Registrar un detalle concreto de gratitud' },
          { left: 'Cuando me sienta desbordado', right: 'Abrir Pausa y Contención sin culpa' }
        ],
        matchInsight: 'Has completado las 5 unidades del Árbol Emocional. Puedes volver a cualquier cápsula cuando necesites reforzarla.',
        scenario: '¿Cuál es el verdadero objetivo de entrenar 2 minutos al día con Calma Viva?',
        options: [
          {
            text: 'Acumular puntos perfectos y nunca tener un mal día.',
            adaptive: false,
            feedback: 'La perfección emocional no existe; buscamos presencia y amabilidad.'
          },
          {
            text: 'Llevar más pausa, claridad y gratitud genuina a mis momentos reales fuera del teléfono.',
            adaptive: true,
            feedback: '¡Exacto! Ese es el corazón de todo este entrenamiento.'
          },
          {
            text: 'Comparar mi progreso emocional con el de otras personas.',
            adaptive: false,
            feedback: 'Tu proceso es íntimo y único; tu única referencia eres tú mismo.'
          }
        ],
        gratitudeSuggestions: ['haber recorrido estas 5 unidades con honestidad', 'las herramientas que llevo conmigo hoy', 'este instante presente'],
        bridgeAction: 'Elige una sola micro-práctica de estas 5 unidades para mantenerla viva durante los próximos 7 días.'
      }
    ]
  }
];
