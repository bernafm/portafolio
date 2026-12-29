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
| `/estudios` | Estudios y formación. |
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

1. Navegación pegada al borde superior: `Bernardita Fuentes Maldonado`, Home, Trabajo, Formación, Contacto. El nombre y Home llevan a `/`. Formación lleva a `/estudios`. Contacto lleva a `/contacto`. Esas cuatro pestañas se mantienen en todas las páginas del portafolio, también dentro de Trabajo.
2. `Hero`. El oficio como titular en `display` (sin eyebrow) y, debajo, la biografía: «Product Designer | AI + Frontend» y tres párrafos. En esos párrafos van en semibold: «AI Product Designer», «criterio», «software a medida», «constante aprendizaje» y «Dirección, gestión y análisis de negocios digitales». Debajo, la acción primaria (Ver trabajo) y la secundaria (Descargar CV, el PDF en `cv/bernardita-fuentes.pdf`). El retrato va al lado, recortado y sin marco, sobre pocas figuras geométricas (`images/retrato-fondo.svg`) en azul hielo, blush, coral y carboncillo. No hay página aparte de «Acerca de mí».
3. «Productos digitales end to end». Tarjetas `ProjectCard` con imagen. Solo proyectos reales. Si no hay ninguno, un solo renglón: «Los proyectos se publican aquí.».
4. Funcionalidades. Tarjetas compactas (imagen arriba, título `h3`), tres en fila desde `720px` y una columna en angosto, porque pesan menos que los productos. Igual en Trabajo. Son para funciones diseñadas dentro de un producto (hoy: Git Commit Reviewer, de CodeGPT). Estas tarjetas no llevan chip: en todas sería el mismo.
5. Exploraciones de producto. Las mismas tarjetas, para prototipos propios no funcionales, con el chip «Prototipo» (hoy: VisAI).
6. «Mi proceso creativo» (`#proceso-creativo`) como título de sección, con el mismo formato que «Productos digitales», y `ProcessMap` en un panel carboncillo. `ProcessMap` muestra que el proceso no es lineal: requisitos, conversar con usuarios, preguntar, investigar, negocio, viabilidad técnica, tomar decisiones, crear y métricas, cada uno con ícono, alineados en una fila (una columna en angosto) sobre una línea punteada que ondula entre ellos. Al avanzar salen flechas; en algunos puntos salen hacia atrás y luego se sigue hacia adelante.
7. `ContactBlock` directo sobre el fondo, sin panel ni ilustración: la frase «Let’s build something meaningful together» acompañada de las figuras del retrato (`images/contacto-figuras.svg`, a la derecha; debajo en angosto) y, debajo, correo, LinkedIn y Behance. Desde `720px` van en una fila que reparte el ancho; en angosto, en columna. Sin formulario.

## Contacto

Página propia en `/contacto`, a la que lleva el menú. El mismo `ContactBlock` del cierre de inicio, con la frase como `h1` y sin la etiqueta «Contacto» encima. El ítem Contacto del menú queda activo. El cierre de inicio se mantiene.

## Trabajo

Tres grupos, «Productos digitales end to end», «Funcionalidades» y «Exploraciones de producto», con las tarjetas de todos los proyectos, del más reciente al más antiguo. Cada una muestra imagen, índice y área, título y resumen de una línea. Productos y exploraciones llevan un chip. Las funcionalidades no, porque el chip sería el mismo en todas. La tarjeta de Logitrack dice «SaaS B2B». La tarjeta entera es el enlace al caso. Las superficies alternan fría y cálida.

Filtros y búsqueda quedan fuera. Con pocos proyectos no aportan.

En las tarjetas y en el título de cada caso, los productos y VisAI muestran su logo en los colores de su marca (Acierta y Aldoc, la palabra; Logitrack y VisAI, isotipo y nombre). El texto alternativo o el nombre escrito mantienen el título legible para lectores de pantalla.

## Caso de proyecto

Orden fijo:

1. Volver a Trabajo, como enlace de texto.
2. Título, sin etiqueta encima.
3. Enlace externo al trabajo, en la misma línea del título y alineado a la derecha, solo si existe URL real. En angosto el enlace baja debajo del título o del logo y queda alineado a la izquierda. Lo mismo en los títulos de sección que llevan un enlace, como «Ver design system» o «Ver landing».
4. Descripción general, en filas separadas por reglas entre sí. Desde `720px`, el título corto va a la izquierda (4 columnas) y el texto a la derecha (8 columnas): `Rol`, `Alcance`, `Stack` y `Contexto`. No hay regla arriba de `Rol` ni abajo de la última fila.
- En Acierta, después de la descripción general, una sección propia «Diseño de marca»: el manual breve (`trabajo/acierta/manual-marca/`) en un recuadro con barra de desplazamiento visible. Abre en «Espacio de respeto y tamaño mínimo». El menú del manual desplaza solo el recuadro; la página del caso no salta.
- En Aldoc, después de la descripción general, la misma sección «Diseño de marca»: el manual (`trabajo/aldoc/manual-marca/`, copia de `AldocWeb/exportaciones/manual-marca-aldoc-logo-mascota-color.html`) en un recuadro con barra de desplazamiento visible. Abre en «El doctor de Aldoc». El menú del manual desplaza solo el recuadro; la página del caso no salta.
- En Logitrack, después de `Contexto`, una fila `Diseño de marca`: logo, colores base y tipografía del producto.
- En Aldoc, el rol es el mismo que en Acierta. El alcance nombra el proyecto integral y las piezas: web de profesionales, centros médicos, administradores, app de pacientes y landing. El contexto cuenta la poca adherencia a los planes nutricionales, las dos categorías de usuarios y los centros médicos, y el desafío de unir esos mundos.
- En Aldoc, después de «Diseño de marca», una sección propia «Cómo funciona»: el título a la izquierda y el texto de la primera versión (adherencia, consulta y pautas, recordatorios en la app) a la derecha, con el mismo formato de las filas del caso. Debajo, la animación `trabajo/aldoc/como-funciona.html` a todo el ancho (copia de `AldocWeb/exportaciones/animacion-banner-principal.html`). Muestra siempre la web y la app juntas, también en angosto.
- En Aldoc, las muestras se ordenan en «Landing» (abre en Home; el enlace «Ver landing Aldoc» va a `https://www.aldoc.cl`), «Para profesionales» («Decisiones de producto» como título de la lista: primero Contexto para profesionales, con la animación `trabajo/aldoc/contexto-profesional.html` —solo la interfaz web del banner de Home, sin la app—; luego «Configuración formato consulta y pauta nutricional», con las dos pantallas en una misma fila; una sola fila «Métricas» con Pacientes totales, Baja adherencia y Esperando autorización: el texto dice por qué se muestra cada una y las tres tarjetas van en una fila, más pequeñas, alineadas a la derecha debajo del texto; y Alertas, con la grabación del panel y de la ficha abierta desde una alerta; el video tiene controles y reemplaza los dos recortes), «Pacientes» («La app de salud integral», con el texto de acompañamiento diario y cinco recortes: Mediciones, Calorías, Hidratación, Recordatorio de medicamentos y Agenda) y «Centros médicos» (una regla sutil la separa de «Pacientes»; «La plataforma para centros» con recortes de la interfaz, todas del mismo ancho y alto y en tres columnas desde `720px`; correos y RUT tapados).
- En Logitrack: «Landing», «El producto» (pantallas tomadas de su landing; las cuatro pantallas de módulo comparten el mismo marco para que títulos y textos queden alineados), «Logitrack AI · en desarrollo» y «Decisiones de producto». Logitrack AI es una sección aparte: a la izquierda, la animación de chat de la landing, sin fondo propio, sobre el color de la página; a la derecha, qué hace. En angosto, la animación va arriba y el texto debajo.
- «Estudios y formación» (`/estudios`) lista cada estudio con el logo de la institución, el nombre, el programa y las fechas. Orden: máster de la UPV, después los dos cursos de Interface School, y luego el resto. Los logos comparten la misma altura en cualquier ancho, un 20 % menor que el recuadro anterior, y el espacio entre filas va compacto para que la lista se lea con menos desplazamiento. Los datos salen de la formación real. Si una fecha o un detalle no está completo, no se inventa.
- En las funcionalidades, el logo de la empresa (`images/logos/`) va en la tarjeta, junto al índice, y sobre el título del caso.
- Las landing son copias estáticas en `trabajo/<proyecto>/landing/` (Acierta, Aldoc, Logitrack). Los manuales de marca son copias estáticas en `trabajo/acierta/manual-marca/` y `trabajo/aldoc/manual-marca/`. No se actualizan solas: si cambia el original, hay que rehacer la copia. Las de Aldoc y Logitrack cargan imágenes y fuentes desde sus sitios. La de Aldoc es la Home. En esa copia, las secciones que el sitio revela al hacer scroll se ven completas, y el banner se ajusta al ancho del recuadro.
- El título de la sección es «Landing».
- El preview de cada landing muestra siempre la barra de desplazamiento (`trabajo/landing-scroll.css`) y debajo dice «Desplázate dentro del recuadro para recorrer la landing.».
- La animación de registro de comida de Aldoc usa una foto real (`images/aldoc/comida.jpg`, de furkanfdemir en Pexels, foto 8286776).
- «Decisiones de producto», después de las muestras del producto (en Acierta, bajo «Tablero»): dos o tres decisiones con razones reales. Cada fila lleva la decisión como título y la razón. En Acierta, cada fila describe el hallazgo y `La solución`, con la pantalla donde se ve. Personalización muestra en una misma fila la configuración de marca y la vista previa de la portada. En esas pantallas el logo del cliente se reemplaza por «logo empresa», y los colores de marca coinciden con ese logo. En los demás casos, la fila lleva `Problema`, `A cambio` y, si hay recorte, la parte de la pantalla donde se ve. Sin razón conocida no se publica; sin métricas si no se midieron.
- En Acierta, «Design system» va a todo el ancho del contenido. El recuadro es blanco, con espacio entre el borde y la página. Se recorre con la barra de desplazamiento visible y se puede cambiar entre modo claro y oscuro. El enlace «Ver Design system» abre la página completa.
- En VisAI, «Design system» usa el mismo recuadro. Dentro se recorre y se navega el design system publicado en `https://vis-ai-design-system.vercel.app`. El enlace «Ver design system» abre esa página completa.
5. Muestras del trabajo, en una columna. Cada una puede llevar antes de la imagen sus propias filas (qué muestra, decisiones), con el mismo formato del punto 4. Si una tiene enlace propio, va en la línea de su título, a la derecha. Sin lightbox.
   - En Aldoc, «Pacientes» usa el mismo formato de cuadros que «La plataforma para centros»: imagen, título y una línea. Los recortes salen de la app. No queda el mockup animado del teléfono.
   - En Git Commit Reviewer, las muestras son recortes de la lámina de Behance (`images/gcr/`), una por pantalla.
   - En las funcionalidades, antes de las pantallas, se muestran los flujos de usuario y los mapas de navegación que están en la lámina original. En angosto el diagrama se recorre en horizontal, con la línea «Desliza para leer el diagrama.» o «Desliza para leer el mapa.». Sin lightbox.
   - Git Commit Reviewer: «Flujo de usuario» y «Mapas de navegación» (desde el menú lateral y desde la suscripción).
   - Property Analyst: «Arquitectura de información» antes del detalle, y «Flujo de usuario» antes del análisis en tabla.
   - New Chat Experience: la lámina original no trae flujo de usuario ni mapa de navegación. No se inventa uno.
6. Cierre, una sola fila al final. Encima de la fila va la frase y, a la derecha, las figuras del contacto (`images/contacto-figuras.svg`) en pequeño.
   - Productos: «Vamos a ver el próximo proyecto» y el proyecto siguiente. El último (Logitrack) dice «Ver otros proyectos» y enlaza a `/#funcionalidades`, la sección Funcionalidades del inicio.
   - Funcionalidades: «Vamos a ver la próxima funcionalidad» (Git Commit Reviewer → Property Analyst → New Chat Experience). La última dice «Ver otros proyectos» y enlaza a `/#exploraciones`, la sección Exploraciones de producto del inicio.
   - Exploraciones: «Vamos a ver estudios y formación» y enlaza a `/estudios`.
   - Estudios y formación: «Vamos a ver todo el trabajo».

No entran secciones de «proceso» con decenas de fotos, testimonios inventados ni métricas sin fuente.

## Navegación y estados

- Ítem activo: peso 700 y subrayado bermellón. Los demás: peso 500, carboncillo. En `/` el ítem activo es Home. En `/estudios` el ítem activo es Formación. En `/trabajo` y en cada caso, el ítem activo es Trabajo.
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
