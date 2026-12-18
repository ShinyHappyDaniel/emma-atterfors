/* Emma Atterfors: mobilmenyn. Utan JavaScript visas menyn utfälld. */
(function () {
  "use strict";

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("meny");
  if (!toggle || !nav) return;

  var label = toggle.querySelector(".menu-toggle__label");
  var narrow = window.matchMedia("(max-width: 860px)");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    label.textContent = open ? "Stäng" : "Meny";
  }

  toggle.hidden = false;

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  narrow.addEventListener("change", function () {
    setOpen(false);
  });
})();
