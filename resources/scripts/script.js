const propiedades_venta = [
  {
    nombre: "Casa Moderna",
    src: "https://picsum.photos/400/300?random=1",
    descripcion: "Hermosa casa moderna con vista al mar.",
    ubicacion: "Viña del Mar",
    habitaciones: 3,
    costo: 250000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Departamento Centro",
    src: "https://picsum.photos/400/300?random=2",
    descripcion: "Departamento cercano a todo.",
    ubicacion: "Santiago Centro",
    habitaciones: 2,
    costo: 150000000,
    smoke: true,
    pets: false
  },
  {
    nombre: "Parcela Rural",
    src: "https://picsum.photos/400/300?random=3",
    descripcion: "Amplio terreno en zona tranquila.",
    ubicacion: "Chillán",
    habitaciones: 4,
    costo: 180000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa Familiar",
    src: "https://picsum.photos/400/300?random=4",
    descripcion: "Perfecta para familia grande.",
    ubicacion: "Concepción",
    habitaciones: 5,
    costo: 300000000,
    smoke: true,
    pets: true
  }
];

const propiedades_alquiler = [
  {
    nombre: "Depto Amoblado",
    src: "https://picsum.photos/400/300?random=5",
    descripcion: "Departamento listo para habitar.",
    ubicacion: "Providencia",
    habitaciones: 1,
    costo: 450000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Casa Pequeña",
    src: "https://picsum.photos/400/300?random=6",
    descripcion: "Ideal para pareja joven.",
    ubicacion: "La Florida",
    habitaciones: 2,
    costo: 600000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Loft Moderno",
    src: "https://picsum.photos/400/300?random=7",
    descripcion: "Espacio abierto y luminoso.",
    ubicacion: "Ñuñoa",
    habitaciones: 1,
    costo: 550000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa Familiar",
    src: "https://picsum.photos/400/300?random=8",
    descripcion: "Amplia casa en barrio residencial.",
    ubicacion: "Maipú",
    habitaciones: 3,
    costo: 750000,
    smoke: true,
    pets: false
  }
];

function renderizarPropiedades(arreglo, contenedorId, limite = null) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  const propiedades = limite ? arreglo.slice(0, limite) : arreglo;

  propiedades.forEach(propiedad => {

    let mensajeSmoke = propiedad.smoke
      ? `<p class="permitido">🚬 Se permite fumar</p>`
      : `<p class="prohibido">🚭 No se permite fumar</p>`;

    let mensajePets = propiedad.pets
      ? `<p class="permitido">🐶 Mascotas permitidas</p>`
      : `<p class="prohibido">🐱 No se permiten mascotas</p>`;

    contenedor.innerHTML += `
      <div class="card">
        <img src="${propiedad.src}">
        <h3>${propiedad.nombre}</h3>
        <p>${propiedad.descripcion}</p>
        <p>📍 ${propiedad.ubicacion}</p>
        <p>🛏 ${propiedad.habitaciones} habitaciones</p>
        <p>💰 $${propiedad.costo}</p>
        ${mensajeSmoke}
        ${mensajePets}
      </div>
    `;
  });
}

const pagina = window.location.pathname;

if (pagina.includes("index.html") || pagina === "/") {
  renderizarPropiedades(propiedades_venta, "contenedor-venta", 3);
  renderizarPropiedades(propiedades_alquiler, "contenedor-alquiler", 3);
}

if (pagina.includes("propiedades_venta.html")) {
  renderizarPropiedades(propiedades_venta, "contenedor-venta");
}

if (pagina.includes("propiedades_alquiler.html")) {
  renderizarPropiedades(propiedades_alquiler, "contenedor-alquiler");
}