/* =========================================================
   Carta Gastronómica Digital — lógica
   Para agregar o cambiar platos, edita solo el objeto CARTA.
   ========================================================= */

const CARTA = {
  entradas: {
    nombre: "Entradas",
    platos: [] // Agrega platos aquí con el mismo formato de "principales"
  },
  principales: {
    nombre: "Platos principales",
    platos: [
      {
        id: "salmon",
        nombre: "Salmón a la plancha",
        foto: "img/salmon.jpg",
        acompanamiento: "acompañado con puré de papas",
        ingredientes: "Salmón, papas, mantequilla y condimentos autorizados por el establecimiento.",
        perfil: { Sabor: "Suave", Textura: "Jugosa", Aroma: "Agradable" }
      },
      {
        id: "carne",
        nombre: "Medallones de carne",
        foto: "img/carne.jpg",
        acompanamiento: "acompañado de vegetales asados",
        // El Figma no trae la ficha de este plato: textos de ejemplo, edítalos
        ingredientes: "Carne de vacuno, espárragos, tomate, champiñones, aceite de oliva y condimentos.",
        perfil: { Sabor: "Intenso", Textura: "Tierna", Aroma: "Ahumado" }
      },
      {
        id: "pastel",
        nombre: "Pastel de choclo",
        foto: "img/pastel-choclo.svg", // ilustración: reemplázala por una foto si quieres
        acompanamiento: "acompañado de ensalada chilena",
        ingredientes: "Choclo, carne molida, pollo, cebolla, huevo, aceitunas, albahaca y azúcar.",
        perfil: { Sabor: "Dulce y salado", Textura: "Cremosa", Aroma: "Albahaca" }
      },
      {
        id: "risotto",
        nombre: "Risotto de champiñones",
        foto: "img/risotto.svg", // ilustración: reemplázala por una foto si quieres
        acompanamiento: "acompañado de queso parmesano",
        ingredientes: "Arroz arborio, champiñones, caldo de verduras, vino blanco, mantequilla y parmesano.",
        perfil: { Sabor: "Suave", Textura: "Cremosa", Aroma: "Terroso" }
      }
    ]
  },
  bebestibles: {
    nombre: "Bebestibles",
    platos: []
  },
  postres: {
    nombre: "Postres",
    platos: []
  }
};

const app = document.getElementById("app");
const aviso = document.getElementById("aviso");

/* Pequeña ayuda para escapar texto al insertarlo en el HTML */
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Pantalla 0: bienvenida (lo primero que se ve al escanear el QR) ---------- */
function vistaBienvenida() {
  document.title = "Bienvenidos · Carta Gastronómica Digital";
  return `
    <div class="bienvenida">
      <div class="collage" aria-hidden="true">
        <img class="foto foto-atras" src="img/carne.jpg" alt="" />
        <img class="foto foto-adelante" src="img/salmon.jpg" alt="" />
      </div>
      <h1 class="bienvenida-titulo">¡Bienvenidos!</h1>
      <p class="bienvenida-texto">a nuestra Carta Gastronómica Digital</p>
      <p class="subtitulo">Descubre nuevos sabores</p>
      <a class="boton-personal boton-entrar" href="#inicio">VER LA CARTA</a>
    </div>
  `;
}

/* ---------- Pantalla 1: menú de categorías ---------- */
function vistaInicio() {
  document.title = "Carta Gastronómica Digital";
  const botones = Object.entries(CARTA)
    .map(([clave, cat]) => `<a class="boton-categoria" href="#categoria-${clave}">${esc(cat.nombre)}</a>`)
    .join("");

  return `
    <h1 class="titulo">CARTA GASTRONÓMICA<br>DIGITAL</h1>
    <p class="subtitulo">Descubre nuevos sabores</p>
    <nav class="categorias" aria-label="Categorías de la carta">${botones}</nav>
    <a class="volver" href="#bienvenida">-Volver a la bienvenida-</a>
  `;
}

/* ---------- Pantalla 2: platos de una categoría ---------- */
function vistaCategoria(clave) {
  const cat = CARTA[clave];
  if (!cat) return vistaInicio();
  document.title = `${cat.nombre} · Carta Gastronómica`;

  const contenido = cat.platos.length
    ? `<div class="platos">${cat.platos
        .map(
          (p) => `
        <a class="tarjeta-plato" href="#ficha-${clave}-${p.id}">
          <h2>${esc(p.nombre)}</h2>
          <img class="foto" src="${esc(p.foto)}" alt="${esc(p.nombre)}" />
          <p>${esc(p.acompanamiento)}<br><span class="ver-ficha">-Ver ficha informativa-</span></p>
        </a>`
        )
        .join("")}</div>`
    : `<div class="vacio">Próximamente<small>Estamos preparando esta sección de la carta.</small></div>`;

  return `
    <h1 class="titulo">${esc(cat.nombre.toUpperCase())}</h1>
    <p class="subtitulo">Conoce nuestros platos y sus características</p>
    ${contenido}
    <a class="volver" href="#inicio">-Volver al menú principal-</a>
  `;
}

/* ---------- Pantalla 3: ficha informativa ---------- */
function vistaFicha(clave, id) {
  const cat = CARTA[clave];
  const p = cat && cat.platos.find((x) => x.id === id);
  if (!p) return vistaCategoria(clave);
  document.title = `${p.nombre} · Ficha informativa`;

  const acomp = p.acompanamiento.charAt(0).toUpperCase() + p.acompanamiento.slice(1) + ".";
  const perfil = Object.entries(p.perfil)
    .map(([k, v]) => `<span>${esc(k)}:</span><span>${esc(v)}</span>`)
    .join("");

  return `
    <h1 class="titulo">FICHA INFORMATIVA</h1>
    <p class="subtitulo">${esc(cat.nombre)}</p>
    <article class="ficha">
      <a class="volver" href="#categoria-${clave}">-Volver a los ${esc(cat.nombre.toLowerCase())}-</a>
      <img class="foto" src="${esc(p.foto)}" alt="${esc(p.nombre)}" />
      <h2 class="ficha-nombre">${esc(p.nombre)}</h2>
      <p class="ficha-acompanamiento">${esc(acomp)}</p>
      <hr class="linea" />
      <h3>Ingredientes</h3>
      <p class="texto-cafe ingredientes">${esc(p.ingredientes)}</p>
      <h3>Perfil sensorial</h3>
      <div class="texto-cafe perfil">${perfil}</div>
      <hr class="linea" />
      <button class="boton-personal" type="button" data-plato="${esc(p.nombre)}">CONSULTAR AL PERSONAL</button>
    </article>
  `;
}

/* ---------- Navegación según la dirección (#...) ---------- */
function mostrar() {
  const [vista, a, b] = location.hash.replace(/^#/, "").split("-");
  let html;
  if (vista === "categoria") html = vistaCategoria(a);
  else if (vista === "ficha") html = vistaFicha(a, b);
  else if (vista === "inicio") html = vistaInicio();
  else html = vistaBienvenida(); // sin dirección o #bienvenida

  app.innerHTML = `<div class="pantalla">${html}</div>`;
  app.scrollTop = 0; // cada pantalla empieza arriba
}

/* ---------- Simulador: escala del teléfono y hora ---------- */
const marco = document.getElementById("marco");
function ajustarEscala() {
  const escala = Math.min(1, (innerHeight - 70) / 876, (innerWidth - 40) / 417);
  marco.style.setProperty("--escala", Math.max(escala, 0.4).toFixed(3));
}
function ponerHora() {
  const d = new Date();
  document.getElementById("hora").textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}
addEventListener("resize", ajustarEscala);
ajustarEscala();
ponerHora();
setInterval(ponerHora, 15000);

/* ---------- Botón "Consultar al personal" ---------- */
let temporizador;
app.addEventListener("click", (e) => {
  const boton = e.target.closest(".boton-personal");
  if (!boton) return;
  boton.disabled = true;
  boton.textContent = "SOLICITUD ENVIADA";
  aviso.textContent = `Listo. Un miembro del personal se acercará para resolver tus dudas sobre "${boton.dataset.plato}".`;
  aviso.hidden = false;
  clearTimeout(temporizador);
  temporizador = setTimeout(() => (aviso.hidden = true), 4000);
});

window.addEventListener("hashchange", () => {
  aviso.hidden = true;
  mostrar();
});
mostrar();
