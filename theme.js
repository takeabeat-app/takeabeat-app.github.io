// Runs in <head> before the first paint, so a saved choice never flashes the other colours.
(function () {
  var root = document.documentElement, key = "theme", system = matchMedia("(prefers-color-scheme: dark)");
  function saved() { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function show(theme) {
    if (theme === "light" || theme === "dark") root.dataset.theme = theme;
    else if (theme === "system") delete root.dataset.theme;
    root.classList.toggle("is-dark", (root.dataset.theme || (system.matches ? "dark" : "light")) === "dark");
  }
  root.classList.add("js");
  show(saved());
  system.addEventListener("change", function () { show(); });
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".theme")) return;
    var next = root.classList.contains("is-dark") ? "light" : "dark";
    // Back to what the device uses: forget the choice and follow the device again.
    var same = next === (system.matches ? "dark" : "light");
    try { if (same) localStorage.removeItem(key); else localStorage.setItem(key, next); } catch (e) {}
    show(same ? "system" : next);
    label();
  });
  function label() {
    var button = document.querySelector(".theme"), dark = root.classList.contains("is-dark");
    if (button) button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  document.addEventListener("DOMContentLoaded", label);
  system.addEventListener("change", label);
})();
