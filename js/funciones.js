
/* =========================================
   1. IDENTIFICAR LOS ELEMENTOS
========================================= */

const personaje = document.getElementById("personaje");
const fotoPersonal = document.getElementById("fotoPersonal");

const ojoIzquierdo = document.getElementById("ojoIzquierdo");
const ojoDerecho = document.getElementById("ojoDerecho");

const contenedor = document.querySelector(".contenedor-personaje");


/* =========================================
   2. CAMBIAR PERSONAJE POR FOTOGRAFÍA
========================================= */

if (personaje && fotoPersonal && contenedor) {

    contenedor.addEventListener("mouseenter", () => {
        personaje.style.opacity = "0";
        fotoPersonal.style.opacity = "1";
    });

    contenedor.addEventListener("mouseleave", () => {
        personaje.style.opacity = "1";
        fotoPersonal.style.opacity = "0";
    });

}


/* =========================================
   3. SEGUIMIENTO DE LAS PUPILAS
========================================= */

if (contenedor && ojoIzquierdo && ojoDerecho) {

    // Movimiento máximo permitido en píxeles
    const movimientoHorizontal = 5;
    const movimientoVertical = 4;

    document.addEventListener("pointermove", (evento) => {

        // Evitar activar el seguimiento con pantallas táctiles
        if (evento.pointerType === "touch") {
            return;
        }

        const rectangulo = contenedor.getBoundingClientRect();

        // Centro del personaje
        const centroX = rectangulo.left + rectangulo.width / 2;
        const centroY = rectangulo.top + rectangulo.height / 2;

        // Dirección del cursor
        const direccionX = (evento.clientX - centroX) / (rectangulo.width / 2);
        const direccionY = (evento.clientY - centroY) / (rectangulo.height / 2);

        // Limitar el movimiento
        const limiteX = Math.max(-1, Math.min(1, direccionX));
        const limiteY = Math.max(-1, Math.min(1, direccionY));

        // Calcular desplazamiento
        const moverX = limiteX * movimientoHorizontal;
        const moverY = limiteY * movimientoVertical;

        console.log("Movimiento X:", moverX);
        console.log("Movimiento Y:", moverY);

        // Mover ambas pupilas
        ojoIzquierdo.style.transform =
            `translate(${moverX}px, ${moverY}px)`;

        ojoDerecho.style.transform =
            `translate(${moverX}px, ${moverY}px)`;

    });

}
