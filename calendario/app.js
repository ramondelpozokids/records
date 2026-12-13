(function () {
  "use strict";
  var B = window.RDPK;
  var KEY = "rdpk.calendario.v3";
  var view = "semana";
  var cursor = startOfWeek(new Date());
  var items = [];
  var editing = null;
  var searchTerm = "";
  var stateFilter = "";

  function uid() {
    return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function pad(n) { return String(n).padStart(2, "0"); }
  function iso(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function parseIso(s) {
    var p = (s || "").split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function startOfWeek(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var day = x.getDay();
    var diff = day === 0 ? -6 : 1 - day;
    x.setDate(x.getDate() + diff);
    return x;
  }
  function addDays(d, n) {
    var x = new Date(d);
    x.setDate(x.getDate() + n);
    return x;
  }
  function weekday(d) { return d.getDay(); }
  function slotOf(d) { return B.DIAS[weekday(d)]; }
  function estadoOf(id) {
    return B.ESTADOS.find(function (e) { return e.id === id; }) || B.ESTADOS[0];
  }
  function $(id) { return document.getElementById(id); }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      var parsed = raw ? JSON.parse(raw) : { items: [] };
      items = normalizeItems(parsed && parsed.items);
    } catch (e) {
      items = [];
      toast("No se pudo leer el calendario guardado. Restaura una copia JSON si la tienes.");
    }
    if (!items.length) seedReal();
    else mergeKnown();
  }

  function mergeKnown() {
    var have = {};
    items.forEach(function (it) { have[it.id] = true; });
    var extra = [
      pieza({
        id: "c-animales-mar-2026-12-01",
        fecha: "2026-12-01",
        titulo: "Aprendemos los animales del mar",
        descripcion: "Canción para nadar e imitar animales del mar.",
        categoria: "animales",
        duracion: "3:09",
        tipo: "Aprendemos los animales del mar",
        escenario: "Fondo del mar",
        objetivo: "Reconocer animales del mar.",
        miniatura: "img/piezas/animales-mar.jpg",
        estado: "programado",
        notas: "YouTube 1 dic 08:00. https://www.youtube.com/watch?v=rKhkGyEQnfI",
        ytTitulo: "Aprendemos los animales del mar | Canción infantil",
        ytDescripcion: "Aprende los animales del mar en español.",
        ytTags: "Ramón del Pozo Kids, animales del mar, canción infantil",
        ytEstado: "programado 1 dic"
      }),
      pieza({
        id: "c-animales-mar-short-2026-12-02",
        fecha: "2026-12-02",
        titulo: "Aprendemos los animales del mar (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "animales",
        duracion: "0:57",
        tipo: "Aprendemos los animales del mar",
        escenario: "Fondo del mar",
        objetivo: "Reconocer animales del mar.",
        miniatura: "img/piezas/animales-mar.jpg",
        estado: "programado",
        notas: "YouTube Short 2 dic 08:00. https://www.youtube.com/watch?v=eCefAUH59vE → https://www.youtube.com/watch?v=rKhkGyEQnfI",
        ytTitulo: "Aprendemos los animales del mar | Short",
        ytDescripcion: "Animales del mar. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, animales del mar, Shorts",
        ytEstado: "programado 2 dic"
      }),
      pieza({
        id: "c-santa-claus-2026-12-05",
        fecha: "2026-12-05",
        titulo: "Santa Claus ya viene",
        descripcion: "Canción de Navidad con Leo, Luna, Toby y Bombo.",
        categoria: "navidad",
        duracion: "2:23",
        tipo: "Santa Claus ya viene",
        escenario: "Casa nevada",
        objetivo: "Cantar que Santa ya viene.",
        miniatura: "img/piezas/santa-claus.jpg",
        estado: "programado",
        notas: "YouTube 5 dic 08:00. https://www.youtube.com/watch?v=5dLUnVMN8i8",
        ytTitulo: "🎅🎄 ¡SANTA CLAUS YA VIENE! | Canción Infantil de Navidad",
        ytDescripcion: "Leo, Luna, Toby y Bombo cantan con Santa.",
        ytTags: "Ramón del Pozo Kids, Santa Claus, canción de Navidad",
        ytEstado: "programado 5 dic"
      }),
      pieza({
        id: "c-santa-claus-short-2026-12-06",
        fecha: "2026-12-06",
        titulo: "Santa Claus ya viene (Short)",
        descripcion: "Short de Navidad con Leo, Luna, Toby y Bombo.",
        categoria: "navidad",
        duracion: "0:44",
        tipo: "Santa Claus ya viene",
        escenario: "Casa nevada",
        objetivo: "Cantar que Santa ya viene.",
        miniatura: "img/piezas/santa-claus.jpg",
        estado: "programado",
        notas: "YouTube Short 6 dic 08:00. https://www.youtube.com/watch?v=UovHLCteGHk → https://www.youtube.com/watch?v=5dLUnVMN8i8",
        ytTitulo: "¡Santa Claus ya viene! Canción de Navidad #shorts #cancionesinfantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo dan palmas y abren un regalo.",
        ytTags: "Ramón del Pozo Kids, Santa Claus, Shorts, canciones infantiles",
        ytEstado: "programado 6 dic"
      }),
      pieza({
        id: "c-numeros-21-30-2026-12-08",
        fecha: "2026-12-08",
        titulo: "Aprendemos los números | Del 21 al 30",
        descripcion: "Canción del 21 al 30 con Leo, Luna, Toby y Bombo.",
        categoria: "numeros",
        duracion: "2:25",
        tipo: "Aprendemos los números",
        escenario: "Parque",
        objetivo: "Contar del 21 al 30.",
        miniatura: "img/piezas/numeros-21-30.jpg",
        estado: "programado",
        notas: "YouTube 8 dic 08:00. https://www.youtube.com/watch?v=9UCz89_fnR0",
        ytTitulo: "Aprendemos los números | Del 21 al 30",
        ytDescripcion: "Leo, Luna, Toby y Bombo cuentan del 21 al 30.",
        ytTags: "Ramón del Pozo Kids, números del 21 al 30, canción de números",
        ytEstado: "programado 8 dic"
      }),
      pieza({
        id: "c-numeros-21-30-short-2026-12-09",
        fecha: "2026-12-09",
        titulo: "Aprendemos los números del 21 al 30 (Short)",
        descripcion: "Short del coro, del 21 al 30.",
        categoria: "numeros",
        duracion: "0:56",
        tipo: "Aprendemos los números",
        escenario: "Parque",
        objetivo: "Contar del 21 al 30.",
        miniatura: "img/piezas/numeros-21-30.jpg",
        estado: "programado",
        notas: "YouTube Short 9 dic 08:00. https://www.youtube.com/watch?v=RZ0wqhfgiEE → https://www.youtube.com/watch?v=9UCz89_fnR0",
        ytTitulo: "Aprendemos los números del 21 al 30 #shorts #cancionesinfantiles",
        ytDescripcion: "Del 21 al 30. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, números 21 al 30, Shorts",
        ytEstado: "programado 9 dic"
      }),
      pieza({
        id: "c-verduras-2026-12-13",
        fecha: "2026-12-13",
        titulo: "Las verduras son mis amigas",
        descripcion: "Canción de verduras con Leo, Luna, Toby y Bombo.",
        categoria: "cancion",
        duracion: "2:52",
        tipo: "Las verduras son mis amigas",
        escenario: "Huerto",
        objetivo: "Reconocer verduras cantando.",
        miniatura: "img/piezas/verduras.jpg",
        estado: "programado",
        notas: "YouTube 13 dic 08:00. https://www.youtube.com/watch?v=zsBDR0P978s",
        ytTitulo: "Las verduras son mis amigas | Canción infantil",
        ytDescripcion: "Leo, Luna, Toby y Bombo cantan con zanahoria, tomate, brócoli y guisantes.",
        ytTags: "Ramón del Pozo Kids, verduras, canción infantil",
        ytEstado: "programado 13 dic"
      }),
      pieza({
        id: "c-verduras-short-2026-12-14",
        fecha: "2026-12-14",
        titulo: "Las verduras son mis amigas (Short)",
        descripcion: "Short del estribillo, con enlace al vídeo largo.",
        categoria: "cancion",
        duracion: "0:53",
        tipo: "Las verduras son mis amigas",
        escenario: "Huerto",
        objetivo: "Reconocer verduras cantando.",
        miniatura: "img/piezas/verduras.jpg",
        estado: "programado",
        notas: "YouTube Short 14 dic 08:00. https://www.youtube.com/watch?v=s_n7YViMX0A → https://www.youtube.com/watch?v=zsBDR0P978s",
        ytTitulo: "¡Qué ricas son! Las verduras son mis amigas #shorts #cancionesinfantiles",
        ytDescripcion: "¡Verduras, verduras! Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, verduras, Shorts",
        ytEstado: "programado 14 dic"
      }),
      pieza({
        id: "c-misterio-letras-2026-12-16",
        fecha: "2026-12-16",
        titulo: "El misterio de las letras perdidas",
        descripcion: "Historia: las letras se han ido del libro y hay que buscarlas.",
        categoria: "letras",
        duracion: "1:48",
        tipo: "El misterio de las letras perdidas",
        escenario: "Libro mágico",
        objetivo: "Letras del abecedario, con Ñ.",
        miniatura: "img/piezas/misterio-letras.jpg",
        estado: "programado",
        notas: "YouTube 16 dic 08:00. https://www.youtube.com/watch?v=EtBnmYvA7JU",
        ytTitulo: "El misterio de las letras perdidas | Canción del abecedario",
        ytDescripcion: "Leo, Luna, Toby y Bombo buscan las letras que faltan.",
        ytTags: "Ramón del Pozo Kids, letras perdidas, abecedario",
        ytEstado: "programado 16 dic"
      }),
      pieza({
        id: "c-misterio-letras-short-2026-12-17",
        fecha: "2026-12-17",
        titulo: "El misterio de las letras perdidas (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "letras",
        duracion: "0:55",
        tipo: "El misterio de las letras perdidas",
        escenario: "Libro mágico",
        objetivo: "Letras del abecedario, con Ñ.",
        miniatura: "img/piezas/misterio-letras.jpg",
        estado: "programado",
        notas: "YouTube Short 17 dic 08:00. https://www.youtube.com/watch?v=D4L6Nk5OMhc → https://www.youtube.com/watch?v=EtBnmYvA7JU",
        ytTitulo: "El misterio de las letras perdidas #shorts #cancionesinfantiles",
        ytDescripcion: "El misterio de las letras perdidas. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, letras perdidas, Shorts",
        ytEstado: "programado 17 dic"
      }),
      pieza({
        id: "c-habitos-2026-12-19",
        fecha: "2026-12-19",
        titulo: "Aprendemos los hábitos",
        descripcion: "Canción: diez hábitos buenos con Leo, Luna, Toby y Bombo.",
        categoria: "cancion",
        duracion: "5:41",
        tipo: "Aprendemos los hábitos",
        escenario: "Jardín y casa",
        objetivo: "Compartir, agradecer, recoger, lavarse, vestirse, cruzar, oscuridad, turno, ayudar, naturaleza.",
        miniatura: "img/piezas/habitos.jpg",
        estado: "programado",
        notas: "YouTube 19 dic 08:00. https://www.youtube.com/watch?v=FPfOcMTRXns",
        ytTitulo: "Aprendemos los hábitos | Pequeños hábitos, grandes aprendizajes",
        ytDescripcion: "Leo, Luna, Toby y Bombo cantan 10 hábitos.",
        ytTags: "Ramón del Pozo Kids, hábitos, canciones infantiles",
        ytEstado: "programado 19 dic"
      }),
      pieza({
        id: "c-habitos-short-2026-12-20",
        fecha: "2026-12-20",
        titulo: "Aprendemos los hábitos (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "cancion",
        duracion: "0:54",
        tipo: "Aprendemos los hábitos",
        escenario: "Jardín y casa",
        objetivo: "Estribillo de hábitos.",
        miniatura: "img/piezas/habitos.jpg",
        estado: "programado",
        notas: "YouTube Short 20 dic 08:00. https://www.youtube.com/watch?v=R_gZ2JMSvO4 → https://www.youtube.com/watch?v=FPfOcMTRXns",
        ytTitulo: "Aprendemos los hábitos #shorts #cancionesinfantiles",
        ytDescripcion: "Aprendemos los hábitos. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, hábitos, Shorts",
        ytEstado: "programado 20 dic"
      }),
      pieza({
        id: "c-feliz-navidad-2026-12-25",
        fecha: "2026-12-25",
        titulo: "Feliz Navidad",
        descripcion: "Canción de Nochebuena con Leo, Luna, Toby y Bombo.",
        categoria: "navidad",
        duracion: "3:35",
        tipo: "Feliz Navidad",
        escenario: "Salón de Navidad",
        objetivo: "Celebrar la Navidad cantando.",
        miniatura: "img/piezas/feliz-navidad.jpg",
        estado: "programado",
        notas: "YouTube 25 dic 08:00. https://www.youtube.com/watch?v=QheKLeP8Rb0",
        ytTitulo: "Feliz Navidad | Canciones Infantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo celebran la Nochebuena.",
        ytTags: "Ramón del Pozo Kids, Feliz Navidad, canciones infantiles",
        ytEstado: "programado 25 dic"
      }),
      pieza({
        id: "c-feliz-ano-nuevo-2026-12-31",
        fecha: "2026-12-31",
        titulo: "¡Feliz Año Nuevo!",
        descripcion: "Canción de campanadas y Año Nuevo con los cuatro.",
        categoria: "navidad",
        duracion: "3:43",
        tipo: "Feliz Año Nuevo",
        escenario: "Fiesta de Nochevieja",
        objetivo: "Celebrar el Año Nuevo cantando.",
        miniatura: "img/piezas/feliz-ano-nuevo.jpg",
        estado: "programado",
        notas: "YouTube 31 dic 08:00. https://www.youtube.com/watch?v=Q5hj1xCzsN8",
        ytTitulo: "¡Feliz Año Nuevo! | Canciones Infantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo cuentan las campanadas.",
        ytTags: "Ramón del Pozo Kids, Feliz Año Nuevo, canciones infantiles",
        ytEstado: "programado 31 dic"
      }),
      pieza({
        id: "c-ya-vienen-reyes-2027-01-03",
        fecha: "2027-01-03",
        titulo: "¡Ya vienen los Reyes Magos!",
        descripcion: "Canción de Reyes con Melchor, Gaspar y Baltasar.",
        categoria: "navidad",
        duracion: "3:20",
        tipo: "Ya vienen los Reyes Magos",
        escenario: "Camino de Oriente",
        objetivo: "Esperar a los Reyes Magos.",
        miniatura: "img/piezas/ya-vienen-reyes.jpg",
        estado: "programado",
        notas: "YouTube 3 ene 08:00. https://www.youtube.com/watch?v=hR4UpFJPw5E",
        ytTitulo: "¡Ya vienen los Reyes Magos! | Canciones Infantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo esperan a los Reyes Magos.",
        ytTags: "Ramón del Pozo Kids, Reyes Magos, canciones infantiles",
        ytEstado: "programado 3 ene"
      }),
      pieza({
        id: "c-noche-magica-reyes-2027-01-05",
        fecha: "2027-01-05",
        titulo: "La Noche Mágica de Reyes",
        descripcion: "Canción de la noche de Reyes con regalos.",
        categoria: "navidad",
        duracion: "3:43",
        tipo: "La Noche Mágica de Reyes",
        escenario: "Noche de Reyes",
        objetivo: "La magia de la noche de Reyes.",
        miniatura: "img/piezas/noche-magica-reyes.jpg",
        estado: "programado",
        notas: "YouTube 5 ene 08:00. https://www.youtube.com/watch?v=F8tezrcpenc",
        ytTitulo: "La Noche Mágica de Reyes | Canciones Infantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo se duermen y llegan los Reyes.",
        ytTags: "Ramón del Pozo Kids, Reyes Magos, canciones infantiles",
        ytEstado: "programado 5 ene"
      })
    ];
    var n = 0;
    extra.forEach(function (p) {
      if (!have[p.id]) {
        items.push(p);
        n += 1;
      }
    });
    if (n) save();
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, saved: new Date().toISOString(), items: items }));
      return true;
    } catch (e) {
      toast("No se pudo guardar. Exporta una copia JSON y libera espacio del navegador.");
      return false;
    }
  }

  function normalizeItems(source) {
    if (!Array.isArray(source)) return [];
    var allowedStates = B.ESTADOS.map(function (x) { return x.id; });
    var allowedFormats = ["16:9", "9:16"];
    var allowedAudiences = ["Hecho para niños", "No hecho para niños"];
    var fields = [
      "titulo","descripcion","categoria","duracion","tipo","formato","escenario",
      "objetivo","guion","letra","suno","visual","animacion","miniatura",
      "subtitulos","estado","notas","ytTitulo","ytDescripcion","ytTags","ytFecha",
      "ytUrl","ytId","ytAudiencia","ytEstado","hilo"
    ];
    return source.slice(0, 1000).filter(function (x) {
      if (!x || typeof x !== "object" || Array.isArray(x)) return false;
      if (typeof x.id !== "string" || !/^[a-zA-Z0-9_-]{1,80}$/.test(x.id)) return false;
      if (typeof x.fecha !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(x.fecha)) return false;
      var p = x.fecha.split("-");
      var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      return d.getFullYear() === Number(p[0]) && d.getMonth() === Number(p[1]) - 1 && d.getDate() === Number(p[2]);
    }).map(function (x) {
      var clean = { id: x.id, fecha: x.fecha };
      fields.forEach(function (k) {
        if (typeof x[k] === "string" || typeof x[k] === "number") {
          var limit = ["guion","letra","visual","animacion","ytDescripcion"].indexOf(k) >= 0 ? 30000 : 8000;
          clean[k] = String(x[k]).slice(0, limit);
        }
      });
      if (!allowedStates.includes(clean.estado)) clean.estado = "idea";
      if (!allowedFormats.includes(clean.formato)) clean.formato = "16:9";
      if (!allowedAudiences.includes(clean.ytAudiencia)) clean.ytAudiencia = "Hecho para niños";
      clean.personajes = Array.isArray(x.personajes)
        ? x.personajes.filter(function (p) { return ["leo","luna","toby","bombo"].includes(p); })
        : ["leo","luna","toby","bombo"];
      return clean;
    });
  }

  function visibleItems(list) {
    return list.filter(function (it) {
      var haystack = [it.titulo,it.categoria,it.tipo,it.escenario,it.objetivo].join(" ").toLowerCase();
      return (!searchTerm || haystack.indexOf(searchTerm) !== -1) &&
        (!stateFilter || it.estado === stateFilter);
    });
  }

  function pieza(p) {
    var it = {
      id: p.id,
      fecha: p.fecha,
      titulo: p.titulo,
      descripcion: p.descripcion,
      categoria: p.categoria,
      duracion: p.duracion,
      tipo: p.tipo,
      formato: "16:9",
      personajes: ["leo", "luna", "toby", "bombo"],
      escenario: p.escenario,
      objetivo: p.objetivo,
      guion: p.guion,
      letra: p.letra || "",
      suno: "",
      visual: "",
      animacion: "",
      miniatura: p.miniatura,
      subtitulos: p.subtitulos || "",
      estado: p.estado,
      notas: p.notas,
      ytTitulo: p.ytTitulo,
      ytDescripcion: p.ytDescripcion,
      ytTags: p.ytTags,
      ytFecha: p.fecha,
      ytUrl: "",
      ytId: "",
      ytAudiencia: "Hecho para niños",
      ytEstado: p.ytEstado,
      hilo: null
    };
    it.suno = B.promptSuno(it);
    it.visual = B.promptVisual(it);
    it.animacion = B.promptAnim(it);
    return it;
  }

  function seedReal() {
    items = [
      pieza({
        id: "c-parque-2026-11-12",
        fecha: "2026-11-12",
        titulo: "Hoy vamos al parque",
        descripcion: "Primera publicación del canal. Historia narrada por Eva.",
        categoria: "aventura",
        duracion: "5:52",
        tipo: "Grandes aventuras",
        escenario: "Casa y parque",
        objetivo: "Prepararse, jugar juntos y compartir.",
        guion: "historias/hoy-vamos-al-parque/guion.txt",
        miniatura: "img/piezas/parque.jpg",
        estado: "programado",
        notas: "SUBIR MAÑANA 12 nov. MP4: historias/hoy-vamos-al-parque/Hoy_vamos_al_parque.mp4. Textos: youtube/Hoy_vamos_al_parque.txt. Made for Kids. No subir hoy 11 nov.",
        ytTitulo: "Hoy vamos al parque | Cuento infantil | Ramón del Pozo Kids",
        ytDescripcion: "Leo, Luna, Toby y Bombo van al parque: zapatos, crema solar, barras, tobogán y columpios. Narrado por Eva.",
        ytTags: "Ramón del Pozo Kids, Hoy vamos al parque, cuento infantil, Leo, Luna, Toby, Bombo, parque, español, preescolar",
        ytEstado: "programar 12 nov"
      }),
      pieza({
        id: "c-sisi-2026-11-13",
        fecha: "2026-11-13",
        titulo: "Sí, sí, sí, me encanta",
        descripcion: "Canción de rutinas. La que mejor encaja de las montadas.",
        categoria: "colores",
        duracion: "2:41",
        tipo: "Canción",
        escenario: "Casa, jardín, baño",
        objetivo: "Cantar, jugar, cepillarse y dormir.",
        guion: "canciones/si-si-si-me-encanta/",
        miniatura: "img/piezas/si-si-si.jpg",
        estado: "revision",
        notas: "MP4: canciones/si-si-si-me-encanta/Si_si_si_me_encanta.mp4",
        ytTitulo: "Sí, sí, sí, me encanta | Canción infantil | Ramón del Pozo Kids",
        ytDescripcion: "Canción original con Leo, Luna, Toby y Bombo.",
        ytTags: "Ramón del Pozo Kids, canción infantil, Leo, Luna, Toby, Bombo, rutinas, español",
        ytEstado: "no publicado"
      }),
      pieza({
        id: "c-ole-2026-11-14",
        fecha: "2026-11-14",
        titulo: "Olé, olé, vamos a jugar",
        descripcion: "Canción de fútbol y palmas.",
        categoria: "juego",
        duracion: "2:52",
        tipo: "Juegos, risas y diversión",
        escenario: "Campo y gradas",
        objetivo: "Jugar en equipo.",
        guion: "canciones/ole-ole-vamos-a-jugar/",
        miniatura: "img/piezas/ole-ole.jpg",
        estado: "revision",
        notas: "MP4: canciones/ole-ole-vamos-a-jugar/Ole_ole_vamos_a_jugar.mp4",
        ytTitulo: "Olé, olé, vamos a jugar | Canción infantil | Ramón del Pozo Kids",
        ytDescripcion: "Leo, Luna, Toby y Bombo juegan al fútbol. Olé, olé.",
        ytTags: "Ramón del Pozo Kids, olé, fútbol infantil, canción, Leo, Luna, Toby, Bombo",
        ytEstado: "no publicado"
      }),
      pieza({
        id: "c-bus-2026-11-15",
        fecha: "2026-11-15",
        titulo: "El autobús de la alegría",
        descripcion: "Canción del autobús, con gente en la calle, mamás y papás.",
        categoria: "especial",
        duracion: "3:05",
        tipo: "Especial",
        escenario: "Ciudad y autobús",
        objetivo: "Pasear juntos.",
        guion: "canciones/el-autobus-de-la-alegria/",
        miniatura: "img/piezas/autobus.jpg",
        estado: "revision",
        notas: "MP4 remontado: canciones/el-autobus-de-la-alegria/El_autobus_de_la_alegria.mp4",
        ytTitulo: "El autobús de la alegría | Canción infantil | Ramón del Pozo Kids",
        ytDescripcion: "Las ruedas del autobús, las puertas, las mamás y los papás. Paseo por la ciudad.",
        ytTags: "Ramón del Pozo Kids, autobús, canción infantil, ruedas, Leo, Luna, Toby, Bombo",
        ytEstado: "no publicado"
      }),
      pieza({
        id: "c-motor-2026-11-16",
        fecha: "2026-11-16",
        titulo: "El motor de las grandes aventuras",
        descripcion: "Historia corta: el mapa y el primer paso.",
        categoria: "historia",
        duracion: "0:52",
        tipo: "Cuentos e historias",
        escenario: "Jardín",
        objetivo: "Atreverse juntos.",
        miniatura: "img/piezas/motor.jpg",
        estado: "programado",
        notas: "YouTube 16 nov 08:00. https://www.youtube.com/watch?v=AT8D44PuXIs",
        ytTitulo: "El motor de las grandes aventuras | Ramón del Pozo Kids",
        ytDescripcion: "Leo encuentra un mapa. Luna, Toby y Bombo van con él.",
        ytTags: "Ramón del Pozo Kids, aventura, mapa, Leo, Luna, Toby, Bombo",
        ytEstado: "programado 16 nov"
      }),
      pieza({
        id: "c-tesoros-2026-11-18",
        fecha: "2026-11-18",
        titulo: "Los diez tesoros del jardín",
        descripcion: "Historia de Eva. Números del 1 al 10.",
        categoria: "numeros",
        duracion: "4:34",
        tipo: "Aprendemos los números",
        escenario: "Jardín",
        objetivo: "Contar del 1 al 10.",
        guion: "historias/los-diez-tesoros-del-jardin/guion.txt",
        miniatura: "img/piezas/tesoros.jpg",
        estado: "revision",
        notas: "MP4: historias/los-diez-tesoros-del-jardin/Los_diez_tesoros_del_jardin.mp4. Voz Eva Dorado.",
        ytTitulo: "Los diez tesoros del jardín | Aprendemos los números del 1 al 10 | Ramón del Pozo Kids",
        ytDescripcion: "Diez tesoros, diez números. Cuenta en voz alta con Leo, Luna, Toby y Bombo.",
        ytTags: "Ramón del Pozo Kids, números, contar, 1 al 10, cuento infantil, Eva, Leo, Luna, Toby, Bombo",
        ytEstado: "no publicado"
      }),
      pieza({
        id: "c-numeros-cancion-2026-11-17",
        fecha: "2026-11-17",
        titulo: "Aprendemos los números",
        descripcion: "Canción del 1 al 10.",
        categoria: "numeros",
        duracion: "3:00",
        tipo: "Aprendemos los números",
        escenario: "Jardín",
        objetivo: "Cantar del 1 al 10.",
        miniatura: "img/piezas/numeros.jpg",
        estado: "programado",
        notas: "YouTube 17 nov 08:00. https://www.youtube.com/watch?v=3zSWV_DUxSw",
        ytTitulo: "Aprendemos los números | Canción del 1 al 10 | Ramón del Pozo Kids",
        ytDescripcion: "Canción original para contar del 1 al 10.",
        ytTags: "Ramón del Pozo Kids, números, canción infantil, 1 al 10",
        ytEstado: "programado 17 nov"
      }),
      pieza({
        id: "c-colores-cancion-2026-11-18",
        fecha: "2026-11-18",
        titulo: "Aprendemos los colores",
        descripcion: "Canción de los colores.",
        categoria: "colores",
        duracion: "2:24",
        tipo: "Aprendemos los colores",
        escenario: "Jardín",
        objetivo: "Cantar los colores.",
        miniatura: "img/piezas/colores.jpg",
        estado: "publicado",
        notas: "YouTube 18 nov. https://www.youtube.com/watch?v=neLCMGbiccg Short: https://www.youtube.com/watch?v=zAzE465Jbhw",
        ytTitulo: "Aprendemos los colores | Canción infantil | Ramón del Pozo Kids",
        ytDescripcion: "Rojo como el corazón, amarillo como el sol, azul como el mar.",
        ytTags: "Ramón del Pozo Kids, aprendemos los colores, canción infantil",
        ytEstado: "publicado"
      }),
      pieza({
        id: "c-frutas-2026-11-20",
        fecha: "2026-11-20",
        titulo: "La fiesta de las frutas",
        descripcion: "Canción del huerto.",
        categoria: "colores",
        duracion: "2:51",
        tipo: "Aprendemos los colores",
        escenario: "Huerto",
        objetivo: "Frutas y colores.",
        miniatura: "img/piezas/fiesta-frutas.jpg",
        estado: "publicado",
        notas: "YouTube 20 nov. https://www.youtube.com/watch?v=PrF-ri52nro Short: https://www.youtube.com/watch?v=Hlkud1stpfA",
        ytTitulo: "La fiesta de las frutas | Canción infantil | Ramón del Pozo Kids",
        ytDescripcion: "Ven a la fiesta de las frutas con Leo, Luna, Toby y Bombo.",
        ytTags: "Ramón del Pozo Kids, frutas, canción infantil",
        ytEstado: "programado 20 nov"
      }),
      pieza({
        id: "c-animales-2026-11-21",
        fecha: "2026-11-21",
        titulo: "Los sonidos de los animales",
        descripcion: "Canción de la granja.",
        categoria: "animales",
        duracion: "2:33",
        tipo: "Los sonidos de los animales",
        escenario: "Granja",
        objetivo: "Onomatopeyas de la granja.",
        miniatura: "img/piezas/animales.jpg",
        estado: "programado",
        notas: "YouTube 21 nov 08:00. https://www.youtube.com/watch?v=KqDFJlObFqw",
        ytTitulo: "Los sonidos de los animales | Canción de la granja",
        ytDescripcion: "Muu, oink, bee, cuac. La granja canta.",
        ytTags: "Ramón del Pozo Kids, sonidos de los animales, canción infantil",
        ytEstado: "programado 21 nov"
      }),
      pieza({
        id: "c-animales-short-2026-11-21",
        fecha: "2026-11-21",
        titulo: "Los sonidos de los animales (Short)",
        descripcion: "Short de la granja.",
        categoria: "animales",
        duracion: "0:51",
        tipo: "Los sonidos de los animales",
        escenario: "Granja",
        objetivo: "Onomatopeyas de la granja.",
        miniatura: "img/piezas/animales.jpg",
        estado: "programado",
        notas: "YouTube Short 21 nov 08:00 (Ramón lo pasó al 21). https://www.youtube.com/watch?v=I-a7l09Khcc",
        ytTitulo: "Los sonidos de los animales | Short | Ramón del Pozo Kids",
        ytDescripcion: "Muu, oink, bee, cuac. La granja canta.",
        ytTags: "Ramón del Pozo Kids, sonidos de los animales, Shorts",
        ytEstado: "programado 21 nov"
      }),
      pieza({
        id: "c-formas-2026-11-22",
        fecha: "2026-11-22",
        titulo: "Aprendemos las formas",
        descripcion: "Canción de las figuras.",
        categoria: "formas",
        duracion: "2:39",
        tipo: "Aprendemos las formas",
        escenario: "Jardín",
        objetivo: "Círculo, cuadrado y triángulo.",
        miniatura: "img/piezas/formas.jpg",
        estado: "programado",
        notas: "YouTube 22 nov 08:00. https://www.youtube.com/watch?v=laACyP6Z8lU Short: https://www.youtube.com/watch?v=Dd3ZqRQ2vE8",
        ytTitulo: "Aprendemos las formas | Círculo, cuadrado y triángulo | Ramón del Pozo Kids",
        ytDescripcion: "Círculo, cuadrado, triángulo y rectángulo.",
        ytTags: "Ramón del Pozo Kids, aprendemos las formas, canción infantil",
        ytEstado: "programado 22 nov"
      }),
      pieza({
        id: "c-abecedario-2026-11-23",
        fecha: "2026-11-23",
        titulo: "El abecedario",
        descripcion: "Canción de las letras A–Z.",
        categoria: "letras",
        duracion: "2:55",
        tipo: "El abecedario",
        escenario: "Parque",
        objetivo: "Letras del abecedario, con Ñ.",
        miniatura: "img/piezas/abecedario.jpg",
        estado: "programado",
        notas: "YouTube 23 nov 08:00. https://www.youtube.com/watch?v=m6KGBwfHWUM",
        ytTitulo: "El abecedario para niños | Canción de las letras",
        ytDescripcion: "Aprende el abecedario en español.",
        ytTags: "Ramón del Pozo Kids, abecedario, canción infantil",
        ytEstado: "programado 23 nov"
      }),
      pieza({
        id: "c-abecedario-short-2026-11-24",
        fecha: "2026-11-24",
        titulo: "El abecedario (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "letras",
        duracion: "0:57",
        tipo: "El abecedario",
        escenario: "Parque",
        objetivo: "Letras del abecedario, con Ñ.",
        miniatura: "img/piezas/abecedario.jpg",
        estado: "programado",
        notas: "YouTube Short 24 nov 08:00. https://www.youtube.com/watch?v=P3nRH8pbtQs → https://www.youtube.com/watch?v=m6KGBwfHWUM",
        ytTitulo: "El abecedario para niños | Short",
        ytDescripcion: "El abecedario. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, abecedario, Shorts",
        ytEstado: "programado 24 nov"
      }),
      pieza({
        id: "c-contar-11-20-2026-11-25",
        fecha: "2026-11-25",
        titulo: "Aprendemos los números del 11 al 20",
        descripcion: "Canción de once a veinte.",
        categoria: "numeros",
        duracion: "2:44",
        tipo: "Aprendemos los números",
        escenario: "Parque",
        objetivo: "Contar del 11 al 20.",
        miniatura: "img/piezas/contar-11-20.jpg",
        estado: "programado",
        notas: "YouTube 25 nov 08:00. https://www.youtube.com/watch?v=n3RAxacx3NI",
        ytTitulo: "Aprendemos los números | Del 11 al 20",
        ytDescripcion: "Aprende los números del 11 al 20.",
        ytTags: "Ramón del Pozo Kids, números 11 al 20, canción infantil",
        ytEstado: "programado 25 nov"
      }),
      pieza({
        id: "c-contar-11-20-short-2026-11-26",
        fecha: "2026-11-26",
        titulo: "Aprendemos los números del 11 al 20 (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "numeros",
        duracion: "0:47",
        tipo: "Aprendemos los números",
        escenario: "Parque",
        objetivo: "Contar del 11 al 20.",
        miniatura: "img/piezas/contar-11-20.jpg",
        estado: "programado",
        notas: "YouTube Short 26 nov 08:00. https://www.youtube.com/watch?v=eOxrypmyHVw → https://www.youtube.com/watch?v=n3RAxacx3NI",
        ytTitulo: "Aprendemos los números del 11 al 20 | Short",
        ytDescripcion: "Del 11 al 20. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, números 11 al 20, Shorts",
        ytEstado: "programado 26 nov"
      }),
      pieza({
        id: "c-dias-semana-2026-11-27",
        fecha: "2026-11-27",
        titulo: "Los días de la semana",
        descripcion: "Canción de lunes a domingo.",
        categoria: "dias",
        duracion: "3:18",
        tipo: "Los días de la semana",
        escenario: "Parque",
        objetivo: "Memorizar los siete días.",
        miniatura: "img/piezas/dias-semana.jpg",
        estado: "programado",
        notas: "YouTube 27 nov 08:00. https://www.youtube.com/watch?v=c5i4g44ZKZo",
        ytTitulo: "Los días de la semana | Canción infantil",
        ytDescripcion: "Aprende los días de la semana en español.",
        ytTags: "Ramón del Pozo Kids, días de la semana, canción infantil",
        ytEstado: "programado 27 nov"
      }),
      pieza({
        id: "c-dias-semana-short-2026-11-28",
        fecha: "2026-11-28",
        titulo: "Los días de la semana (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "dias",
        duracion: "0:57",
        tipo: "Los días de la semana",
        escenario: "Parque",
        objetivo: "Memorizar los siete días.",
        miniatura: "img/piezas/dias-semana.jpg",
        estado: "programado",
        notas: "YouTube Short 28 nov 08:00. https://www.youtube.com/watch?v=EBKp0A4-9bQ → https://www.youtube.com/watch?v=c5i4g44ZKZo",
        ytTitulo: "Los días de la semana | Short",
        ytDescripcion: "Los días de la semana. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, días de la semana, Shorts",
        ytEstado: "programado 28 nov"
      }),
      pieza({
        id: "c-partes-cuerpo-2026-11-29",
        fecha: "2026-11-29",
        titulo: "Aprendemos las partes del cuerpo",
        descripcion: "Canción para tocar y mover.",
        categoria: "cuerpo",
        duracion: "2:59",
        tipo: "Aprendemos las partes del cuerpo",
        escenario: "Parque",
        objetivo: "Reconocer las partes del cuerpo.",
        miniatura: "img/piezas/partes-cuerpo.jpg",
        estado: "programado",
        notas: "YouTube 29 nov 08:00. https://www.youtube.com/watch?v=HYG2wUOBt-c",
        ytTitulo: "Aprendemos las partes del cuerpo | Canción infantil",
        ytDescripcion: "Aprende las partes del cuerpo en español.",
        ytTags: "Ramón del Pozo Kids, partes del cuerpo, canción infantil",
        ytEstado: "programado 29 nov"
      }),
      pieza({
        id: "c-partes-cuerpo-short-2026-11-30",
        fecha: "2026-11-30",
        titulo: "Aprendemos las partes del cuerpo (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "cuerpo",
        duracion: "0:57",
        tipo: "Aprendemos las partes del cuerpo",
        escenario: "Parque",
        objetivo: "Reconocer las partes del cuerpo.",
        miniatura: "img/piezas/partes-cuerpo.jpg",
        estado: "programado",
        notas: "YouTube Short 30 nov 08:00. https://www.youtube.com/watch?v=UiUMv44UVLw → https://www.youtube.com/watch?v=HYG2wUOBt-c",
        ytTitulo: "Aprendemos las partes del cuerpo | Short",
        ytDescripcion: "Las partes del cuerpo. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, partes del cuerpo, Shorts",
        ytEstado: "programado 30 nov"
      }),
      pieza({
        id: "c-animales-mar-2026-12-01",
        fecha: "2026-12-01",
        titulo: "Aprendemos los animales del mar",
        descripcion: "Canción para nadar e imitar animales del mar.",
        categoria: "animales",
        duracion: "3:09",
        tipo: "Aprendemos los animales del mar",
        escenario: "Fondo del mar",
        objetivo: "Reconocer animales del mar.",
        miniatura: "img/piezas/animales-mar.jpg",
        estado: "programado",
        notas: "YouTube 1 dic 08:00. https://www.youtube.com/watch?v=rKhkGyEQnfI",
        ytTitulo: "Aprendemos los animales del mar | Canción infantil",
        ytDescripcion: "Aprende los animales del mar en español.",
        ytTags: "Ramón del Pozo Kids, animales del mar, canción infantil",
        ytEstado: "programado 1 dic"
      }),
      pieza({
        id: "c-animales-mar-short-2026-12-02",
        fecha: "2026-12-02",
        titulo: "Aprendemos los animales del mar (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "animales",
        duracion: "0:57",
        tipo: "Aprendemos los animales del mar",
        escenario: "Fondo del mar",
        objetivo: "Reconocer animales del mar.",
        miniatura: "img/piezas/animales-mar.jpg",
        estado: "programado",
        notas: "YouTube Short 2 dic 08:00. https://www.youtube.com/watch?v=eCefAUH59vE → https://www.youtube.com/watch?v=rKhkGyEQnfI",
        ytTitulo: "Aprendemos los animales del mar | Short",
        ytDescripcion: "Animales del mar. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, animales del mar, Shorts",
        ytEstado: "programado 2 dic"
      }),
      pieza({
        id: "c-santa-claus-2026-12-05",
        fecha: "2026-12-05",
        titulo: "Santa Claus ya viene",
        descripcion: "Canción de Navidad con Leo, Luna, Toby y Bombo.",
        categoria: "navidad",
        duracion: "2:23",
        tipo: "Santa Claus ya viene",
        escenario: "Casa nevada",
        objetivo: "Cantar que Santa ya viene.",
        miniatura: "img/piezas/santa-claus.jpg",
        estado: "programado",
        notas: "YouTube 5 dic 08:00. https://www.youtube.com/watch?v=5dLUnVMN8i8",
        ytTitulo: "🎅🎄 ¡SANTA CLAUS YA VIENE! | Canción Infantil de Navidad",
        ytDescripcion: "Leo, Luna, Toby y Bombo cantan con Santa.",
        ytTags: "Ramón del Pozo Kids, Santa Claus, canción de Navidad",
        ytEstado: "programado 5 dic"
      }),
      pieza({
        id: "c-santa-claus-short-2026-12-06",
        fecha: "2026-12-06",
        titulo: "Santa Claus ya viene (Short)",
        descripcion: "Short de Navidad con Leo, Luna, Toby y Bombo.",
        categoria: "navidad",
        duracion: "0:44",
        tipo: "Santa Claus ya viene",
        escenario: "Casa nevada",
        objetivo: "Cantar que Santa ya viene.",
        miniatura: "img/piezas/santa-claus.jpg",
        estado: "programado",
        notas: "YouTube Short 6 dic 08:00. https://www.youtube.com/watch?v=UovHLCteGHk → https://www.youtube.com/watch?v=5dLUnVMN8i8",
        ytTitulo: "¡Santa Claus ya viene! Canción de Navidad #shorts #cancionesinfantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo dan palmas y abren un regalo.",
        ytTags: "Ramón del Pozo Kids, Santa Claus, Shorts, canciones infantiles",
        ytEstado: "programado 6 dic"
      }),
      pieza({
        id: "c-numeros-21-30-2026-12-08",
        fecha: "2026-12-08",
        titulo: "Aprendemos los números | Del 21 al 30",
        descripcion: "Canción del 21 al 30 con Leo, Luna, Toby y Bombo.",
        categoria: "numeros",
        duracion: "2:25",
        tipo: "Aprendemos los números",
        escenario: "Parque",
        objetivo: "Contar del 21 al 30.",
        miniatura: "img/piezas/numeros-21-30.jpg",
        estado: "programado",
        notas: "YouTube 8 dic 08:00. https://www.youtube.com/watch?v=9UCz89_fnR0",
        ytTitulo: "Aprendemos los números | Del 21 al 30",
        ytDescripcion: "Leo, Luna, Toby y Bombo cuentan del 21 al 30.",
        ytTags: "Ramón del Pozo Kids, números del 21 al 30, canción de números",
        ytEstado: "programado 8 dic"
      }),
      pieza({
        id: "c-numeros-21-30-short-2026-12-09",
        fecha: "2026-12-09",
        titulo: "Aprendemos los números del 21 al 30 (Short)",
        descripcion: "Short del coro, del 21 al 30.",
        categoria: "numeros",
        duracion: "0:56",
        tipo: "Aprendemos los números",
        escenario: "Parque",
        objetivo: "Contar del 21 al 30.",
        miniatura: "img/piezas/numeros-21-30.jpg",
        estado: "programado",
        notas: "YouTube Short 9 dic 08:00. https://www.youtube.com/watch?v=RZ0wqhfgiEE → https://www.youtube.com/watch?v=9UCz89_fnR0",
        ytTitulo: "Aprendemos los números del 21 al 30 #shorts #cancionesinfantiles",
        ytDescripcion: "Del 21 al 30. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, números 21 al 30, Shorts",
        ytEstado: "programado 9 dic"
      }),
      pieza({
        id: "c-verduras-2026-12-13",
        fecha: "2026-12-13",
        titulo: "Las verduras son mis amigas",
        descripcion: "Canción de verduras con Leo, Luna, Toby y Bombo.",
        categoria: "cancion",
        duracion: "2:52",
        tipo: "Las verduras son mis amigas",
        escenario: "Huerto",
        objetivo: "Reconocer verduras cantando.",
        miniatura: "img/piezas/verduras.jpg",
        estado: "programado",
        notas: "YouTube 13 dic 08:00. https://www.youtube.com/watch?v=zsBDR0P978s",
        ytTitulo: "Las verduras son mis amigas | Canción infantil",
        ytDescripcion: "Leo, Luna, Toby y Bombo cantan con zanahoria, tomate, brócoli y guisantes.",
        ytTags: "Ramón del Pozo Kids, verduras, canción infantil",
        ytEstado: "programado 13 dic"
      }),
      pieza({
        id: "c-verduras-short-2026-12-14",
        fecha: "2026-12-14",
        titulo: "Las verduras son mis amigas (Short)",
        descripcion: "Short del estribillo, con enlace al vídeo largo.",
        categoria: "cancion",
        duracion: "0:53",
        tipo: "Las verduras son mis amigas",
        escenario: "Huerto",
        objetivo: "Reconocer verduras cantando.",
        miniatura: "img/piezas/verduras.jpg",
        estado: "programado",
        notas: "YouTube Short 14 dic 08:00. https://www.youtube.com/watch?v=s_n7YViMX0A → https://www.youtube.com/watch?v=zsBDR0P978s",
        ytTitulo: "¡Qué ricas son! Las verduras son mis amigas #shorts #cancionesinfantiles",
        ytDescripcion: "¡Verduras, verduras! Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, verduras, Shorts",
        ytEstado: "programado 14 dic"
      }),
      pieza({
        id: "c-misterio-letras-2026-12-16",
        fecha: "2026-12-16",
        titulo: "El misterio de las letras perdidas",
        descripcion: "Historia: las letras se han ido del libro y hay que buscarlas.",
        categoria: "letras",
        duracion: "1:48",
        tipo: "El misterio de las letras perdidas",
        escenario: "Libro mágico",
        objetivo: "Letras del abecedario, con Ñ.",
        miniatura: "img/piezas/misterio-letras.jpg",
        estado: "programado",
        notas: "YouTube 16 dic 08:00. https://www.youtube.com/watch?v=EtBnmYvA7JU",
        ytTitulo: "El misterio de las letras perdidas | Canción del abecedario",
        ytDescripcion: "Leo, Luna, Toby y Bombo buscan las letras que faltan.",
        ytTags: "Ramón del Pozo Kids, letras perdidas, abecedario",
        ytEstado: "programado 16 dic"
      }),
      pieza({
        id: "c-misterio-letras-short-2026-12-17",
        fecha: "2026-12-17",
        titulo: "El misterio de las letras perdidas (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "letras",
        duracion: "0:55",
        tipo: "El misterio de las letras perdidas",
        escenario: "Libro mágico",
        objetivo: "Letras del abecedario, con Ñ.",
        miniatura: "img/piezas/misterio-letras.jpg",
        estado: "programado",
        notas: "YouTube Short 17 dic 08:00. https://www.youtube.com/watch?v=D4L6Nk5OMhc → https://www.youtube.com/watch?v=EtBnmYvA7JU",
        ytTitulo: "El misterio de las letras perdidas #shorts #cancionesinfantiles",
        ytDescripcion: "El misterio de las letras perdidas. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, letras perdidas, Shorts",
        ytEstado: "programado 17 dic"
      }),
      pieza({
        id: "c-habitos-2026-12-19",
        fecha: "2026-12-19",
        titulo: "Aprendemos los hábitos",
        descripcion: "Canción: diez hábitos buenos con Leo, Luna, Toby y Bombo.",
        categoria: "cancion",
        duracion: "5:41",
        tipo: "Aprendemos los hábitos",
        escenario: "Jardín y casa",
        objetivo: "Compartir, agradecer, recoger, lavarse, vestirse, cruzar, oscuridad, turno, ayudar, naturaleza.",
        miniatura: "img/piezas/habitos.jpg",
        estado: "programado",
        notas: "YouTube 19 dic 08:00. https://www.youtube.com/watch?v=FPfOcMTRXns",
        ytTitulo: "Aprendemos los hábitos | Pequeños hábitos, grandes aprendizajes",
        ytDescripcion: "Leo, Luna, Toby y Bombo cantan 10 hábitos.",
        ytTags: "Ramón del Pozo Kids, hábitos, canciones infantiles",
        ytEstado: "programado 19 dic"
      }),
      pieza({
        id: "c-habitos-short-2026-12-20",
        fecha: "2026-12-20",
        titulo: "Aprendemos los hábitos (Short)",
        descripcion: "Short con enlace al vídeo largo.",
        categoria: "cancion",
        duracion: "0:54",
        tipo: "Aprendemos los hábitos",
        escenario: "Jardín y casa",
        objetivo: "Estribillo de hábitos.",
        miniatura: "img/piezas/habitos.jpg",
        estado: "programado",
        notas: "YouTube Short 20 dic 08:00. https://www.youtube.com/watch?v=R_gZ2JMSvO4 → https://www.youtube.com/watch?v=FPfOcMTRXns",
        ytTitulo: "Aprendemos los hábitos #shorts #cancionesinfantiles",
        ytDescripcion: "Aprendemos los hábitos. Vídeo completo enlazado.",
        ytTags: "Ramón del Pozo Kids, hábitos, Shorts",
        ytEstado: "programado 20 dic"
      }),
      pieza({
        id: "c-feliz-navidad-2026-12-25",
        fecha: "2026-12-25",
        titulo: "Feliz Navidad",
        descripcion: "Canción de Nochebuena con Leo, Luna, Toby y Bombo.",
        categoria: "navidad",
        duracion: "3:35",
        tipo: "Feliz Navidad",
        escenario: "Salón de Navidad",
        objetivo: "Celebrar la Navidad cantando.",
        miniatura: "img/piezas/feliz-navidad.jpg",
        estado: "programado",
        notas: "YouTube 25 dic 08:00. https://www.youtube.com/watch?v=QheKLeP8Rb0",
        ytTitulo: "Feliz Navidad | Canciones Infantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo celebran la Nochebuena.",
        ytTags: "Ramón del Pozo Kids, Feliz Navidad, canciones infantiles",
        ytEstado: "programado 25 dic"
      }),
      pieza({
        id: "c-feliz-ano-nuevo-2026-12-31",
        fecha: "2026-12-31",
        titulo: "¡Feliz Año Nuevo!",
        descripcion: "Canción de campanadas y Año Nuevo con los cuatro.",
        categoria: "navidad",
        duracion: "3:43",
        tipo: "Feliz Año Nuevo",
        escenario: "Fiesta de Nochevieja",
        objetivo: "Celebrar el Año Nuevo cantando.",
        miniatura: "img/piezas/feliz-ano-nuevo.jpg",
        estado: "programado",
        notas: "YouTube 31 dic 08:00. https://www.youtube.com/watch?v=Q5hj1xCzsN8",
        ytTitulo: "¡Feliz Año Nuevo! | Canciones Infantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo cuentan las campanadas.",
        ytTags: "Ramón del Pozo Kids, Feliz Año Nuevo, canciones infantiles",
        ytEstado: "programado 31 dic"
      }),
      pieza({
        id: "c-ya-vienen-reyes-2027-01-03",
        fecha: "2027-01-03",
        titulo: "¡Ya vienen los Reyes Magos!",
        descripcion: "Canción de Reyes con Melchor, Gaspar y Baltasar.",
        categoria: "navidad",
        duracion: "3:20",
        tipo: "Ya vienen los Reyes Magos",
        escenario: "Camino de Oriente",
        objetivo: "Esperar a los Reyes Magos.",
        miniatura: "img/piezas/ya-vienen-reyes.jpg",
        estado: "programado",
        notas: "YouTube 3 ene 08:00. https://www.youtube.com/watch?v=hR4UpFJPw5E",
        ytTitulo: "¡Ya vienen los Reyes Magos! | Canciones Infantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo esperan a los Reyes Magos.",
        ytTags: "Ramón del Pozo Kids, Reyes Magos, canciones infantiles",
        ytEstado: "programado 3 ene"
      }),
      pieza({
        id: "c-noche-magica-reyes-2027-01-05",
        fecha: "2027-01-05",
        titulo: "La Noche Mágica de Reyes",
        descripcion: "Canción de la noche de Reyes con regalos.",
        categoria: "navidad",
        duracion: "3:43",
        tipo: "La Noche Mágica de Reyes",
        escenario: "Noche de Reyes",
        objetivo: "La magia de la noche de Reyes.",
        miniatura: "img/piezas/noche-magica-reyes.jpg",
        estado: "programado",
        notas: "YouTube 5 ene 08:00. https://www.youtube.com/watch?v=F8tezrcpenc",
        ytTitulo: "La Noche Mágica de Reyes | Canciones Infantiles",
        ytDescripcion: "Leo, Luna, Toby y Bombo se duermen y llegan los Reyes.",
        ytTags: "Ramón del Pozo Kids, Reyes Magos, canciones infantiles",
        ytEstado: "programado 5 ene"
      })
    ];
    save();
  }

  function byDate(s) {
    return items.filter(function (it) { return it.fecha === s; });
  }
  function usedTitles() {
    return new Set(items.map(function (it) { return (it.titulo || "").toLowerCase(); }));
  }

  function pickIdea(clave, used, preferHilo) {
    var bank = B.IDEAS[clave] || [];
    var pool = bank.filter(function (x) { return !used.has(x.titulo.toLowerCase()); });
    if (preferHilo) {
      var linked = pool.filter(function (x) { return x.hilo === preferHilo; });
      if (linked.length) pool = linked;
    }
    if (!pool.length) {
      return {
        titulo: "Nueva pieza de " + clave + " · " + uid().slice(-4),
        escenario: "Casa y jardín",
        objetivo: "Los cuatro amigos juntos.",
        hilo: null
      };
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function blankFor(dateStr) {
    var d = parseIso(dateStr);
    var slot = slotOf(d);
    return {
      id: uid(),
      fecha: dateStr,
      titulo: "",
      descripcion: "",
      categoria: slot.categoria,
      duracion: slot.duracion,
      tipo: slot.tipo,
      formato: slot.formato,
      personajes: ["leo", "luna", "toby", "bombo"],
      escenario: "",
      objetivo: "",
      guion: "",
      letra: "",
      suno: "",
      visual: "",
      animacion: "",
      miniatura: "",
      subtitulos: "",
      estado: "idea",
      notas: "",
      ytTitulo: "",
      ytDescripcion: "",
      ytTags: "Ramón del Pozo Kids, Leo, Luna, Toby, Bombo, infantil",
      ytFecha: dateStr,
      ytUrl: "",
      ytId: "",
      ytAudiencia: "Hecho para niños",
      ytEstado: "no publicado",
      hilo: null
    };
  }

  function fillFromIdea(item, idea) {
    item.titulo = idea.titulo;
    item.escenario = idea.escenario;
    item.objetivo = idea.objetivo;
    item.hilo = idea.hilo;
    item.descripcion = slotOf(parseIso(item.fecha)).tipo + ". Protagonistas: Leo, Luna, Toby y Bombo.";
    item.suno = B.promptSuno(item);
    item.visual = B.promptVisual(item);
    item.animacion = B.promptAnim(item);
    item.ytTitulo = idea.titulo + " | Ramón del Pozo Kids";
    return item;
  }

  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2600);
  }

  function stats() {
    var s = { total: items.length, idea: 0, prod: 0, listo: 0, prog: 0, pub: 0, shorts: 0, canciones: 0, historias: 0 };
    items.forEach(function (it) {
      if (it.estado === "idea" || it.estado === "pendiente") s.idea++;
      else if (it.estado === "programado") s.prog++;
      else if (it.estado === "publicado") s.pub++;
      else if (it.estado === "revision" || it.estado === "edicion" || it.estado === "animacion") s.listo++;
      else s.prod++;
      if (it.formato === "9:16") s.shorts++;
      if (it.categoria === "short-musical" || it.categoria === "especial") s.canciones++;
      if (it.categoria === "historia" || it.categoria === "aventura") s.historias++;
    });
    var peso = { idea: 8, pendiente: 15, guion: 30, musica: 40, escenas: 55, animacion: 70, edicion: 80, revision: 88, programado: 95, publicado: 100 };
    var suma = 0;
    items.forEach(function (it) { suma += peso[it.estado] || 8; });
    var pct = s.total ? Math.round(suma / s.total) : 0;
    $("st-total").textContent = s.total;
    $("st-pend").textContent = s.idea;
    $("st-prod").textContent = s.prod;
    $("st-prog").textContent = s.prog;
    $("st-pub").textContent = s.pub;
    $("st-bar").style.width = pct + "%";
    $("st-pct").textContent = pct + "%";
    return s;
  }

  function faces(ids) {
    ids = ids && ids.length ? ids : [];
    return ids.map(function (id) {
      var p = B.PERSONAJES[id];
      return p ? '<img src="' + p.img + '" alt="' + p.nombre + '" title="' + p.nombre + '">' : "";
    }).join("");
  }

  function pillEstado(id) {
    var e = estadoOf(id);
    return '<span class="pill" style="background:' + e.color + '">' + e.label + "</span>";
  }

  function renderWeek() {
    var html = "";
    for (var i = 0; i < 7; i++) {
      var d = addDays(cursor, i);
      var slot = slotOf(d);
      var list = visibleItems(byDate(iso(d)));
      var body = list.map(function (it) {
        return (
          '<button class="card-item" data-open="' + it.id + '">' +
          "<h3>" + esc(it.titulo || "(sin título)") + "</h3>" +
          '<div class="meta">' + esc(it.formato) + " · " + esc(it.duracion) + "</div>" +
          pillEstado(it.estado) +
          '<div class="faces">' + faces(it.personajes) + "</div></button>"
        );
      }).join("");
      if (!list.length) {
        body = '<button class="empty" data-new="' + iso(d) + '">+ Crear contenido de ' + slot.nombre + "</button>";
      }
      html +=
        '<article class="day-col"><div class="day-h" style="background:' + slot.color + '">' +
        slot.nombre + " · " + d.getDate() + "/" + (d.getMonth() + 1) +
        "<small>" + slot.tipo + " · " + slot.formato + "</small></div>" +
        '<div class="slot">' + body + "</div></article>";
    }
    $("board").innerHTML = '<div class="week">' + html + "</div>";
    $("range").textContent = fmtRange(cursor, addDays(cursor, 6));
  }

  function renderMonth() {
    var first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    var start = startOfWeek(first);
    var html = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map(function (n) {
      return '<div class="dow">' + n + "</div>";
    }).join("");
    for (var i = 0; i < 42; i++) {
      var d = addDays(start, i);
      var out = d.getMonth() !== cursor.getMonth() ? " out" : "";
      var list = visibleItems(byDate(iso(d)));
      var btns = list.map(function (it) {
        return '<button data-open="' + it.id + '">' + esc(it.titulo || "Sin título") + "</button>";
      }).join("");
      if (!list.length && !out) {
        btns = '<button class="empty" data-new="' + iso(d) + '" style="width:100%">+</button>';
      }
      html += '<div class="mcell' + out + '"><div class="n">' + d.getDate() + "</div>" + btns + "</div>";
    }
    $("board").innerHTML = '<div class="month">' + html + "</div>";
    $("range").textContent = first.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
  }

  function renderList() {
    var rows = visibleItems(items.slice()).sort(function (a, b) { return a.fecha.localeCompare(b.fecha); });
    var body = rows.map(function (it) {
      var slot = slotOf(parseIso(it.fecha));
      return "<tr><td>" + it.fecha + "</td><td>" + slot.nombre + "</td><td><button class='link' data-open='" + it.id + "'>" +
        esc(it.titulo || "(sin título)") + "</button></td><td>" + esc(it.tipo) + "</td><td>" +
        esc(it.formato) + "</td><td>" + pillEstado(it.estado) + "</td><td>" + esc(it.ytEstado || "no publicado") + "</td></tr>";
    }).join("") || "<tr><td colspan='7'>Aún no hay contenidos. Genera una semana o pulsa un día.</td></tr>";
    $("board").innerHTML =
      "<table class='list'><thead><tr><th>Fecha</th><th>Día</th><th>Título</th><th>Tipo</th><th>Formato</th><th>Producción</th><th>YouTube</th></tr></thead><tbody>" +
      body + "</tbody></table>";
    $("range").textContent = items.length + " piezas";
  }

  function renderDash() {
    var s = stats();
    var weekCount = 0;
    for (var i = 0; i < 7; i++) weekCount += byDate(iso(addDays(cursor, i))).length;
    var chars = Object.keys(B.PERSONAJES).map(function (id) {
      var p = B.PERSONAJES[id];
      return '<article class="char-card"><img src="' + p.img + '" alt="' + p.nombre + '"><div><strong>' + p.nombre +
        "</strong> · " + p.edad + "<p>" + p.aspecto + "</p><p>" + p.voz + "</p></div></article>";
    }).join("");
    $("board").innerHTML =
      '<div class="dash"><section class="panel"><h2>Producción</h2>' +
      row("Pendientes (idea / pendiente)", s.idea) +
      row("En producción", s.prod) +
      row("Terminados o en revisión/edición", s.listo) +
      row("Programados", s.prog) +
      row("Publicados", s.pub) +
      row("Shorts (9:16)", s.shorts) +
      row("Canciones / especiales", s.canciones) +
      row("Historias y aventuras", s.historias) +
      row("Esta semana (vista actual)", weekCount) +
      '<p class="note">YouTube no se publica solo. El enlace se pega a mano cuando tú lo autorices.</p></section>' +
      '<section class="panel"><h2>Los cuatro (identidad fija)</h2><div class="chars">' + chars + "</div></section></div>";
    $("range").textContent = "Panel";
  }
  function row(a, b) {
    return '<div class="row"><span>' + a + "</span><strong>" + b + "</strong></div>";
  }

  function fmtRange(a, b) {
    return a.getDate() + "/" + (a.getMonth() + 1) + " – " + b.getDate() + "/" + (b.getMonth() + 1) + "/" + b.getFullYear();
  }
  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function paint() {
    stats();
    if (view === "semana") renderWeek();
    else if (view === "mes") renderMonth();
    else if (view === "lista") renderList();
    else renderDash();
  }

  function openItem(id) {
    var it = items.find(function (x) { return x.id === id; });
    if (!it) return;
    editing = it.id;
    fillForm(it);
    $("ficha").hidden = false;
    $("ficha-tit").textContent = it.titulo || "Nueva ficha";
  }
  function openNew(dateStr) {
    var it = blankFor(dateStr);
    items.push(it);
    save();
    openItem(it.id);
  }

  function fillForm(it) {
    var f = $("form-ficha");
    f.titulo.value = it.titulo || "";
    f.descripcion.value = it.descripcion || "";
    f.categoria.value = it.categoria || "";
    f.fecha.value = it.fecha || "";
    f.duracion.value = it.duracion || "";
    f.tipo.value = it.tipo || "";
    f.formato.value = it.formato || "16:9";
    f.escenario.value = it.escenario || "";
    f.objetivo.value = it.objetivo || "";
    f.guion.value = it.guion || "";
    f.letra.value = it.letra || "";
    f.suno.value = it.suno || "";
    f.visual.value = it.visual || "";
    f.animacion.value = it.animacion || "";
    f.miniatura.value = it.miniatura || "";
    f.subtitulos.value = it.subtitulos || "";
    f.estado.value = it.estado || "idea";
    f.notas.value = it.notas || "";
    f.ytTitulo.value = it.ytTitulo || "";
    f.ytDescripcion.value = it.ytDescripcion || "";
    f.ytTags.value = it.ytTags || "";
    f.ytFecha.value = it.ytFecha || "";
    f.ytUrl.value = it.ytUrl || "";
    f.ytId.value = it.ytId || "";
    f.ytAudiencia.value = it.ytAudiencia || "Hecho para niños";
    f.ytEstado.value = it.ytEstado || "no publicado";
    f.querySelectorAll("[name=personajes]").forEach(function (c) {
      c.checked = (it.personajes || []).indexOf(c.value) >= 0;
    });
  }

  function readForm() {
    var f = $("form-ficha");
    var pers = [];
    f.querySelectorAll("[name=personajes]:checked").forEach(function (c) { pers.push(c.value); });
    if (!pers.length) pers = ["leo", "luna", "toby", "bombo"];
    return {
      titulo: f.titulo.value.trim(),
      descripcion: f.descripcion.value.trim(),
      categoria: f.categoria.value,
      fecha: f.fecha.value,
      duracion: f.duracion.value.trim(),
      tipo: f.tipo.value.trim(),
      formato: f.formato.value,
      personajes: pers,
      escenario: f.escenario.value.trim(),
      objetivo: f.objetivo.value.trim(),
      guion: f.guion.value,
      letra: f.letra.value,
      suno: f.suno.value,
      visual: f.visual.value,
      animacion: f.animacion.value,
      miniatura: f.miniatura.value.trim(),
      subtitulos: f.subtitulos.value,
      estado: f.estado.value,
      notas: f.notas.value,
      ytTitulo: f.ytTitulo.value.trim(),
      ytDescripcion: f.ytDescripcion.value,
      ytTags: f.ytTags.value,
      ytFecha: f.ytFecha.value,
      ytUrl: f.ytUrl.value.trim(),
      ytId: f.ytId.value.trim(),
      ytAudiencia: f.ytAudiencia.value,
      ytEstado: f.ytEstado.value
    };
  }

  function saveFicha() {
    var data = readForm();
    if (!data.titulo) { toast("Pon un título"); return; }
    if (!data.fecha) { toast("Pon una fecha"); return; }
    var it = items.find(function (x) { return x.id === editing; });
    if (!it) return;
    Object.assign(it, data);
    if (!it.suno) it.suno = B.promptSuno(it);
    if (!it.visual) it.visual = B.promptVisual(it);
    if (!it.animacion) it.animacion = B.promptAnim(it);
    save();
    $("ficha").hidden = true;
    paint();
    toast("Ficha guardada");
  }

  function deleteFicha() {
    if (!editing) return;
    if (!confirm("¿Borrar esta ficha del calendario?")) return;
    items = items.filter(function (x) { return x.id !== editing; });
    save();
    $("ficha").hidden = true;
    paint();
    toast("Ficha eliminada");
  }

  function genIdeasForDay(dateStr) {
    var used = usedTitles();
    var it = blankFor(dateStr);
    var slot = slotOf(parseIso(dateStr));
    fillFromIdea(it, pickIdea(slot.clave, used, null));
    items.push(it);
    save();
    openItem(it.id);
    toast("Idea nueva: " + it.titulo);
  }

  function genMonth(weeks) {
    weeks = weeks || 4;
    var used = usedTitles();
    var start = startOfWeek(cursor);
    var created = 0;
    var lunesHilo = null;
    for (var w = 0; w < weeks; w++) {
      lunesHilo = null;
      for (var i = 0; i < 7; i++) {
        var d = addDays(start, w * 7 + i);
        var ds = iso(d);
        if (byDate(ds).length) continue;
        var slot = slotOf(d);
        var prefer = slot.clave === "jueves" ? lunesHilo : null;
        var idea = pickIdea(slot.clave, used, prefer);
        used.add(idea.titulo.toLowerCase());
        var it = fillFromIdea(blankFor(ds), idea);
        it.estado = "idea";
        items.push(it);
        created++;
        if (slot.clave === "lunes") lunesHilo = idea.hilo;
      }
    }
    save();
    paint();
    toast("Añadidas " + created + " ideas (estado: Idea). Revísalas antes de producir.");
  }

  function exportJSON() {
    var blob = new Blob([JSON.stringify({ v: 1, items: items }, null, 2)], { type: "application/json" });
    download(blob, "calendario-rdpk.json");
  }
  function exportCSV() {
    var cols = ["fecha", "titulo", "tipo", "formato", "duracion", "estado", "personajes", "escenario", "ytEstado", "ytUrl"];
    var lines = ["\ufeff" + cols.join(";")];
    items.forEach(function (it) {
      lines.push(cols.map(function (k) {
        var v = k === "personajes" ? (it.personajes || []).join(",") : (it[k] || "");
        return '"' + String(v).replace(/"/g, '""') + '"';
      }).join(";"));
    });
    download(new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" }), "calendario-rdpk.csv");
  }
  function exportFicha() {
    var it = items.find(function (x) { return x.id === editing; });
    if (!it) return;
    var txt = Object.keys(it).map(function (k) { return k.toUpperCase() + "\n" + (it[k] || "") + "\n"; }).join("\n");
    download(new Blob([txt], { type: "text/plain;charset=utf-8" }), (it.titulo || "ficha") + ".txt");
  }
  function exportPDF() {
    window.print();
  }
  function download(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  }
  function importJSON(file) {
    if (!file || file.size > 5 * 1024 * 1024) {
      toast("El archivo está vacío o supera el límite de 5 MB");
      return;
    }
    var r = new FileReader();
    r.onload = function () {
      try {
        var data = JSON.parse(r.result);
        var incoming = normalizeItems(data && data.items);
        if (!incoming.length) throw new Error("sin registros válidos");
        if (!confirm("La importación sustituirá el calendario actual por " + incoming.length + " fichas. ¿Continuar?")) return;
        var previous = items;
        items = incoming;
        if (save()) {
          paint();
          toast("Copia restaurada: " + items.length + " fichas");
        } else {
          items = previous;
          paint();
        }
      } catch (e) {
        toast("Archivo no válido o sin fichas compatibles");
      }
    };
    r.onerror = function () { toast("No se pudo leer el archivo"); };
    r.readAsText(file);
  }

  function rebuildPrompts() {
    var it = items.find(function (x) { return x.id === editing; });
    if (!it) return;
    Object.assign(it, readForm());
    it.suno = B.promptSuno(it);
    it.visual = B.promptVisual(it);
    it.animacion = B.promptAnim(it);
    fillForm(it);
    toast("Prompts con identidad fija de los cuatro");
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest("[data-open]");
    if (t) openItem(t.getAttribute("data-open"));
    t = ev.target.closest("[data-new]");
    if (t) openNew(t.getAttribute("data-new"));
  });

  $("vista-semana").onclick = function () { view = "semana"; setSeg(); paint(); };
  $("vista-mes").onclick = function () { view = "mes"; setSeg(); paint(); };
  $("vista-lista").onclick = function () { view = "lista"; setSeg(); paint(); };
  $("vista-panel").onclick = function () { view = "panel"; setSeg(); paint(); };
  function setSeg() {
    ["semana", "mes", "lista", "panel"].forEach(function (v) {
      $("vista-" + v).classList.toggle("is-on", view === v);
    });
  }
  $("prev").onclick = function () {
    if (view === "mes") cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1);
    else cursor = addDays(cursor, -7);
    cursor = startOfWeek(cursor);
    paint();
  };
  $("next").onclick = function () {
    if (view === "mes") cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
    else cursor = addDays(cursor, 7);
    cursor = startOfWeek(cursor);
    paint();
  };
  $("hoy").onclick = function () { cursor = startOfWeek(new Date()); paint(); };
  $("gen-idea").onclick = function () {
    for (var i = 0; i < 7; i++) {
      var ds = iso(addDays(cursor, i));
      if (!byDate(ds).length) {
        genIdeasForDay(ds);
        return;
      }
    }
    genIdeasForDay(iso(cursor));
  };
  $("gen-semana").onclick = function () { genMonth(1); };
  $("gen-mes").onclick = function () {
    if (confirm("¿Proponer ideas para 5 semanas desde el lunes de esta vista? Quedan en estado Idea, no se publican.")) genMonth(5);
  };
  $("exp-json").onclick = exportJSON;
  $("exp-csv").onclick = exportCSV;
  $("exp-pdf").onclick = exportPDF;
  $("imp").onclick = function () { $("file").click(); };
  $("file").onchange = function () { if (this.files[0]) importJSON(this.files[0]); this.value = ""; };
  $("cerrar-ficha").onclick = function () { $("ficha").hidden = true; };
  $("guardar-ficha").onclick = saveFicha;
  $("borrar-ficha").onclick = deleteFicha;
  $("prompts-ficha").onclick = rebuildPrompts;
  $("export-ficha").onclick = exportFicha;
  $("idea-ficha").onclick = function () {
    var it = items.find(function (x) { return x.id === editing; });
    if (!it) return;
    var slot = slotOf(parseIso(it.fecha || iso(new Date())));
    fillFromIdea(it, pickIdea(slot.clave, usedTitles(), null));
    fillForm(it);
    toast("Idea propuesta. Guarda si te vale.");
  };
  $("ficha").addEventListener("click", function (e) {
    if (e.target.id === "ficha") $("ficha").hidden = true;
  });

  var searchInput = $("buscar");
  var stateSelect = $("filtro-estado");
  if (searchInput) searchInput.addEventListener("input", function () {
    searchTerm = this.value.trim().toLowerCase();
    paint();
  });
  if (stateSelect) stateSelect.addEventListener("change", function () {
    stateFilter = this.value;
    paint();
  });
  B.ESTADOS.forEach(function (e) {
    var s = document.createElement("span");
    s.className = "pill";
    s.style.background = e.color;
    s.textContent = e.label;
    $("legend").appendChild(s);
  });

  load();
  paint();
})();
