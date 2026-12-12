(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var openGate = document.getElementById("abrir-puerta");
  var modal = document.getElementById("puerta-padres");
  var closeGate = document.getElementById("cerrar-puerta");
  var gated = document.getElementById("contenido-padres");
  if (openGate && modal && gated) {
    openGate.addEventListener("click", function () {
      modal.hidden = false;
    });
    if (closeGate) {
      closeGate.addEventListener("click", function () {
        modal.hidden = true;
      });
    }
    modal.addEventListener("click", function (event) {
      if (event.target === modal) modal.hidden = true;
    });
    modal.querySelectorAll("[data-answer]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.getAttribute("data-answer") === "13") {
          modal.hidden = true;
          gated.hidden = false;
          openGate.hidden = true;
          gated.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          btn.classList.add("is-wrong");
          window.setTimeout(function () {
            btn.classList.remove("is-wrong");
          }, 500);
        }
      });
    });
  }

  var form = document.getElementById("contacto-padres");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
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
