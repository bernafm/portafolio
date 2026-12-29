/* La Home escala el banner de 1136 px al ancho disponible. La copia no trae ese script. */
(function () {
  var ANCHO = 1136;
  var ALTO = 648;

  function ajustar(ha) {
    if (ha.classList.contains("ha-fijo")) return;
    var escala = ha.querySelector(".ha-escala");
    if (!escala) return;
    var ancho = ha.clientWidth;
    if (!ancho) return;
    var s = Math.min(1, ancho / ANCHO);
    escala.style.transform = "translateX(-50%) scale(" + s + ")";
    ha.style.height = ALTO * s + "px";
  }

  function medir() {
    document.querySelectorAll(".ha").forEach(ajustar);
  }

  medir();
  window.addEventListener("resize", medir);
  if (window.ResizeObserver) {
    document.querySelectorAll(".ha").forEach(function (ha) {
      new ResizeObserver(medir).observe(ha);
    });
  }
})();
