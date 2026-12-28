(function () {
  const root = document.getElementById("acierta-dash");
  if (!root) return;

  const periods = {
    mes: {
      enviadas: 48,
      rendidas: 36,
      tasa: 75,
      horas: "5,2",
      nota: "7,8",
      aprobados: 31,
      reprobados: 5,
      analistas: [
        { name: "Camila Soto", count: 18, detail: [["Evaluación frontend", 8], ["Prueba comercial", 6], ["Prueba de soporte", 4]] },
        { name: "Martín Díaz", count: 16, detail: [["Evaluación frontend", 7], ["Prueba comercial", 5], ["Prueba de soporte", 4]] },
        { name: "Lucía Herrera", count: 14, detail: [["Evaluación frontend", 6], ["Prueba comercial", 5], ["Prueba de soporte", 3]] },
      ],
    },
    dia: {
      enviadas: 6,
      rendidas: 4,
      tasa: 67,
      horas: "3,1",
      nota: "8,1",
      aprobados: 3,
      reprobados: 1,
      analistas: [
        { name: "Camila Soto", count: 3, detail: [["Evaluación frontend", 2], ["Prueba comercial", 1]] },
        { name: "Martín Díaz", count: 2, detail: [["Prueba de soporte", 2]] },
        { name: "Lucía Herrera", count: 1, detail: [["Evaluación frontend", 1]] },
      ],
    },
  };

  const pruebas = [
    { name: "Evaluación frontend", aprobados: 8, pendientes: 5, reprobados: 1 },
    { name: "Prueba comercial", aprobados: 6, pendientes: 3, reprobados: 2 },
    { name: "Prueba de soporte", aprobados: 4, pendientes: 2, reprobados: 1 },
  ];

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let period = "mes";
  let openAnalyst = "";
  let timer = 0;
  let played = false;

  const kpi = {
    enviadas: root.querySelector("[data-kpi='enviadas']"),
    tasa: root.querySelector("[data-kpi='tasa']"),
    horas: root.querySelector("[data-kpi='horas']"),
    nota: root.querySelector("[data-kpi='nota']"),
    tasaSub: root.querySelector("[data-sub='tasa']"),
    notaSub: root.querySelector("[data-sub='nota']"),
  };
  const analystList = root.querySelector("[data-analysts]");
  const testList = root.querySelector("[data-tests]");

  function renderAnalysts() {
    const rows = periods[period].analistas;
    const max = Math.max.apply(null, rows.map(function (row) { return row.count; }));
    analystList.innerHTML = rows.map(function (row) {
      const width = Math.round((row.count / max) * 100);
      const open = openAnalyst === row.name ? " is-open" : "";
      const detail = row.detail.map(function (item) {
        return "<div><span>" + item[0] + "</span><b>" + item[1] + (item[1] === 1 ? " envío" : " envíos") + "</b></div>";
      }).join("");
      return (
        '<button class="ad-card' + open + '" type="button" data-analyst="' + row.name + '">' +
          '<span class="ad-row"><strong>' + row.name + "</strong><em>" + row.count + (row.count === 1 ? " envío" : " envíos") + "</em></span>" +
          '<span class="ad-bar"><i style="width:' + width + '%"></i></span>' +
          '<span class="ad-break">' + detail + "</span>" +
        "</button>"
      );
    }).join("");
  }

  function renderTests() {
    testList.innerHTML = pruebas.map(function (item) {
      return (
        '<article class="ad-card">' +
          '<span class="ad-row"><strong>' + item.name + "</strong></span>" +
          '<span class="ad-stats">' +
            '<span class="ok">' + item.aprobados + " aprobados</span>" +
            '<span class="wait">' + item.pendientes + " pendientes</span>" +
            '<span class="bad">' + item.reprobados + " reprobados</span>" +
          "</span>" +
        "</article>"
      );
    }).join("");
  }

  function renderKpis() {
    const data = periods[period];
    kpi.enviadas.textContent = String(data.enviadas);
    kpi.tasa.textContent = data.tasa + "%";
    kpi.horas.textContent = data.horas;
    kpi.nota.textContent = data.nota + "/10";
    kpi.tasaSub.textContent = data.rendidas + " de " + data.enviadas + " rendidas";
    kpi.notaSub.textContent = data.aprobados + " aprobados · " + data.reprobados + " reprobados";
    root.querySelectorAll("[data-period]").forEach(function (button) {
      const active = button.getAttribute("data-period") === period;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function render() {
    renderKpis();
    renderAnalysts();
    renderTests();
  }

  function setPeriod(next) {
    period = next;
    openAnalyst = "";
    render();
  }

  function stop() {
    window.clearTimeout(timer);
  }

  function later(fn, wait) {
    timer = window.setTimeout(fn, wait);
  }

  function play() {
    if (reduce || played) return;
    played = true;
    root.classList.add("is-tick");
    setPeriod("mes");
    later(function () {
      setPeriod("dia");
      later(function () {
        setPeriod("mes");
        later(function () {
          openAnalyst = "Camila Soto";
          renderAnalysts();
          later(function () {
            pruebas[0].pendientes = 4;
            pruebas[0].aprobados = 9;
            periods.mes.rendidas = 37;
            periods.mes.tasa = 77;
            periods.mes.aprobados = 32;
            render();
            openAnalyst = "Camila Soto";
            renderAnalysts();
          }, 1400);
        }, 1200);
      }, 1600);
    }, 900);
  }

  root.querySelectorAll("[data-period]").forEach(function (button) {
    button.addEventListener("click", function () {
      stop();
      played = true;
      setPeriod(button.getAttribute("data-period"));
    });
  });

  const toggle = root.querySelector("[data-toggle-analysts]");
  toggle.addEventListener("click", function () {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.closest(".ad-analysts").classList.toggle("is-expanded", open);
  });

  analystList.addEventListener("click", function (event) {
    const card = event.target.closest("[data-analyst]");
    if (!card) return;
    stop();
    played = true;
    const name = card.getAttribute("data-analyst");
    openAnalyst = openAnalyst === name ? "" : name;
    renderAnalysts();
  });

  render();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (entry) { return entry.isIntersecting; })) {
        play();
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(root);
  } else {
    play();
  }
})();
