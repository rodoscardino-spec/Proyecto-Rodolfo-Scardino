/*
const pista = document.querySelector('.pista');
const total = pista.children.length;
const btnAnterior = document.querySelector('.anterior');
const btnSiguiente = document.querySelector('.siguiente');

let indice = 0;

function mostrar() {
  pista.style.transform = `translateX(-${indice * 100}%)`;
}

btnSiguiente.addEventListener('click', () => {
  indice = (indice + 1) % total; // vuelve a 0 después de la última
  mostrar();
});

btnAnterior.addEventListener('click', () => {
  indice = (indice - 1 + total) % total; // va a la última desde la primera
  mostrar();
});
*/


const pista = document.querySelector('.pista');
const total = pista.children.length;
const btnAnterior = document.querySelector('.anterior');
const btnSiguiente = document.querySelector('.siguiente');

let indice = 0;

/* --------------------------------------------- */
const contenedorPuntos = document.querySelector('.puntos');
const puntos = [];

for (let i = 0; i < total; i++) {
    const punto = document.createElement('button');
    punto.classList.add('punto');

    punto.addEventListener('click', () => {
        indice = i;
        mostrar();
    });

    contenedorPuntos.appendChild(punto);
    puntos.push(punto);
}



/* --------------------------------------------- */

function mostrar(animar = true) {
    pista.style.transition = animar ? 'transform 0.5s ease' : 'none';
    pista.style.transform = `translateX(-${indice * 100}%)`;

    /* Actualizar el punto activo */
    puntos.forEach((p, i) => {
        p.classList.toggle('activo', i === indice);
    });
}

function siguiente() {
    const vuelta = indice === total - 1;
    indice = (indice + 1) % total;
    mostrar(!vuelta);
}

function anterior() {
    const vuelta = indice === 0;
    indice = (indice - 1 + total) % total;
    mostrar(!vuelta);
}

btnSiguiente.addEventListener('click', siguiente);
btnAnterior.addEventListener('click', anterior);

setInterval(siguiente, 3000);
mostrar();