// Mapa del proceso: los pasos van en fila, unidos por una línea punteada que ondula entre ellos.
// Al avanzar se dibuja el tramo y sale su flecha; a ratos sale una flecha hacia atrás y luego se sigue.
// Se detiene con el cursor encima, al tocarlo o con foco de teclado.
// Con movimiento reducido se muestra el mapa completo, quieto.
const diagram = document.querySelector("[data-process]");

if (diagram) {
  const steps = [...diagram.querySelectorAll("li")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SVG = "http://www.w3.org/2000/svg";

  // 0 Requisitos · 1 Conversar · 2 Preguntar · 3 Investigar · 4 Negocio
  // 5 Viabilidad · 6 Decisiones · 7 Crear · 8 Métricas
  const route = [0, 1, 2, 1, 2, 3, 4, 5, 3, 4, 5, 6, 7, 6, 7, 8, 0];
  const edges = new Map(
    [
      ...steps.slice(1).map((_, i) => ({ from: i, to: i + 1, kind: "forward" })),
      ...[[2, 1], [5, 3], [7, 6], [8, 0]].map(([from, to]) => ({ from, to, kind: "back" })),
    ].map((edge) => [`${edge.from}-${edge.to}`, { ...edge, progress: reduceMotion ? 1 : 0, past: false }]),
  );

  const create = (tag, attributes = {}) => {
    const node = document.createElementNS(SVG, tag);
    Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
    return node;
  };

  const map = create("svg", { class: "process-map", "aria-hidden": "true" });
  const dot = create("circle", { class: "process-dot", r: "7" });
  edges.forEach((edge) => {
    if (edge.kind === "forward") edge.base = map.appendChild(create("path", { class: "process-path is-base" }));
    edge.trail = map.appendChild(create("path", { class: `process-path is-${edge.kind}` }));
    edge.arrow = map.appendChild(create("path", { class: `process-arrow is-${edge.kind}`, d: "M-5 -6L7 0L-5 6Z" }));
  });
  if (!reduceMotion) map.append(dot);
  diagram.prepend(map);

  const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

  // Parte de la curva recorrida hasta t: su trazo y su punta.
  const partial = ([a, c1, c2, b], t) => {
    const q0 = lerp(a, c1, t);
    const q1 = lerp(c1, c2, t);
    const q2 = lerp(c2, b, t);
    const r0 = lerp(q0, q1, t);
    const r1 = lerp(q1, q2, t);
    const tip = lerp(r0, r1, t);
    return { d: `M${a.x} ${a.y} C${q0.x} ${q0.y} ${r0.x} ${r0.y} ${tip.x} ${tip.y}`, tip };
  };

  const shape = ({ from, to, kind }, nodes, row) => {
    const a = nodes[from];
    const b = nodes[to];

    // Avance: ondas que pasan entre los pasos, una hacia cada lado.
    if (kind === "forward") {
      const side = from % 2 ? 1 : -1;
      const c1 = lerp(a, b, 0.3);
      const c2 = lerp(a, b, 0.7);
      const axis = row ? "y" : "x";
      const size = row ? 40 : 44;
      c1[axis] += side * size;
      c2[axis] += side * size;
      return [a, c1, c2, b];
    }

    // El regreso largo pasa por debajo de la fila (o por el borde izquierdo en vertical).
    if (from === 8) {
      if (row) {
        const floor = Math.max(...nodes.map((node) => node.bottom)) + 20;
        const start = { x: a.x, y: a.bottom + 6 };
        const end = { x: b.x, y: b.bottom + 6 };
        const control = start.y + (floor - start.y) / 0.75;
        return [start, { x: a.x, y: control }, { x: b.x, y: control }, end];
      }
      const start = { x: a.x - a.r - 4, y: a.y };
      const end = { x: b.x - b.r - 4, y: b.y };
      const control = start.x - (start.x - 4) / 0.75;
      return [start, { x: control, y: a.y }, { x: control, y: b.y }, end];
    }

    // Vueltas cortas: arco por encima (o por la izquierda).
    const lift = 40 + 14 * (from - to);
    if (row) {
      const y = a.y - a.r - 4;
      return [{ x: a.x, y }, { x: a.x, y: y - lift }, { x: b.x, y: y - lift }, { x: b.x, y }];
    }
    const x = a.x - a.r - 4;
    const reach = lift - 14;
    return [{ x, y: a.y }, { x: x - reach, y: a.y }, { x: x - reach, y: b.y }, { x, y: b.y }];
  };

  const render = (edge) => {
    if (!edge.points) return;
    edge.trail.setAttribute("d", edge.progress ? partial(edge.points, edge.progress).d : "");
    edge.trail.classList.toggle("is-past", edge.past);

    // La flecha sale cuando el recorrido pasa la mitad del tramo.
    const shown = edge.progress > 0.5;
    edge.arrow.style.display = shown ? "" : "none";
    edge.arrow.classList.toggle("is-past", edge.past);
    if (shown) {
      const mid = partial(edge.points, 0.5).tip;
      const next = partial(edge.points, 0.51).tip;
      const angle = (Math.atan2(next.y - mid.y, next.x - mid.x) * 180) / Math.PI;
      edge.arrow.setAttribute("transform", `translate(${mid.x} ${mid.y}) rotate(${angle})`);
    }
  };

  const layout = () => {
    const row = getComputedStyle(diagram).getPropertyValue("--layout").trim() === "row";
    const box = diagram.getBoundingClientRect();
    const nodes = steps.map((step) => {
      const icon = step.querySelector("svg").getBoundingClientRect();
      return {
        x: icon.left + icon.width / 2 - box.left,
        y: icon.top + icon.height / 2 - box.top,
        r: icon.width / 2,
        bottom: step.getBoundingClientRect().bottom - box.top,
      };
    });

    edges.forEach((edge) => {
      edge.points = shape(edge, nodes, row);
      edge.base?.setAttribute("d", partial(edge.points, 1).d);
      render(edge);
    });
  };

  new ResizeObserver(layout).observe(diagram);
  document.fonts.ready.then(layout);

  if (!reduceMotion) {
    const travel = 800;
    const rest = 300;
    const finale = 1800;
    let hop = 0;
    let elapsed = 0;
    let last = null;
    let visible = false;
    let hovering = false;
    let tapped = false;

    const highlight = (index) => {
      steps.forEach((step, i) => step.classList.toggle("is-here", i === index));
    };

    const restart = () => {
      edges.forEach((edge) => {
        edge.progress = 0;
        edge.past = false;
        render(edge);
      });
    };

    const tick = (now) => {
      const delta = last === null ? 0 : Math.min(now - last, 100);
      last = now;
      const paused = !visible || hovering || tapped || diagram.matches(":focus-visible");
      const edge = edges.get(`${route[hop]}-${route[hop + 1]}`);

      if (edge?.points) {
        if (!paused) elapsed += delta;
        const t = Math.min(elapsed / travel, 1);
        edge.progress = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;

        // Las vueltas anteriores se atenúan para que se lea la que está ocurriendo.
        edges.forEach((other) => {
          if (other.kind === "back" && other !== edge && other.progress && !other.past) {
            other.past = true;
            render(other);
          }
        });
        edge.past = false;
        render(edge);

        const { tip } = partial(edge.points, edge.progress);
        dot.setAttribute("cx", tip.x);
        dot.setAttribute("cy", tip.y);
        highlight(t === 1 ? route[hop + 1] : t === 0 ? route[hop] : -1);

        const isLast = hop === route.length - 2;
        if (elapsed >= travel + (isLast ? finale : rest)) {
          elapsed = 0;
          hop = isLast ? 0 : hop + 1;
          if (isLast) restart();
        }
      }
      requestAnimationFrame(tick);
    };

    diagram.addEventListener("pointerenter", (event) => (hovering = event.pointerType === "mouse"));
    diagram.addEventListener("pointerleave", () => (hovering = false));
    diagram.addEventListener("pointerup", (event) => {
      if (event.pointerType !== "mouse") tapped = !tapped;
    });
    new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.2 }).observe(diagram);
    requestAnimationFrame(tick);
  }
}
