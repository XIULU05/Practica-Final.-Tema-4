# Práctica Final. Tema 4: Diseño de Interfaces Responsive

**Materia:** [506435] DISEÑO DE INTERFACES (HERRAMIENTAS DE MULTIMEDIA)
**Tema:** Diseño de 3 versiones (mobile, tablet, desktop) de una app de compras online.

---

## 1. Definición de Breakpoints Usados

Para asegurar una transición fluida y un diseño impecable en todo tipo de dispositivos, se han utilizado los breakpoints estándar de la industria (basados en Tailwind CSS):

*   **Mobile (Por defecto):** Pantallas menores a `640px`. Todo el diseño base (sin prefijos) está optimizado para dispositivos móviles, siguiendo la filosofía *"Mobile First"*.
*   **Tablet (`sm` y `md`):** Desde `640px` hasta `1023px`. Ideal para dispositivos tipo iPad en orientación vertical u horizontal.
*   **Desktop (`lg` y `xl`):** Pantallas desde `1024px` en adelante. Optimizado para laptops y monitores grandes.

---

## 2. Justificación de Cambios en el Diseño

El prototipo (Tienda "Aura Audio") implementa un diseño *Premium* que se adapta al tamaño de la pantalla mediante los siguientes cambios:

### A. Navegación (Navbar)
*   **Mobile:** Se prioriza el espacio vertical. El menú principal está oculto tras un ícono de "hamburguesa". Al presionarlo, las opciones se despliegan hacia abajo.
*   **Desktop:** El menú "hamburguesa" desaparece y los enlaces de navegación (Auriculares, Altavoces, etc.) se muestran centrados en la barra superior, aprovechando el espacio horizontal disponible para una navegación más rápida.

### B. Sección Principal (Hero Banner)
*   **Mobile:** El texto introductorio ("Sonido que sientes") tiene un tamaño de fuente menor para evitar cortes bruscos, y los botones de acción ("Comprar ahora" y "Ver especificaciones") se apilan uno encima de otro ocupando todo el ancho para facilitar el toque con el dedo pulgar.
*   **Desktop:** La tipografía escala a un tamaño mucho mayor (`text-7xl`) creando un fuerte impacto visual. Los botones se colocan uno al lado del otro, optimizando el uso del mouse.

### C. Grilla de Productos (El cambio más importante)
*   **Mobile:** Se utiliza una cuadrícula de 1 sola columna (`grid-cols-1`). Esto permite que las imágenes del producto sean lo suficientemente grandes y legibles en pantallas pequeñas.
*   **Tablet:** La cuadrícula cambia a 2 columnas (`sm:grid-cols-2`) o 3 columnas (`lg:grid-cols-3` en tablets grandes), aprovechando el espacio extra sin saturar la vista.
*   **Desktop:** Se implementa una cuadrícula de 4 columnas (`xl:grid-cols-4`). Además, en esta versión los botones de "Agregar al carrito" están ocultos inicialmente y aparecen con una animación elegante al pasar el ratón (hover), manteniendo la interfaz limpia. En móvil, el botón es siempre visible porque no existe el estado "hover" en pantallas táctiles.

---

## 3. Guion Sugerido para el Video Explicativo

*(Puedes usar este guion como base para grabar tu video, adaptándolo a tus propias palabras)*

**Inicio (Mostrando la pantalla en escritorio completo):**
> "Hola profesor. Para esta práctica final, he diseñado la interfaz de 'Aura Audio', una tienda online premium. He implementado el prototipo utilizando HTML5 y Tailwind CSS, lo que me ha permitido crear un diseño muy moderno con micro-interacciones. Como puede ver en esta versión de **Desktop** (mayores a 1024px), tenemos una navegación completa arriba y los productos se muestran en una grilla de 4 columnas. Notará que agregué detalles como el botón de 'Agregar' que aparece solo al hacer hover, manteniendo un diseño minimalista."

**Desarrollo (Reduciendo la ventana al tamaño de una tablet):**
> "Si simulo una pantalla de **Tablet** reduciendo el ancho de la ventana, entre los breakpoints de 640 y 1024 píxeles, la grilla de productos se ajusta automáticamente a 2 o 3 columnas para que las imágenes no queden demasiado pequeñas. La estructura se mantiene sólida."

**Cierre (Reduciendo la ventana al tamaño de un celular):**
> "Finalmente, al llegar al breakpoint de **Mobile** (menor a 640 píxeles), el diseño cambia drásticamente para priorizar la usabilidad táctil. El menú superior colapsa en un menú hamburguesa. Los botones del banner principal se apilan verticalmente para ser más accesibles al pulgar, y lo más importante: la grilla de productos pasa a ser de 1 sola columna, mostrando las tarjetas a tamaño completo y asegurando que el botón de 'Agregar al carrito' esté siempre visible, ya que en móviles no tenemos el efecto hover del ratón. Gracias."
