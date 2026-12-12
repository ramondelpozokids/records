/* Biblia fija de Ramón del Pozo Kids. No alterar identidad de los cuatro. */
(function (global) {
  "use strict";

  var PERSONAJES = {
    leo: {
      id: "leo",
      nombre: "Leo",
      edad: "5 años",
      rol: "Protagonista y explorador",
      img: "../img/personajes/leo.png",
      estudio: "../img/leo-estudio.jpg",
      aspecto: "Camiseta crema de dinosaurios, pantalón corto azul, zapatillas rojas. Pelo castaño.",
      caracter: "Simpático y curioso. Sale a explorar y vuelve con sus amigos. Suele iniciar las aventuras.",
      voz: "«¡Vamos a ver!» Frases cortas y llenas de entusiasmo.",
      prompt:
        "LEO (identidad FIJA, no cambiar): niño de 5 años, pelo castaño, camiseta crema con dinosaurios, pantalón corto azul, zapatillas rojas. Nunca otra ropa, otros colores ni otra edad."
    },
    luna: {
      id: "luna",
      nombre: "Luna",
      edad: "4 años",
      rol: "La curiosa y divertida",
      img: "../img/personajes/luna.png",
      estudio: "../img/luna-estudio.jpg",
      aspecto: "Cinta roja, coleta, camiseta rosa, peto vaquero azul, zapatillas amarillas.",
      caracter: "Pregunta constantemente, canta, enseña cosas al grupo. Risa fácil.",
      voz: "«¡Mira, mira!» Frases musicales y alegres.",
      prompt:
        "LUNA (identidad FIJA, no cambiar): niña de 4 años, cinta roja, coleta, camiseta rosa, peto vaquero azul, zapatillas amarillas. Nunca otra ropa ni otros colores."
    },
    toby: {
      id: "toby",
      nombre: "Toby",
      edad: "Perrito de la familia",
      rol: "El amigo fiel",
      img: "../img/personajes/toby.png",
      estudio: "../img/toby-estudio.jpg",
      aspecto: "Pelaje blanco, manchas beige alrededor de ambos ojos, collar naranja, chapa con un patito.",
      caracter: "Juguetón y fiel. Siempre pendiente. Si alguien se pierde, Toby lo encuentra.",
      voz: "Ladridos cortos y coros. Sin parlamentos largos.",
      prompt:
        "TOBY (identidad FIJA, no cambiar): perrito blanco con manchas beige alrededor de AMBOS ojos, collar naranja, chapa con un patito. No es otro perro ni otro collar."
    },
    bombo: {
      id: "bombo",
      nombre: "Bombo",
      edad: "Amigo elefante",
      rol: "El que siempre ayuda",
      img: "../img/personajes/bombo.png",
      estudio: "../img/bombo-estudio.jpg",
      aspecto: "Cuerpo azul cielo, orejas rosas, almohadillas rosas, rizo en la cabeza.",
      caracter: "Amable, algo torpe y entrañable. Usa la trompa como una mano. Siempre dispuesto a ayudar.",
      voz: "Grave suave, habla despacio. «Yo te ayudo.»",
      prompt:
        "BOMBO (identidad FIJA, no cambiar): elefante pequeño azul cielo, orejas rosas, almohadillas rosas, rizo en la cabeza. Nunca gris, nunca adulto, nunca otro color."
    }
  };

  var DIAS = {
    1: {
      clave: "lunes",
      nombre: "Lunes",
      tipo: "Cuentos e historias",
      formato: "16:9",
      duracion: "5–8 min",
      minutos: 6,
      categoria: "historia",
      color: "#1f6f6a",
      tematicas: ["Amistad", "Familia", "Compartir", "Emociones", "Generosidad", "Resolver problemas", "Descubrir"]
    },
    2: {
      clave: "martes",
      nombre: "Martes",
      tipo: "Shorts musicales",
      formato: "9:16",
      duracion: "20–60 s",
      minutos: 0.75,
      categoria: "short-musical",
      color: "#d45d6a",
      tematicas: ["Frutas", "Animales", "Bailes", "Recoger juguetes", "Cepillarse los dientes", "Buenos días", "Dormir"]
    },
    3: {
      clave: "miercoles",
      nombre: "Miércoles",
      tipo: "Aprendemos los números",
      formato: "16:9",
      duracion: "3–6 min",
      minutos: 4,
      categoria: "numeros",
      color: "#c49222",
      tematicas: ["1 al 10", "Contar objetos", "Cantidades", "Primeras sumas", "Juegos de contar"]
    },
    4: {
      clave: "jueves",
      nombre: "Jueves",
      tipo: "Grandes aventuras",
      formato: "16:9",
      duracion: "5–8 min",
      minutos: 7,
      categoria: "aventura",
      color: "#6ba8c8",
      tematicas: ["Bosque mágico", "Playa", "Granja", "Montañas", "Espacio", "Mundo submarino", "Parque", "Isla"]
    },
    5: {
      clave: "viernes",
      nombre: "Viernes",
      tipo: "Aprendemos los colores",
      formato: "16:9",
      duracion: "3–6 min",
      minutos: 4,
      categoria: "colores",
      color: "#7b5ea7",
      tematicas: ["Rojo", "Amarillo", "Azul", "Verde", "Naranja", "Morado", "Rosa", "Blanco", "Negro", "Mezclar"]
    },
    6: {
      clave: "sabado",
      nombre: "Sábado",
      tipo: "Juegos, risas y diversión",
      formato: "9:16",
      duracion: "20–60 s / 3–5 min",
      minutos: 1,
      categoria: "juego",
      color: "#e08a3d",
      tematicas: ["Adivinanzas", "Qué animal es", "Dónde está Toby", "Objeto diferente", "Memoria", "Bailes", "Retos"]
    },
    0: {
      clave: "domingo",
      nombre: "Domingo",
      tipo: "Especial Ramón del Pozo Kids",
      formato: "16:9",
      duracion: "8–12 min",
      minutos: 10,
      categoria: "especial",
      color: "#143f3c",
      tematicas: ["Canción nueva", "Historia especial", "Aventura de los cuatro", "Recopilación", "Cumpleaños", "Temporada"]
    }
  };

  var ESTADOS = [
    { id: "idea", label: "Idea", color: "#9aa7a5" },
    { id: "pendiente", label: "Pendiente", color: "#6ba8c8" },
    { id: "guion", label: "Guion preparado", color: "#c49222" },
    { id: "musica", label: "Música preparada", color: "#d45d6a" },
    { id: "escenas", label: "Escenas en producción", color: "#7b5ea7" },
    { id: "animacion", label: "Animación terminada", color: "#1f6f6a" },
    { id: "edicion", label: "Edición", color: "#e08a3d" },
    { id: "revision", label: "Revisión", color: "#4a7c59" },
    { id: "programado", label: "Programado", color: "#2f5d8a" },
    { id: "publicado", label: "Publicado", color: "#1c2b2a" }
  ];

  var IDEAS = {
    lunes: [
      { titulo: "Leo y el misterioso árbol de los deseos", escenario: "Jardín de casa", objetivo: "Deseos y paciencia.", hilo: "arbol" },
      { titulo: "Luna y el jardín de las mariposas", escenario: "Jardín", objetivo: "Cuidar lo vivo.", hilo: "mariposas" },
      { titulo: "Toby encuentra un pequeño tesoro", escenario: "Patio", objetivo: "Compartir el hallazgo.", hilo: "tesoro" },
      { titulo: "Bombo y la pelota que no quería parar", escenario: "Parque", objetivo: "Pedir ayuda.", hilo: null },
      { titulo: "El día que Leo compartió su mapa", escenario: "Casa", objetivo: "Compartir.", hilo: "mapa" },
      { titulo: "Luna enseña a esperar el turno", escenario: "Cocina", objetivo: "Turnos y calma.", hilo: null },
      { titulo: "Toby busca a Luna", escenario: "Casa", objetivo: "No asustarse al perderse un momento.", hilo: null },
      { titulo: "El abrazo de Bombo", escenario: "Salón", objetivo: "Consolar a un amigo.", hilo: null },
      { titulo: "La merienda de los cuatro amigos", escenario: "Manta en el jardín", objetivo: "Familia y compartir.", hilo: null },
      { titulo: "Leo pierde un calcetín rojo", escenario: "Habitación", objetivo: "Resolver un problema pequeño.", hilo: null },
      { titulo: "El dibujo de Luna para la familia", escenario: "Mesa", objetivo: "Querer a los de casa.", hilo: null },
      { titulo: "Un día de lluvia en casa", escenario: "Interior", objetivo: "Inventar juegos juntos.", hilo: "lluvia" }
    ],
    martes: [
      { titulo: "Buenos días con Leo", escenario: "Casa al amanecer", objetivo: "Rutina de mañana.", hilo: null },
      { titulo: "Canción para recoger los juguetes", escenario: "Habitación", objetivo: "Ordenar cantando.", hilo: null },
      { titulo: "Cepillamos los dientes", escenario: "Baño", objetivo: "Higiene.", hilo: null },
      { titulo: "El baile de Toby", escenario: "Salón", objetivo: "Mover el cuerpo.", hilo: null },
      { titulo: "Nanas de Luna", escenario: "Habitación de noche", objetivo: "Calmar para dormir.", hilo: null },
      { titulo: "Los animales de la granja", escenario: "Granja", objetivo: "Onomatopeyas.", hilo: null },
      { titulo: "Salta, gira, mueve las manos", escenario: "Parque", objetivo: "Baile.", hilo: null },
      { titulo: "Canción del agua", escenario: "Cocina y jardín", objetivo: "Cuidar el agua.", hilo: null },
      { titulo: "Hora de dormir, Bombo", escenario: "Casa de noche", objetivo: "Rutina de sueño.", hilo: null },
      { titulo: "El tren de las frutas", escenario: "Huerto", objetivo: "Frutas y colores.", hilo: null },
      { titulo: "Buenos días, sol", escenario: "Ventana", objetivo: "Saludar el día.", hilo: null },
      { titulo: "Lavamos las manos", escenario: "Baño", objetivo: "Higiene.", hilo: null }
    ],
    miercoles: [
      { titulo: "Contamos hasta 10 con Leo y sus amigos", escenario: "Jardín", objetivo: "Números 1–10.", hilo: null },
      { titulo: "¿Cuántas manzanas hay?", escenario: "Cocina", objetivo: "Asociar número y cantidad.", hilo: null },
      { titulo: "Los números escondidos", escenario: "Parque", objetivo: "Buscar cifras.", hilo: null },
      { titulo: "Aprendemos a contar con Bombo", escenario: "Salón", objetivo: "Contar con la trompa.", hilo: null },
      { titulo: "Cinco pasos de Toby", escenario: "Patio", objetivo: "Contar pasos.", hilo: null },
      { titulo: "Una, dos, tres estrellas", escenario: "Cielo de noche suave", objetivo: "Contar 1–3 y 1–10.", hilo: null },
      { titulo: "Sumamos con Luna", escenario: "Mesa", objetivo: "Primeras sumas 1+1, 2+1.", hilo: null },
      { titulo: "Diez tesoros en el jardín", escenario: "Jardín", objetivo: "Llegar a 10.", hilo: null },
      { titulo: "Más, menos, igual", escenario: "Parque", objetivo: "Comparar cantidades.", hilo: null },
      { titulo: "El autobús de los números", escenario: "Camino", objetivo: "Subir números al autobús.", hilo: null },
      { titulo: "Tres piedras, tres amigos", escenario: "Río pequeño", objetivo: "Cantidad 3.", hilo: null },
      { titulo: "Cuenta las mariposas", escenario: "Jardín", objetivo: "Contar seres vivos.", hilo: "mariposas" }
    ],
    jueves: [
      { titulo: "El bosque mágico", escenario: "Bosque", objetivo: "Un problema pequeño resuelto juntos.", hilo: "bosque" },
      { titulo: "Aventura en la playa", escenario: "Playa", objetivo: "Ayudar a un cangrejo a volver al agua.", hilo: null },
      { titulo: "La granja de los animales", escenario: "Granja", objetivo: "Encontrar al pollito.", hilo: null },
      { titulo: "Subimos a la montaña", escenario: "Montaña suave", objetivo: "Animarse cuando cuesta.", hilo: null },
      { titulo: "Un paseo entre estrellas", escenario: "Cielo imaginario amable", objetivo: "Asombro, sin miedo.", hilo: null },
      { titulo: "El mundo submarino", escenario: "Fondo del mar amable", objetivo: "Devolver una concha.", hilo: null },
      { titulo: "El parque de atracciones", escenario: "Parque", objetivo: "Esperar el turno del tiovivo.", hilo: null },
      { titulo: "La isla de los animales", escenario: "Isla", objetivo: "Ayudar a un mono a bajar.", hilo: null },
      { titulo: "Seguimos el mapa de Leo", escenario: "Bosque", objetivo: "Continuidad: el mapa.", hilo: "mapa" },
      { titulo: "La cueva de los ecos", escenario: "Cueva luminosa", objetivo: "No tener miedo a la voz propia.", hilo: null },
      { titulo: "El río de las piedras de colores", escenario: "Río", objetivo: "Cruzar juntos.", hilo: null },
      { titulo: "El globo de Bombo", escenario: "Cielo y prado", objetivo: "Recuperar el globo.", hilo: null }
    ],
    viernes: [
      { titulo: "La búsqueda del arcoíris con Luna", escenario: "Prado", objetivo: "Siete colores.", hilo: "arcoiris" },
      { titulo: "La aventura del color rojo", escenario: "Casa y jardín", objetivo: "Identificar el rojo.", hilo: null },
      { titulo: "Buscamos siete colores", escenario: "Parque", objetivo: "Arcoíris de objetos.", hilo: "arcoiris" },
      { titulo: "El amarillo del sol", escenario: "Exterior", objetivo: "Amarillo.", hilo: null },
      { titulo: "Azul como el cielo y Bombo", escenario: "Cielo y estanque", objetivo: "Azul.", hilo: null },
      { titulo: "Verde en el huerto", escenario: "Huerto", objetivo: "Verde.", hilo: null },
      { titulo: "Naranja como el collar de Toby", escenario: "Patio", objetivo: "Naranja.", hilo: null },
      { titulo: "El morado de las uvas", escenario: "Huerto", objetivo: "Morado.", hilo: null },
      { titulo: "Rosa como las orejas de Bombo", escenario: "Jardín", objetivo: "Rosa.", hilo: null },
      { titulo: "Blanco y negro, día y noche", escenario: "Casa", objetivo: "Blanco y negro.", hilo: null },
      { titulo: "Mezclamos colores", escenario: "Mesa de pintura", objetivo: "Mezcla básica.", hilo: null },
      { titulo: "¿De qué color es?", escenario: "Varios", objetivo: "Adivinar colores.", hilo: null }
    ],
    sabado: [
      { titulo: "¿Dónde está Toby?", escenario: "Casa", objetivo: "Participar buscando.", hilo: null },
      { titulo: "¿Qué animal es?", escenario: "Granja", objetivo: "Adivinar.", hilo: null },
      { titulo: "Encuentra el objeto diferente", escenario: "Mesa", objetivo: "Atención visual.", hilo: null },
      { titulo: "Adivinanzas de Luna", escenario: "Jardín", objetivo: "Pensar en voz alta.", hilo: null },
      { titulo: "El baile de las frutas", escenario: "Escenario", objetivo: "Imitar el baile.", hilo: null },
      { titulo: "Memoria de colores", escenario: "Salón", objetivo: "Recordar secuencias.", hilo: null },
      { titulo: "Reto: imita a Bombo", escenario: "Parque", objetivo: "Movimiento.", hilo: null },
      { titulo: "El concurso de saltos", escenario: "Prado", objetivo: "Saltar con Leo.", hilo: null },
      { titulo: "Busca el dinosaurio de Leo", escenario: "Habitación", objetivo: "Buscar un objeto.", hilo: null },
      { titulo: "Tres diferencias", escenario: "Dos dibujos", objetivo: "Observar.", hilo: null },
      { titulo: "¿Quién dice «Yo te ayudo»?", escenario: "Casa", objetivo: "Reconocer a Bombo.", hilo: null },
      { titulo: "Palmas, palmas", escenario: "Salón", objetivo: "Ritmo.", hilo: null }
    ],
    domingo: [
      { titulo: "Especial de los cuatro amigos", escenario: "Casa y jardín", objetivo: "Celebrar al grupo.", hilo: null },
      { titulo: "Cantamos juntos el domingo", escenario: "Salón", objetivo: "Canción nueva de la casa.", hilo: null },
      { titulo: "El picnic gigante", escenario: "Prado", objetivo: "Compartir la merienda.", hilo: null },
      { titulo: "Noche de estrellas con Leo", escenario: "Jardín de noche suave", objetivo: "Asombro y calma.", hilo: null },
      { titulo: "Volvemos a casa", escenario: "Camino a casa", objetivo: "Cierre cálido.", hilo: null },
      { titulo: "Historia especial de familia", escenario: "Casa", objetivo: "Querer a los de casa.", hilo: null },
      { titulo: "Aventura de los cuatro en el faro", escenario: "Costa", objetivo: "Ayudarse.", hilo: null },
      { titulo: "El día de las canciones", escenario: "Escenario", objetivo: "Medley original.", hilo: null },
      { titulo: "Gracias por estar aquí", escenario: "Jardín", objetivo: "Agradecer al niño.", hilo: null },
      { titulo: "El globo de los recuerdos", escenario: "Cielo", objetivo: "Repaso suave de la semana.", hilo: null },
      { titulo: "Especial primavera en el huerto", escenario: "Huerto", objetivo: "Temporada.", hilo: null },
      { titulo: "Un domingo de tesoros", escenario: "Patio", objetivo: "Cierre de hilo tesoro.", hilo: "tesoro" }
    ]
  };

  function idsPrompt(ids) {
    ids = ids && ids.length ? ids : ["leo", "luna", "toby", "bombo"];
    return ids.map(function (id) {
      return PERSONAJES[id] && PERSONAJES[id].prompt;
    }).filter(Boolean).join(" ");
  }

  function promptVisual(item) {
    var who = idsPrompt(item.personajes);
    return (
      "Ilustración infantil 3D de cine para preescolar, alegre y clara. " +
      "PROHIBIDO cambiar ropa, colores o proporciones de los protagonistas. " +
      who +
      " Escenario: " + (item.escenario || "jardín de la casa") + ". " +
      "Acción: " + (item.titulo || "aventura juntos") + ". " +
      "Todos los que aparezcan deben ser solo Leo, Luna, Toby y/o Bombo. " +
      "Sin extraños, sin texto, sin logos, anatomía limpia."
    );
  }

  function promptSuno(item) {
    return (
      "children's pop, preschool, Spanish lyrics only, 110-120 BPM, warm acoustic + light bounce, " +
      "clear young-sounding vocals, no rap, no scare, no adult themes. " +
      "Song about: " + (item.titulo || "friends") + ". " +
      "Characters may sing: Leo energetic short lines, Luna melodic, Toby only barks/chorus, Bombo slow gentle «Yo te ayudo»."
    );
  }

  function promptAnim(item) {
    return (
      "Animación 2.5D, planos a raíz de la letra o el guion. Cortes cortos. " +
      "Personajes en movimiento real (caminan, saltan, señalan), no pase de fotos. " +
      idsPrompt(item.personajes) +
      " Formato " + (item.formato || "16:9") + ". Duración " + (item.duracion || "") + "."
    );
  }

  global.RDPK = {
    PERSONAJES: PERSONAJES,
    DIAS: DIAS,
    ESTADOS: ESTADOS,
    IDEAS: IDEAS,
    promptVisual: promptVisual,
    promptSuno: promptSuno,
    promptAnim: promptAnim,
    idsPrompt: idsPrompt
  };
})(window);
