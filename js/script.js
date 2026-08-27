// Scroll suave al hacer clic en los enlaces del menú
document.querySelectorAll('nav a').forEach(enlace => {
    enlace.addEventListener('click', function (e) {
        e.preventDefault();
        const destino = document.querySelector(this.getAttribute('href'));
        destino.scrollIntoView({ behavior: 'smooth' });
    });
});

// Mensaje de bienvenida en la consola (opcional, solo para pruebas)
console.log('Barber Bram cargado correctamente 💈');

// Resaltar el enlace del menú según la sección visible
const secciones = document.querySelectorAll('section');
const enlacesNav = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let actual = '';

    secciones.forEach(seccion => {
        const topSeccion = seccion.offsetTop - 100;
        if (window.scrollY >= topSeccion) {
            actual = seccion.getAttribute('id');
        }
    });

    enlacesNav.forEach(enlace => {
        enlace.classList.remove('activo');
        if (enlace.getAttribute('href') === '#' + actual) {
            enlace.classList.add('activo');
        }
    });
});

// ===== CARRUSEL DE GALERÍA =====
const imagenes = document.querySelectorAll('.carrusel-img');
const contenedorPuntos = document.getElementById('puntos-carrusel');
let indiceActual = 0;

// Crear los puntos indicadores según la cantidad de imágenes
imagenes.forEach((_, i) => {
    const punto = document.createElement('div');
    punto.classList.add('punto');
    if (i === 0) punto.classList.add('activo');
    punto.addEventListener('click', () => irASlide(i));
    contenedorPuntos.appendChild(punto);
});

const puntos = document.querySelectorAll('.punto');

function mostrarSlide(indice) {
    imagenes.forEach(img => img.classList.remove('activa'));
    puntos.forEach(punto => punto.classList.remove('activo'));

    imagenes[indice].classList.add('activa');
    puntos[indice].classList.add('activo');
}

function cambiarSlide(direccion) {
    indiceActual += direccion;

    if (indiceActual >= imagenes.length) indiceActual = 0;
    if (indiceActual < 0) indiceActual = imagenes.length - 1;

    mostrarSlide(indiceActual);
}

function irASlide(indice) {
    indiceActual = indice;
    mostrarSlide(indiceActual);
}

// Cambio automático cada 4 segundos
setInterval(() => cambiarSlide(1), 4000);