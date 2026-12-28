# Specs del portafolio

Define qué se construye, qué contiene cada página y cuándo una pantalla está lista. La forma visual sigue `context/design-system.md` y los valores de `context/tokens.css`.

## Propósito

Mostrar el trabajo con criterio: quién es, cómo piensa y qué ha hecho. Quien llega debe entenderlo en la primera pantalla, sin un manifiesto largo.

## Mapa

| Ruta | Función |
| --- | --- |
| `/` | Presentación y una selección corta de proyectos. |
| `/trabajo` | Índice completo. |
| `/trabajo/[slug]` | Caso de un proyecto. |
| `/acerca` | Biografía: «Acerca de mí». |

Contacto no es una página distinta. Vive en el cierre de inicio, con estas vías: correo y los enlaces reales que se entreguen.

## Contenido que falta

Hasta que no se entreguen datos reales, la interfaz muestra el hueco, no un caso ficticio.

| Dato | Marcador |
| --- | --- |
| Nombre | `[nombre]` |
| Oficio, en pocas palabras | `[oficio]` |
| Frase de presentación, una o dos líneas | `[frase]` |
| Proyectos | `[proyecto]` |
| Bio | `[bio]` |
| Correo y enlaces | `[contacto]` |

Un proyecto real necesita: título, año, rol, resumen de una línea, contexto, decisión de diseño y al menos una imagen. Si falta la imagen, el caso igual puede listarse, sin foto de relleno.

## Inicio

Orden fijo:

1. Navegación pegada al borde superior: `Bernardita Fuentes`, Trabajo, Acerca, Contacto.
2. `Hero`. El oficio como titular en `display` (sin eyebrow), una línea de apoyo como subtítulo, acción primaria (Ver trabajo) y secundaria (Acerca de mí, lleva a `/acerca`). El retrato va al lado.
3. Productos digitales. Tarjetas `ProjectCard` con imagen. Solo proyectos reales. Si no hay ninguno, un solo renglón: «Los proyectos se publican aquí.» con enlace a acerca.
4. Funcionalidades. Las mismas tarjetas, para funciones diseñadas dentro de un producto (hoy: Git Commit Reviewer, de CodeGPT).
5. Panel carboncillo (`#proceso-productivo`): «Mi proceso productivo» y `ProcessMap`, sin texto de biografía. `ProcessMap` muestra que el proceso no es lineal: requisitos, conversar con usuarios, preguntar, investigar, negocio, viabilidad técnica, tomar decisiones, crear y métricas, cada uno con ícono, alineados en una fila (una columna en angosto) sobre una línea punteada que ondula entre ellos. Al avanzar salen flechas; en algunos puntos salen hacia atrás y luego se sigue hacia adelante.
6. `ContactBlock` bígaro: la frase «Let’s build something meaningful together», correo, LinkedIn, Behance e ilustración (`images/contacto.svg`). Sin formulario.

## Trabajo

Dos grupos, «Productos digitales» y «Funcionalidades», con las tarjetas de todos los proyectos, del más reciente al más antiguo. Cada una muestra imagen, índice y área, título, resumen de una línea y un chip. La tarjeta entera es el enlace al caso. Las superficies alternan fría y cálida.

Filtros y búsqueda quedan fuera. Con pocos proyectos no aportan.

## Caso de proyecto

Orden fijo:

1. Volver a Trabajo, como enlace de texto.
2. Título, sin etiqueta encima.
3. Enlace externo al trabajo, en la misma línea del título y alineado a la derecha, solo si existe URL real.
4. Descripción general, en filas separadas por reglas. Desde `720px`, el título corto va a la izquierda (4 columnas) y el texto a la derecha (8 columnas): `Rol`, `Alcance`, `Stack` y `El encargo`.
5. Muestras del trabajo, en una columna. Cada una puede llevar antes de la imagen sus propias filas (qué muestra, decisiones), con el mismo formato del punto 4. Si una tiene enlace propio, va en la línea de su título, a la derecha. Sin lightbox.
   - En Aldoc, «La app» es la animación `trabajo/aldoc/registro-comida.html` (registrar una comida con una foto), sin fondo propio y con los colores del producto. Empieza cuando está a la vista; con movimiento reducido solo corre al presionar Reiniciar.
   - En Git Commit Reviewer, las muestras son recortes de la lámina de Behance (`images/gcr/`), una por pantalla.
6. Proyecto siguiente, una sola fila al final. Si es el último, se vuelve al índice.

No entran secciones de «proceso» con decenas de fotos, testimonios inventados ni métricas sin fuente.

## Acerca

Página propia en `/acerca`, a la que llevan el botón y el menú. Un panel carboncillo con la etiqueta «Acerca de mí», el titular «El criterio es mi herramienta principal.» y la biografía en tres columnas (una en angosto). No repite el oficio ni la frase del hero.

## Navegación y estados

- Ítem activo: peso 700 y subrayado bermellón. Los demás: peso 500, carboncillo.
- Hover de tarjeta: título subrayado y la imagen crece 2 %.
- Foco de teclado visible en enlaces, tarjetas y botones.
- Los enlaces externos se abren en una pestaña nueva.
- En móvil, la navegación se abre en una lista bajo la barra. El control dice `Menú` y pasa a `Cerrar`. No se usa un icono hamburguesa sin texto.

## Responsive

| Ancho | Comportamiento |
| --- | --- |
| hasta `719px` | Una columna. Márgenes `24px`. Nav colapsada. Tipos grandes reducidos según tokens. |
| desde `720px` | Márgenes `40px`. Hero y tarjetas en dos columnas. |
| desde `1024px` | Ancho máximo `1120px` centrado en la ventana. |

No hay una versión «decorada» de escritorio y otra pobre de móvil. Cambia la composición, no el carácter.

## Accesibilidad y contenido

- Un `h1` por página.
- Imágenes con texto alternativo que dice qué se ve, o `alt=""` si son puramente visuales y el texto ya lo explica.
- Contraste y foco según el design system.
- `prefers-reduced-motion` respetado.
- Idioma de la página: `es`.
- Title del documento: `[nombre] — [oficio]` cuando existan. Mientras tanto: `Portafolio`.

## Fuera de alcance (primera versión)

- Blog, tienda, modo oscuro, inglés, CMS, formulario con backend, parallax, área de clientes.
- Modo oscuro no se improvisa invirtiendo tokens. Si se pide después, se diseña aparte.

## Criterios de hecho

Una página está lista cuando:

- Usa solo tokens de color, tipo, espacio, radio y sombra.
- Cumple el orden de secciones de esta spec.
- Los huecos sin dato dicen `[completar]` o la frase de estado vacío, y no hay proyectos falsos.
- Se puede recorrer con teclado y el foco se ve.
- Tiene sentido en `390px` y en `1280px` de ancho.
- Cada bloque usa un solo acento. Bermellón y bígaro no compiten en el mismo componente.
- Cada par de texto y fondo cumple WCAG AA.
