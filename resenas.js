/* KEBAB&GO · Acceso y reseñas con Supabase
   Las cuentas y las reseñas se guardan en la base de datos del proyecto
   (Supabase), así que todo el mundo ve las mismas reseñas.
   La clave de abajo es la "publishable": es pública a propósito; las
   reglas de la tabla (RLS) solo dejan leer a todos, y crear o borrar
   cada uno las suyas estando dentro. */
(function () {
  var SUPABASE_URL = "https://yytchcmwuqjxgnhlexow.supabase.co";
  var SUPABASE_KEY = "sb_publishable_BrC2APf37JujxyhZxdd3Kg_bvxo6GXu";
  var sb =
    window.supabase && window.supabase.createClient
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
      : null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function estrellas(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += i <= Math.round(n) ? "★" : "☆";
    return s;
  }
  function traduce(e) {
    var m = (e && e.message) || "";
    if (/Invalid login credentials/i.test(m))
      return "Correo o contraseña incorrectos.";
    if (/already registered|already exists/i.test(m))
      return "Ya hay una cuenta con ese correo. Pulsa «Ya tengo cuenta» para entrar.";
    if (/Password should be at least/i.test(m))
      return "La contraseña necesita al menos 6 caracteres.";
    if (/Email not confirmed/i.test(m))
      return "Tienes que confirmar el correo antes de entrar. Revisa tu bandeja de entrada.";
    if (/rate limit|too many/i.test(m))
      return "Demasiados intentos seguidos. Espera un minuto y vuelve a probar.";
    if (/Failed to fetch|NetworkError/i.test(m))
      return "No hay conexión con el servidor. Revisa tu internet y vuelve a probar.";
    return "No se ha podido completar. Vuelve a intentarlo en un momento.";
  }

  var usuario = null; /* {id,nombre,email} */
  function desdeSesion(s) {
    var u = s && s.user;
    return u
      ? {
          id: u.id,
          email: u.email,
          nombre:
            (u.user_metadata && u.user_metadata.nombre) ||
            u.email.split("@")[0],
        }
      : null;
  }

  /* ---------- Botón de la barra ---------- */
  var nav = document.querySelector(".topbar nav"),
    modo = document.getElementById("themeBtn");
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "loginBtn";
  btn.id = "loginBtn";
  nav.insertBefore(btn, modo);
  function pintaBoton() {
    btn.innerHTML = usuario
      ? '👤<span class="loginNombre"> ' +
        esc(usuario.nombre.split(" ")[0]) +
        "</span>"
      : "Entrar";
    btn.setAttribute(
      "aria-label",
      usuario ? "Tu cuenta: " + usuario.nombre : "Entrar o crear cuenta",
    );
  }

  /* ---------- Ventana de acceso ---------- */
  var caja = document.createElement("div");
  caja.className = "loginBox";
  caja.hidden = true;
  caja.setAttribute("role", "dialog");
  caja.setAttribute("aria-modal", "true");
  caja.setAttribute("aria-labelledby", "loginTitulo");
  document.body.appendChild(caja);
  var registro = false;
  function abrir() {
    if (!sb) {
      caja.innerHTML =
        '<div class="loginCard"><button type="button" class="photoClose" data-cerrar aria-label="Cerrar">✕</button><h3 id="loginTitulo">Sin conexión</h3><p class="loginNota">No se ha podido cargar el sistema de cuentas. Revisa tu conexión y recarga la página.</p></div>';
      caja.hidden = false;
      return;
    }
    if (usuario) {
      caja.innerHTML =
        '<div class="loginCard"><button type="button" class="photoClose" data-cerrar aria-label="Cerrar">✕</button><span class="kicker">TU CUENTA</span><h3 id="loginTitulo">Hola, ' +
        esc(usuario.nombre) +
        '</h3><p class="loginNota">' +
        esc(usuario.email) +
        '</p><button type="button" class="btn secondary full" id="salirBtn">Cerrar sesión</button></div>';
      caja.querySelector("#salirBtn").onclick = async function () {
        await sb.auth.signOut();
        cerrar();
      };
    } else {
      caja.innerHTML =
        '<form class="loginCard" novalidate><button type="button" class="photoClose" data-cerrar aria-label="Cerrar">✕</button><span class="kicker">' +
        (registro ? "CREAR CUENTA" : "ACCESO") +
        '</span><h3 id="loginTitulo">' +
        (registro ? "Únete para opinar" : "Entra para opinar") +
        "</h3>" +
        (registro
          ? '<label>Nombre<input name="nombre" autocomplete="name" required maxlength="40"></label>'
          : "") +
        '<label>Correo<input name="email" type="email" autocomplete="email" required maxlength="80"></label><label>Contraseña<input name="clave" type="password" autocomplete="' +
        (registro ? "new-password" : "current-password") +
        '" required minlength="6"></label><p class="loginError" hidden></p><button class="btn primary full">' +
        (registro ? "Crear cuenta" : "Entrar") +
        '</button><button type="button" class="loginCambio">' +
        (registro ? "Ya tengo cuenta" : "No tengo cuenta: crear una") +
        "</button></form>";
      var f = caja.querySelector("form"),
        err = f.querySelector(".loginError"),
        enviar = f.querySelector(".btn.primary");
      f.querySelector(".loginCambio").onclick = function () {
        registro = !registro;
        abrir();
      };
      f.onsubmit = async function (e) {
        e.preventDefault();
        var n = registro ? f.nombre.value.trim() : "",
          m = f.email.value.trim(),
          c = f.clave.value;
        var fallo =
          registro && !n
            ? "Escribe tu nombre."
            : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)
              ? "Revisa el correo: debe tener la forma nombre@dominio.com."
              : c.length < 6
                ? "La contraseña necesita al menos 6 caracteres."
                : "";
        if (fallo) {
          err.textContent = fallo;
          err.hidden = false;
          return;
        }
        enviar.disabled = true;
        enviar.textContent = registro ? "Creando cuenta…" : "Entrando…";
        var r = registro
          ? await sb.auth.signUp({
              email: m,
              password: c,
              options: { data: { nombre: n } },
            })
          : await sb.auth.signInWithPassword({ email: m, password: c });
        enviar.disabled = false;
        enviar.textContent = registro ? "Crear cuenta" : "Entrar";
        if (r.error) {
          err.textContent = traduce(r.error);
          err.hidden = false;
          return;
        }
        if (registro && !r.data.session) {
          err.textContent =
            "Cuenta creada. Revisa tu correo para confirmarla y luego entra.";
          err.hidden = false;
          registro = false;
          return;
        }
        cerrar();
      };
      f.querySelectorAll("input").forEach(function (i) {
        i.oninput = function () {
          err.hidden = true;
        };
      });
    }
    caja.hidden = false;
    var p = caja.querySelector("input,button.btn");
    if (p) p.focus();
  }
  function cerrar() {
    caja.hidden = true;
    btn.focus();
  }
  caja.addEventListener("click", function (e) {
    if (e.target === caja || e.target.closest("[data-cerrar]")) cerrar();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !caja.hidden) cerrar();
  });
  btn.onclick = abrir;

  /* ---------- Sección de reseñas del restaurante elegido ---------- */
  var sec = document.createElement("section");
  sec.className = "reviews";
  sec.id = "resenas";
  sec.setAttribute("aria-label", "Reseñas");
  var fotos = document.getElementById("foodPhotos");
  fotos.parentNode.insertBefore(sec, fotos.nextSibling);
  var nota = 0,
    lista = [],
    cargando = false,
    errorCarga = "",
    pedido = 0,
    actual = null;

  async function cargar() {
    var r = selected();
    actual = r.id;
    cargando = true;
    errorCarga = "";
    pinta();
    if (!sb) {
      cargando = false;
      errorCarga = "No se ha podido conectar con las reseñas.";
      pinta();
      return;
    }
    var mio = ++pedido;
    var q = await sb
      .from("resenas")
      .select("id,user_id,nombre,nota,texto,creado")
      .eq("restaurante", r.id)
      .order("creado", { ascending: false })
      .limit(100);
    if (mio !== pedido) return;
    cargando = false;
    if (q.error) {
      errorCarga = "No se han podido cargar las reseñas. " + traduce(q.error);
      lista = [];
    } else lista = q.data;
    pinta();
  }
  function pinta() {
    var r = selected(),
      n = lista.length,
      m = n
        ? lista.reduce(function (a, x) {
            return a + x.nota;
          }, 0) / n
        : 0;
    var cab =
      '<div class="photosHead"><span class="kicker">RESEÑAS' +
      (cargando ? "" : " · " + n) +
      "</span><h3>Opiniones sobre " +
      esc(r.name) +
      "</h3>" +
      (cargando
        ? "<p>Cargando reseñas…</p>"
        : errorCarga
          ? '<p class="loginError">' + esc(errorCarga) + "</p>"
          : n
            ? '<p class="revMedia"><span class="revStars">' +
              estrellas(m) +
              "</span> " +
              m.toFixed(1).replace(".", ",") +
              " de 5</p>"
            : "<p>Todavía no hay reseñas. ¡Sé el primero en opinar!</p>") +
      "</div>";
    var form = usuario
      ? '<form class="revForm"><p class="revQuien">Opinas como <b>' +
        esc(usuario.nombre) +
        '</b></p><div class="revPick" role="radiogroup" aria-label="Puntuación">' +
        [1, 2, 3, 4, 5]
          .map(function (i) {
            return (
              '<button type="button" role="radio" aria-checked="' +
              (i === nota) +
              '" aria-label="' +
              i +
              " estrella" +
              (i > 1 ? "s" : "") +
              '" data-nota="' +
              i +
              '" class="' +
              (i <= nota ? "on" : "") +
              '">★</button>'
            );
          })
          .join("") +
        '</div><label class="revTexto">Tu reseña<textarea name="texto" maxlength="400" rows="3" placeholder="¿Qué pediste? ¿Qué tal estaba?"></textarea></label><p class="loginError" hidden></p><button class="btn primary">Publicar reseña</button></form>'
      : '<div class="revLogin"><p>Entra con tu cuenta para dejar una reseña.</p><button type="button" class="btn primary" id="revEntrar">Entrar</button></div>';
    var items = lista
      .map(function (x) {
        return (
          '<li><div class="revTop"><b>' +
          esc(x.nombre) +
          '</b><span class="revStars" aria-label="' +
          x.nota +
          ' de 5">' +
          estrellas(x.nota) +
          "</span><time>" +
          new Date(x.creado).toLocaleDateString("es-ES") +
          "</time></div><p>" +
          esc(x.texto) +
          "</p>" +
          (usuario && x.user_id === usuario.id
            ? '<button type="button" class="revBorrar" data-id="' +
              esc(x.id) +
              '">Borrar mi reseña</button>'
            : "") +
          "</li>"
        );
      })
      .join("");
    var t = sec.querySelector("textarea"),
      texto = t ? t.value : "";
    sec.innerHTML =
      cab + form + (items ? '<ul class="revList">' + items + "</ul>" : "");
    var t2 = sec.querySelector("textarea");
    if (t2) t2.value = texto;
    var e = sec.querySelector("#revEntrar");
    if (e) e.onclick = abrir;
    sec.querySelectorAll("[data-nota]").forEach(function (b) {
      b.onclick = function () {
        nota = +b.dataset.nota;
        pinta();
      };
    });
    var f = sec.querySelector(".revForm");
    if (f)
      f.onsubmit = async function (ev) {
        ev.preventDefault();
        var tx = f.texto.value.trim(),
          err = f.querySelector(".loginError"),
          b = f.querySelector(".btn");
        if (!nota) {
          err.textContent = "Elige de 1 a 5 estrellas.";
          err.hidden = false;
          return;
        }
        if (tx.length < 5) {
          err.textContent = "Escribe al menos unas palabras (5 caracteres).";
          err.hidden = false;
          return;
        }
        b.disabled = true;
        b.textContent = "Publicando…";
        var q = await sb
          .from("resenas")
          .insert({
            restaurante: r.id,
            nombre: usuario.nombre,
            nota: nota,
            texto: tx,
          });
        b.disabled = false;
        b.textContent = "Publicar reseña";
        if (q.error) {
          err.textContent = "No se ha podido publicar. " + traduce(q.error);
          err.hidden = false;
          return;
        }
        nota = 0;
        f.texto.value = "";
        cargar();
      };
    sec.querySelectorAll("[data-id]").forEach(function (b) {
      b.onclick = async function () {
        b.disabled = true;
        var q = await sb.from("resenas").delete().eq("id", b.dataset.id);
        if (q.error) {
          b.disabled = false;
          b.textContent = "No se pudo borrar, prueba otra vez";
          return;
        }
        cargar();
      };
    });
  }

  /* Se vuelve a cargar cada vez que la demo cambia de restaurante */
  var original = window.renderMenu;
  window.renderMenu = function () {
    original.apply(this, arguments);
    if (selected().id !== actual) {
      nota = 0;
      cargar();
    } else pinta();
  };

  pintaBoton();
  if (sb) {
    sb.auth.getSession().then(function (r) {
      usuario = desdeSesion(r.data.session);
      pintaBoton();
      cargar();
    });
    sb.auth.onAuthStateChange(function (_ev, s) {
      var antes = usuario && usuario.id;
      usuario = desdeSesion(s);
      pintaBoton();
      if ((usuario && usuario.id) !== antes) pinta();
    });
  } else cargar();
})();
