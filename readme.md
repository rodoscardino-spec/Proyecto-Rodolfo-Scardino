/* -------------------------------------  readme.md  ----------------------------------- */
Aplicación web front-end para un comercio electrónico de productos para mascotas, desarrollada con:
**HTML5**, 
**CSS3** y 
**JavaScript**. 
El proyecto presenta un catálogo visual, navegación responsive y funcionalidades interactivas del lado del cliente para simular la experiencia de compra.

## ✨ Características principales

* **Estructura semántica con HTML5:** Organización clara mediante etiquetas semánticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) y formularios accesibles para contacto o suscripción.
* **Diseño responsive con CSS3:** Adaptación fluida a distintos tamaños de pantalla (escritorio, tablet y móvil) utilizando Flexbox/Grid, variables CSS y estilos modulares.
* **Catálogo de productos para mascotas:** Presentación visual de artículos (alimento, accesorios, juguetes, higiene) con imagen, nombre, descripción breve y precio.
* **Interactividad con JavaScript:**
Por ahora pendiente:
  * Manipulación dinámica del DOM para actualizar vistas, filtros o mensajes de estado.
  * Gestión de carrito de compras (agregar productos, modificar cantidades, eliminar ítems y calcular el subtotal/total).
  * Persistencia de datos en el navegador mediante `LocalStorage` / `SessionStorage` para mantener el estado entre recargas.
  * Consumo de datos o envíos asíncronos con `fetch()` y `async/await` (por ejemplo, carga de productos desde un JSON o envío de formularios).

## 🛠️ Tecnologías utilizadas

* **HTML5**
* **CSS3**
* **JavaScript (ES6+)**

## 📁 Estructura del proyecto

```text
├── index.html
├── css/
│   └── styles.css
│   └── tienda.css
│   └── contacto.css
│   └── carrito.css	
├── pages/
│   └── tienda.css
│   └── contacto.css
│   └── carrito.css
│   └── carrito.css	

├── script/
│   └── tienda.js
│   └── contacto.js
│   └── carrito.js
└── imgs/
    └── productos/