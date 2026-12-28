(function () {
  "use strict";

  var CAT = window.RDPK_CATALOGO_WEB || {
    canal: { url: "https://www.youtube.com/@RamonDelPozoKids", zonaHoraria: "Europe/Madrid" },
    destacados: [],
    proximosEstrenos: [],
    publicados: [],
    playlists: [],
    estadisticasSnapshot: {}
  };

  var CATEGORY_LABELS = {
    all: "Todos los vídeos",
    aprender: "Aprender",
    cancion: "Canciones",
    historia: "Historias",
    recopilacion: "Recopilaciones",
    navidad: "Navidad y Reyes"
  };

  var CHARACTERS = {
    leo: {
      name: "Leo",
      role: "5 años · Protagonista y explorador",
      img: "img/personajes/leo.webp",
      alt: "Leo, niño de pelo castaño con camiseta crema de dinosaurios, pantalón corto azul y zapatillas rojas.",
      summary: "El motor del grupo. Curioso, entusiasta y siempre listo para salir a descubrir números, letras, animales y lugares nuevos.",
      aspecto: "Camiseta crema de dinosaurios, pantalón corto azul, zapatillas rojas.",
      caracter: "Simpático, curioso, sale a mirar y vuelve siempre con sus amigos.",
      voz: "«¡Vamos a ver!» · frases cortas y entusiasmo claro."
    },
    luna: {
      name: "Luna",
      role: "4 años · Curiosa y cantante",
      img: "img/personajes/luna.webp",
      alt: "Luna, niña con cinta roja, coleta, camiseta rosa, peto vaquero azul y zapatillas amarillas.",
      summary: "Lleva el ritmo y la alegría a cada aventura. Pregunta, canta y anima a los más pequeños a señalar y repetir.",
      aspecto: "Cinta roja, coleta, camiseta rosa, peto vaquero azul, zapatillas amarillas.",
      caracter: "Alegre, divertida, pregunta, canta y enseña al grupo.",
      voz: "«¡Mira, mira!» · risa fácil, melodía en cada frase."
    },
    toby: {
      name: "Toby",
      role: "Perrito de la familia",
      img: "img/personajes/toby.webp",
      alt: "Toby, perrito blanco con manchas beige en los ojos y collar naranja con chapa de patito.",
      summary: "El compañero inseparable de casa. Siempre atento, fiel y juguetón; si algo se pierde, Toby lo encuentra.",
      aspecto: "Pelaje blanco, manchas beige en ambos ojos, collar naranja y chapa con patito.",
      caracter: "Juguetón y fiel. Corre detrás de cada pista del grupo.",
      voz: "Ladridos cortos y coros musicales."
    },
    bombo: {
      name: "Bombo",
      role: "Elefante amigo",
      img: "img/personajes/bombo.webp",
      alt: "Bombo, elefante pequeño azul cielo con orejas y almohadillas rosas y un rizo en la cabeza.",
      summary: "Grande de corazón y algo torpe con las patas. Siempre ofrece su trompa como una mano para ayudar a sus amigos.",
      aspecto: "Azul cielo, orejas y almohadillas rosas, rizo en la cabeza y 4 patas.",
      caracter: "Amable, paciente y dispuesto a ayudar en todo.",
      voz: "«Yo te ayudo.» · tono grave suave y pausado."
    }
  };

  var LEARN_THEMES = [
    {
      id: "numeros",
      label: "Números",
      kicker: "Contamos juntos",
      title: "Los números del 1 al 30",
      desc: "Aprende a contar poco a poco señalando objetos en voz alta, en tres bloques progresivos.",
      chips: ["1 al 10", "11 al 20", "21 al 30"],
      links: [
        ["Canción: Aprendemos los números (1–10)", "https://www.youtube.com/watch?v=3zSWV_DUxSw"],
        ["Canción: Aprendemos los números (11–20)", "https://www.youtube.com/watch?v=n3RAxacx3NI"],
        ["Canción: Aprendemos los números (21–30)", "https://www.youtube.com/watch?v=9UCz89_fnR0"],
        ["Recopilación completa (1–30)", "https://www.youtube.com/watch?v=DsB8rF-RKWw"],
        ["Short: Del 21 al 30", "https://www.youtube.com/watch?v=RZ0wqhfgiEE"]
      ]
    },
    {
      id: "abecedario",
      label: "Abecedario",
      kicker: "Letras y palabras",
      title: "El abecedario español (con la Ñ)",
      desc: "De la A a la Z cantando y descubriendo historias donde las letras cobran vida.",
      chips: ["27 letras", "Incluye Ñ", "Lectura temprana"],
      links: [
        ["Canción: Aprendemos el abecedario", "https://www.youtube.com/watch?v=m6KGBwfHWUM"],
        ["Historia: El misterio de las letras perdidas", "https://www.youtube.com/watch?v=EtBnmYvA7JU"],
        ["Short: El misterio de las letras perdidas", "https://www.youtube.com/watch?v=D4L6Nk5OMhc"],
        ["Short: A, B, C…", "https://www.youtube.com/watch?v=P3nRH8pbtQs"]
      ]
    },
    {
      id: "dias",
      label: "Días",
      kicker: "Rutina semanal",
      title: "Los días de la semana",
      desc: "De lunes a domingo, cada día tiene un color, un gesto y una pequeña aventura.",
      chips: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
      links: [
        ["Canción: Los días de la semana", "https://www.youtube.com/watch?v=c5i4g44ZKZo"],
        ["Short: Lunes a domingo", "https://www.youtube.com/watch?v=EBKp0A4-9bQ"]
      ]
    },
    {
      id: "cuerpo",
      label: "El cuerpo",
      kicker: "Canta y muévete",
      title: "Las partes del cuerpo",
      desc: "Una canción activa para señalar, aplaudir, saltar y reconocer cada parte del cuerpo.",
      chips: ["Cabeza", "Nariz", "Ojos", "Boca", "Orejas", "Manos", "Rodillas", "Pies"],
      links: [
        ["Canción: Aprendemos las partes del cuerpo", "https://www.youtube.com/watch?v=HYG2wUOBt-c"],
        ["Short: Toca tu cuerpo", "https://www.youtube.com/watch?v=UiUMv44UVLw"]
      ]
    },
    {
      id: "colores",
      label: "Colores",
      kicker: "Un mundo de color",
      title: "Aprendemos los colores",
      desc: "Observa los colores que nos rodean en el jardín, en casa y en las canciones.",
      chips: ["Rojo", "Amarillo", "Azul", "Verde"],
      links: [
        ["Canción: Aprendemos los colores", "https://www.youtube.com/watch?v=neLCMGbiccg"],
        ["Short: ¿De qué color es el sol?", "https://www.youtube.com/watch?v=zAzE465Jbhw"],
        ["Playlist: Colores y formas", "https://www.youtube.com/playlist?list=PLJcG74VN_VQQ"]
      ]
    },
    {
      id: "formas",
      label: "Formas",
      kicker: "Primeras figuras",
      title: "Aprendemos las formas",
      desc: "Reconoce y señala figuras geométricas en objetos del día a día.",
      chips: ["Círculo", "Cuadrado", "Triángulo"],
      links: [
        ["Canción: Aprendemos las formas", "https://www.youtube.com/watch?v=laACyP6Z8lU"],
        ["Short: Círculo, cuadrado y triángulo", "https://www.youtube.com/watch?v=Dd3ZqRQ2vE8"]
      ]
    },
    {
      id: "habitos",
      label: "Hábitos",
      kicker: "Valores y autonomía",
      title: "Pequeños hábitos, grandes aprendizajes",
      desc: "Compartir, dar las gracias, recoger, lavarse las manos, esperar el turno y cuidar la naturaleza.",
      chips: ["Compartir", "Gracias", "Recoger", "Lavarse las manos", "Ayudar"],
      links: [
        ["Playlist: Rutina diaria", "https://www.youtube.com/playlist?list=PLBxkFxEToMqM"],
        ["Canción: Sí, sí, sí, me encanta", "https://www.youtube.com/watch?v=7bRrE0kEg0U"],
        ["Canal oficial (@RamonDelPozoKids)", "https://www.youtube.com/@RamonDelPozoKids"]
      ]
    },
    {
      id: "granja",
      label: "Granja",
      kicker: "Sonidos y naturaleza",
      title: "Los animales de la granja",
      desc: "Imita sonidos y descubre a los animales de la granja junto a Leo, Luna, Toby y Bombo.",
      chips: ["Vaca", "Oveja", "Cerdo", "Pato", "Sonidos"],
      links: [
        ["Canción: Aprendemos los animales de la granja", "https://www.youtube.com/watch?v=KqDFJlObFqw"],
        ["Short: ¿Qué sonido hace la vaca?", "https://www.youtube.com/watch?v=I-a7l09Khcc"],
        ["Playlist: Animales y naturaleza", "https://www.youtube.com/playlist?list=PLdFpDgeSgli4"]
      ]
    },
    {
      id: "mar",
      label: "El mar",
      kicker: "Aventura submarina",
      title: "Los animales del mar",
      desc: "Nada, salta e imita a los animales que viven bajo el océano.",
      chips: ["Pez", "Delfín", "Pulpo", "Ballena", "Cangrejo", "Tortuga"],
      links: [
        ["Canción: Aprendemos los animales del mar", "https://www.youtube.com/watch?v=rKhkGyEQnfI"],
        ["Short: ¿Nadas como un pez?", "https://www.youtube.com/watch?v=eCefAUH59vE"]
      ]
    },
    {
      id: "navidad",
      label: "Navidad y Reyes",
      kicker: "Especiales de temporada",
      title: "Canciones de Navidad, Año Nuevo y Reyes",
      desc: "Palmas, campanadas y la ilusión de los Reyes Magos con los cuatro amigos.",
      chips: ["Santa Claus", "Nochebuena", "Año Nuevo", "Reyes Magos"],
      links: [
        ["Canción: ¡Santa Claus ya viene!", "https://www.youtube.com/watch?v=5dLUnVMN8i8"],
        ["Short: ¡Santa Claus ya viene!", "https://www.youtube.com/watch?v=UovHLCteGHk"],
        ["Playlist: Navidad y Reyes", "https://www.youtube.com/playlist?list=PLI4QaoGVknbU"]
      ]
    }
  ];

  // —— Utilidades ——
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDuration(sec) {
    if (!sec || sec <= 0) return "";
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function formatDateShort(iso) {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Europe/Madrid"
      }).format(new Date(iso));
    } catch (e) {
      return iso.slice(0, 10);
    }
  }

  function formatDateTimeMadrid(iso) {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Madrid"
      }).format(new Date(iso)) + " (hora de Madrid)";
    } catch (e) {
      return iso;
    }
  }

  function thumbSrc(v) {
    return v.thumbLocal || v.thumbYoutube || "";
  }

  function playIcon() {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  }

  function createVideoCard(v) {
    var dur = formatDuration(v.durationSec);
    var catLabel = CATEGORY_LABELS[v.categoria] || "Vídeo";
    var dateTxt = formatDateShort(v.publishAt);
    var viewsTxt = v.views > 0 ? v.views.toLocaleString("es-ES") + " vistas" : "";
    var fallback = v.thumbYoutube ? ' onerror="this.onerror=null;this.src=\'' + escapeHtml(v.thumbYoutube) + '\';"' : "";

    return (
      '<article class="video-card">' +
      '  <button class="video-thumb-btn" type="button" data-play-id="' + escapeHtml(v.id) + '" data-play-title="' + escapeHtml(v.titulo) + '" aria-label="Reproducir ' + escapeHtml(v.titulo) + '">' +
      '    <img src="' + escapeHtml(thumbSrc(v)) + '" alt="' + escapeHtml(v.titulo) + '" loading="lazy" decoding="async"' + fallback + ">" +
      '    <span class="cat-badge">' + escapeHtml(catLabel) + "</span>" +
      '    <span class="play-pill">' + playIcon() + "</span>" +
      (dur ? '    <span class="duration-badge">' + escapeHtml(dur) + "</span>" : "") +
      "  </button>" +
      '  <div class="video-body">' +
      '    <div class="video-meta"><span>' + escapeHtml(dateTxt) + "</span><span>" + escapeHtml(viewsTxt) + "</span></div>" +
      "    <h3>" + escapeHtml(v.titulo) + "</h3>" +
      '    <p class="video-desc">' + escapeHtml(v.descripcion || "Canción original de Ramón del Pozo Kids.") + "</p>" +
      '    <div class="video-actions">' +
      '      <button class="video-play-link" type="button" data-play-id="' + escapeHtml(v.id) + '" data-play-title="' + escapeHtml(v.titulo) + '">▶ Reproducir aquí</button>' +
      '      <a class="video-yt-link" href="' + escapeHtml(v.ytUrl) + '" target="_blank" rel="noopener noreferrer">Ver en YouTube ↗</a>' +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  function createShortCard(v) {
    var dur = formatDuration(v.durationSec);
    var dateTxt = formatDateShort(v.publishAt);
    var cleanTitle = String(v.titulo || "").replace(/#shorts|#cancionesinfantiles|#infantil/gi, "").trim();
    var fallback = v.thumbYoutube ? ' onerror="this.onerror=null;this.src=\'' + escapeHtml(v.thumbYoutube) + '\';"' : "";

    return (
      '<article class="short-card">' +
      '  <button class="short-thumb-btn" type="button" data-play-id="' + escapeHtml(v.id) + '" data-play-title="' + escapeHtml(cleanTitle) + '" aria-label="Ver Short ' + escapeHtml(cleanTitle) + '">' +
      '    <img src="' + escapeHtml(thumbSrc(v)) + '" alt="' + escapeHtml(cleanTitle) + '" loading="lazy" decoding="async"' + fallback + ">" +
      '    <span class="short-badge">Short</span>' +
      '    <span class="play-pill">' + playIcon() + "</span>" +
      (dur ? '    <span class="duration-badge">' + escapeHtml(dur) + "</span>" : "") +
      "  </button>" +
      '  <div class="short-body">' +
      '    <div class="video-meta"><span>' + escapeHtml(dateTxt) + "</span></div>" +
      "    <h3>" + escapeHtml(cleanTitle) + "</h3>" +
      '    <div class="video-actions">' +
      '      <button class="video-play-link" type="button" data-play-id="' + escapeHtml(v.id) + '" data-play-title="' + escapeHtml(cleanTitle) + '">▶ Ver</button>' +
      '      <a class="video-yt-link" href="' + escapeHtml(v.ytUrl) + '" target="_blank" rel="noopener noreferrer">YouTube ↗</a>' +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  // —— 1. Menú móvil ——
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // —— 2. Próximos estrenos + cuenta atrás en tiempo real ——
  var premieresWrap = document.getElementById("premieres-grid");
  var localManual = [];
  try {
    var saved = localStorage.getItem("rdpk_estrenos_manuales_v1");
    if (saved) {
      var parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        localManual = parsed.filter(function (x) { return x && x.autorizadoWeb && x.titulo && x.publishAt; });
      }
    }
  } catch (e) {}

  var estrenos = (CAT.proximosEstrenos || []).concat(localManual);
  estrenos.sort(function (a, b) {
    return new Date(a.publishAt) - new Date(b.publishAt);
  });

  if (premieresWrap) {
    if (!estrenos.length) {
      premieresWrap.innerHTML = '<div class="empty-state">Actualmente no hay estrenos programados publicados. Suscríbete al canal para enterarte de las próximas canciones.</div>';
    } else {
      premieresWrap.innerHTML = estrenos.map(function (e, idx) {
        var img = e.thumbLocal || e.thumbUrl || e.thumbYoutube || "img/familia.webp";
        var link = e.ytUrl || CAT.canal.url;
        var labelBtn = e.ytUrl ? "Ir al estreno en YouTube ↗" : "Ver el canal de YouTube ↗";
        var badgeTxt = e.shorts ? "Próximo Short" : "Estreno programado";
        var fallback = ' onerror="this.onerror=null;this.src=\'img/familia.webp\';"';
        return (
          '<article class="premiere-card" data-premiere-iso="' + escapeHtml(e.publishAt) + '" data-premiere-idx="' + idx + '">' +
          '  <div class="premiere-thumb">' +
          '    <img src="' + escapeHtml(img) + '" alt="Portada de ' + escapeHtml(e.titulo) + '" loading="lazy" decoding="async"' + fallback + '>' +
          '    <span class="premiere-badge" data-badge>' + badgeTxt + '</span>' +
          "  </div>" +
          '  <div class="premiere-body">' +
          '    <p class="premiere-date">' + escapeHtml(formatDateTimeMadrid(e.publishAt)) + "</p>" +
          "    <h3>" + escapeHtml(e.titulo) + "</h3>" +
          '    <p class="premiere-desc">' + escapeHtml(e.descripcion || "Próximo lanzamiento musical de Leo, Luna, Toby y Bombo.") + "</p>" +
          '    <div class="countdown" aria-label="Cuenta atrás hasta el estreno">' +
          '      <div class="cd-cell"><strong data-cd="d">--</strong><span>Días</span></div>' +
          '      <div class="cd-cell"><strong data-cd="h">--</strong><span>Horas</span></div>' +
          '      <div class="cd-cell"><strong data-cd="m">--</strong><span>Min</span></div>' +
          '      <div class="cd-cell"><strong data-cd="s">--</strong><span>Seg</span></div>' +
          "    </div>" +
          '    <a class="btn btn-gold btn-sm" href="' + escapeHtml(link) + '" target="_blank" rel="noopener noreferrer">' + labelBtn + "</a>" +
          "  </div>" +
          "</article>"
        );
      }).join("");
    }
  }

  function updateCountdowns() {
    var now = Date.now();
    document.querySelectorAll("[data-premiere-iso]").forEach(function (card) {
      var target = Date.parse(card.getAttribute("data-premiere-iso"));
      if (isNaN(target)) return;
      var diff = target - now;
      var badge = card.querySelector("[data-badge]");
      var d = card.querySelector('[data-cd="d"]');
      var h = card.querySelector('[data-cd="h"]');
      var m = card.querySelector('[data-cd="m"]');
      var s = card.querySelector('[data-cd="s"]');
      if (diff <= 0) {
        if (badge) {
          badge.textContent = "Disponible en el canal";
          badge.classList.add("is-live");
        }
        if (d) d.textContent = "00";
        if (h) h.textContent = "00";
        if (m) m.textContent = "00";
        if (s) s.textContent = "00";
        return;
      }
      var totalSec = Math.floor(diff / 1000);
      var days = Math.floor(totalSec / 86400);
      var hours = Math.floor((totalSec % 86400) / 3600);
      var mins = Math.floor((totalSec % 3600) / 60);
      var secs = totalSec % 60;
      if (d) d.textContent = String(days).padStart(2, "0");
      if (h) h.textContent = String(hours).padStart(2, "0");
      if (m) m.textContent = String(mins).padStart(2, "0");
      if (s) s.textContent = String(secs).padStart(2, "0");
    });
  }
  updateCountdowns();
  window.setInterval(updateCountdowns, 1000);

  // —— 3. Separación clara: vídeos largos vs Shorts ——
  var publicados = CAT.publicados || [];
  var videosLargos = publicados.filter(function (v) { return !v.shorts; });
  var videosShorts = publicados.filter(function (v) { return v.shorts; });

  // Cifras dinámicas reales
  var elStatLargos = document.getElementById("stat-largos");
  var elStatShorts = document.getElementById("stat-shorts");
  var elStatEstrenos = document.getElementById("stat-estrenos");
  var elStatPlaylists = document.getElementById("stat-playlists");
  if (elStatLargos) elStatLargos.textContent = String(videosLargos.length);
  if (elStatShorts) elStatShorts.textContent = String(videosShorts.length);
  if (elStatEstrenos) elStatEstrenos.textContent = String(estrenos.length);
  if (elStatPlaylists) elStatPlaylists.textContent = String((CAT.playlists || []).length);

  // Últimos vídeos largos publicados (sin mezclar Shorts)
  var latestGrid = document.getElementById("latest-grid");
  if (latestGrid) {
    latestGrid.innerHTML = videosLargos.slice(0, 6).map(createVideoCard).join("");
  }

  // —— 4. Destacados (solo vídeos largos) ——
  var featuredGrid = document.getElementById("featured-grid");
  var pubById = {};
  videosLargos.forEach(function (v) { pubById[v.id] = v; });
  var featured = (CAT.destacados || []).map(function (id) { return pubById[id]; }).filter(Boolean);
  if (featuredGrid) {
    featuredGrid.innerHTML = featured.map(createVideoCard).join("");
  }

  // —— 4b. Sección dedicada de Shorts ——
  var shortsGrid = document.getElementById("shorts-grid");
  var shortsMoreBtn = document.getElementById("shorts-more-btn");
  var visibleShorts = 8;
  function renderShorts() {
    if (!shortsGrid) return;
    if (!videosShorts.length) {
      shortsGrid.innerHTML = '<div class="empty-state">Aún no hay Shorts publicados en el canal.</div>';
      if (shortsMoreBtn) shortsMoreBtn.hidden = true;
      return;
    }
    shortsGrid.innerHTML = videosShorts.slice(0, visibleShorts).map(createShortCard).join("");
    if (shortsMoreBtn) {
      shortsMoreBtn.hidden = videosShorts.length <= visibleShorts;
      shortsMoreBtn.textContent = "Ver más Shorts (" + (videosShorts.length - visibleShorts) + " restantes)";
    }
  }
  if (shortsMoreBtn) {
    shortsMoreBtn.addEventListener("click", function () {
      visibleShorts += 12;
      renderShorts();
    });
  }
  renderShorts();

  // —— 5. Catálogo de vídeos largos con búsqueda y filtros (separado de Shorts) ——
  var catalogGrid = document.getElementById("catalog-grid");
  var catalogStatus = document.getElementById("catalog-status");
  var catalogMoreBtn = document.getElementById("catalog-more-btn");
  var catalogSearch = document.getElementById("catalog-search");
  var activeCategory = "all";
  var visibleCount = 9;

  function renderCatalog() {
    if (!catalogGrid) return;
    var q = (catalogSearch && catalogSearch.value || "").trim().toLowerCase();
    var filtered = videosLargos.filter(function (v) {
      var matchCat = activeCategory === "all" || v.categoria === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      var hay = (v.titulo + " " + v.tituloYoutube + " " + v.descripcion + " " + (CATEGORY_LABELS[v.categoria] || "")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (catalogStatus) {
      catalogStatus.textContent = filtered.length + " " + (filtered.length === 1 ? "vídeo encontrado" : "vídeos encontrados") + ".";
    }

    if (!filtered.length) {
      catalogGrid.innerHTML = '<div class="empty-state">No hemos encontrado canciones con ese filtro. Prueba otra palabra o pulsa «Todos».</div>';
      if (catalogMoreBtn) catalogMoreBtn.hidden = true;
      return;
    }

    var slice = filtered.slice(0, visibleCount);
    catalogGrid.innerHTML = slice.map(createVideoCard).join("");
    if (catalogMoreBtn) {
      catalogMoreBtn.hidden = filtered.length <= visibleCount;
      catalogMoreBtn.textContent = "Mostrar más vídeos (" + (filtered.length - visibleCount) + " restantes)";
    }
  }

  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.getAttribute("data-filter") || "all";
      visibleCount = 9;
      document.querySelectorAll("[data-filter]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderCatalog();
    });
  });

  if (catalogSearch) {
    catalogSearch.addEventListener("input", function () {
      visibleCount = 9;
      renderCatalog();
    });
  }
  if (catalogMoreBtn) {
    catalogMoreBtn.addEventListener("click", function () {
      visibleCount += 12;
      renderCatalog();
    });
  }
  renderCatalog();

  // —— 6. Playlists oficiales (12) ——
  var playlistsGrid = document.getElementById("playlists-grid");
  if (playlistsGrid && CAT.playlists) {
    playlistsGrid.innerHTML = CAT.playlists.map(function (pl) {
      return (
        '<a class="playlist-chip" href="' + escapeHtml(pl.url) + '" target="_blank" rel="noopener noreferrer">' +
        "  <strong>" + escapeHtml(pl.titulo) + "</strong>" +
        "  <span>Abrir lista en YouTube ↗</span>" +
        "</a>"
      );
    }).join("");
  }

  // —— 7. Modal reproductor YouTube no-cookie (carga solo al pulsar) ——
  var videoModal = document.getElementById("video-modal");
  var videoModalTitle = document.getElementById("video-modal-title");
  var videoFrameWrap = document.getElementById("video-frame-wrap");
  var videoModalYt = document.getElementById("video-modal-yt");
  var lastFocused = null;

  function openVideo(id, title) {
    if (!videoModal || !videoFrameWrap) return;
    lastFocused = document.activeElement;
    var safeId = encodeURIComponent(id);
    if (videoModalTitle) videoModalTitle.textContent = title || "Vídeo de Ramón del Pozo Kids";
    if (videoModalYt) videoModalYt.href = "https://www.youtube.com/watch?v=" + safeId;
    videoFrameWrap.innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' + safeId + '?autoplay=1&rel=0&modestbranding=1" ' +
      'title="' + escapeHtml(title || "Reproductor de YouTube") + '" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
      'allowfullscreen></iframe>';
    videoModal.hidden = false;
    var closeBtn = videoModal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeVideo() {
    if (!videoModal || !videoFrameWrap) return;
    videoModal.hidden = true;
    videoFrameWrap.innerHTML = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  document.addEventListener("click", function (ev) {
    var trigger = ev.target.closest("[data-play-id]");
    if (trigger) {
      ev.preventDefault();
      openVideo(trigger.getAttribute("data-play-id"), trigger.getAttribute("data-play-title"));
    }
  });

  if (videoModal) {
    videoModal.addEventListener("click", function (ev) {
      if (ev.target === videoModal || ev.target.closest("[data-close-video]")) closeVideo();
    });
  }

  // —— 8. Personajes interactivos ——
  var charStage = document.getElementById("char-stage");
  function renderChar(key) {
    var c = CHARACTERS[key] || CHARACTERS.leo;
    if (!charStage) return;
    charStage.innerHTML =
      '<img src="' + escapeHtml(c.img) + '" alt="' + escapeHtml(c.alt) + '" width="720" height="720">' +
      '<div class="char-detail-copy">' +
      '  <p class="kicker">' + escapeHtml(c.role) + "</p>" +
      "  <h3>" + escapeHtml(c.name) + "</h3>" +
      '  <p class="muted">' + escapeHtml(c.summary) + "</p>" +
      '  <dl class="char-dl">' +
      "    <dt>Aspecto</dt><dd>" + escapeHtml(c.aspecto) + "</dd>" +
      "    <dt>Carácter</dt><dd>" + escapeHtml(c.caracter) + "</dd>" +
      "    <dt>Voz</dt><dd>" + escapeHtml(c.voz) + "</dd>" +
      "  </dl>" +
      "</div>";
  }
  document.querySelectorAll("[data-char]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-char");
      document.querySelectorAll("[data-char]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderChar(key);
    });
  });
  renderChar("leo");

  // —— 9. Hub Aprender (10 temas) ——
  var learnTabs = document.getElementById("learn-tabs");
  var learnPanel = document.getElementById("learn-panel");
  function renderLearn(themeId) {
    var t = LEARN_THEMES.find(function (x) { return x.id === themeId; }) || LEARN_THEMES[0];
    if (!learnPanel) return;
    learnPanel.innerHTML =
      '<div class="learn-panel-info">' +
      '  <p class="kicker">' + escapeHtml(t.kicker) + "</p>" +
      "  <h3>" + escapeHtml(t.title) + "</h3>" +
      '  <p class="muted">' + escapeHtml(t.desc) + "</p>" +
      '  <div class="learn-chips">' +
      t.chips.map(function (ch) { return '<span class="learn-chip">' + escapeHtml(ch) + "</span>"; }).join("") +
      "  </div>" +
      "</div>" +
      '<ul class="learn-links">' +
      t.links.map(function (ln) {
        return '<li><a href="' + escapeHtml(ln[1]) + '" target="_blank" rel="noopener noreferrer"><span>' + escapeHtml(ln[0]) + '</span><span aria-hidden="true">↗</span></a></li>';
      }).join("") +
      "</ul>";
  }
  if (learnTabs) {
    learnTabs.innerHTML = LEARN_THEMES.map(function (t, i) {
      return '<button type="button" class="learn-tab-btn' + (i === 0 ? " is-active" : "") + '" role="tab" aria-selected="' + (i === 0 ? "true" : "false") + '" data-learn="' + escapeHtml(t.id) + '">' + escapeHtml(t.label) + "</button>";
    }).join("");
    learnTabs.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-learn]");
      if (!btn) return;
      var id = btn.getAttribute("data-learn");
      learnTabs.querySelectorAll("[data-learn]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderLearn(id);
    });
    renderLearn(LEARN_THEMES[0].id);
  }

  // —— 10. Lightbox de galería ——
  var lb = document.getElementById("lightbox-modal");
  var lbImg = document.getElementById("lightbox-img");
  var lbCap = document.getElementById("lightbox-cap");
  var galleryBtns = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-src]"));
  var lbIndex = -1;

  function showLightbox(idx) {
    if (!lb || !galleryBtns[idx]) return;
    lbIndex = idx;
    var b = galleryBtns[idx];
    lbImg.src = b.getAttribute("data-lightbox-src");
    lbImg.alt = b.getAttribute("data-lightbox-alt") || "";
    lbCap.textContent = b.getAttribute("data-lightbox-cap") || "";
    lb.hidden = false;
  }
  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    lbImg.src = "";
    if (lbIndex >= 0 && galleryBtns[lbIndex]) galleryBtns[lbIndex].focus();
  }
  galleryBtns.forEach(function (b, idx) {
    b.addEventListener("click", function () { showLightbox(idx); });
  });
  if (lb) {
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb || ev.target.closest("[data-close-lightbox]")) closeLightbox();
    });
  }

  // —— 11. Puerta de adultos accesible ——
  var openGate = document.getElementById("abrir-puerta");
  var gateModal = document.getElementById("puerta-padres");
  var closeGateBtn = document.getElementById("cerrar-puerta");
  var gatedPanel = document.getElementById("contenido-padres");
  var gateQuestion = document.getElementById("gate-question");
  var gateAnswers = document.getElementById("gate-answers");
  var expectedAnswer = 13;

  function buildGateChallenge() {
    var a = 6 + Math.floor(Math.random() * 7);
    var b = 4 + Math.floor(Math.random() * 6);
    expectedAnswer = a + b;
    if (gateQuestion) gateQuestion.textContent = "¿Cuánto es " + a + " + " + b + "?";
    if (!gateAnswers) return;
    var opts = [expectedAnswer, expectedAnswer - 2, expectedAnswer + 1, expectedAnswer + 3];
    opts.sort(function () { return Math.random() - 0.5; });
    gateAnswers.innerHTML = opts.map(function (n) {
      return '<button type="button" data-answer="' + n + '">' + n + "</button>";
    }).join("");
  }

  if (openGate && gateModal && gatedPanel) {
    openGate.addEventListener("click", function () {
      buildGateChallenge();
      gateModal.hidden = false;
      var firstBtn = gateModal.querySelector("button");
      if (firstBtn) firstBtn.focus();
    });
    if (closeGateBtn) {
      closeGateBtn.addEventListener("click", function () {
        gateModal.hidden = true;
        openGate.focus();
      });
    }
    gateModal.addEventListener("click", function (ev) {
      if (ev.target === gateModal) {
        gateModal.hidden = true;
        openGate.focus();
      }
    });
    gateAnswers.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-answer]");
      if (!btn) return;
      if (Number(btn.getAttribute("data-answer")) === expectedAnswer) {
        gateModal.hidden = true;
        gatedPanel.hidden = false;
        openGate.hidden = true;
        gatedPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        btn.classList.add("is-wrong");
        window.setTimeout(function () { btn.classList.remove("is-wrong"); }, 480);
      }
    });
  }

  // —— Teclado global (Escape / flechas lightbox) ——
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      if (videoModal && !videoModal.hidden) closeVideo();
      if (lb && !lb.hidden) closeLightbox();
      if (gateModal && !gateModal.hidden) {
        gateModal.hidden = true;
        if (openGate) openGate.focus();
      }
    } else if (lb && !lb.hidden && galleryBtns.length) {
      if (ev.key === "ArrowRight") showLightbox((lbIndex + 1) % galleryBtns.length);
      if (ev.key === "ArrowLeft") showLightbox((lbIndex - 1 + galleryBtns.length) % galleryBtns.length);
    }
  });

  // —— 12. Formulario mailto ——
  var form = document.getElementById("contacto-padres");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var adulto = form.querySelector("#adulto");
      var correo = form.querySelector("#correo");
      var mensaje = form.querySelector("#mensaje");
      var mayor = form.querySelector("#mayor");
      if (!mayor.checked) {
        mayor.focus();
        return;
      }
      var subject = encodeURIComponent("Contacto de un adulto — Ramón del Pozo Kids");
      var body = encodeURIComponent(
        "Nombre del adulto: " + adulto.value + "\nCorreo: " + correo.value + "\n\n" + mensaje.value
      );
      window.location.href = "mailto:ramondelpozokids@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();
