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
  // Enlace RAW del banco de preguntas y reflexiones en GitHub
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
      guide: "La gratitud no significa ignorar los problemas, sino entrenar la mente para notar también los recursos, vínculos y pequeños milagros presentes cada día. Cada una de las 10 burbujas tiene su propio enfoque y 5 lecciones independientes.",
      chestReward: 50,
      bubbles: [
        {
          name: "Semillas de Luz",
          icon: "🌱",
          lessons: [
            {
              id: "g1",
              icon: "🌱",
              title: "El poder de lo cotidiano",
              intro: "¡Hola! Soy Soli ☀️. La gratitud transforma lo que ya tenemos en suficiente. Incluso en días retadores existen pequeños anclajes de bienestar.",
              question: "¿Qué efecto real tiene practicar gratitud a diario?",
              options: ["Hace que desaparezcan todos los problemas mágicamente", "Entrena tu atención para notar recursos y elevar tu bienestar", "Te obliga a estar feliz todo el tiempo"],
              correctIndex: 1,
              feedbackOk: "¡Exacto! La gratitud entrena tu foco mental sin negar tus emociones.",
              feedbackAlt: "Buen intento: la gratitud no niega las dificultades, sino que entrena tu mente para notar lo valioso que ya está contigo.",
              reflection: "¿Qué objeto o comodidad sencilla de tu día agradeces hoy?",
              chips: ["Un café calientito ☕", "Mi cama y descanso 🛏️", "Tener agua limpia 💧", "La luz del sol ☀️"]
            },
            {
              icon: "☀️",
              title: "Primer rayo de aprecio",
              intro: "Al abrir los ojos, tu mente suele ir directo a los pendientes. Elegir una semilla de luz desde temprano cambia el tono de tu jornada.",
              question: "¿Qué ocurre cuando inicias el día notando algo bueno?",
              options: ["Activas una mirada más abierta y presente", "Ignoras por completo tus responsabilidades", "Depende de que todo salga perfecto"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Empezar con aprecio abre espacio a la calma.",
              feedbackAlt: "Recuerda: notar algo bueno al despertar no te desconecta de la realidad, te da mejor enfoque.",
              reflection: "¿Qué detalle sencillo agradeces hoy al iniciar tu día?",
              chips: ["Despertar con vida ☀️", "Mi descanso nocturno 🌙", "Un nuevo comienzo 🌱"]
            },
            {
              icon: "💧",
              title: "Lo sencillo que nos sostiene",
              intro: "El agua, el aire y un espacio para estar son regalos silenciosos que muchas veces pasan desapercibidos.",
              question: "¿Por qué vale la pena agradecer lo básico y cotidiano?",
              options: ["Porque fortalece el sentido de suficiencia y presencia", "Porque no hay nada más que agradecer", "Solo sirve cuando estás de vacaciones"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Honrar lo básico construye una gratitud firme.",
              feedbackAlt: "Agradecer lo cotidiano te ancla en lo que ya te sostiene cada día.",
              reflection: "¿Qué recurso básico agradeces hoy con más conciencia?",
              chips: ["El agua limpia 💧", "Mi hogar 🏡", "Respirar con calma 🌬️"]
            },
            {
              icon: "🌿",
              title: "Pausas que abren espacio",
              intro: "No necesitas una hora libre para agradecer; basta con detenerte 30 segundos y mirar qué funciona ahora mismo.",
              question: "¿Qué logra una pausa breve de gratitud en medio del día?",
              options: ["Baja la prisa y devuelve perspectiva", "Detiene todo tu trabajo para siempre", "Reemplaza el descanso físico"],
              correctIndex: 0,
              feedbackOk: "¡Excelente! Una pausa breve ordena tu atención.",
              feedbackAlt: "Una pausa corta ayuda a soltar la tensión acumulada y volver al presente.",
              reflection: "¿En qué momento del día te gustaría hacer una pausa agradecida?",
              chips: ["A media mañana ☕", "Al almorzar 🍽️", "Al caer la tarde 🌇"]
            },
            {
              icon: "✨",
              title: "Sembrar mirada apreciativa",
              intro: "Cada vez que eliges agradecer, siembras una semilla de luz que crece con tu constancia.",
              question: "¿Cómo se fortalece la gratitud con el paso de los días?",
              options: ["Practicándola con suavidad todos los días", "Esperando a tener grandes logros", "Solo leyéndola sin aplicarla"],
              correctIndex: 0,
              feedbackOk: "¡Brillante! La constancia diaria hace florecer la gratitud.",
              feedbackAlt: "La gratitud crece cuando la conviertes en un gesto sencillo y repetido.",
              reflection: "¿Qué semilla de gratitud quieres cuidar hoy?",
              chips: ["Mi paz interior 🕊️", "Mi actitud amable 💛", "Mi esfuerzo diario 🌟"]
            }
          ]
        },
        {
          name: "Ojos de Gratitud",
          icon: "👁️",
          lessons: [
            {
              icon: "👁️",
              title: "Mirar más allá de la prisa",
              intro: "Cuando vamos corriendo, pasamos de largo frente a detalles hermosos. Entrenar los ojos de la gratitud es volver a mirar.",
              question: "¿Qué significa tener 'ojos de gratitud'?",
              options: ["Buscar intencionalmente lo bueno que también está presente", "Taparse los ojos ante los problemas", "Compararse con lo que tienen otros"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Es entrenar la atención para ver lo valioso.",
              feedbackAlt: "Mirar con gratitud es ampliar tu enfoque para incluir lo que sí suma.",
              reflection: "¿Qué detalle visual bonito notaste hoy?",
              chips: ["La luz del sol ☀️", "Un árbol o planta 🌳", "Una sonrisa 😊"]
            },
            {
              icon: "🌤️",
              title: "Detalles en el camino",
              intro: "De camino al trabajo, al estudio o en casa hay pequeños guiños de bienestar si bajas un poco el ritmo.",
              question: "¿Qué ayuda a notar detalles agradables en tu trayecto?",
              options: ["Observar con curiosidad sin estar pegado al teléfono", "Ir pensando en diez pendientes a la vez", "Apurarte sin mirar alrededor"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Observar con curiosidad despierta tu presencia.",
              feedbackAlt: "Soltar un instante el piloto automático permite ver lo que ya está ahí.",
              reflection: "¿Qué descubriste hoy al mirar con más atención?",
              chips: ["El cielo cambiante 🌤️", "Una charla amable 💬", "Un rincón tranquilo 🍃"]
            },
            {
              icon: "🍃",
              title: "Lo que sí funciona hoy",
              intro: "A veces nos enfocamos en un solo pendiente y olvidamos diez cosas que sí están marchando bien.",
              question: "¿Qué pasa cuando reconoces lo que sí funciona hoy?",
              options: ["Recuperas equilibrio y confianza", "Te vuelves conformista sin metas", "Niega lo que debes mejorar"],
              correctIndex: 0,
              feedbackOk: "¡Correcto! Ver lo que funciona te da base firme para avanzar.",
              feedbackAlt: "Reconocer lo que sí funciona no frena tus metas; te da energía real.",
              reflection: "¿Qué cosa en tu vida sí está funcionando bien hoy?",
              chips: ["Mi salud 💛", "Mi apoyo cercano 🤝", "Mis ganas de mejorar 🌱"]
            },
            {
              icon: "🎨",
              title: "Belleza en lo ordinario",
              intro: "La belleza no es exclusiva de lugares lejanos; también vive en una taza caliente o en el orden de tu mesa.",
              question: "¿Dónde puedes encontrar belleza en un día común?",
              options: ["En gestos y objetos sencillos de tu rutina", "Solo en ocasiones extraordinarias", "Únicamente cuando compras algo nuevo"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Lo ordinario se vuelve especial cuando lo miras con cariño.",
              feedbackAlt: "La belleza cotidiana está disponible cada día cuando decides notarla.",
              reflection: "¿Qué aspecto sencillo de hoy te pareció acogedor?",
              chips: ["Mi espacio de trabajo 🌿", "Una comida rica 🍲", "Un rato de calma 🕯️"]
            },
            {
              icon: "🔭",
              title: "Enfocar el corazón",
              intro: "Tu atención es como una linterna: hacia donde la apuntas, ahí se ilumina tu experiencia.",
              question: "¿Qué es lo más útil al notar que tu mente se queja?",
              options: ["Preguntarte qué también puedo agradecer en este momento", "Castigarte por sentir molestia", "Quedarte atrapado en el malestar"],
              correctIndex: 0,
              feedbackOk: "¡Qué gran hábito! Volver a agradecer ilumina tu perspectiva.",
              feedbackAlt: "Hacerte esa pregunta abre una puerta suave hacia la calma.",
              reflection: "¿Qué quieres iluminar con tu gratitud esta tarde?",
              chips: ["Mis avances 🏅", "Mi paciencia 🕊️", "Mi entorno 🌻"]
            }
          ]
        },
        {
          name: "Aprecio Cercano",
          icon: "💛",
          lessons: [
            {
              id: "g2",
              icon: "💛",
              title: "Agradecer a las personas",
              intro: "Expresar gratitud hacia otros libera oxitocina y fortalece tus relaciones. A veces un mensaje de 10 segundos le ilumina la semana a alguien.",
              question: "¿Cuál es la forma más poderosa de agradecerle a alguien?",
              options: ["Decir exactamente qué hizo y cómo te ayudó", "Esperar a una fecha especial una vez al año", "Guardarlo en secreto para no incomodar"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Ser específico hace que el agradecimiento se sienta auténtico y cercano.",
              feedbackAlt: "Tip de Soli: cuando agradeces con un detalle específico, la otra persona siente que de verdad valoraste su gesto.",
              reflection: "¿A qué persona te gustaría agradecerle algo esta semana?",
              chips: ["A mi familia 🏡", "A un amigo/a 🤝", "A un compañero de trabajo 💼", "A mí mismo/a 💛"]
            },
            {
              icon: "🤝",
              title: "La fuerza de un gracias claro",
              intro: "Un 'gracias' concreto y sincero construye puentes y hace sentir valiosa a la otra persona.",
              question: "¿Por qué importa decirle a alguien lo que valoras de él o ella?",
              options: ["Fortalece el vínculo y multiplica el bienestar mutuo", "Solo sirve para pedir favores después", "No tiene impacto en las relaciones"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Agradecer de frente nutre los vínculos.",
              feedbackAlt: "Expresar aprecio acerca a las personas y crea un clima más cálido.",
              reflection: "¿Qué cualidad agradeces hoy en alguien cercano?",
              chips: ["Su escucha 👂", "Su apoyo 💛", "Su alegría 😊"]
            },
            {
              icon: "💌",
              title: "Un mensaje que ilumina",
              intro: "Enviar una nota breve de gratitud toma un minuto y puede cambiar el día de quien la recibe.",
              question: "¿Qué hace especial un mensaje de agradecimiento?",
              options: ["La sinceridad y el detalle real", "Que sea largo y complicado", "Que tenga que ser perfecto"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Lo sincero siempre llega al corazón.",
              feedbackAlt: "Un mensaje sencillo y honesto vale muchísimo.",
              reflection: "¿A quién le enviarías hoy un gracias breve?",
              chips: ["A un familiar ❤️", "A una amistad 💛", "A alguien que me ayudó 🙌"]
            },
            {
              icon: "🤗",
              title: "Recibir con el corazón abierto",
              intro: "A veces sabemos dar gracias, pero nos cuesta recibir un cumplido o una ayuda sin minimizarla.",
              question: "¿Cómo es una buena forma de recibir gratitud o ayuda?",
              options: ["Decir 'gracias, lo recibo con cariño'", "Restarle importancia diciendo 'no fue nada'", "Sentir culpa por necesitar apoyo"],
              correctIndex: 0,
              feedbackOk: "¡Excelente! Recibir con apertura también es parte de la gratitud.",
              feedbackAlt: "Permitirte recibir con gratitud honra el gesto del otro y tu propio valor.",
              reflection: "¿Qué ayuda o cariño te cuesta más recibir y quieres aceptar hoy?",
              chips: ["Un cumplido 💛", "Una mano amiga 🤝", "Tiempo de descanso 🌿"]
            },
            {
              icon: "🌼",
              title: "Agradecerte a ti mismo/a",
              intro: "Tú también estás caminando, intentando y aprendiendo. Agradecerte tu propio esfuerzo es amor propio.",
              question: "¿Por qué es importante agradecerte a ti mismo/a?",
              options: ["Reconoce tu camino y fortalece tu autocompasión", "Es egoísmo sin sentido", "Solo aplica cuando no cometes errores"],
              correctIndex: 0,
              feedbackOk: "¡Qué verdad tan linda! Agradecerte te sostiene por dentro.",
              feedbackAlt: "Honrar tu propio esfuerzo te ayuda a tratarte con más cariño.",
              reflection: "¿Qué te agradeces hoy a ti mismo/a?",
              chips: ["Seguir intentando 🌱", "Cuidar mi paz 🕊️", "Estar aquí hoy 💛"]
            }
          ]
        },
        {
          name: "Rincón de Calma",
          icon: "🏡",
          lessons: [
            {
              icon: "🏡",
              title: "Hogar como refugio",
              intro: "Tu espacio, grande o pequeño, puede convertirse en un refugio de paz cuando lo habitas con gratitud.",
              question: "¿Qué ayuda a que tu espacio se sienta más acogedor?",
              options: ["Agradecer lo que tienes y cuidar pequeños detalles de orden o luz", "Esperar a tener una casa enorme", "Acumular cosas sin revisar"],
              correctIndex: 0,
              feedbackOk: "¡Así es! La calidez nace de cómo habitas tu espacio.",
              feedbackAlt: "Pequeños gestos de orden y aprecio transforman cualquier rincón.",
              reflection: "¿Qué rincón de tu casa o lugar de estancia agradeces hoy?",
              chips: ["Mi cama 🛏️", "Mi rincón de descanso 🛋️", "La ventana y la luz ☀️"]
            },
            {
              icon: "🕯️",
              title: "Crear atmósfera de paz",
              intro: "Un aroma suave, una luz cálida o un momento de silencio pueden marcar el cierre de una jornada.",
              question: "¿Para qué sirve crear un momento tranquilo en tu espacio?",
              options: ["Para bajar revoluciones y reconectar contigo", "Para aislarme de todo para siempre", "Solo cuando hay una ocasión especial"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Crear calma es un regalo práctico para tu mente.",
              feedbackAlt: "Un ambiente tranquilo facilita el descanso y la serenidad.",
              reflection: "¿Qué elemento de calma te gusta tener cerca?",
              chips: ["Silencio suave 🤫", "Luz cálida 💡", "Una bebida tibia ☕"]
            },
            {
              icon: "🧹",
              title: "Soltar lo que estorba",
              intro: "Ordenar un pequeño espacio también ayuda a despejar la mente y agradecer lo esencial.",
              question: "¿Qué efecto suele tener ordenar un espacio pequeño?",
              options: ["Genera sensación de ligereza y claridad", "Toma horas interminables", "No influye en cómo te sientes"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Un pequeño orden aporta frescura.",
              feedbackAlt: "Ordenar un rincón de 3 minutos ya se siente como un respiro.",
              reflection: "¿Qué pequeño espacio te gustaría ordenar o agradecer hoy?",
              chips: ["Mi mesa o escritorio 🌿", "Mi bolso o mochila 🎒", "Mi espacio para dormir 🌙"]
            },
            {
              icon: "🍵",
              title: "El ritual de la pausa",
              intro: "Tomar una bebida o respirar despacio en tu rincón favorito convierte lo cotidiano en un ritual.",
              question: "¿Qué convierte una rutina en un ritual de bienestar?",
              options: ["Hacerla con atención plena y gratitud", "Hacerla a las carreras mirando pantallas", "Exigirte hacerlo perfecto"],
              correctIndex: 0,
              feedbackOk: "¡Genial! La presencia convierte lo simple en ritual.",
              feedbackAlt: "Estar presente en el gesto es lo que le da sentido.",
              reflection: "¿Qué ritual tranquilo disfrutas en tu día?",
              chips: ["Mi café o té ☕", "Leer unas líneas 📖", "Escuchar música suave 🎵"]
            },
            {
              icon: "🕊️",
              title: "Llevar la calma contigo",
              intro: "Tu rincón de calma no es solo un lugar físico: también es una pausa interior que puedes llevar contigo.",
              question: "¿Cómo llevas tu calma contigo fuera de casa?",
              options: ["Respirando profundo y recordando lo que agradeces", "Esperando que el exterior cambie primero", "Aguantando tensión sin notarlo"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Esa calma interior siempre viaja contigo.",
              feedbackAlt: "Tu respiración y tu gratitud son un refugio disponible en cualquier lugar.",
              reflection: "¿Qué frase te ayuda a volver a tu calma en medio del día?",
              chips: ["Estoy bien aquí y ahora 🌿", "Respiro y suelto 🌬️", "Agradezco este paso 💛"]
            }
          ]
        },
        {
          name: "Reencuadre Sabio",
          icon: "✨",
          lessons: [
            {
              id: "g3",
              icon: "✨",
              title: "Reencuadre positivo",
              intro: "Agradecer no es fingir que todo es perfecto. Es preguntarte con calma: ¿qué aprendizaje valioso me dejó esta experiencia?",
              question: "Cuando algo no sale como esperabas, ¿qué pregunta te ayuda a reencuadrar?",
              options: ["¿Por qué siempre me pasa esto a mí?", "¿Qué fortaleza o aprendizaje puedo rescatar de aquí?", "¿Cómo hago para olvidar esto rápido?"],
              correctIndex: 1,
              feedbackOk: "¡Brillante! Esa pregunta activa tu capacidad de aprendizaje y resiliencia.",
              feedbackAlt: "Recuerda: preguntarte qué puedes aprender te devuelve calma y poder personal.",
              reflection: "Recuerda un reto pasado: ¿qué te enseñó que hoy agradeces?",
              chips: ["Me hizo más fuerte 💪", "Aprendí a poner límites 🛡️", "Valoré a quienes sí estuvieron 💛"]
            },
            {
              icon: "🧭",
              title: "Aprender de lo inesperado",
              intro: "Los giros inesperados incomodan al principio, pero muchas veces abren caminos que no habíamos previsto.",
              question: "¿Qué actitud favorece aprender de un cambio inesperado?",
              options: ["Observar qué puedo ajustar con calma", "Dar todo por perdido de inmediato", "Culpar a todo el mundo"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Ajustar con calma te da claridad.",
              feedbackAlt: "Mirar el cambio con serenidad te ayuda a encontrar tu siguiente paso.",
              reflection: "¿Qué cambio reciente te ha enseñado algo útil?",
              chips: ["Adaptarme mejor 🔄", "Pedir ayuda a tiempo 💬", "Priorizar lo importante 🎯"]
            },
            {
              icon: "🌱",
              title: "Crecimiento en los tropiezos",
              intro: "Equivocarte es parte natural de aprender. Agradecer la lección evita que el tropiezo te defina.",
              question: "¿Qué te ayuda tras cometer un error?",
              options: ["Revisar qué aprendí y dar el siguiente paso con amabilidad", "Repetirte que nunca haces nada bien", "Esconder el error y no aprender nada"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Aprender con amabilidad impulsa tu crecimiento.",
              feedbackAlt: "Cada error trae información valiosa cuando lo miras sin crueldad.",
              reflection: "¿Qué aprendizaje agradeces de una equivocación pasada?",
              chips: ["Más prudencia 🛡️", "Más humildad 🌱", "Más claridad 💡"]
            },
            {
              icon: "☀️",
              title: "Luz dentro de lo difícil",
              intro: "Incluso en días nublados se puede honrar lo que sigue firme: un afecto, una habilidad o tu propia valentía.",
              question: "¿Qué significa buscar luz en lo difícil?",
              options: ["Reconocer apoyos y fortalezas reales sin negar el dolor", "Fingir que no duele nada", "Minimizar lo que sientes"],
              correctIndex: 0,
              feedbackOk: "¡Qué equilibrio tan sano! Honrar lo difícil y ver lo que sostiene.",
              feedbackAlt: "Validar lo que sientes y buscar apoyo real es una forma sana de avanzar.",
              reflection: "¿Qué fortaleza tuya agradeces en momentos exigentes?",
              chips: ["Mi resiliencia 💪", "Mi fe y esperanza ✨", "Mi capacidad de pedir ayuda 🤝"]
            },
            {
              icon: "🌟",
              title: "Gratitud que transforma",
              intro: "Cuando reencuadras con gratitud, dejas de ser víctima del momento y te conviertes en aprendiz consciente.",
              question: "¿Cuál es el mayor fruto de reencuadrar con gratitud?",
              options: ["Más paz mental y mejor toma de decisiones", "Tener control absoluto sobre todo", "No volver a sentir tristeza"],
              correctIndex: 0,
              feedbackOk: "¡Excelente! Más paz y claridad para elegir tu próximo paso.",
              feedbackAlt: "Reencuadrar te da serenidad para responder mejor a lo que ocurre.",
              reflection: "¿Qué situación de hoy quieres mirar con nuevos ojos?",
              chips: ["Un pendiente del día 📋", "Una conversación 🗣️", "Mi ritmo actual ⏳"]
            }
          ]
        },
        {
          name: "Sabores y Aromas",
          icon: "☕",
          lessons: [
            {
              icon: "☕",
              title: "Saborear con presencia",
              intro: "Comer o tomar algo despacio, notando su sabor y temperatura, es una forma deliciosa de agradecer.",
              question: "¿Qué pasa cuando disfrutas tu comida o bebida sin prisa?",
              options: ["Conectas con el presente y agradeces el alimento", "Pierdes el tiempo", "Solo funciona en restaurantes"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Saborear con calma nutre el cuerpo y la mente.",
              feedbackAlt: "Unos sorbos o bocados conscientes hacen la diferencia.",
              reflection: "¿Qué comida o bebida disfrutaste o agradeces hoy?",
              chips: ["Un café o chocolate ☕", "Una fruta fresca 🍎", "Un almuerzo casero 🍲"]
            },
            {
              icon: "🌸",
              title: "Aromas que despiertan calma",
              intro: "El olor a lluvia, a hierbas frescas o a café recién hecho puede llevarte directo a un recuerdo cálido.",
              question: "¿Cómo usar los aromas a favor de tu bienestar?",
              options: ["Detenerte a inhalar con calma un aroma agradable", "Ignorar por completo tus sentidos", "Buscar olores molestos"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Los sentidos son un puente rápido a la calma.",
              feedbackAlt: "Un aroma agradable puede ayudarte a cambiar de estado en segundos.",
              reflection: "¿Qué aroma te transmite bienestar hoy?",
              chips: ["Café o canela ☕", "Aire limpio tras la lluvia 🌧️", "Flores o plantas 🌿"]
            },
            {
              icon: "🥗",
              title: "Nutrir el cuerpo con cariño",
              intro: "Agradecer los alimentos que llegan a tu mesa también te invita a elegir qué nutre mejor tu energía.",
              question: "¿Qué relación existe entre gratitud y alimentación consciente?",
              options: ["Agradecer el alimento ayuda a escuchar mejor tu cuerpo", "Obliga a hacer dietas extremas", "No tiene ninguna relación"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Agradecer tu comida te conecta con lo que te hace bien.",
              feedbackAlt: "Escuchar a tu cuerpo con gratitud es una forma de cuidado.",
              reflection: "¿Cómo agradeces hoy el alimento que tienes?",
              chips: ["Reconociendo a quienes lo prepararon 💛", "Comiendo con más calma 🍽️", "Eligiendo agua y frutas 💧"]
            },
            {
              icon: "🍋",
              title: "Pequeños antojos sanos",
              intro: "Un gusto sencillo disfrutado con medida y gratitud se saborea el doble.",
              question: "¿Cómo disfrutar un gusto sencillo sin culpa?",
              options: ["Con conciencia, disfrute y gratitud", "Con culpa o reproche", "Sin darte cuenta de que lo estás comiendo"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Disfrutar sin culpa hace bien al ánimo.",
              feedbackAlt: "El disfrute consciente y moderado es parte de una vida sana.",
              reflection: "¿Qué pequeño gusto te alegró hoy?",
              chips: ["Un postre o dulce 🍰", "Una charla con café ☕", "Un descanso corto 😌"]
            },
            {
              icon: "✨",
              title: "El sabor de lo presente",
              intro: "Cada momento tiene un sabor particular cuando estás presente para vivirlo.",
              question: "¿Qué te ayuda a saborear más el presente?",
              options: ["Dejar a un lado la prisa por unos minutos", "Vivir pensando en el mes siguiente", "Exigirte perfección"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Estar presente le da sabor a la vida.",
              feedbackAlt: "Volver a este momento es lo que hace real el disfrute.",
              reflection: "¿A qué sabe tu momento presente hoy?",
              chips: ["A calma 🌿", "A esperanza ☀️", "A gratitud 💛"]
            }
          ]
        },
        {
          name: "Voz que Agradece",
          icon: "🗣️",
          lessons: [
            {
              icon: "🗣️",
              title: "Decir gracias en voz alta",
              intro: "Pronunciar 'gracias' en voz alta hace que el agradecimiento sea más real y audible para ti y para otros.",
              question: "¿Por qué ayuda decir 'gracias' en voz alta?",
              options: ["Refuerza el hábito y hace más clara la intención de agradecer", "Solo sirve en público", "Cambia el significado de la palabra"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Decirlo en voz alta le da fuerza.",
              feedbackAlt: "Escuchar tu propia voz agradeciendo afianza el hábito.",
              reflection: "¿Qué agradecerías hoy en voz alta?",
              chips: ["Mi día de hoy ☀️", "Una ayuda recibida 🙌", "Mi salud y fuerza 💪"]
            },
            {
              icon: "💬",
              title: "Palabras que construyen",
              intro: "Las palabras que eliges al hablar cambian la atmósfera de tu casa, tu trabajo y tu mente.",
              question: "¿Qué efecto tienen las palabras de aprecio en tu entorno?",
              options: ["Crean cercanía, confianza y mejor convivencia", "No afectan el ambiente", "Solo sirven en ocasiones formales"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Las palabras amables transforman el ambiente.",
              feedbackAlt: "Hablar con aprecio siembra cercanía donde estés.",
              reflection: "¿Qué palabra amable quieres regalar hoy?",
              chips: ["Gracias por estar 💛", "Confío en ti ✨", "Buen trabajo hoy 👏"]
            },
            {
              icon: "🎙️",
              title: "Tu diálogo interno",
              intro: "Antes de hablarle a otros, te hablas a ti mismo. Que tu voz interior también sepa agradecer.",
              question: "¿Cómo es un diálogo interno agradecido?",
              options: ["Reconoce lo que haces bien y corrige sin maltrato", "Se critica sin parar", "Ignora cualquier logro"],
              correctIndex: 0,
              feedbackOk: "¡Qué buen punto! Tu voz interior merece respeto y aprecio.",
              feedbackAlt: "Hablarle a tu mente con aprecio reduce el desgaste.",
              reflection: "¿Qué te dirías hoy con cariño por tu esfuerzo?",
              chips: ["Lo estás haciendo bien 🌱", "Respira, vas paso a paso 🌬️", "Agradezco tu entrega 💛"]
            },
            {
              icon: "🙏",
              title: "Reconocer lo invisible",
              intro: "Muchas personas trabajan o ayudan detrás de escena. Reconocerlas en voz alta es un acto de nobleza.",
              question: "¿A quién sueles pasar por alto cuando agradeces?",
              options: ["A quienes hacen tareas cotidianas o silenciosas", "A nadie nunca", "Solo a desconocidos"],
              correctIndex: 0,
              feedbackOk: "¡Excelente! Notar lo invisible amplía tu gratitud.",
              feedbackAlt: "Agradecer lo que suele pasar desapercibido es muy valioso.",
              reflection: "¿A quién quieres reconocer hoy por su labor?",
              chips: ["A mi familia 🏡", "A mi equipo 🤝", "A quien me atendió hoy 😊"]
            },
            {
              icon: "🌻",
              title: "Sembrar gratitud al hablar",
              intro: "Cada palabra de gratitud que pronuncias deja una huella amable en quien la escucha.",
              question: "¿Qué puedes hacer hoy con tu voz para practicar gratitud?",
              options: ["Dar las gracias de forma clara y sincera", "Callar siempre lo que agradeces", "Quejarte antes de agradecer"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Tu voz puede ser fuente de luz.",
              feedbackAlt: "Un gracias sincero siempre suma.",
              reflection: "¿Cómo usarás hoy tu voz para agradecer?",
              chips: ["Diciendo gracias al cerrar el día 🌙", "Escribiendo una nota ✍️", "Agradeciendo en familia 💛"]
            }
          ]
        },
        {
          name: "Huellas del Camino",
          icon: "👣",
          lessons: [
            {
              icon: "👣",
              title: "Mirar lo que ya caminaste",
              intro: "A veces olvidamos todo lo que ya superamos. Mirar tus huellas te recuerda tu fuerza.",
              question: "¿Qué ganas al mirar lo que ya has recorrido?",
              options: ["Perspectiva y reconocimiento de tu propio camino", "Quedarte pegado al pasado", "Compararte con otros"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Ver tu camino te da seguridad.",
              feedbackAlt: "Honrar tus pasos anteriores te ayuda a valorar tu proceso.",
              reflection: "¿Qué etapa o paso de tu camino agradeces hoy?",
              chips: ["Haber llegado hasta aquí 🌱", "Mis aprendizajes 📚", "Las personas que me acompañaron 💛"]
            },
            {
              icon: "🛤️",
              title: "Cada paso cuenta",
              intro: "No todos los avances son gigantes. A veces dar un paso pequeño ya es un triunfo.",
              question: "¿Cómo valorar los pasos pequeños en tu proceso?",
              options: ["Reconociéndolos como parte real del avance", "Despreciándolos por ser cortos", "Esperando solo resultados enormes"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Cada paso suma en tu ruta.",
              feedbackAlt: "Los pasos pequeños sostenidos construyen el camino.",
              reflection: "¿Qué paso reciente celebras hoy?",
              chips: ["Hacer esta lección 🎯", "Cuidar mi descanso 🌙", "Mantener mi intención 💛"]
            },
            {
              icon: "📖",
              title: "Escribir tu historia agradecida",
              intro: "Tu diario de gratitud guarda las huellas luminosas de tus días para cuando necesites recordarlas.",
              question: "¿Para qué sirve releer tus entradas de gratitud?",
              options: ["Para recordar motivos reales de alegría y calma en días difíciles", "Solo para llenar páginas", "No tiene utilidad"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Releer tu diario es como encender una linterna.",
              feedbackAlt: "Volver a tus notas agradecidas te recuerda lo bueno vivido.",
              reflection: "¿Qué recuerdo de esta semana quieres guardar?",
              chips: ["Un momento de risa 😄", "Una conversación sincera 💬", "Un instante de paz 🕊️"]
            },
            {
              icon: "🧩",
              title: "Piezas que van encajando",
              intro: "Con el tiempo, muchas experiencias que parecían sueltas empiezan a cobrar sentido.",
              question: "¿Qué te ayuda a tener paciencia con tu proceso?",
              options: ["Confiar en que cada paso aporta algo a su tiempo", "Exigir respuestas inmediatas a todo", "Rendirte ante la primera duda"],
              correctIndex: 0,
              feedbackOk: "¡Genial! La paciencia con tu proceso es muy sana.",
              feedbackAlt: "Darle tiempo a las cosas te ayuda a avanzar sin tanta presión.",
              reflection: "¿En qué área necesitas tener más paciencia contigo?",
              chips: ["Mis metas ✨", "Mis hábitos 🌱", "Mis emociones 🌤️"]
            },
            {
              icon: "🌅",
              title: "Dejar huellas amables",
              intro: "Cada día dejas una huella: puedes elegir que sea de gratitud, amabilidad y presencia.",
              question: "¿Qué huella quieres dejar en tu día de hoy?",
              options: ["Una huella de gratitud y cuidado", "Una huella de prisa y queja", "Pasar sin notar nada"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Dejar huellas amables transforma tu rutina.",
              feedbackAlt: "Elegir cómo caminar hoy está en tus manos.",
              reflection: "¿Cómo quieres cerrar tu huella de hoy?",
              chips: ["Con gratitud sincera 💛", "Con descanso reparador 🌙", "Con alegría tranquila ☀️"]
            }
          ]
        },
        {
          name: "Abundancia Simple",
          icon: "🌻",
          lessons: [
            {
              icon: "🌻",
              title: "Suficiente y abundante",
              intro: "La abundancia empieza cuando descubres que ya tienes cosas valiosas hoy, no solo cuando todo sobra.",
              question: "¿Qué significa vivir con mentalidad de abundancia agradecida?",
              options: ["Reconocer lo valioso que ya habita en tu vida y compartirlo", "Gastar sin medida", "Creer que nunca falta nada por mejorar"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Es reconocer lo bueno que ya tienes.",
              feedbackAlt: "La abundancia sencilla nace de valorar lo que sí está presente.",
              reflection: "¿En qué te sientes abundante hoy?",
              chips: ["En afecto y compañía 💛", "En aprendizajes 🌱", "En ganas de seguir ✨"]
            },
            {
              icon: "🎁",
              title: "Regalos que no cuestan dinero",
              intro: "Un abrazo, una buena noticia, un amanecer o una palabra amable son regalos de gran valor.",
              question: "¿Cuál es un ejemplo de regalo cotidiano sin costo?",
              options: ["Una escucha atenta o un momento de paz", "Un gasto caro", "Una compra impulsiva"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Los mejores regalos suelen ser sencillos.",
              feedbackAlt: "Valorar lo gratuito y cercano enriquece tu día.",
              reflection: "¿Qué regalo sencillo recibiste hoy?",
              chips: ["Un buen consejo 💡", "Un rato de tranquilidad 🌿", "Una sonrisa sincera 😊"]
            },
            {
              icon: "🌾",
              title: "Cultivar lo que florece",
              intro: "Lo que riegas con tu atención y gratitud tiende a crecer. ¿Qué quieres regar hoy?",
              question: "¿Qué sucede cuando agradeces tus avances y talentos?",
              options: ["Se fortalecen y te animan a seguir", "Se agotan", "No cambian nada"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Agradecer lo que florece te da impulso.",
              feedbackAlt: "Reconocer tus talentos te ayuda a usarlos con más alegría.",
              reflection: "¿Qué talento o virtud tuya agradeces hoy?",
              chips: ["Mi empatía 💛", "Mi creatividad 🎨", "Mi constancia 🌱"]
            },
            {
              icon: "🧺",
              title: "Agradecer lo que hay en la mesa",
              intro: "Honrar el alimento y el esfuerzo detrás de él conecta con la abundancia de la vida diaria.",
              question: "¿Qué práctica simple conecta con la abundancia cotidiana?",
              options: ["Agradecer antes de comer", "Comer siempre apurado y quejándote", "Ignorar el esfuerzo detrás del alimento"],
              correctIndex: 0,
              feedbackOk: "¡Excelente! Un gesto simple antes de comer aporta gratitud.",
              feedbackAlt: "Agradecer el alimento es un hábito sencillo y profundo.",
              reflection: "¿Qué agradeces hoy alrededor de tu mesa o tu día?",
              chips: ["El alimento 🍲", "La compañía 🤝", "El descanso 🌿"]
            },
            {
              icon: "🌞",
              title: "Compartir lo que nos llena",
              intro: "Cuando el corazón está agradecido, naturalmente quiere compartir algo bueno con los demás.",
              question: "¿Cómo puedes compartir gratitud con otros hoy?",
              options: ["Animando, escuchando o agradeciendo con sinceridad", "Guardándolo todo para ti", "Esperando a que otros empiecen"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Compartir gratitud multiplica el bienestar.",
              feedbackAlt: "Un gesto amable compartido ilumina a más de una persona.",
              reflection: "¿Cómo compartirás hoy un poco de gratitud?",
              chips: ["Con una palabra amable 💛", "Con paciencia 🕊️", "Con buena energía ☀️"]
            }
          ]
        },
        {
          name: "Corazón en Paz",
          icon: "🕊️",
          lessons: [
            {
              icon: "🕊️",
              title: "Paz en medio del movimiento",
              intro: "La paz no siempre es ausencia de ruido; a veces es estar sereno por dentro mientras afuera hay movimiento.",
              question: "¿Qué ayuda a sostener la paz interior en días movidos?",
              options: ["Respirar, agradecer y enfocarte en un paso a la vez", "Querer controlar todo lo que pasa alrededor", "Acelerarte más"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Un paso a la vez con gratitud devuelve paz.",
              feedbackAlt: "Volver a tu respiración y a lo que agradeces ancla tu serenidad.",
              reflection: "¿Qué te devuelve la paz cuando el día se acelera?",
              chips: ["Respirar hondo 🌬️", "Recordar lo que agradezco 💛", "Tomar agua o descansar 💧"]
            },
            {
              icon: "🌊",
              title: "Dejar fluir lo que no controlas",
              intro: "Soltar lo que no está en tus manos libera muchísima energía para lo que sí puedes cuidar.",
              question: "¿Qué pasa cuando sueltas lo que no puedes controlar?",
              options: ["Descansa tu mente y recuperas claridad", "Pierdes todo interés", "Te vuelves indiferente"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Soltar lo incontrolable trae alivio.",
              feedbackAlt: "Concentrarte en tu parte y soltar el resto te da calma.",
              reflection: "¿Qué necesitas soltar hoy con gratitud?",
              chips: ["La preocupación excesiva 🍃", "La prisa innecesaria ⏳", "La autoexigencia dura 💛"]
            },
            {
              icon: "🕯️",
              title: "Calma antes de descansar",
              intro: "Cerrar el día agradeciendo ayuda a que el corazón baje el ritmo y descanse mejor.",
              question: "¿Qué favorece un descanso más tranquilo por la noche?",
              options: ["Agradecer al menos una cosa del día y soltar pendientes", "Repasar preocupaciones en la oscuridad", "Mirar pantallas hasta quedarte dormido"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Cerrar con gratitud prepara un buen descanso.",
              feedbackAlt: "Agradecer al final del día le da serenidad a tu cierre.",
              reflection: "¿Por qué das gracias al cerrar tu día?",
              chips: ["Por lo vivido hoy 💛", "Por mi cama y descanso 🛏️", "Por mañana volver a empezar ☀️"]
            },
            {
              icon: "💛",
              title: "Gratitud que abraza",
              intro: "Cuando agradeces sin exigencia, tu corazón se siente más liviano y disponible.",
              question: "¿Cómo se siente una gratitud auténtica?",
              options: ["Suave, sincera y sin presión", "Forzada o de obligación", "Solo cuando todo es perfecto"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! La gratitud real se siente suave y verdadera.",
              feedbackAlt: "No es una obligación; es una invitación amable a mirar lo bueno.",
              reflection: "¿Qué se siente más ligero en ti al agradecer hoy?",
              chips: ["Mi pecho y respiración 🌬️", "Mi ánimo ☀️", "Mi mente 🧠"]
            },
            {
              icon: "🕊️",
              title: "Habitar la gratitud",
              intro: "Vivir en gratitud no es una meta lejana: es una elección que puedes practicar en este instante.",
              question: "¿Cuál es el mejor resumen de este universo de Gratitud?",
              options: ["Notar y honrar lo bueno de cada día con constancia y amor", "Esperar a tenerlo todo para agradecer", "Hacerlo solo una vez"],
              correctIndex: 0,
              feedbackOk: "¡Felicitaciones! Has recorrido las 10 burbujas de Gratitud.",
              feedbackAlt: "Cada paso de gratitud que practicas suma bienestar a tu vida.",
              reflection: "¿Cuál es tu compromiso de gratitud para esta semana?",
              chips: ["Agradecer todos los días 💛", "Escribir en mi diario 📖", "Tratarme con más calma 🕊️"]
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
      guide: "Todas las emociones traen información útil. En este universo recorrerás 10 burbujas independientes con 5 lecciones cada una para nombrar lo que sientes, poner límites sanos y cultivar calma emocional.",
      chestReward: 50,
      bubbles: [
        {
          name: "Mapa de Emociones",
          icon: "🌤️",
          lessons: [
            {
              id: "e1",
              icon: "🌤️",
              title: "Nombrar lo que siento",
              intro: "En neurociencia existe una regla sencilla: 'nombrarlo para domarlo'. Ponerle nombre a una emoción reduce la alerta en tu cerebro.",
              question: "¿Qué ocurre cuando identificas con claridad la emoción que sientes?",
              options: ["La emoción se vuelve más incontrolable", "Disminuye su intensidad y puedes responder con mayor calma", "Significa que eres débil emocionalmente"],
              correctIndex: 1,
              feedbackOk: "¡Correcto! Nombrar una emoción te ayuda a pasar de reaccionar a elegir.",
              feedbackAlt: "Dato clave: ponerle palabras a lo que sientes ayuda a que tu mente baje el volumen del estrés.",
              reflection: "¿Qué emoción predomina en tu cuerpo en este instante?",
              chips: ["Calma y gratitud 😌", "Entusiasmo ✨", "Un poco de cansancio 🌙", "Ganas de enfocarme 🎯"]
            },
            {
              icon: "🌈",
              title: "No hay emociones malas",
              intro: "Sentir tristeza, rabia, miedo o alegría es humano. Lo que importa es cómo acompañas lo que sientes.",
              question: "¿Qué mensaje traen las emociones difíciles?",
              options: ["Una señal de que algo en ti o en tu entorno necesita atención", "Que eres defectuoso por sentirlas", "Que debes esconderlas siempre"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Las emociones son brújulas, no etiquetas.",
              feedbackAlt: "Escuchar lo que señala una emoción te ayuda a cuidarte mejor.",
              reflection: "¿Qué emoción te cuesta más aceptar y qué crees que te avisa?",
              chips: ["Cansancio: necesito pausa 🌙", "Inquietud: necesito claridad 🌤️", "Sensibilidad: necesito cariño 💛"]
            },
            {
              icon: "🔍",
              title: "Diferenciar emoción y pensamiento",
              intro: "Un pensamiento es una idea que pasa; una emoción es una respuesta de tu cuerpo y ánimo. Separarlos da alivio.",
              question: "¿Por qué ayuda distinguir entre lo que piensas y lo que sientes?",
              options: ["Porque te permite no creer todo pensamiento automático como verdad absoluta", "Porque elimina tus emociones", "Porque no necesitas reflexionar"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Distinguir pensamiento y emoción da libertad.",
              feedbackAlt: "No todo lo que pasa por tu mente es un hecho definitivo.",
              reflection: "¿Qué pensamiento repetitivo sueles notar cuando estás tenso/a?",
              chips: ["Que no me alcanza el tiempo ⏳", "Que debo hacerlo todo solo/a 💼", "Que algo va a salir mal 🌧️"]
            },
            {
              icon: "📊",
              title: "Medir la intensidad de 1 a 10",
              intro: "Ponerle un número a lo que sientes te ayuda a ver si es un 3 suave o un 8 intenso.",
              question: "¿Para qué sirve evaluar la intensidad de tu emoción?",
              options: ["Para elegir una respuesta proporcionada al momento", "Para juzgarte por el número", "Para ignorar lo que sientes"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Medir la intensidad ayuda a responder con tino.",
              feedbackAlt: "Saber qué tan fuerte es una emoción facilita cuidarte mejor.",
              reflection: "¿Qué nivel de calma o tensión sientes ahora mismo?",
              chips: ["Calma suave 🌿", "Tensión leve 🌤️", "Ganas de recargarme 🔋"]
            },
            {
              icon: "🗺️",
              title: "Leer tu brújula interior",
              intro: "Tu mapa emocional se vuelve más claro cuando practicas revisarlo sin juicio.",
              question: "¿Qué es lo primero al notar una emoción intensa?",
              options: ["Hacer una pausa y respirar antes de actuar", "Responder impulsivamente", "Reprimirla a la fuerza"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! La pausa antes de actuar es oro emocional.",
              feedbackAlt: "Respirar un momento te da espacio para elegir mejor.",
              reflection: "¿Qué te ayuda a hacer una pausa cuando sientes tensión?",
              chips: ["3 respiraciones lentas 🌬️", "Tomar un vaso de agua 💧", "Caminar unos pasos 🚶"]
            }
          ]
        },
        {
          name: "Pausa Consciente",
          icon: "🌬️",
          lessons: [
            {
              icon: "🌬️",
              title: "El poder de una respiración",
              intro: "Cuando estás estresado, tu respiración se vuelve corta. Alargar la exhalación ayuda a calmarte.",
              question: "¿Qué efecto tiene respirar despacio y consciente?",
              options: ["Ayuda a calmar el sistema nervioso y bajar el ritmo", "Aumenta la confusión", "Solo sirve al hacer ejercicio intenso"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Respirar con calma le da señal de tranquilidad al cuerpo.",
              feedbackAlt: "Unas respiraciones lentas ayudan a volver a tu eje.",
              reflection: "¿Cómo sientes tu respiración en este momento?",
              chips: ["Tranquila 🌿", "Un poco agitada 🌬️", "Necesita soltar tensión 💛"]
            },
            {
              icon: "⏸️",
              title: "Pausar antes de responder",
              intro: "Entre un estímulo y tu respuesta hay un espacio. Ahí vive tu libertad para elegir.",
              question: "¿Qué ganas al pausar unos segundos antes de contestar algo difícil?",
              options: ["Evitas palabras de las que luego te arrepientes", "Pierdes tu opinión", "Siempre dices que sí a todo"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Ese segundo de pausa protege tus relaciones.",
              feedbackAlt: "Pausar te ayuda a hablar desde la calma y no desde el impulso.",
              reflection: "¿En qué situaciones te conviene pausar más antes de hablar?",
              chips: ["Mensajes difíciles 💬", "Discusiones o malentendidos 🗣️", "Decisiones apresuradas ⚖️"]
            },
            {
              icon: "⏳",
              title: "Micro-pausas de bienestar",
              intro: "No necesitas irte de retiro para descansar; 2 minutos de pausa consciente entre tareas ayudan mucho.",
              question: "¿Por qué son útiles las micro-pausas durante el día?",
              options: ["Previenen el agotamiento acumulado", "Hacen que pierdas todo el ritmo", "Solo sirven si estás enfermo"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Las micro-pausas cuidan tu energía sostenida.",
              feedbackAlt: "Pausar un momento evita llegar fundido al final del día.",
              reflection: "¿Qué micro-pausa puedes regalar hoy?",
              chips: ["Estirar hombros y cuello 🧘", "Mirar por la ventana 🌤️", "Cerrar los ojos 1 minuto 😌"]
            },
            {
              icon: "🔇",
              title: "Bajar el ruido mental",
              intro: "Cuando hay demasiado ruido mental, elegir una sola cosa a la vez devuelve orden.",
              question: "¿Qué ayuda cuando sientes saturación mental?",
              options: ["Elegir una sola prioridad inmediata y soltar el resto por ahora", "Intentar resolver diez cosas al tiempo", "Exigirte más velocidad"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Ir de uno en uno alivia la saturación.",
              feedbackAlt: "Enfocarte en un paso a la vez reduce la sobrecarga.",
              reflection: "¿Qué una cosa puedes dejar para después hoy?",
              chips: ["Pendientes no urgentes 📋", "Redes sociales 📵", "Preocupaciones del futuro ☁️"]
            },
            {
              icon: "🍃",
              title: "Volver a tu centro",
              intro: "Volver a tu centro es recordar quién eres más allá del apuro del momento.",
              question: "¿Cuál es una señal de que estás volviendo a tu centro?",
              options: ["Sientes más claridad y menos urgencia ansiosa", "Todo el mundo hace lo que quieres", "No sientes ninguna emoción"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Volver a tu centro se siente como respirar mejor.",
              feedbackAlt: "Estar en tu centro es actuar con calma y coherencia.",
              reflection: "¿Qué te ayuda a sentirte más centrado/a?",
              chips: ["Agradecer 💛", "Estar en silencio 🕯️", "Mover el cuerpo 🚶"]
            }
          ]
        },
        {
          name: "Límites con Amor",
          icon: "🛡️",
          lessons: [
            {
              id: "e2",
              icon: "🛡️",
              title: "Límites con amor",
              intro: "Decir 'no' a lo que te agota es decirte 'sí' a tu salud mental. Un límite sano es claro, respetuoso y no necesita excusas largas.",
              question: "¿Cuál es un ejemplo de límite sano y respetuoso?",
              options: ["Aceptar todo aunque estés agotado y luego resentirte", "\"Gracias por pensar en mí, hoy necesito descansar y no podré asistir\"", "Dejar de responder mensajes por una semana"],
              correctIndex: 1,
              feedbackOk: "¡Excelente! Claro, amable y firme: así se cuida la paz mental.",
              feedbackAlt: "Un límite sano combina claridad y respeto, sin agresividad y sin abandonarte a ti mismo.",
              reflection: "¿En qué área necesitas regalarte un límite amoroso esta semana?",
              chips: ["Menos celular en la noche 📵", "Cuidar mis horarios de descanso 😴", "Decir no sin culpa 🛡️"]
            },
            {
              icon: "🗣️",
              title: "Decir no sin culpa",
              intro: "Sentir un poco de culpa al empezar a poner límites es común, pero no significa que estés haciendo algo malo.",
              question: "¿Qué hacer si sientes culpa al decir 'no' a algo que te agota?",
              options: ["Recordar que cuidar tu energía también es necesario y responsable", "Decir que sí de inmediato por miedo", "Tratar mal a quien te pidió algo"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Cuidarte no es un delito; es responsabilidad.",
              feedbackAlt: "La culpa inicial suele bajar cuando sostienes límites con cariño.",
              reflection: "¿A qué te cuesta decir que no con más frecuencia?",
              chips: ["Compromisos extras 📅", "Revisar trabajo fuera de hora 💻", "Complacer por quedar bien 💛"]
            },
            {
              icon: "⚖️",
              title: "Equilibrio entre dar y recibir",
              intro: "Dar desde el desborde cansa; dar desde un espacio sano y equilibrado nutre.",
              question: "¿Por qué importa cuidar el equilibrio entre dar y recibir?",
              options: ["Para no vaciarte ni caer en el agotamiento o el resentimiento", "Porque no debes ayudar a nadie", "Para llevar cuentas frías"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Un dar sano nace del cuidado propio.",
              feedbackAlt: "Cuando te cuidas, puedes acompañar mejor a los demás.",
              reflection: "¿Cómo está hoy tu balance entre dar y descansar?",
              chips: ["Necesito más descanso 😴", "Estoy en buen equilibrio ⚖️", "Quiero pedir más apoyo 🤝"]
            },
            {
              icon: "🧱",
              title: "Límites claros, no muros fríos",
              intro: "Un límite es una puerta con llave, no un muro de piedra. Pones orden sin cerrar el corazón.",
              question: "¿Cuál es la diferencia entre un límite sano y un muro frío?",
              options: ["El límite cuida con respeto; el muro cierra por enojo o distancia", "Son exactamente lo mismo", "El límite no se comunica"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Qué gran imagen para recordar.",
              feedbackAlt: "Poner límites con afecto protege tu paz sin perder tu humanidad.",
              reflection: "¿Cómo expresas tus límites con mayor calidez?",
              chips: ["Con palabras claras y amables 💬", "A tiempo, antes de cansarme ⏳", "Con calma, sin pelear 🕊️"]
            },
            {
              icon: "🛡️",
              title: "Proteger tu tiempo y espacio",
              intro: "Tu tiempo y tu paz son valiosos. Defenderlos con amor es una forma madura de quererte.",
              question: "¿Qué te ayuda a proteger mejor tu tiempo?",
              options: ["Definir tus prioridades y decir no a lo que no cabe hoy", "Dejar que otros llenen toda tu agenda", "Vivir sin pausas"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Cuidar tu tiempo es cuidar tu vida.",
              feedbackAlt: "Elegir qué entra en tu agenda te devuelve paz.",
              reflection: "¿Qué bloque de tiempo quieres proteger esta semana?",
              chips: ["Mi descanso nocturno 🌙", "Mi tiempo libre 🌿", "Mi espacio de enfoque 🎯"]
            }
          ]
        },
        {
          name: "Cuerpo que Avisa",
          icon: "🌿",
          lessons: [
            {
              icon: "🌿",
              title: "Escuchar las señales del cuerpo",
              intro: "Hombros tensos, nudo en el estómago o cansancio suelen ser avisos tempranos de tu cuerpo.",
              question: "¿Por qué conviene escuchar las señales físicas temprano?",
              options: ["Porque te avisan antes de que el estrés se acumule demasiado", "Porque el cuerpo nunca se equivoca al pedir pausa", "Solo para ir al médico"],
              correctIndex: 0,
              feedbackOk: "¡Así es! El cuerpo habla antes de que la mente lo admita.",
              feedbackAlt: "Atender una señal suave evita llegar a un agotamiento mayor.",
              reflection: "¿Qué nota hoy tu cuerpo en este instante?",
              chips: ["Hombros tensos 🌿", "Ganas de descansar 😴", "Energía tranquila ✨"]
            },
            {
              icon: "🧘",
              title: "Soltar tensión física",
              intro: "Bajar los hombros, aflojar la mandíbula y soltar el aire alivia de inmediato.",
              question: "¿Qué gesto rápido ayuda a soltar tensión física?",
              options: ["Aflojar hombros y mandíbula mientras exhalas lento", "Apretar más los dientes", "Aguantar la respiración"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Un gesto pequeño alivia la tensión.",
              feedbackAlt: "Soltar físicamente también ayuda a aflojar la mente.",
              reflection: "¿En qué parte del cuerpo guardas más tensión?",
              chips: ["Cuello y hombros 🌿", "Mandíbula o frente 😌", "Espalda o estómago 💛"]
            },
            {
              icon: "💧",
              title: "Lo básico que el cuerpo pide",
              intro: "A veces el mal humor o la pesadez tienen que ver con sed, hambre o falta de sueño.",
              question: "¿Qué revisar primero cuando sientes pesadez sin razón clara?",
              options: ["Agua, comida, descanso y pausa", "Criticar tu carácter", "Exigirte rendir más"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Revisar lo básico resuelve muchas molestias.",
              feedbackAlt: "Cuidar agua, descanso y alimento es base de bienestar.",
              reflection: "¿Qué necesita hoy tu cuerpo de forma sencilla?",
              chips: ["Tomar agua 💧", "Dormir mejor 🌙", "Moverme un poco 🚶"]
            },
            {
              icon: "🚶",
              title: "Mover la emoción",
              intro: "Caminar o estirarte unos minutos ayuda a liberar la carga física de una emoción intensa.",
              question: "¿Para qué sirve moverte un poco cuando estás tenso?",
              options: ["Ayuda a liberar energía acumulada y despejar la mente", "Reemplaza toda conversación necesaria", "Solo sirve en el gimnasio"],
              correctIndex: 0,
              feedbackOk: "¡Genial! El movimiento suave despeja.",
              feedbackAlt: "Caminar unos minutos cambia el aire y el ánimo.",
              reflection: "¿Qué movimiento suave disfrutas más?",
              chips: ["Caminar al aire libre 🚶", "Estirarme 🧘", "Bailar o moverme 🎵"]
            },
            {
              icon: "💛",
              title: "Tratar tu cuerpo como aliado",
              intro: "Tu cuerpo te acompaña cada día. Tratarlo con respeto y gratitud cambia tu relación contigo.",
              question: "¿Cómo se ve tratar tu cuerpo como aliado?",
              options: ["Escuchar sus límites y darle descanso y buen trato", "Exigirle sin descanso", "Compararlo con estándares irreales"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Honrar tu cuerpo es cuidar tu hogar.",
              feedbackAlt: "Tu cuerpo merece cuidado, no castigo.",
              reflection: "¿Qué le agradeces hoy a tu cuerpo?",
              chips: ["Sostenerme cada día 💪", "Avisarme cuando me canso 🌿", "Permitirme sentir ✨"]
            }
          ]
        },
        {
          name: "Soltar sin Culpa",
          icon: "🍃",
          lessons: [
            {
              icon: "🍃",
              title: "Soltar lo que ya pasó",
              intro: "Quedarte dándole vueltas a lo que ya ocurrió no lo cambia, pero sí agota tu presente.",
              question: "¿Qué ayuda a soltar un momento del pasado?",
              options: ["Rescatar el aprendizaje, agradecer lo vivido y volver a hoy", "Repasar el error mil veces", "Culparte sin fin"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Aprender y soltar te devuelve el presente.",
              feedbackAlt: "No puedes cambiar ayer, pero sí elegir cómo vives hoy.",
              reflection: "¿Qué situación pasada quieres ir soltando?",
              chips: ["Una crítica vieja 🍃", "Un error del que ya aprendí 🌱", "Expectativas que ya no van conmigo ✨"]
            },
            {
              icon: "🎈",
              title: "No cargar mochilas ajenas",
              intro: "A veces cargamos culpas o problemas que no nos corresponden. Soltarlos es sano.",
              question: "¿Qué significa no cargar mochilas ajenas?",
              options: ["Hacerte cargo de tu parte con amor sin asumir todo lo de los demás", "Ser indiferente a quienes quieres", "No ayudar nunca"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Cada persona tiene su propio camino.",
              feedbackAlt: "Acompañar no es cargar lo que no te toca.",
              reflection: "¿Qué peso ajeno sueles cargar sin darte cuenta?",
              chips: ["Resolver todo por otros 🤝", "Preocuparme por lo que no decido ☁️", "Sentir culpa por el ánimo de otros 💛"]
            },
            {
              icon: "🕊️",
              title: "Perdonarte con suavidad",
              intro: "Soltar la culpa también incluye perdonarte cuando no lo hiciste perfecto.",
              question: "¿Qué aporta perdonarte con suavidad?",
              options: ["Permite aprender y seguir adelante sin carga inútil", "Justifica lastimar a otros", "Hace que no te importe mejorar"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Perdonarte abre espacio para avanzar.",
              feedbackAlt: "La autocompasión te ayuda a corregir sin aplastarte.",
              reflection: "¿Por qué te gustaría darte un perdón suave hoy?",
              chips: ["Por no haber podido con todo 💛", "Por haber dudado 🌱", "Por haberme descuidado un tiempo 🕊️"]
            },
            {
              icon: "🍂",
              title: "Dejar ir como las hojas",
              intro: "Como las hojas que caen en su momento, algunas ideas o etapas cumplen su ciclo.",
              question: "¿Qué te ayuda a cerrar un ciclo con paz?",
              options: ["Agradecer lo que aportó y aceptar el cambio", "Aferrarte por miedo a lo nuevo", "Negar que cambió"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Cerrar con gratitud hace más suave el cambio.",
              feedbackAlt: "Agradecer lo vivido facilita soltar lo que termina.",
              reflection: "¿Qué etapa o idea está cerrando su ciclo en ti?",
              chips: ["Una forma de trabajar 📋", "Una meta antigua 🎯", "Una costumbre que ya no me sirve 🍃"]
            },
            {
              icon: "☀️",
              title: "Hacer espacio a lo nuevo",
              intro: "Cuando sueltas lo que pesa, abres espacio para ideas frescas, calma y gratitud.",
              question: "¿Qué pasa cuando liberas cargas innecesarias?",
              options: ["Tienes más energía y claridad para lo que sí importa", "Te quedas sin nada", "Pierdes tu rumbo"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Soltar abre espacio a lo nuevo.",
              feedbackAlt: "Menos carga innecesaria significa más espacio para vivir.",
              reflection: "¿Qué espacio quieres abrir en tu vida hoy?",
              chips: ["Más calma 🕊️", "Más enfoque ✨", "Más disfrute 💛"]
            }
          ]
        },
        {
          name: "Calma en la Tormenta",
          icon: "⛵",
          lessons: [
            {
              icon: "⛵",
              title: "Ser el ancla en el oleaje",
              intro: "Cuando afuera hay tormenta, tu ancla puede ser tu respiración, tu fe y una palabra serena.",
              question: "¿Qué función cumple un ancla en un momento difícil?",
              options: ["Evita que te arrastre por completo la angustia", "Hace que desaparezca la tormenta al instante", "Te desconecta de todo"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Un ancla te sostiene mientras pasa el oleaje.",
              feedbackAlt: "Tener un ancla sencilla te da estabilidad.",
              reflection: "¿Cuál es tu ancla cuando estás bajo presión?",
              chips: ["Mi respiración 🌬️", "Mi fe y oración 🙏", "Hablar con alguien de confianza 💛"]
            },
            {
              icon: "🌧️",
              title: "No tomar decisiones en caliente",
              intro: "Cuando la emoción está muy alta, esperar a que baje la marea evita decisiones precipitadas.",
              question: "¿Por qué conviene esperar a que baje la intensidad emocional antes de decidir algo grande?",
              options: ["Porque con calma ves más opciones y decides con claridad", "Porque nunca debes decidir", "Porque las emociones no importan"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Decidir con calma da mejores resultados.",
              feedbackAlt: "Darle un respiro a la emoción ayuda a elegir mejor.",
              reflection: "¿Qué decisión prefieres tomar siempre con cabeza fría?",
              chips: ["Responder un conflicto 💬", "Cambios importantes 🧭", "Compromisos grandes 📅"]
            },
            {
              icon: "🛟",
              title: "Pedir ayuda también es valentía",
              intro: "No tienes que resolver cada tormenta a solas. Pedir apoyo es sabiduría.",
              question: "¿Qué significa pedir ayuda en un momento difícil?",
              options: ["Reconocer que mereces apoyo y no tienes que cargar todo solo/a", "Ser débil", "Renunciar a tu esfuerzo"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Pedir ayuda es un acto de cuidado y valentía.",
              feedbackAlt: "Apoyarte en otros es parte sana de vivir en comunidad.",
              reflection: "¿A quién puedes acudir cuando necesitas apoyo?",
              chips: ["A mi familia o pareja 🏡", "A una amistad cercana 🤝", "A un profesional o guía 🧭"]
            },
            {
              icon: "🧭",
              title: "Mirar el siguiente paso claro",
              intro: "En medio de la incertidumbre no necesitas ver todo el mapa; basta con el siguiente paso.",
              question: "¿Qué ayuda cuando no ves todo el panorama claro?",
              options: ["Enfocarte solo en el siguiente paso pequeño y posible", "Paralizarse por no tener todas las respuestas", "Exigirte adivinar el futuro"],
              correctIndex: 0,
              feedbackOk: "¡Genial! El siguiente paso claro te saca del bloqueo.",
              feedbackAlt: "Un paso pequeño y concreto devuelve movimiento.",
              reflection: "¿Cuál es tu siguiente paso sencillo hoy?",
              chips: ["Respirar y ordenar mis ideas 🌿", "Hablar con claridad 💬", "Descansar un poco 🌙"]
            },
            {
              icon: "🌤️",
              title: "Recordar que todo pasa",
              intro: "Ninguna tormenta dura para siempre. Sostener esa certeza suave da aliento.",
              question: "¿Qué te recuerda la frase 'también esto pasará'?",
              options: ["Que los momentos difíciles cambian con el tiempo y el cuidado", "Que no importa lo que hagas", "Que debes ignorar el presente"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Recordar que todo pasa alivia el peso del momento.",
              feedbackAlt: "El cambio es constante; también lo difícil se transforma.",
              reflection: "¿Qué te da aliento en los días más nublados?",
              chips: ["Mi fe y esperanza ✨", "Quienes me quieren 💛", "Saber que sigo avanzando 🌱"]
            }
          ]
        },
        {
          name: "Ternura Propia",
          icon: "🤗",
          lessons: [
            {
              icon: "🤗",
              title: "La voz de la ternura",
              intro: "Hablarle a tu corazón con ternura no es consentir descuidos; es acompañarte con humanidad.",
              question: "¿Qué logra tratarte con ternura cuando estás cansado o triste?",
              options: ["Alivia la dureza interna y te ayuda a recuperarte", "Te vuelve perezoso", "Aumenta la culpa"],
              correctIndex: 0,
              feedbackOk: "¡Así es! La ternura propia sana y acompaña.",
              feedbackAlt: "Tratarte con cariño hace más llevadero cualquier proceso.",
              reflection: "¿Cómo te gustaría que te hablen cuando estás pasando por algo difícil?",
              chips: ["Con comprensión 💛", "Sin juzgarme 🕊️", "Con calma y ánimo 🌱"]
            },
            {
              icon: "🧸",
              title: "Cuidar al niño/a interior",
              intro: "Todos llevamos una parte sensible que busca sentirse segura, escuchada y querida.",
              question: "¿Qué necesita tu parte más sensible cuando hay estrés?",
              options: ["Seguridad, palabras amables y descanso", "Exigencia y crítica dura", "Ser ignorada"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Escuchar tu sensibilidad con cariño da paz.",
              feedbackAlt: "Darle seguridad a tu interior calma la ansiedad.",
              reflection: "¿Qué gesto tierno puedes tener contigo hoy?",
              chips: ["Un abrazo o pausa cálida 🤗", "Escuchar música que me gusta 🎵", "Darme permiso de descansar 🌙"]
            },
            {
              icon: "🌷",
              title: "Celebrar avances suaves",
              intro: "No esperes a la meta final para celebrarte; cada avance suave merece ser notado.",
              question: "¿Por qué celebrar pequeños avances?",
              options: ["Refuerza tu motivación y tu amor propio", "Te hace perder el enfoque", "Solo aplica en cumpleaños"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Celebrar lo pequeño alimenta tu ánimo.",
              feedbackAlt: "Reconocer tus avances te impulsa con alegría.",
              reflection: "¿Qué avance tuyo quieres celebrar hoy?",
              chips: ["Mi constancia 🌱", "Haber dicho 'no' a tiempo 🛡️", "Haber agradecido hoy 💛"]
            },
            {
              icon: "💌",
              title: "Una carta breve para ti",
              intro: "A veces una frase amable escrita para ti mismo/a cambia el ánimo de todo el día.",
              question: "¿Qué es lo más valioso al escribirte una nota amable?",
              options: ["Recordarte tu valor y tu esfuerzo real", "Exigirte más metas", "Compararte con otros"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Recordarte tu valor es muy sanador.",
              feedbackAlt: "Unas palabras bonitas para ti siempre suman.",
              reflection: "¿Qué frase cariñosa te dedicas hoy?",
              chips: ["Estás haciendo lo mejor que puedes hoy 💛", "Mereces paz y alegría ☀️", "Tu camino tiene valor 🌱"]
            },
            {
              icon: "🤗",
              title: "Abrazar tu humanidad",
              intro: "Ser humano es sentir, aprender y avanzar paso a paso. Abrazar tu humanidad te libera.",
              question: "¿Qué significa abrazar tu humanidad?",
              options: ["Aceptar que sientes y aprendes sin exigirte perfección", "Creer que nunca debes sentir malestar", "Culparte por cada detalle"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Abrazar tu humanidad te da mucha paz.",
              feedbackAlt: "No necesitas ser perfecto para ser valioso y querido.",
              reflection: "¿Qué parte de tu humanidad agradeces hoy?",
              chips: ["Mi sensibilidad 💛", "Mis ganas de crecer 🌱", "Mi corazón sincero ✨"]
            }
          ]
        },
        {
          name: "Claridad Interior",
          icon: "🕯️",
          lessons: [
            {
              icon: "🕯️",
              title: "Encender una luz de claridad",
              intro: "Cuando todo parece confuso, escribir o hablar con calma ayuda a ordenar las ideas.",
              question: "¿Qué ayuda a aclarar la mente cuando hay confusión?",
              options: ["Escribir lo que sientes y ordenar qué depende de ti", "Dar vueltas mentales sin parar", "Tomar decisiones por pánico"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Ponerlo en palabras ordena la mente.",
              feedbackAlt: "Sacar las ideas de la cabeza al papel suele dar mucha claridad.",
              reflection: "¿Qué se aclara en ti cuando escribes o reflexionas?",
              chips: ["Lo que realmente quiero 🎯", "Lo que me está quitando paz 🌤️", "Mi siguiente paso 👣"]
            },
            {
              icon: "✍️",
              title: "Escribir para desenredar",
              intro: "El diario es un espacio seguro para vaciar preocupaciones y ver las cosas con más calma.",
              question: "¿Por qué ayuda escribir un diario emocional?",
              options: ["Permite ver patrones y liberar tensión mental", "Obliga a escribir páginas largas", "Solo sirve cuando estás triste"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Escribir ayuda a desenredar.",
              feedbackAlt: "Unas pocas líneas sinceras ya ordenan mucho.",
              reflection: "¿Qué necesitas sacar hoy de tu mente?",
              chips: ["Una inquietud 💭", "Un agradecimiento 💛", "Un deseo de calma 🕊️"]
            },
            {
              icon: "🎯",
              title: "Claridad sobre lo esencial",
              intro: "Tener claro qué es esencial hoy evita dispersarte en urgencias aparentes.",
              question: "¿Cómo saber qué es esencial hoy?",
              options: ["Preguntarte qué aporta más bienestar y avance real", "Hacer todo lo que suene más fuerte", "Postergar siempre lo importante"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Lo esencial se reconoce por su valor real.",
              feedbackAlt: "Elegir lo esencial simplifica tu día.",
              reflection: "¿Qué es lo más esencial para ti en este momento?",
              chips: ["Cuidar mi paz 🕊️", "Avanzar con calma 🌱", "Estar presente con los míos 💛"]
            },
            {
              icon: "🔍",
              title: "Preguntas que abren caminos",
              intro: "Cambiar la pregunta cambia la respuesta. En vez de '¿por qué a mí?', prueba '¿qué puedo hacer ahora?'.",
              question: "¿Qué hace una pregunta constructiva en un momento difícil?",
              options: ["Te devuelve protagonismo y claridad", "Te obliga a fingir", "Niega el problema"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Buenas preguntas abren buenos caminos.",
              feedbackAlt: "Preguntarte qué puedes hacer ahora te da foco.",
              reflection: "¿Qué pregunta te ayuda hoy a ver con más claridad?",
              chips: ["¿Qué necesito hoy? 💛", "¿Qué sí está en mis manos? ✋", "¿Cómo puedo cuidarme mejor? 🌿"]
            },
            {
              icon: "🕯️",
              title: "Claridad serena",
              intro: "La claridad más firme suele llegar cuando dejas de pelear con el momento y respiras.",
              question: "¿Qué favorece una claridad más serena?",
              options: ["La calma, la honestidad contigo y el descanso", "La prisa constante", "La comparación"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! La calma es el mejor terreno para la claridad.",
              feedbackAlt: "Cuando bajas el ruido, ves más claro.",
              reflection: "¿Qué decisión o enfoque ves hoy con más claridad?",
              chips: ["Cuidar mi energía 🔋", "Agradecer más 💛", "Avanzar sin prisa 🌿"]
            }
          ]
        },
        {
          name: "Resiliencia Viva",
          icon: "💪",
          lessons: [
            {
              icon: "💪",
              title: "Volver a levantarte con calma",
              intro: "La resiliencia no es no caer nunca; es levantarte con aprendizaje y cuidado cuando caes.",
              question: "¿Qué define mejor la resiliencia emocional?",
              options: ["Adaptarte, aprender y avanzar tras los retos", "No sentir nunca tristeza ni miedo", "Ser duro con todo el mundo"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Resiliencia es capacidad de seguir con aprendizaje.",
              feedbackAlt: "Caer y volver a levantarte con cuidado es parte de crecer.",
              reflection: "¿En qué momento demostraste resiliencia en tu vida?",
              chips: ["Al superar un cambio difícil 🌱", "Al seguir adelante con fe ✨", "Al pedir ayuda y recomponerme 🤝"]
            },
            {
              icon: "🌱",
              title: "Raíces firmes y flexibles",
              intro: "El bambú se dobla con el viento pero no se quiebra. La flexibilidad emocional te protege.",
              question: "¿Por qué ayuda ser flexible ante los planes que cambian?",
              options: ["Reduce la frustración y te permite ajustar el rumbo", "Significa no tener metas", "Te hace perder tus valores"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! La flexibilidad cuida tu paz.",
              feedbackAlt: "Ajustar el plan sin perder tu rumbo es gran sabiduría.",
              reflection: "¿Dónde te conviene ser un poco más flexible hoy?",
              chips: ["En mis horarios ⏰", "En cómo salen las cosas 🔄", "En mis expectativas 🌤️"]
            },
            {
              icon: "🔋",
              title: "Recargar después del esfuerzo",
              intro: "Después de un esfuerzo grande viene la recarga. Descansar también es parte de ser resiliente.",
              question: "¿Qué pasa si ignoras la recarga tras un esfuerzo fuerte?",
              options: ["Te expones al agotamiento y la irritabilidad", "Rindes mejor indefinidamente", "No afecta tu ánimo"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Recargar es parte del ciclo saludable.",
              feedbackAlt: "El descanso sostiene tu resiliencia a largo plazo.",
              reflection: "¿Cómo recargas tu energía cuando te sientes agotado/a?",
              chips: ["Durmiendo bien 😴", "Estando en silencio 🌿", "Haciendo algo que me gusta 💛"]
            },
            {
              icon: "🌟",
              title: "Honrar tus cicatrices y logros",
              intro: "Cada prueba superada habla de tu fuerza. Honra lo que has atravesado.",
              question: "¿Qué ganas al reconocer las pruebas que ya superaste?",
              options: ["Confianza en que puedes atravesar lo que venga", "Orgullo frío", "Olvidar lo aprendido"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Recordar lo superado da confianza real.",
              feedbackAlt: "Ya has superado muchas cosas; eso habla de tu fuerza.",
              reflection: "¿Qué logro o superación tuya admiras hoy?",
              chips: ["Seguir de pie 💪", "Cuidar a los míos 💛", "No rendirme en lo importante ✨"]
            },
            {
              icon: "💪",
              title: "Resiliencia con corazón",
              intro: "Ser fuerte no significa endurecerte; puedes ser firme por fuera y tierno/a por dentro.",
              question: "¿Cómo se ve una resiliencia con corazón?",
              options: ["Firmeza para avanzar y ternura para cuidarte", "Frialdad ante todo", "Exigencia sin fin"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Firmeza con ternura es una combinación poderosa.",
              feedbackAlt: "Puedes avanzar con fuerza sin perder tu sensibilidad.",
              reflection: "¿Qué te da fuerza hoy sin perder tu ternura?",
              chips: ["Mi gratitud 💛", "Mi propósito 🌱", "Mi paz interior 🕊️"]
            }
          ]
        },
        {
          name: "Equilibrio Sereno",
          icon: "⚖️",
          lessons: [
            {
              icon: "⚖️",
              title: "Armonizar tus días",
              intro: "El equilibrio emocional no es un estado fijo; es ir ajustando con cariño lo que necesitas cada día.",
              question: "¿Cómo se construye el equilibrio en la vida diaria?",
              options: ["Haciendo pequeños ajustes conscientes según cómo te sientes", "Esperando que todo esté siempre igual", "Exigiéndote lo mismo sin importar tu energía"],
              correctIndex: 0,
              feedbackOk: "¡Así es! El equilibrio se ajusta día a día.",
              feedbackAlt: "Escucharte y ajustar tu ritmo mantiene el equilibrio.",
              reflection: "¿Qué ajuste pequeño te daría más equilibrio hoy?",
              chips: ["Bajar un poco el ritmo 🍃", "Hacer una pausa de gratitud 💛", "Dormir a buena hora 🌙"]
            },
            {
              icon: "⚖️",
              title: "Vida personal, trabajo y descanso",
              intro: "Cuando una sola área ocupa todo el espacio, el ánimo suele resentirse.",
              question: "¿Por qué importa cuidar distintas áreas de tu vida?",
              options: ["Porque tu bienestar depende de varios apoyos, no de uno solo", "Porque debes descuidar tus deberes", "No tiene importancia"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Cuidar varias áreas da estabilidad.",
              feedbackAlt: "Un equilibrio sano sostiene mejor tu bienestar integral.",
              reflection: "¿Qué área de tu vida necesita más atención esta semana?",
              chips: ["Mi descanso y salud 🌿", "Mis afectos y vínculos 💛", "Mi tiempo personal ✨"]
            },
            {
              icon: "🕊️",
              title: "Serenidad en lo cotidiano",
              intro: "La serenidad se entrena cuando eliges responder con calma en las pequeñas cosas.",
              question: "¿Cuál es una práctica diaria de serenidad?",
              options: ["Respirar, agradecer y elegir tus palabras con calma", "Vivir en tensión constante", "Reaccionar sin pausa"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Lo cotidiano es el mejor gimnasio de serenidad.",
              feedbackAlt: "Pequeños gestos serenos construyen un carácter más calmado.",
              reflection: "¿En qué momento cotidiano quieres practicar más serenidad?",
              chips: ["Al iniciar el día ☀️", "En el trabajo o estudio 💻", "Al cerrar la noche 🌙"]
            },
            {
              icon: "💛",
              title: "Amabilidad como brújula",
              intro: "Cuando no sepas qué hacer, pregúntate: ¿qué sería lo más amable conmigo y con los demás?",
              question: "¿Qué pasa cuando usas la amabilidad como brújula?",
              options: ["Tomas decisiones más humanas y tranquilas", "Pierdes claridad", "Te vuelves débil"],
              correctIndex: 0,
              feedbackOk: "¡Genial! La amabilidad siempre orienta bien.",
              feedbackAlt: "Elegir con amabilidad suele traer paz.",
              reflection: "¿Cómo puedes ser más amable hoy?",
              chips: ["Conmigo mismo/a 💛", "Con quien me rodea 🤝", "Con mis tiempos ⏳"]
            },
            {
              icon: "⚖️",
              title: "Cierre del universo emocional",
              intro: "Has completado las 10 burbujas de Bienestar Emocional. Cada paso suma a tu calma y madurez interior.",
              question: "¿Qué te llevas de este universo de Bienestar Emocional?",
              options: ["Herramientas para nombrar, pausar, poner límites y cuidarme con amor", "Que las emociones no importan", "Que debo estar solo/a"],
              correctIndex: 0,
              feedbackOk: "¡Felicitaciones! Ya puedes avanzar cuando estés listo/a.",
              feedbackAlt: "Llevarte estas prácticas te ayudará en cualquier etapa.",
              reflection: "¿Qué hábito emocional quieres mantener vivo cada semana?",
              chips: ["Nombrar lo que siento 🌤️", "Hacer pausas conscientes 🌬️", "Poner límites con amor 🛡️"]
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
      guide: "Los grandes cambios nacen de hábitos diminutos repetidos con constancia. En este universo recorrerás 10 burbujas independientes con 5 lecciones cada una para construir rutinas sostenibles y llenas de bienestar.",
      chestReward: 50,
      bubbles: [
        {
          name: "Amanecer Ligero",
          icon: "💧",
          lessons: [
            {
              id: "h1",
              icon: "💧",
              title: "Ritual de inicio de día",
              intro: "Los primeros 15 minutos al despertar programan tu ritmo mental. Beber agua, estirarte y agradecer antes de ver redes sociales marca la diferencia.",
              question: "¿Por qué conviene empezar con un hábito pequeño de 2 minutos?",
              options: ["Porque reduce la fricción y facilita mantener la constancia diaria", "Porque los hábitos grandes nunca funcionan", "Para terminar rápido y no volver a hacerlo"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Lo pequeño y constante vence siempre a lo intenso pero pasajero.",
              feedbackAlt: "La clave de Duolingo y del bienestar es la misma: pasos pequeños cada día construyen resultados enormes.",
              reflection: "¿Cuál será tu primer micro-hábito mañana al despertar?",
              chips: ["Tomar un vaso de agua 💧", "Agradecer 3 cosas ☀️", "Estirarme 2 minutos 🧘"]
            },
            {
              icon: "☀️",
              title: "Luz y aire de la mañana",
              intro: "Abrir la ventana, recibir luz natural y respirar aire fresco ayuda a despertar con más vitalidad.",
              question: "¿Qué ayuda al despertar en los primeros minutos?",
              options: ["Luz natural, agua y un respiro consciente", "Revisar noticias estresantes de inmediato", "Quedarse pegado al teléfono en la cama"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Empezar con luz y calma activa mejor tu día.",
              feedbackAlt: "Un inicio sencillo y luminoso marca una gran diferencia.",
              reflection: "¿Qué harás mañana en los primeros 5 minutos al despertar?",
              chips: ["Tomar agua 💧", "Abrir la ventana y respirar ☀️", "Agradecer en silencio 💛"]
            },
            {
              icon: "📵",
              title: "Mañana sin pantallas al inicio",
              intro: "Darle unos minutos a tu mente antes de ver notificaciones evita empezar el día reactivo.",
              question: "¿Por qué conviene postergar un poco las redes al despertar?",
              options: ["Para proteger tu calma y enfoque antes del ruido externo", "Porque los teléfonos son malos siempre", "Para no enterarte de nada"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Proteger tu inicio cuida tu paz.",
              feedbackAlt: "Empezar sin ruido externo te da mayor control de tu día.",
              reflection: "¿Cuántos minutos sin pantalla quieres probar al despertar?",
              chips: ["5 minutos 📵", "10 minutos ⏳", "Hasta terminar mi desayuno ☕"]
            },
            {
              icon: "🎯",
              title: "Una intención clara para hoy",
              intro: "Elegir una intención o prioridad principal ayuda a no dispersarte.",
              question: "¿Qué ventaja tiene definir una prioridad clara en la mañana?",
              options: ["Le da rumbo a tu energía y evita sentir que el día se fue sin avanzar", "Hace que no puedas hacer nada más", "Solo sirve en el trabajo"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Una intención clara ordena tu día.",
              feedbackAlt: "Saber qué es lo más importante hoy facilita avanzar.",
              reflection: "¿Cuál es tu intención principal para hoy?",
              chips: ["Avanzar con calma 🌿", "Cumplir lo clave 🎯", "Cuidar mi bienestar 💛"]
            },
            {
              icon: "💧",
              title: "Hidratar cuerpo y ánimo",
              intro: "Un vaso de agua al empezar el día es un gesto simple que despierta tu cuerpo con suavidad.",
              question: "¿Qué hace tan práctico el hábito de tomar agua al despertar?",
              options: ["Es fácil, rápido y apoya tu hidratación diaria", "Cuesta mucho dinero", "Requiere horas de preparación"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Lo simple y fácil es lo más fácil de sostener.",
              feedbackAlt: "Empezar por lo fácil ayuda a construir constancia.",
              reflection: "¿Cómo te recordarás tomar agua al iniciar el día?",
              chips: ["Dejando el vaso listo en la noche 💧", "Asociándolo a agradecer ☀️", "Poniéndolo a la vista 👀"]
            }
          ]
        },
        {
          name: "Energía en Movimiento",
          icon: "🧘",
          lessons: [
            {
              icon: "🧘",
              title: "Estiramientos que despiertan",
              intro: "Estirar el cuerpo un par de minutos libera rigidez y activa la circulación.",
              question: "¿Cuánto tiempo necesitas para un estiramiento útil en medio del día?",
              options: ["Entre 2 y 5 minutos", "Una hora obligatoria", "Solo una vez al mes"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Pocos minutos de movimiento ya ayudan.",
              feedbackAlt: "Un estiramiento breve es fácil de hacer en cualquier lugar.",
              reflection: "¿En qué momento del día te estirás mejor?",
              chips: ["Al despertar ☀️", "A media tarde 🌤️", "Después de estar sentado/a 🧘"]
            },
            {
              icon: "🚶",
              title: "Caminar con propósito",
              intro: "Una caminata corta despeja la mente, activa el cuerpo y cambia el aire.",
              question: "¿Qué beneficio tiene caminar unos minutos al día?",
              options: ["Ayuda a despejar la mente y activar la energía", "Solo sirve si corres maratones", "No aporta al bienestar"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Caminar es un hábito accesible y poderoso.",
              feedbackAlt: "Unos minutos de caminata refrescan el ánimo.",
              reflection: "¿Dónde te gustaría hacer una caminata corta?",
              chips: ["Por mi barrio o parque 🌳", "Dentro de casa u oficina 🚶", "A la luz del día ☀️"]
            },
            {
              icon: "🪑",
              title: "Romper el sedentarismo",
              intro: "Estar mucho tiempo sentado cansa el cuerpo. Levantarte un momento renueva tu energía.",
              question: "¿Qué hacer si llevas horas sentado/a?",
              options: ["Ponerse de pie, estirarse y respirar un momento", "Ignorar el cansancio hasta la noche", "Encorvarse más"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Levantarte un momento renueva tu energía.",
              feedbackAlt: "Cambiar de postura cada tanto alivia el cuerpo.",
              reflection: "¿Qué alarma o señal usarás para levantarte a estirarte?",
              chips: ["Cada hora de trabajo ⏰", "Al terminar una tarea ✅", "Cuando sienta rigidez 🌿"]
            },
            {
              icon: "💃",
              title: "Movimiento con alegría",
              intro: "Moverte no tiene que ser un castigo; puede ser disfrutar una canción o estirarte con gusto.",
              question: "¿Qué ayuda a sostener el movimiento en el tiempo?",
              options: ["Elegir formas de moverte que disfrutes", "Hacer algo que detestas", "Exigirte sin descanso"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Lo que disfrutas se vuelve hábito más fácil.",
              feedbackAlt: "Disfrutar el movimiento hace que quieras volver a hacerlo.",
              reflection: "¿Qué tipo de movimiento disfrutas más?",
              chips: ["Caminar 🚶", "Estiramientos suaves 🧘", "Bailar o moverme al ritmo 🎵"]
            },
            {
              icon: "⚡",
              title: "Energía que se cuida",
              intro: "La energía diaria no se trata solo de café; también se cuida con movimiento y pausas.",
              question: "¿Cuál es una clave para mantener energía estable?",
              options: ["Alternar esfuerzo con movimiento suave y descanso", "Vivir al límite sin pausas", "Saltarse comidas y sueño"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Alternar ritmo y descanso sostiene la energía.",
              feedbackAlt: "Cuidar tus ciclos evita el bajón brusco.",
              reflection: "¿Cómo cuidas hoy tu energía física?",
              chips: ["Moviéndome un poco 🚶", "Hidratándome 💧", "Descansando a tiempo 😴"]
            }
          ]
        },
        {
          name: "Enfoque sin Ruido",
          icon: "🎯",
          lessons: [
            {
              icon: "🎯",
              title: "Una tarea a la vez",
              intro: "Saltar de una cosa a otra fragmenta tu atención y te hace sentir más cansado.",
              question: "¿Qué pasa cuando intentas hacer varias cosas complejas a la vez?",
              options: ["Pierdes foco y tardas más en avanzar bien", "Avanzas siempre el doble", "No cometes errores"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Ir de a una cosa da más foco y calidad.",
              feedbackAlt: "Concentrarte en una sola tarea reduce el desgaste.",
              reflection: "¿Qué tarea quieres terminar hoy con enfoque?",
              chips: ["Mi pendiente más importante 🎯", "Una lectura o estudio 📖", "Ordenar mi espacio ✨"]
            },
            {
              icon: "🔕",
              title: "Silenciar distracciones",
              intro: "Silenciar notificaciones por un bloque corto de tiempo protege tu concentración.",
              question: "¿Qué ayuda a concentrarte mejor durante 20 minutos?",
              options: ["Silenciar alertas innecesarias mientras avanzas", "Tener todas las pestañas y chats abiertos", "Revisar el teléfono cada minuto"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Menos interrupciones significan mejor enfoque.",
              feedbackAlt: "Un bloque corto sin alertas rinde mucho más.",
              reflection: "¿Qué distracción apagas cuando necesitas concentrarte?",
              chips: ["Notificaciones del celular 🔕", "Ruido o distracciones de pantalla 💻", "Mensajes no urgentes 💬"]
            },
            {
              icon: "⏱️",
              title: "Bloques cortos de atención",
              intro: "Trabajar en bloques cortos con descansos breves mantiene tu mente fresca.",
              question: "¿Por qué funcionan bien los bloques cortos de enfoque?",
              options: ["Porque la mente se concentra mejor cuando sabe que habrá pausa", "Porque son aburridos", "Porque no requieren atención"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Saber que habrá pausa ayuda a enfocarte.",
              feedbackAlt: "Bloques cortos y claros evitan la fatiga mental.",
              reflection: "¿De cuántos minutos te funciona mejor un bloque de enfoque?",
              chips: ["15 a 25 minutos ⏱️", "45 minutos 🎯", "Depende de la tarea 🔄"]
            },
            {
              icon: "📝",
              title: "Anotar para no olvidar",
              intro: "Si llega una idea o pendiente mientras trabajas, anótalo rápido y vuelve a lo tuyo.",
              question: "¿Qué hacer si aparece un pendiente mientras estás concentrado?",
              options: ["Anotarlo en 5 segundos y seguir con tu tarea actual", "Cambiar de tarea de inmediato", "Confiar solo en la memoria"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Anotarlo libera la mente sin romper el foco.",
              feedbackAlt: "Tener una nota rápida evita perder ideas sin distraerte.",
              reflection: "¿Dónde anotas tus ideas rápidas?",
              chips: ["En mi cuaderno o diario 📓", "En una nota del teléfono 📝", "En una lista del día 📋"]
            },
            {
              icon: "🎯",
              title: "Terminar con satisfacción",
              intro: "Completar una tarea enfocada genera satisfacción y buen impulso para lo que sigue.",
              question: "¿Qué te ayuda a cerrar mejor una tarea?",
              options: ["Marcarla como lista y tomar un breve respiro", "Empezar otra antes de cerrar", "Criticar detalles menores sin parar"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Reconocer lo terminado da buen impulso.",
              feedbackAlt: "Cerrar bien una tarea te da sensación de avance.",
              reflection: "¿Qué logro de enfoque quieres completar hoy?",
              chips: ["Terminar una lección ✅", "Resolver un pendiente 🎯", "Mantener mi calma 🌿"]
            }
          ]
        },
        {
          name: "Nutrición Consciente",
          icon: "🥗",
          lessons: [
            {
              icon: "🥗",
              title: "Comer sin prisa",
              intro: "Comer despacio favorece la digestión y te ayuda a notar cuándo estás satisfecho.",
              question: "¿Qué beneficio tiene comer con más calma?",
              options: ["Mejora la digestión y la conexión con las señales de saciedad", "Hace que la comida sea menos rica", "Solo sirve los fines de semana"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Comer despacio cuida tu cuerpo.",
              feedbackAlt: "Masticar y disfrutar con calma hace bien.",
              reflection: "¿Qué comida puedes disfrutar hoy con más calma?",
              chips: ["El desayuno ☀️", "El almuerzo 🍽️", "La cena ligera 🌙"]
            },
            {
              icon: "🍏",
              title: "Sumar color y frescura",
              intro: "Añadir frutas, verduras o alimentos frescos a tu día suma nutrientes y vitalidad.",
              question: "¿Cómo empezar a mejorar la alimentación sin complicarte?",
              options: ["Sumando un alimento fresco o saludable en vez de vivir a dieta restrictiva", "Prohibiéndote todo de golpe", "Saltándote comidas"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Sumar lo bueno es un paso amable y sostenible.",
              feedbackAlt: "Agregar frescura a tus comidas es fácil y positivo.",
              reflection: "¿Qué alimento fresco disfrutas incluir?",
              chips: ["Frutas 🍓", "Ensaladas o verduras 🥗", "Agua o infusiones 💧"]
            },
            {
              icon: "🚰",
              title: "Tener agua cerca",
              intro: "Tener una botella o vaso de agua a la vista facilita beber más durante el día.",
              question: "¿Qué facilita tomar suficiente agua a diario?",
              options: ["Tenerla a la mano y tomar pequeños sorbos durante el día", "Esperar a tener sed extrema", "No tener agua cerca"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Tenerla cerca hace el hábito natural.",
              feedbackAlt: "Pequeños sorbos frecuentes son fáciles de mantener.",
              reflection: "¿Cómo harás más fácil tomar agua hoy?",
              chips: ["Tener mi vaso o termo cerca 💧", "Tomar un vaso antes de cada comida 🍽️", "Acompañarlo con limón o menta 🍋"]
            },
            {
              icon: "🍽️",
              title: "Escuchar hambre real vs ansiedad",
              intro: "A veces buscamos comida por cansancio o estrés. Preguntarte qué sientes ayuda a cuidarte.",
              question: "¿Qué hacer si sientes ganas de comer por estrés o aburrimiento?",
              options: ["Preguntarte qué necesitas realmente y probar una pausa o agua primero", "Castigarte por sentirlo", "Comer sin notar nada"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Distinguir qué necesitas te da libertad.",
              feedbackAlt: "Hacer una pausa breve ayuda a escuchar mejor a tu cuerpo.",
              reflection: "¿Qué sueles hacer cuando sientes ganas de picar por tensión?",
              chips: ["Respirar y tomar agua 💧", "Cambiar de actividad 🌿", "Anotar lo que siento ✍️"]
            },
            {
              icon: "🥗",
              title: "Nutrirse con gratitud",
              intro: "Agradecer tus alimentos y elegir con cariño es una forma diaria de quererte.",
              question: "¿Cuál es una actitud sana hacia la alimentación?",
              options: ["Equilibrio, disfrute y gratitud sin culpa", "Culpa constante por cada bocado", "Excesos sin medida"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Equilibrio y gratitud son una gran fórmula.",
              feedbackAlt: "Cuidarte sin culpa hace el hábito duradero.",
              reflection: "¿Qué agradeces hoy de tu alimentación?",
              chips: ["Tener comida en mi mesa 🍲", "Poder elegir bien 🥗", "Compartir con otros 💛"]
            }
          ]
        },
        {
          name: "Pausas que Suman",
          icon: "⏸️",
          lessons: [
            {
              icon: "⏸️",
              title: "El descanso no es pereza",
              intro: "Descansar es necesario para recuperar energía, creatividad y buen trato.",
              question: "¿Por qué el descanso es parte del rendimiento y el bienestar?",
              options: ["Porque permite que la mente y el cuerpo se recuperen", "Porque es perder el tiempo", "Solo sirve cuando estás exhausto"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Descansar es cuidar tu motor.",
              feedbackAlt: "Sin descanso, todo cuesta más y se disfruta menos.",
              reflection: "¿Qué creencia tenías sobre descansar y quieres cambiar?",
              chips: ["Que descansar es perder tiempo ⏳", "Que debo estar ocupado/a siempre 📋", "Que no merezco pausar 💛"]
            },
            {
              icon: "🌿",
              title: "Pausas activas o tranquilas",
              intro: "Según tu día, una pausa puede ser estirarte o simplemente sentarte en silencio.",
              question: "¿Cómo elegir el tipo de pausa que necesitas?",
              options: ["Según tu energía: movimiento si estás tenso, calma si estás agotado", "Siempre igual sin mirar cómo estás", "Nunca pausar"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Adaptar la pausa a tu estado es muy sabio.",
              feedbackAlt: "Escuchar lo que te pide el momento hace mejor la pausa.",
              reflection: "¿Qué tipo de pausa te pide hoy tu día?",
              chips: ["Calma y silencio 🕯️", "Estiramiento y aire 🌿", "Una charla ligera 😊"]
            },
            {
              icon: "📅",
              title: "Agendar tu pausa",
              intro: "Lo que se agenda tiene más probabilidad de cumplirse. Reserva un espacio corto para ti.",
              question: "¿Por qué ayuda reservar un momento corto para pausar?",
              options: ["Porque evita que el día se llene sin dejarte aire", "Porque vuelve rígida tu vida", "No tiene efecto"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Reservar una pausa protege tu espacio.",
              feedbackAlt: "Un hueco de 5 a 10 minutos ya se nota.",
              reflection: "¿A qué hora puedes agendar una pausa hoy?",
              chips: ["En la tarde 🌤️", "Después de una tarea larga 🎯", "Antes de cerrar la jornada 🌇"]
            },
            {
              icon: "☕",
              title: "Disfrutar el intermedio",
              intro: "Los intermedios entre actividades también son vida. No los vivas solo esperando terminar.",
              question: "¿Cómo aprovechar mejor un intermedio corto?",
              options: ["Estar presente en ese respiro con gratitud", "Preocuparte por lo que sigue sin disfrutar la pausa", "Revisar cosas que te estresan"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Habitar el intermedio da paz.",
              feedbackAlt: "Cada respiro cuenta cuando estás presente.",
              reflection: "¿Qué te gusta hacer en un intermedio breve?",
              chips: ["Tomar algo rico ☕", "Mirar el cielo o las plantas 🌿", "Sonreír y respirar 😊"]
            },
            {
              icon: "⏸️",
              title: "Pausar a tiempo",
              intro: "Pausar antes de agotarte es una habilidad de cuidado muy valiosa.",
              question: "¿Cuál es una buena señal para pausar a tiempo?",
              options: ["Notar impaciencia, cansancio o falta de foco", "Esperar a enfermarte", "No notar nada"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Notar la señal a tiempo te cuida mucho.",
              feedbackAlt: "Pausar antes de fundirte te ahorra desgaste.",
              reflection: "¿Qué señal te avisa que es hora de pausar?",
              chips: ["Suspiros o tensión 🌬️", "Irritabilidad leve 🌤️", "Pesadez en los ojos 😴"]
            }
          ]
        },
        {
          name: "Constancia Suave",
          icon: "🌱",
          lessons: [
            {
              icon: "🌱",
              title: "Constancia sin rigidez",
              intro: "Ser constante no significa ser rígido. Si un día fallas, retomas con suavidad sin abandonarte.",
              question: "¿Qué pasa si un día no cumples tu hábito como querías?",
              options: ["Retomas al día siguiente con calma y sin culpa", "Tiras todo por la borda", "Te castigas"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Retomar con suavidad es la verdadera constancia.",
              feedbackAlt: "Lo importante es volver a empezar sin rendirte.",
              reflection: "¿Qué te ayuda a retomar un hábito cuando lo interrumpes?",
              chips: ["Empezar con algo muy pequeño 🌱", "Recordar por qué me hace bien 💛", "No juzgarme 🕊️"]
            },
            {
              icon: "🧩",
              title: "Unir un hábito a otro",
              intro: "Anclar un hábito nuevo a uno que ya haces (como cepillarte o tomar café) facilita recordarlo.",
              question: "¿Qué es anclar un hábito a una rutina existente?",
              options: ["Hacerlo justo después de algo que ya haces todos los días", "Depender solo de la suerte", "Complicarlo con muchos pasos"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Anclar hábitos facilita mucho recordarlo.",
              feedbackAlt: "Unir lo nuevo a lo que ya haces es muy práctico.",
              reflection: "¿A qué rutina diaria unirías un hábito nuevo?",
              chips: ["Al tomar mi primera bebida ☕", "Al lavarme los dientes o manos 💧", "Al acostarme 🌙"]
            },
            {
              icon: "📉",
              title: "La regla del mínimo viable",
              intro: "En días difíciles, haz la versión mínima del hábito en vez de cero.",
              question: "¿Qué es la versión mínima de un hábito?",
              options: ["Hacerlo en versión corta o sencilla en días de poca energía", "Hacer el doble siempre", "Abandonarlo"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Hacer lo mínimo mantiene viva la cadena.",
              feedbackAlt: "Un paso mínimo en un día difícil sigue sumando.",
              reflection: "¿Cuál es la versión mínima de tu hábito favorito?",
              chips: ["Agradecer 1 cosa en vez de 3 💛", "Estirarme 1 minuto 🧘", "Escribir 1 línea en el diario ✍️"]
            },
            {
              icon: "📈",
              title: "Ver el progreso acumulado",
              intro: "Un día parece poco, pero semanas de pequeños pasos construyen un cambio real.",
              question: "¿Por qué conviene mirar tu progreso a lo largo de las semanas?",
              options: ["Porque muestra el valor real de los pasos pequeños acumulados", "Para compararte con otros", "No sirve para motivarse"],
              correctIndex: 0,
              feedbackOk: "¡Genial! El progreso acumulado da mucho ánimo.",
              feedbackAlt: "Mirar varias semanas juntas revela tu constancia.",
              reflection: "¿Qué hábito has logrado sostener mejor últimamente?",
              chips: ["Entrar a mi práctica diaria 🌟", "Agradecer más 💛", "Cuidar mis pausas 🌿"]
            },
            {
              icon: "🌱",
              title: "Ritmo propio y sostenible",
              intro: "Tu ritmo no tiene que parecerse al de nadie más. Lo importante es que puedas sostenerlo.",
              question: "¿Qué hace que un hábito sea sostenible?",
              options: ["Que se adapte a tu vida real y te haga bien", "Que sea extremo y agotador", "Que dependa de un ánimo perfecto"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Un hábito sostenible acompaña tu vida real.",
              feedbackAlt: "Lo que encaja con tu realidad dura más.",
              reflection: "¿Qué hace sostenible tu rutina actual?",
              chips: ["Su sencillez ✨", "Mi motivación real 💛", "El apoyo de mi entorno 🤝"]
            }
          ]
        },
        {
          name: "Espacio Ordenado",
          icon: "✨",
          lessons: [
            {
              icon: "✨",
              title: "Orden que despeja la mente",
              intro: "Un entorno despejado suele facilitar el enfoque y reducir la sensación de saturación.",
              question: "¿Cómo empezar a ordenar si ves mucho desorden?",
              options: ["Por un rincón pequeño o por 3 minutos", "Queriendo ordenar toda la casa en un minuto sin descansar", "Frustrándote"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Empezar por un rincón pequeño es lo más fácil.",
              feedbackAlt: "Un espacio pequeño ordenado ya se nota.",
              reflection: "¿Qué rincón pequeño te gustaría despejar hoy?",
              chips: ["Mi escritorio o mesa ✨", "Mi espacio de descanso 🛏️", "Mi área de trabajo 💻"]
            },
            {
              icon: "🗂️",
              title: "Cada cosa en su lugar",
              intro: "Dejar lo que usas en su sitio ahorra tiempo y evita buscar cosas apurado.",
              question: "¿Qué hábito ahorra tiempo cada mañana?",
              options: ["Dejar listo en la noche lo que usarás al despertar", "Buscar todo a las carreras", "Acumular pendientes"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Preparar un detalle en la noche ayuda mucho.",
              feedbackAlt: "Dejar algo listo la noche anterior alivia la mañana.",
              reflection: "¿Qué puedes dejar listo hoy para mañana?",
              chips: ["Mi ropa o bolso 🎒", "Mi vaso con agua 💧", "Mi prioridad del día 🎯"]
            },
            {
              icon: "💻",
              title: "Orden digital ligero",
              intro: "Cerrar pestañas o limpiar archivos innecesarios también ayuda a trabajar con menos ruido.",
              question: "¿Qué ayuda a tener un espacio digital más ligero?",
              options: ["Cerrar pestañas que ya no usas y limpiar pendientes", "Tener decenas de ventanas abiertas todo el día", "No revisar nada nunca"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! El orden digital también da calma.",
              feedbackAlt: "Menos pantallas y pestañas abiertas ayudan a concentrarte.",
              reflection: "¿Qué orden digital puedes hacer en 2 minutos?",
              chips: ["Cerrar pestañas sobrantes 💻", "Limpiar notas o archivos 📁", "Silenciar grupos ruidosos 🔕"]
            },
            {
              icon: "🌿",
              title: "Agradecer lo que conservas",
              intro: "Ordenar también es una ocasión para agradecer lo que usas y soltar lo que ya no aporta.",
              question: "¿Qué actitud ayuda al ordenar tus pertenencias?",
              options: ["Agradecer lo útil y soltar lo que ya no sirve", "Apegarse a todo sin revisar", "Criticar cada compra pasada"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Ordenar con gratitud es muy liberador.",
              feedbackAlt: "Quedarte con lo que sirve y agradeces simplifica tu espacio.",
              reflection: "¿Qué agradeces de tu espacio actual?",
              chips: ["Que me da respiro 🌿", "Que tiene lo necesario ✨", "Que puedo cuidarlo 💛"]
            },
            {
              icon: "✨",
              title: "Ambiente que acompaña tu bienestar",
              intro: "Tu entorno influye en tu estado de ánimo. Cuidarlo es cuidarte.",
              question: "¿Cómo puede tu espacio apoyar un buen hábito?",
              options: ["Teniendo a la vista lo que te ayuda y lejos lo que te distrae", "Dejando todo desordenado", "Sin importar el ambiente"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Preparar tu entorno facilita tus hábitos.",
              feedbackAlt: "Un entorno amable hace más fácil elegir bien.",
              reflection: "¿Qué pondrás a la vista para recordar tu hábito?",
              chips: ["Mi agua o fruta 💧", "Mi diario de gratitud 📖", "Una frase inspiradora ✨"]
            }
          ]
        },
        {
          name: "Desconexión Sana",
          icon: "📵",
          lessons: [
            {
              icon: "📵",
              title: "Poner límites a las pantallas",
              intro: "Estar conectado todo el día cansa la vista y la mente. Desconectarte un rato devuelve presencia.",
              question: "¿Qué ayuda a reducir el cansancio por pantallas?",
              options: ["Hacer pausas sin mirar celulares ni monitores", "Mirar pantallas hasta quedarte dormido", "Subir el brillo al máximo a oscuras"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Pausas sin pantallas descansan la vista y la mente.",
              feedbackAlt: "Alejarte un momento de las pantallas refresca tu atención.",
              reflection: "¿Cuándo sientes más cansancio por pantallas?",
              chips: ["En la noche 🌙", "Después de trabajar 💻", "Al pasar mucho tiempo en redes 📱"]
            },
            {
              icon: "👀",
              title: "Descansar la mirada",
              intro: "Mirar a lo lejos o cerrar los ojos por un momento alivia la fatiga visual.",
              question: "¿Qué hacer si sientes la vista cansada frente a una pantalla?",
              options: ["Apartar la mirada, parpadear y descansar un momento", "Acercarte más a la pantalla", "Forzar la vista sin parar"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Descansar la mirada es un hábito muy sano.",
              feedbackAlt: "Apartar la vista un momento alivia bastante.",
              reflection: "¿Qué haces para descansar tu mirada?",
              chips: ["Mirar a lo lejos 🌤️", "Cerrar los ojos un rato 😌", "Tomar aire afuera 🌿"]
            },
            {
              icon: "🌙",
              title: "Apagar pantallas antes de dormir",
              intro: "Bajar las pantallas antes de acostarte ayuda a que tu mente baje el ritmo para dormir.",
              question: "¿Por qué conviene soltar el celular antes de dormir?",
              options: ["Para facilitar que tu mente descanse sin estímulos constantes", "Porque no sirve para nada", "Para despertar más ansioso"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Soltar pantallas antes de dormir favorece el descanso.",
              feedbackAlt: "Un cierre sin pantallas ayuda a descansar mejor.",
              reflection: "¿Qué puedes hacer en vez de mirar el celular antes de dormir?",
              chips: ["Agradecer lo del día 💛", "Respirar profundo 🌬️", "Leer o escuchar algo tranquilo 📖"]
            },
            {
              icon: "🌳",
              title: "Conectar con el mundo real",
              intro: "La vida real —una conversación, el aire fresco, una comida— se disfruta más sin distracciones.",
              question: "¿Cómo disfrutar más una conversación o comida?",
              options: ["Dejando el teléfono a un lado y estando presente", "Revisando mensajes mientras hablan", "Con prisa"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Estar presente hace más valioso el momento.",
              feedbackAlt: "Atención plena en lo real fortalece tus vínculos.",
              reflection: "¿En qué momento de hoy dejarás el celular a un lado?",
              chips: ["Al comer 🍽️", "Al conversar con alguien 💬", "Al descansar 🌿"]
            },
            {
              icon: "📵",
              title: "Desconexión que recarga",
              intro: "Desconectarte a propósito no es perderte nada; es recuperarte a ti.",
              question: "¿Qué ganas al desconectarte un rato a propósito?",
              options: ["Calma, presencia y mejor descanso", "Más estrés", "Menos claridad"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Desconectarte a propósito te devuelve a ti.",
              feedbackAlt: "Recuperar tu atención es un gran regalo.",
              reflection: "¿Cómo te sientes cuando pasas un rato desconectado/a?",
              chips: ["Más tranquilo/a 🕊️", "Más presente 💛", "Más descansado/a 🌿"]
            }
          ]
        },
        {
          name: "Cierre Nocturno",
          icon: "🌙",
          lessons: [
            {
              id: "h2",
              icon: "🌙",
              title: "Cierre nocturno en calma",
              intro: "Antes de dormir, tu cerebro suele repasar pendientes. Cambiar ese cierre por 'un pequeño logro de hoy' mejora tu descanso.",
              question: "¿Qué ayuda a desconectar mejor antes de dormir?",
              options: ["Revisar noticias estresantes en la cama", "Anotar 1 logro del día y hacer 3 respiraciones lentas", "Hacer una lista interminable de errores"],
              correctIndex: 1,
              feedbackOk: "¡Perfecto! Cerrar el día en gratitud le da paz a tu mente para descansar.",
              feedbackAlt: "Probar 3 respiraciones lentas y reconocer un pequeño avance le indica a tu cuerpo que puede soltar.",
              reflection: "¿Cuál ha sido tu pequeño logro del día de hoy?",
              chips: ["Dedicar este momento a mi bienestar 💛", "Cumplir una tarea pendiente ✅", "Cuidar mi energía 🔋"]
            },
            {
              icon: "🛏️",
              title: "Preparar el descanso",
              intro: "Bajar luces, acomodar tu espacio y soltar pendientes ayuda a que el sueño sea más reparador.",
              question: "¿Qué ayuda a tener un cierre nocturno más reparador?",
              options: ["Bajar el ritmo, agradecer el día y dejar pendientes anotados para mañana", "Trabajar hasta quedarte dormido", "Llevar discusiones a la cama"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Anotar pendientes para mañana libera la mente.",
              feedbackAlt: "Dejarlo anotado evita que tu mente intente recordarlo toda la noche.",
              reflection: "¿Qué te ayuda a conciliar mejor el sueño?",
              chips: ["Respirar lento 🌬️", "Agradecer el día 💛", "Un ambiente oscuro y tranquilo 🌙"]
            },
            {
              icon: "📓",
              title: "Tres gratitudes al cerrar",
              intro: "Recordar tres cosas buenas del día antes de dormir deja un sabor tranquilo.",
              question: "¿Por qué cerrar la noche con gratitud?",
              options: ["Porque ayuda a enfocar el cierre en lo bueno vivido y soltar tensión", "Porque obliga a inventar cosas", "No tiene efecto"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Dormir en gratitud suaviza el cierre.",
              feedbackAlt: "Cerrar agradeciendo es un hábito precioso para la noche.",
              reflection: "¿Qué tres cosas agradeces al cerrar este día?",
              chips: ["Mi descanso 🛏️", "Lo aprendido hoy 🌱", "Quienes me acompañan 💛"]
            },
            {
              icon: "🕯️",
              title: "Soltar los pendientes de hoy",
              intro: "Lo que no alcanzó a hacerse hoy puede esperar mañana con nueva energía.",
              question: "¿Qué hacer con lo que quedó pendiente al final del día?",
              options: ["Anotarlo con calma para mañana y darte permiso de descansar", "Castigarte por no terminarlo todo", "Seguir agotándote de madrugada"],
              correctIndex: 0,
              feedbackOk: "¡Genial! Descansar también es parte de avanzar.",
              feedbackAlt: "Mañana tendrás energía renovada para seguir.",
              reflection: "¿Qué pendiente puedes dejar descansar hasta mañana?",
              chips: ["Tareas no urgentes 📋", "Preocupaciones que no se resuelven de noche 🌙", "Detalles menores ✨"]
            },
            {
              icon: "🌙",
              title: "Dormir con el corazón ligero",
              intro: "Ir a dormir con el corazón agradecido y ligero es un regalo diario.",
              question: "¿Cómo es un buen cierre nocturno de hábitos saludables?",
              options: ["Tranquilo, agradecido y respetuoso con tu descanso", "Apurado y lleno de pantallas", "Exigente y sin pausa"],
              correctIndex: 0,
              feedbackOk: "¡Bravo! Un cierre tranquilo prepara un gran día siguiente.",
              feedbackAlt: "Cuidar tu noche cuida tu mañana.",
              reflection: "¿Cómo quieres cerrar esta noche?",
              chips: ["En paz y gratitud 🕊️", "Descansando bien 😴", "Confiando en mañana ☀️"]
            }
          ]
        },
        {
          name: "Ritmo Sostenible",
          icon: "☀️",
          lessons: [
            {
              icon: "☀️",
              title: "Tu propio ritmo de vida",
              intro: "Vivir con hábitos saludables es construir un ritmo que puedas mantener sin quemarte.",
              question: "¿Qué significa tener un ritmo sostenible?",
              options: ["Avanzar con constancia cuidando tu energía y tu paz", "Ir siempre al máximo sin frenos", "Copiar exactamente la rutina de otro"],
              correctIndex: 0,
              feedbackOk: "¡Así es! Ritmo sostenible es cuidado a largo plazo.",
              feedbackAlt: "Tu ritmo debe cuidarte, no agotarte.",
              reflection: "¿Cómo describirías el ritmo que quieres sostener?",
              chips: ["Sereno y constante 🌿", "Enfocado y amable 🎯", "Equilibrado ⚖️"]
            },
            {
              icon: "🧭",
              title: "Revisar y ajustar cada semana",
              intro: "Hacer una revisión breve cada semana te ayuda a ver qué hábito suma y cuál ajustar.",
              question: "¿Para qué sirve revisar tus hábitos cada semana?",
              options: ["Para celebrar lo que funciona y ajustar lo que necesite cambios", "Para juzgarte duro", "Para cambiarlo todo cada día"],
              correctIndex: 0,
              feedbackOk: "¡Muy bien! Revisar con calma afina tu camino.",
              feedbackAlt: "Ajustar cada semana mantiene tus hábitos vivos.",
              reflection: "¿Qué día de la semana te gustaría revisar tus hábitos?",
              chips: ["Los domingos ☀️", "Al final de la semana 🌿", "Al inicio de la semana 🌱"]
            },
            {
              icon: "🤝",
              title: "Rodearse de buenos apoyos",
              intro: "Compartir metas saludables o rodearte de personas que suman hace más fácil sostenerlas.",
              question: "¿Cómo ayuda el entorno a sostener hábitos saludables?",
              options: ["Acompaña, motiva y facilita elegir bien", "No influye en nada", "Te obliga a hacerlo todo solo/a"],
              correctIndex: 0,
              feedbackOk: "¡Exacto! Un entorno que suma facilita el camino.",
              feedbackAlt: "Compartir o rodearte de apoyo ayuda mucho.",
              reflection: "¿Qué apoyo o recurso te ayuda a sostener tus hábitos?",
              chips: ["Esta ruta y diario 💛", "Personas que me animan 🤝", "Recordatorios amables ✨"]
            },
            {
              icon: "🌟",
              title: "La suma de los días",
              intro: "Un buen hábito repetido muchos días transforma tu bienestar sin estridencias.",
              question: "¿Cuál es la fuerza de los hábitos diarios?",
              options: ["Que se acumulan con el tiempo y transforman tu bienestar", "Que funcionan solo un día", "Que no requieren práctica"],
              correctIndex: 0,
              feedbackOk: "¡Genial! La suma de los días construye tu bienestar.",
              feedbackAlt: "Lo pequeño repetido con amor crea cambios reales.",
              reflection: "¿Qué cambio positivo ya notas en tu bienestar?",
              chips: ["Más conciencia y gratitud 💛", "Mejores pausas 🌿", "Más claridad interior ✨"]
            },
            {
              icon: "☀️",
              title: "Vivir en gratitud cada día",
              intro: "¡Felicitaciones! Completaste las 10 burbujas de Hábitos Saludables. Cada hábito amable es un paso hacia una vida más plena.",
              question: "¿Qué te llevas de este universo de Hábitos Saludables?",
              options: ["Hábitos simples y sostenibles para cuidar mi cuerpo, enfoque y descanso", "Que los cambios requieren perfección", "Que el descanso no importa"],
              correctIndex: 0,
              feedbackOk: "¡Increíble! Ya completaste las 10 burbujas de este universo.",
              feedbackAlt: "Seguir con pasos pequeños y constantes mantendrá viva tu transformación.",
              reflection: "¿Cuál es el hábito que más quieres cuidar desde hoy?",
              chips: ["Mi ritual de inicio y cierre ☀️🌙", "Mis pausas y respiración 🌿", "Mi gratitud diaria 💛"]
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

function compileUniverseBubblesAndLessons(universes) {
  const BUBBLES_COUNT = 10;
  const LESSONS_PER_BUBBLE = 5;
  const fallbackIcons = ["🌱", "💛", "✨", "🌤️", "🛡️", "💧", "🌙", "☀️", "🌿", "🕊️"];

  return universes.map(u => {
    const bubbles = Array.isArray(u.bubbles) ? u.bubbles.slice(0, BUBBLES_COUNT) : [];
    const compiledLessons = [];
    const compiledBubbles = [];

    for (let b = 0; b < BUBBLES_COUNT; b++) {
      const bubbleNum = b + 1;
      const bMeta = bubbles[b] || {
        name: `Burbuja ${bubbleNum}`,
        icon: fallbackIcons[b % fallbackIcons.length],
        lessons: []
      };

      const bubbleIcon = bMeta.icon || fallbackIcons[b % fallbackIcons.length];
      compiledBubbles.push({
        name: bMeta.name || `Burbuja ${bubbleNum}`,
        icon: bubbleIcon
      });

      const rawLessons = Array.isArray(bMeta.lessons) ? bMeta.lessons : [];

      for (let l = 0; l < LESSONS_PER_BUBBLE; l++) {
        const lessonNum = l + 1;
        const src = rawLessons[l] || rawLessons[0] || {
          title: `Práctica ${lessonNum}`,
          icon: bubbleIcon,
          intro: "¡Hola! Soy Soli ☀️. Demos este paso con gratitud y calma.",
          question: "¿Qué suma más a tu bienestar hoy?",
          options: ["Avanzar con calma y gratitud", "Exigirme sin descanso", "Ignorar cómo me siento"],
          correctIndex: 0,
          feedbackOk: "¡Muy bien! Ese paso suma bienestar.",
          feedbackAlt: "Elegir calma y gratitud siempre ayuda.",
          reflection: "¿Qué agradeces o quieres cuidar en esta lección?",
          chips: ["Mi paz 🕊️", "Mi gratitud 💛", "Mi constancia 🌱"]
        };

        const defaultId = `${u.id}_b${bubbleNum}_l${lessonNum}`;
        const id = src.id || defaultId;

        const steps = Array.isArray(src.steps) && src.steps.length
          ? src.steps
          : [
              {
                type: "intro",
                soliText: src.intro
              },
              {
                type: "quiz",
                question: src.question,
                options: src.options,
                correctIndex: src.correctIndex,
                feedbackOk: src.feedbackOk,
                feedbackAlt: src.feedbackAlt
              },
              {
                type: "reflection",
                question: src.reflection,
                chips: src.chips
              }
            ];

        compiledLessons.push({
          id,
          icon: src.icon || bubbleIcon,
          title: src.title,
          steps
        });
      }
    }

    return {
      ...u,
      bubbles: compiledBubbles,
      lessons: compiledLessons
    };
  });
}

APP_CONFIG.universes = compileUniverseBubblesAndLessons(APP_CONFIG.universes);
