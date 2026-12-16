
# Estándares de Código - E-CARD-PORTFOLIO

## 1. Objetivo
Establecer reglas de escritura y organización del código para facilitar su lectura, mantenimiento y revisión.

## 2. Estándares HTML
- Utilizar etiquetas semánticas cuando corresponda.
- Mantener una estructura ordenada y jerárquica.
- Escribir los nombres de etiquetas en minúsculas.
- Utilizar atributos descriptivos.
- Mantener correctamente cerradas las etiquetas.

## 3. Estándares CSS
- Utilizar nombres de clases descriptivos.
- Aplicar kebab-case para nombrar clases.
- Organizar las propiedades por bloques.
- Mantener una indentación uniforme.
- Evitar estilos duplicados innecesarios.

/* Correcto: nombres de clases con kebab-case */
.tarjeta-proyecto {
    padding: 20px;
    border-radius: 10px;
}

## 4. Estándares JavaScript
- Utilizar camelCase para variables y funciones.
- Preferir const cuando el valor no cambie.
- Utilizar let cuando sea necesario reasignar valores.
- Crear funciones con responsabilidades claras.
- Evitar variables y funciones con nombres ambiguos.

// Correcto: nombres descriptivos y camelCase
const nombreUsuario = "Miguel";

function mostrarMensaje() {
    console.log("Bienvenido al portafolio");
}


## 5. Organización de archivos
- HTML principal: index.html.
- Estilos: css/index.css.
- Funciones: js/funciones.js.
- Imágenes: assets/imagenes/.

## 6. Revisión de calidad
- Comprobar que los archivos estén correctamente vinculados.
- Verificar que no existan errores de sintaxis.
- Revisar el funcionamiento en el navegador.
- Comprobar que los cambios no afecten otras funcionalidades.

## 7. Cumplimiento
Todo cambio deberá respetar estos estándares antes de ser integrado a main.

