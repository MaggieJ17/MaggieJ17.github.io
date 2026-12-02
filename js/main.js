(function () {
  "use strict";

  var SLIDE_MAP = { home: "home", about: "about", projects: "projects" };
  var stage = document.getElementById("stage");
  var holder = document.getElementById("holder");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));

  function currentRoute() {
    var hash = location.hash.replace(/^#\/?/, "");
    return SLIDE_MAP[hash] ? hash : "home";
  }

  function show(route) {
    var key = SLIDE_MAP[route] ? route : "home";

    slides.forEach(function (s) {
      s.classList.toggle("active", s.dataset.slide === key);
    });

    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.dataset.target === key);
    });
  }

  // 画布按窗口大小等比缩放，保持 960×540 比例
  function fitStage() {
    if (!stage) return;
    var header = document.querySelector(".site-header");
    var headerH = header ? header.offsetHeight : 0;
    var availW = window.innerWidth - 32;
    var availH = window.innerHeight - headerH - 48;
    var scale = Math.min(availW / 960, availH / 540, 1);
    scale = Math.max(scale, 0.2);
    stage.style.transform = "scale(" + scale + ")";
    if (holder) {
      holder.style.width = (960 * scale) + "px";
      holder.style.height = (540 * scale) + "px";
    }
  }

  navLinks.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var target = a.dataset.target;
      location.hash = "#/" + target;
    });
  });

  window.addEventListener("hashchange", function () { show(currentRoute()); });
  window.addEventListener("resize", fitStage);

  show(currentRoute());
  fitStage();
})();
