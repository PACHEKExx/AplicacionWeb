let diseñosData = [];
let categorias = [];

// Detectar qué JSON cargar según la página
let jsonURL = "./data/diseños.json"; // por defecto MDF

if (window.location.pathname.includes("Dise3D")) {
  jsonURL = "./data/diseños3D.json";
}

if (window.location.pathname.includes("DiseElectro")) {
  jsonURL = "./data/diseElectro.json";
}
if (window.location.pathname.includes("DiseElectro")) {
  jsonURL = "./data/diseElectro.json";
}

// Cargar JSON correspondiente
fetch(jsonURL)
  .then(res => res.json())
  .then(data => {
    categorias = data.categorias;
    diseñosData = data.diseños;

    generarBotones();
    activarBoton("Todos");
    mostrarTarjetas(diseñosData);
  })
  .catch(err => console.error("Error al cargar JSON:", err));


// 🔹 GENERAR BOTONES AUTOMÁTICOS
function generarBotones() {
  const filtrosDiv = document.querySelector(".filtros");
  filtrosDiv.innerHTML = "";

  // Cantidad de categorías visibles antes de "Más"
  const visibles = 6;

  const primeras = categorias.slice(0, visibles);
  const extras = categorias.slice(visibles);

  // Crear botones visibles normales
  primeras.forEach(cat => {
    filtrosDiv.appendChild(crearBoton(cat));
  });

  // Si no hay extras, no mostramos el botón "Más"
  if (extras.length === 0) return;

  // Crear botón "Más"
  const btnMas = document.createElement("button");
  btnMas.textContent = "Más ▾";
  btnMas.classList.add("btn-mas");

  filtrosDiv.appendChild(btnMas);

  // Contenedor para las categorías extra
  const contenedorExtras = document.createElement("div");
  contenedorExtras.classList.add("categorias-extra");
  contenedorExtras.style.display = "none";

  extras.forEach(cat => {
    contenedorExtras.appendChild(crearBoton(cat));
  });

  filtrosDiv.appendChild(contenedorExtras);

  // Evento de desplegar
  let abierto = false;
  btnMas.addEventListener("click", () => {
    abierto = !abierto;

    contenedorExtras.style.display = abierto ? "flex" : "none";
    btnMas.textContent = abierto ? "Ocultar ▲" : "Más ▾";
  });
}

// función auxiliar para crear botones
function crearBoton(cat) {
  let btn = document.createElement("button");
  btn.textContent = cat;
  btn.setAttribute("data-categoria", cat);
  btn.addEventListener("click", () => {
    activarBoton(cat);
    filtrarPorCategoria(cat);
  });
  return btn;
}



// 🔹 ACTIVAR ESTILO DE BOTÓN SELECCIONADO
function activarBoton(catSeleccionada) {
  const botones = document.querySelectorAll(".filtros button");

  botones.forEach(btn => {
    if (btn.getAttribute("data-categoria") === catSeleccionada) {
      btn.classList.add("activo");
    } else {
      btn.classList.remove("activo");
    }
  });
}


// 🔹 MOSTRAR TARJETAS CON DESCRIPCIÓN + LEER MÁS
function mostrarTarjetas(lista) {
  const grid = document.querySelector(".gallery-grid");
  grid.innerHTML = "";

  lista.forEach(item => {
    const descripcionCompleta = item.descripcion || "";
    const descripcionCorta = descripcionCompleta.length > 120 
      ? descripcionCompleta.substring(0, 120) + "..." 
      : descripcionCompleta;

    const tieneLeerMas = descripcionCompleta.length > 120;

    const card = `
      <div class="item-card">

        <div class="img-placeholder" style="
          background-image: url('${item.imagen}');
          background-size: cover;
          background-position: center;
        "></div>

        <div class="item-card-content">
          <h3>${item.nombre}</h3>

          <p class="descripcion" data-full="${descripcionCompleta}">
            ${descripcionCorta}
          </p>

          ${tieneLeerMas ? `<span class="leer-mas">Leer más</span>` : ""}

          <p class="price">$${item.precio}</p>
        </div>

        <a class="contact-btn" href="https://wa.me/593999823480" target="_blank">Contactar</a>
      </div>
    `;

    grid.innerHTML += card;
  });

  activarLeerMas();
}


// 🔹 FUNCIÓN DE LEER MÁS / LEER MENOS
function activarLeerMas() {
  const botonesLeerMas = document.querySelectorAll(".leer-mas");

  botonesLeerMas.forEach(btn => {
    btn.addEventListener("click", () => {
      const desc = btn.previousElementSibling;
      const fullText = desc.getAttribute("data-full");

      if (desc.classList.contains("expandida")) {
        // Contraer
        desc.classList.remove("expandida");
        desc.textContent = fullText.substring(0, 120) + "...";
        btn.textContent = "Leer más";
      } else {
        // Expandir
        desc.classList.add("expandida");
        desc.textContent = fullText;
        btn.textContent = "Leer menos";
      }
    });
  });
}


// 🔹 FILTRAR POR CATEGORÍA (SOPORTA MÚLTIPLES)
function filtrarPorCategoria(cat) {
  if (cat === "Todos") {
    mostrarTarjetas(diseñosData);
    return;
  }

  const filtrados = diseñosData.filter(item => item.categorias.includes(cat));
  mostrarTarjetas(filtrados);
}

// 🔍 BUSCADOR
document.addEventListener("input", (e) => {
  if (e.target.id === "buscador") {
    const texto = e.target.value.toLowerCase().trim();

    const filtrados = diseñosData.filter(item =>
      item.nombre.toLowerCase().includes(texto) ||
      item.descripcion?.toLowerCase().includes(texto)
    );

    mostrarTarjetas(filtrados);
  }
});
// 🔍 BUSCADOR EN VIVO
document.getElementById("buscador").addEventListener("input", function () {
  const texto = this.value.toLowerCase().trim();

  const filtrados = diseñosData.filter(item =>
    item.nombre.toLowerCase().includes(texto) ||
    item.descripcion?.toLowerCase().includes(texto)
  );

  mostrarTarjetas(filtrados);
});
