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
| `/contacto` | Contacto: correo, LinkedIn y Behance. |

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

1. Navegación pegada al borde superior: `Bernardita Fuentes`, Trabajo, Contacto. Contacto lleva a `/contacto`.
2. `Hero`. El oficio como titular en `display` (sin eyebrow) y, debajo, la biografía: «El criterio es mi herramienta principal.» y tres párrafos, con la acción primaria (Ver trabajo). El retrato va al lado, recortado y sin marco, sobre pocas figuras geométricas (`images/retrato-fondo.svg`) en azul hielo, blush, coral y carboncillo. No hay página aparte de «Acerca de mí».
3. Productos digitales. Tarjetas `ProjectCard` con imagen. Solo proyectos reales. Si no hay ninguno, un solo renglón: «Los proyectos se publican aquí.».
4. Funcionalidades. Tarjetas compactas (imagen arriba, título `h3`), tres en fila desde `720px` y una columna en angosto, porque pesan menos que los productos. Igual en Trabajo. Son para funciones diseñadas dentro de un producto (hoy: Git Commit Reviewer, de CodeGPT).
5. Exploraciones de producto. Las mismas tarjetas, para prototipos propios no funcionales, con el chip «Prototipo» (hoy: VisAI).
6. «Mi proceso productivo» (`#proceso-productivo`) como título de sección, con el mismo formato que «Productos digitales», y `ProcessMap` en un panel carboncillo. `ProcessMap` muestra que el proceso no es lineal: requisitos, conversar con usuarios, preguntar, investigar, negocio, viabilidad técnica, tomar decisiones, crear y métricas, cada uno con ícono, alineados en una fila (una columna en angosto) sobre una línea punteada que ondula entre ellos. Al avanzar salen flechas; en algunos puntos salen hacia atrás y luego se sigue hacia adelante.
7. `ContactBlock` directo sobre el fondo, sin panel ni ilustración: la frase «Let’s build something meaningful together» acompañada de las figuras del retrato (`images/contacto-figuras.svg`, a la derecha; debajo en angosto) y, bajo una regla, correo, LinkedIn y Behance. Desde `720px` van en una fila que reparte el ancho; en angosto, en columna. Sin formulario.

## Contacto

Página propia en `/contacto`, a la que lleva el menú. El mismo `ContactBlock` del cierre de inicio, con la frase como `h1` y sin la etiqueta «Contacto» encima. El ítem Contacto del menú queda activo. El cierre de inicio se mantiene.

## Trabajo

Tres grupos, «Productos digitales», «Funcionalidades» y «Exploraciones de producto», con las tarjetas de todos los proyectos, del más reciente al más antiguo. Cada una muestra imagen, índice y área, título, resumen de una línea y un chip. La tarjeta entera es el enlace al caso. Las superficies alternan fría y cálida.

Filtros y búsqueda quedan fuera. Con pocos proyectos no aportan.

En las tarjetas y en el título de cada caso, los productos y VisAI muestran su logo en los colores de su marca (Acierta y Aldoc, la palabra; Logitrack y VisAI, isotipo y nombre). El texto alternativo o el nombre escrito mantienen el título legible para lectores de pantalla.

## Caso de proyecto

Orden fijo:

1. Volver a Trabajo, como enlace de texto.
2. Título, sin etiqueta encima.
3. Enlace externo al trabajo, en la misma línea del título y alineado a la derecha, solo si existe URL real.
4. Descripción general, en filas separadas por reglas. Desde `720px`, el título corto va a la izquierda (4 columnas) y el texto a la derecha (8 columnas): `Rol`, `Alcance`, `Stack` y `El encargo`.
- En Acierta, Aldoc y Logitrack, después de `El encargo`, una fila `Marca`: logo, colores base y tipografía del producto.
- En Aldoc, después de la descripción general, una sección propia «Cómo funciona»: título, una línea que dice qué se ve y la animación `trabajo/aldoc/como-funciona.html` a todo el ancho (copia de `AldocWeb/exportaciones/animacion-banner-principal.html`). Muestra app y web; en angosto, solo la app.
- En Aldoc, las muestras se ordenan en «Landing», «Pacientes» (la app), «Profesionales» (enlace a `aldoc.cl/profesionales`, copia de esa landing en `trabajo/aldoc/profesionales/`, «La plataforma para nutricionistas», con capturas de esa interfaz y maquetas, y «Decisiones de diseño») y «Centros médicos» (enlace a `aldoc.cl/centros-medicos`, copia de esa landing en `trabajo/aldoc/centros-medicos/` y «La plataforma para centros» con recortes de la interfaz; correos y RUT tapados).
- En Logitrack: «Landing», «El producto» (pantallas tomadas de su landing, con datos de muestra; Logitrack AI marcado «en desarrollo») y «Decisiones de producto».
- En las funcionalidades, el logo de la empresa (`images/logos/`) va en la tarjeta, junto al índice, y sobre el título del caso.
- Las landing son copias estáticas en `trabajo/<proyecto>/landing/` (Acierta, Aldoc, Aldoc profesionales, Aldoc centros médicos, Logitrack). No se actualizan solas: si cambia el sitio real, hay que rehacer la copia. Las de Aldoc y Logitrack cargan imágenes y fuentes desde sus sitios.
- El título de la sección es «Landing».
- El preview de cada landing muestra siempre la barra de desplazamiento (`trabajo/landing-scroll.css`) y debajo dice «Desplázate dentro del recuadro para recorrer la landing.».
- La animación de registro de comida de Aldoc usa una foto real (`images/aldoc/comida.jpg`, de furkanfdemir en Pexels, foto 8286776).
- «Decisiones de producto», después de las muestras del producto (en Acierta, bajo «El tablero»): dos o tres decisiones con razones reales. Cada fila lleva la decisión como título, `Problema`, `A cambio` y un recorte de la parte de la pantalla donde se ve. Sin razón conocida no se publica; sin métricas si no se midieron (hoy: Acierta).
5. Muestras del trabajo, en una columna. Cada una puede llevar antes de la imagen sus propias filas (qué muestra, decisiones), con el mismo formato del punto 4. Si una tiene enlace propio, va en la línea de su título, a la derecha. Sin lightbox.
   - En Aldoc, «Pacientes» es la animación `trabajo/aldoc/registro-comida.html` (registrar una comida con una foto), sin fondo propio y con los colores del producto. El teléfono mide `280px` de ancho; desde `720px` va a la izquierda y «Qué muestra» y «Decisiones» a su derecha; en angosto, la descripción va arriba. Empieza cuando está a la vista; con movimiento reducido solo corre al presionar Reiniciar.
   - En Git Commit Reviewer, las muestras son recortes de la lámina de Behance (`images/gcr/`), una por pantalla.
6. Siguiente, una sola fila al final.
   - Productos: el proyecto siguiente. El último (Logitrack) sugiere «Ver funcionalidades» (`/trabajo/#funcionalidades`).
   - Funcionalidades: se navega entre ellas (Git Commit Reviewer → Property Analyst → New Chat Experience). La última sugiere «Ver funcionalidades».
   - Exploraciones: «Todo el trabajo».

No entran secciones de «proceso» con decenas de fotos, testimonios inventados ni métricas sin fuente.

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
