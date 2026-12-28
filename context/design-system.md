# Design system · Chromatic Studio

Editorial Tech + Contemporary Minimalism. La referencia obligatoria está en `design-reference/`:

- `chromatic-studio-cursor-context.md`: color, roles, proporciones y accesibilidad.
- `chromatic-studio-portfolio-visual.png`: composición y dirección. Es un concepto, no una plantilla.

Los valores viven en `context/tokens.css` y `context/tokens.json`. Los componentes usan solo tokens semánticos.

## Voz

Español, directo y concreto. Frases cortas, sin lenguaje de marketing. La frase de cierre del contacto va en inglés por decisión de Bernardita. No se inventan proyectos, métricas, testimonios ni biografía. Si falta un dato: `[completar]`.

## Color

| Color | HEX | Rol |
| --- | --- | --- |
| Charcoal | `#20232D` | Texto, estructura, panel oscuro |
| Periwinkle | `#8295F4` | Acento digital, acción secundaria |
| Vermilion | `#E34F35` | Acción primaria y marcas |
| Ice blue | `#DCE3F8` | Superficie de proyecto fría, texto sobre oscuro |
| Coral | `#F19A83` | Detalle cálido en hover |
| Blush | `#EAD4CC` | Superficie cálida |
| Sand | `#CFC5B9` | Separadores sutiles |
| Concrete | `#B9B8B3` | Bordes decorativos |
| Canvas | `#F5F0E9` | Fondo de página |

Dos valores fuera de la paleta: `#596070` (texto secundario, definido en el documento de referencia) y `#FFFFFF` (superficie y texto del botón primario, presente en la imagen). No se agregan más sin justificarlo.

Proporción orientativa del inicio: fondo claro primero, carboncillo para estructura, bígaro en detalles, bermellón solo en acciones y marcas, superficies frías y cálidas en proyectos.

## Contraste verificado

| Texto | Fondo | Ratio | Uso |
| --- | --- | --- | --- |
| Charcoal | Canvas | 13,8 | Todo texto |
| Charcoal | Periwinkle | 5,6 | Botón secundario, chip |
| Slate | Canvas | 5,6 | Texto secundario |
| Slate | Blush | 4,4 | No pasa: usar charcoal |
| White | Vermilion | 3,9 | Solo texto grande (19px bold) |
| Vermilion | Canvas | 3,4 | Solo marcas y líneas, nunca texto pequeño |
| Periwinkle | Charcoal | 5,6 | Eyebrow y foco sobre oscuro |
| Periwinkle | Canvas | 2,5 | Nunca texto ni foco |
| Ice blue | Charcoal | 12,2 | Texto del panel oscuro |

## Tipografía

Manrope (700, 800) para títulos. Inter (400, 500, 600) para texto e interfaz. Sin serif. Geist solo dentro de la réplica del tablero de Acierta. Las tipografías de cada producto (Geist, Open Sans, IBM Plex Mono) aparecen en la muestra de su marca.

## Forma

- Botones y chips en píldora.
- Tarjetas `16px`. Paneles y marcos `24px`.
- Sombra solo en el menú flotante.
- Sin gradientes, salvo el fundido inferior de las previsualizaciones del caso.

## Componentes

- `Button`: primario (bermellón, texto blanco) y secundario (bígaro, texto carboncillo), ambos con texto de 19px bold. Hover: carboncillo.
- `TextLink`: carboncillo, subrayado bermellón. Hover: subrayado coral más grueso.
- `Eyebrow`: mayúsculas pequeñas en carboncillo con marca bermellón. Sobre oscuro, en bígaro.
- `Chip`: bígaro con texto carboncillo.
- `SiteNav`, `Hero`, `ProjectCard` (fría o cálida), `ApproachPanel`, `ContactBlock`.
- Caso: `CaseHeader`, `CaseRows`, `PreviewFrame`.

La landing y el tablero de Acierta conservan los colores de Acierta: son el producto que se muestra.

## Movimiento

Aparición corta al cargar y hover sutil (`160ms` / `280ms`). Sin parallax ni decoración. `ProcessMap`: base punteada en azul hielo, avance en bígaro y vueltas atrás en coral punteado, que se dibujan con su flecha. Un punto coral recorre el mapa en bucle (avanza, retrocede, avanza) y se detiene con el cursor, al tocarlo o con foco de teclado. En angosto se ordena en una columna. Con `prefers-reduced-motion`, nada se mueve.

## Accesibilidad

- Foco visible: anillo carboncillo sobre claro, bígaro sobre oscuro.
- El estado nunca depende solo del color: el ítem activo cambia de peso y los enlaces van subrayados.
