const APP_CONFIG = {
  company: {
    name: "Yo Vivo en Gratitud",
    website: "https://yovivoengratitud.com/",
    whatsapp: "573053989707"
  },
  logos: {
    isotipoAmarillo: "assets/logo-isotipo-amarillo.png",
    isotipoOscuro: "assets/logo-isotipo-oscuro.png",
    isotipoBlanco: "assets/logo-isotipo-blanco.png",
    completoOscuro: "assets/logo-completo-oscuro.png",
    completoBlanco: "assets/logo-completo-blanco.png"
  },
  // Pega aquí el enlace RAW de un GitHub Gist público o JSON gratuito en la nube
  cloudBankUrl: "https://raw.githubusercontent.com/vendorobu/prototipo-Duolingo/refs/heads/main/yo-vivo-en-gratitud/banco-gratitud.json",
  defaultLesson1Bank: {
    g1: [
      {
        question: "¿Qué objeto o comodidad sencilla de tu día agradeces hoy?",
        chips: ["Un café calientito ☕", "Mi cama y descanso 🛏️", "Tener agua limpia 💧", "La luz del sol ☀️"]
      },
      {
        question: "¿Qué rincón o detalle de tu espacio te transmite calma hoy?",
        chips: ["Mi escritorio 🌿", "Una brisa fresca 🍃", "Mi rincón de lectura 📖", "El orden de mi cuarto ✨"]
      },
      {
        question: "¿Qué recurso cotidiano hizo tu día más fácil sin darte cuenta?",
        chips: ["Mi teléfono 📲", "El transporte 🚌", "Una comida rica 🍲", "Tiempo para mí ⏳"]
      }
    ],
    e1: [
      {
        question: "¿Qué emoción predomina en tu cuerpo en este instante?",
        chips: ["Calma y gratitud 😌", "Entusiasmo ✨", "Un poco de cansancio 🌙", "Ganas de enfocarme 🎯"]
      },
      {
        question: "Si pudieras ponerle un clima a tu emoción de hoy, ¿cuál sería?",
        chips: ["Sol tibio ☀️", "Nubes suaves ☁️", "Brisa tranquila 🍃", "Cielo despejado 🌤️"]
      },
      {
        question: "¿Qué necesita hoy tu corazón para sentirse un poco más ligero?",
        chips: ["Respirar sin prisa 🌬️", "Hablar con alguien 💛", "Descansar en silencio 🕯️", "Celebrar un avance 🌟"]
      }
    ],
    h1: [
      {
        question: "¿Cuál será tu primer micro-hábito mañana al despertar?",
        chips: ["Tomar un vaso de agua 💧", "Agradecer 3 cosas ☀️", "Estirarme 2 minutos 🧘"]
      },
      {
        question: "¿Qué pequeña acción cuidará tu energía al empezar la mañana?",
        chips: ["5 min sin pantallas 📵", "Abrir la ventana 🪟", "Definir 1 prioridad 🎯"]
      },
      {
        question: "¿Cómo quieres arrancar mañana para sentirte más presente?",
        chips: ["3 respiraciones lentas 🌿", "Escuchar música suave 🎵", "Sonreírme al espejo 😊"]
      }
    ]
  },
  defaultQuote: "Hoy elijo mirar lo bueno que ya habita en mi vida y agradecer cada pequeño paso.",
  soliTips: [
    "No busques perfección, celebra tu constancia de hoy.",
    "Tres minutos de gratitud cambian el enfoque de todo tu día.",
    "Respirar profundo le avisa a tu cerebro que estás a salvo.",
    "Agradecer lo pequeño abre espacio para recibir cosas grandes."
  ],
  dailyChallenges: [
    { id: "c1", title: "Dile algo bonito a una persona", desc: "Envía una nota de voz o mensaje sincero reconociendo algo que admiras de alguien.", time: "3 min", pts: 25 },
    { id: "c2", title: "Caminata de observación", desc: "Camina 5 minutos mirando un detalle bonito que normalmente pasa desapercibido.", time: "5 min", pts: 25 },
    { id: "c3", title: "Momento sin celular", desc: "Regálate 10 minutos sin pantallas mientras disfrutas tu bebida favorita.", time: "10 min", pts: 25 }
  ],
  defaultMissions: [
    { id: "m1", title: "Despierta con gratitud", desc: "Escribe 3 cosas sencillas por las que agradeces hoy.", time: "3 min", pts: 15 },
    { id: "m2", title: "Reconoce una emoción", desc: "Haz una pausa de 2 minutos y nombra lo que sientes sin juzgarte.", time: "3 min", pts: 15 },
    { id: "m3", title: "Activa tu cuerpo", desc: "Estira hombros, espalda y respira profundo 5 veces.", time: "5 min", pts: 20 },
    { id: "m4", title: "Haz algo por tu amor propio", desc: "Háblate hoy con la misma amabilidad que le darías a un gran amigo.", time: "4 min", pts: 20 }
  ],
  universes: [
    {
      id: "gratitud",
      name: "1. Gratitud",
      theme: "theme-gratitud",
      desc: "Entrena tu mirada apreciativa en lo cotidiano.",
      guide: "La gratitud no significa ignorar los problemas, sino entrenar la mente para notar también los recursos, vínculos y pequeños milagros presentes cada día. En esta unidad practicarás el anclaje diario, el aprecio hacia otros y el reencuadre positivo.",
      chestReward: 50,
      lessons: [
        {
          id: "g1",
          icon: "🌱",
          title: "El poder de lo cotidiano",
          steps: [
            {
              type: "intro",
              soliText: "¡Hola! Soy Soli ☀️. La gratitud transforma lo que ya tenemos en suficiente. Incluso en días retadores existen pequeños anclajes de bienestar."
            },
            {
              type: "quiz",
              question: "¿Qué efecto real tiene practicar gratitud a diario?",
              options: [
                "Hace que desaparezcan todos los problemas mágicamente",
                "Entrena tu atención para notar recursos y elevar tu bienestar",
                "Te obliga a estar feliz todo el tiempo"
              ],
              correctIndex: 1,
              feedbackOk: "¡Exacto! La gratitud entrena tu foco mental sin negar tus emociones.",
              feedbackAlt: "Buen intento: la gratitud no niega las dificultades, sino que entrena tu mente para notar lo valioso que ya está contigo."
            },
            {
              type: "reflection",
              question: "¿Qué objeto o comodidad sencilla de tu día agradeces hoy?",
              chips: ["Un café calientito ☕", "Mi cama y descanso 🛏️", "Tener agua limpia 💧", "La luz del sol ☀️"]
            }
          ]
        },
        {
          id: "g2",
          icon: "💛",
          title: "Agradecer a las personas",
          steps: [
            {
              type: "intro",
              soliText: "Expresar gratitud hacia otros libera oxitocina y fortalece tus relaciones. A veces un mensaje de 10 segundos le ilumina la semana a alguien."
            },
            {
              type: "quiz",
              question: "¿Cuál es la forma más poderosa de agradecerle a alguien?",
              options: [
                "Decir exactamente qué hizo y cómo te ayudó",
                "Esperar a una fecha especial una vez al año",
                "Guardarlo en secreto para no incomodar"
              ],
              correctIndex: 0,
              feedbackOk: "¡Así es! Ser específico hace que el agradecimiento se sienta auténtico y cercano.",
              feedbackAlt: "Tip de Soli: cuando agradeces con un detalle específico, la otra persona siente que de verdad valoraste su gesto."
            },
            {
              type: "reflection",
              question: "¿A qué persona te gustaría agradecerle algo esta semana?",
              chips: ["A mi familia 🏡", "A un amigo/a 🤝", "A un compañero de trabajo 💼", "A mí mismo/a 💛"]
            }
          ]
        },
        {
          id: "g3",
          icon: "✨",
          title: "Reencuadre positivo",
          steps: [
            {
              type: "intro",
              soliText: "Agradecer no es fingir que todo es perfecto. Es preguntarte con calma: ¿qué aprendizaje valioso me dejó esta experiencia?"
            },
            {
              type: "quiz",
              question: "Cuando algo no sale como esperabas, ¿qué pregunta te ayuda a reencuadrar?",
              options: [
                "¿Por qué siempre me pasa esto a mí?",
                "¿Qué fortaleza o aprendizaje puedo rescatar de aquí?",
                "¿Cómo hago para olvidar esto rápido?"
              ],
              correctIndex: 1,
              feedbackOk: "¡Brillante! Esa pregunta activa tu capacidad de aprendizaje y resiliencia.",
              feedbackAlt: "Recuerda: preguntarte qué puedes aprender te devuelve calma y poder personal."
            },
            {
              type: "reflection",
              question: "Recuerda un reto pasado: ¿qué te enseñó que hoy agradeces?",
              chips: ["Me hizo más fuerte 💪", "Aprendí a poner límites 🛡️", "Valoré a quienes sí estuvieron 💛"]
            }
          ]
        }
      ]
    },
    {
      id: "emocional",
      name: "2. Bienestar Emocional",
      theme: "theme-emocional",
      desc: "Reconoce y gestiona tus emociones con amabilidad.",
      guide: "Todas las emociones traen información útil. En esta unidad aprenderás a nombrar lo que sientes para bajar la intensidad del estrés, practicar pausas conscientes y construir límites sanos sin culpa.",
      chestReward: 50,
      lessons: [
        {
          id: "e1",
          icon: "🌤️",
          title: "Nombrar lo que siento",
          steps: [
            {
              type: "intro",
              soliText: "En neurociencia existe una regla sencilla: 'nombrarlo para domarlo'. Ponerle nombre a una emoción reduce la alerta en tu cerebro."
            },
            {
              type: "quiz",
              question: "¿Qué ocurre cuando identificas con claridad la emoción que sientes?",
              options: [
                "La emoción se vuelve más incontrolable",
                "Disminuye su intensidad y puedes responder con mayor calma",
                "Significa que eres débil emocionalmente"
              ],
              correctIndex: 1,
              feedbackOk: "¡Correcto! Nombrar una emoción te ayuda a pasar de reaccionar a elegir.",
              feedbackAlt: "Dato clave: ponerle palabras a lo que sientes ayuda a que tu mente baje el volumen del estrés."
            },
            {
              type: "reflection",
              question: "¿Qué emoción predomina en tu cuerpo en este instante?",
              chips: ["Calma y gratitud 😌", "Entusiasmo ✨", "Un poco de cansancio 🌙", "Ganas de enfocarme 🎯"]
            }
          ]
        },
        {
          id: "e2",
          icon: "🛡️",
          title: "Límites con amor",
          steps: [
            {
              type: "intro",
              soliText: "Decir 'no' a lo que te agota es decirte 'sí' a tu salud mental. Un límite sano es claro, respetuoso y no necesita excusas largas."
            },
            {
              type: "quiz",
              question: "¿Cuál es un ejemplo de límite sano y respetuoso?",
              options: [
                "Aceptar todo aunque estés agotado y luego resentirte",
                "\"Gracias por pensar en mí, hoy necesito descansar y no podré asistir\"",
                "Dejar de responder mensajes por una semana"
              ],
              correctIndex: 1,
              feedbackOk: "¡Excelente! Claro, amable y firme: así se cuida la paz mental.",
              feedbackAlt: "Un límite sano combina claridad y respeto, sin agresividad y sin abandonarte a ti mismo."
            },
            {
              type: "reflection",
              question: "¿En qué área necesitas regalarte un límite amoroso esta semana?",
              chips: ["Menos celular en la noche 📵", "Cuidar mis horarios de descanso 😴", "Decir no sin culpa 🛡️"]
            }
          ]
        }
      ]
    },
    {
      id: "habitos",
      name: "3. Hábitos Saludables",
      theme: "theme-habitos",
      desc: "Pequeñas acciones diarias que construyen una vida plena.",
      guide: "Los grandes cambios nacen de hábitos diminutos repetidos con constancia. Aprenderás a diseñar un ritual de mañana que proteja tu enfoque y un cierre nocturno que mejore tu descanso.",
      chestReward: 50,
      lessons: [
        {
          id: "h1",
          icon: "💧",
          title: "Ritual de inicio de día",
          steps: [
            {
              type: "intro",
              soliText: "Los primeros 15 minutos al despertar programan tu ritmo mental. Beber agua, estirarte y agradecer antes de ver redes sociales marca la diferencia."
            },
            {
              type: "quiz",
              question: "¿Por qué conviene empezar con un hábito pequeño de 2 minutos?",
              options: [
                "Porque reduce la fricción y facilita mantener la constancia diaria",
                "Porque los hábitos grandes nunca funcionan",
                "Para terminar rápido y no volver a hacerlo"
              ],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Lo pequeño y constante vence siempre a lo intenso pero pasajero.",
              feedbackAlt: "La clave de Duolingo y del bienestar es la misma: pasos pequeños cada día construyen resultados enormes."
            },
            {
              type: "reflection",
              question: "¿Cuál será tu primer micro-hábito mañana al despertar?",
              chips: ["Tomar un vaso de agua 💧", "Agradecer 3 cosas ☀️", "Estirarme 2 minutos 🧘"]
            }
          ]
        },
        {
          id: "h2",
          icon: "🌙",
          title: "Cierre nocturno en calma",
          steps: [
            {
              type: "intro",
              soliText: "Antes de dormir, tu cerebro suele repasar pendientes. Cambiar ese cierre por 'un pequeño logro de hoy' mejora tu descanso."
            },
            {
              type: "quiz",
              question: "¿Qué ayuda a desconectar mejor antes de dormir?",
              options: [
                "Revisar noticias estresantes en la cama",
                "Anotar 1 logro del día y hacer 3 respiraciones lentas",
                "Hacer una lista interminable de errores"
              ],
              correctIndex: 1,
              feedbackOk: "¡Perfecto! Cerrar el día en gratitud le da paz a tu mente para descansar.",
              feedbackAlt: "Probar 3 respiraciones lentas y reconocer un pequeño avance le indica a tu cuerpo que puede soltar."
            },
            {
              type: "reflection",
              question: "¿Cuál ha sido tu pequeño logro del día de hoy?",
              chips: ["Dedicar este momento a mi bienestar 💛", "Cumplir una tarea pendiente ✅", "Cuidar mi energía 🔋"]
            }
          ]
        }
      ]
    }
  ],
  defaultOracleCards: [
    "Todo lo que agradeces con el corazón se multiplica en tu vida.",
    "Hoy mereces recibir cosas buenas sin sentir culpa.",
    "Respira profundo: estás exactamente donde necesitas estar para aprender.",
    "Tu amor propio es el punto de partida de todas tus relaciones.",
    "Un paso pequeño dado con amor vale más que esperar el momento perfecto."
  ],
  defaultResources: [
    { id: "r1", category: "Blog", title: "Cómo iniciar un diario de gratitud en 3 minutos", desc: "Guía práctica para convertir la gratitud en un hábito sencillo cada mañana.", url: "https://yovivoengratitud.com/" },
    { id: "r2", category: "Audio", title: "Meditación breve para soltar la ansiedad", desc: "Ejercicio de 5 minutos para volver al presente con respiraciones suaves.", url: "https://yovivoengratitud.com/" },
    { id: "r3", category: "Playlist", title: "Música para comenzar el día con gratitud", desc: "Selección alegre y luminosa para acompañar tu ritual de la mañana.", url: "https://yovivoengratitud.com/" },
    { id: "r4", category: "Video", title: "Podcast: Gratitud para Todos los Días", desc: "Conversaciones prácticas sobre hábitos, bienestar emocional y propósito.", url: "https://yovivoengratitud.com/" }
  ],
  products: [
    { name: "Oráculo de Gratitud – Conecta, Inspira y Agradece", price: "$90.000 COP", url: "https://yovivoengratitud.com/" },
    { name: "Libro EL PODER DE LA GRATITUD", price: "$60.000 COP", url: "https://yovivoengratitud.com/" },
    { name: "Cajita de Amor Propio PLUS", price: "$199.000 COP", url: "https://yovivoengratitud.com/" }
  ],
  levels: [
    { name: "Explorador", min: 0, next: 40 },
    { name: "Aprendiz", min: 40, next: 100 },
    { name: "Cultivador", min: 100, next: 180 },
    { name: "Transformador", min: 180, next: 300 },
    { name: "Maestro del Bienestar", min: 300, next: 300 }
  ],
  badges: [
    { id: "b_first", icon: "🌱", title: "Primer Paso", desc: "Gana tus primeros puntos XP" },
    { id: "b_diary1", icon: "✍️", title: "Corazón Agradecido", desc: "Escribe tu primer agradecimiento" },
    { id: "b_diary3", icon: "📖", title: "Diario Constante", desc: "Guarda 3 entradas en tu diario" },
    { id: "b_missions", icon: "🎯", title: "Día Imparable", desc: "Completa todas las misiones de hoy" },
    { id: "b_lessons", icon: "🗺️", title: "Explorador de Ruta", desc: "Completa 3 lecciones interactivas" },
    { id: "b_oracle", icon: "🔮", title: "Sabiduría Diaria", desc: "Consulta el Oráculo de Gratitud" }
  ]
};

const PRESET_TEST_USERS = [
  { id: "u_camila", name: "Camila Restrepo", email: "camila.prueba@yovivoengratitud.com", dailyGoal: "5 min", points: 0, streak: 0, activeDays: [], completedMissions: [], completedChallenges: [], completedLessons: [], openedChests: [], journal: [], favoriteQuotes: [], oracleDraws: 0, unlockedBadges: [] },
  { id: "u_andres", name: "Andrés Mejía", email: "andres.prueba@yovivoengratitud.com", dailyGoal: "10 min", points: 0, streak: 0, activeDays: [], completedMissions: [], completedChallenges: [], completedLessons: [], openedChests: [], journal: [], favoriteQuotes: [], oracleDraws: 0, unlockedBadges: [] },
  { id: "u_sofia", name: "Sofía Delgado", email: "sofia.prueba@yovivoengratitud.com", dailyGoal: "5 min", points: 0, streak: 0, activeDays: [], completedMissions: [], completedChallenges: [], completedLessons: [], openedChests: [], journal: [], favoriteQuotes: [], oracleDraws: 0, unlockedBadges: [] },
  { id: "u_mateo", name: "Mateo Herrera", email: "mateo.prueba@yovivoengratitud.com", dailyGoal: "15 min", points: 0, streak: 0, activeDays: [], completedMissions: [], completedChallenges: [], completedLessons: [], openedChests: [], journal: [], favoriteQuotes: [], oracleDraws: 0, unlockedBadges: [] }
];

function buildTenBubblesPerUniverse(universes) {
  const BUBBLES_COUNT = 10;
  const LESSONS_PER_BUBBLE = 5;
  const icons = ["🌱", "💛", "✨", "🌤️", "🛡️", "💧", "🌙", "☀️", "🌿", "🕊️"];

  return universes.map(u => {
    const baseLessons = Array.isArray(u.lessons) && u.lessons.length > 0 ? u.lessons : [];
    const generatedLessons = [];

    for (let b = 0; b < BUBBLES_COUNT; b++) {
      for (let l = 0; l < LESSONS_PER_BUBBLE; l++) {
        const template = baseLessons[(b * LESSONS_PER_BUBBLE + l) % baseLessons.length];
        const lessonNumber = l + 1;
        const bubbleNumber = b + 1;
        const id = `${u.id}_b${bubbleNumber}_l${lessonNumber}`;

        if (b === 0 && l < baseLessons.length) {
          generatedLessons.push({
            ...template,
            id
          });
        } else {
          generatedLessons.push({
            ...template,
            id,
            icon: template.icon || icons[(b + l) % icons.length],
            title: `${template.title} · B${bubbleNumber}.${lessonNumber}`
          });
        }
      }
    }

    return {
      ...u,
      lessons: generatedLessons
    };
  });
}

APP_CONFIG.universes = buildTenBubblesPerUniverse(APP_CONFIG.universes);