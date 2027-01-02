export type ThemeMode = "system" | "light" | "dark";

declare global {
  interface Window {
    // Set by the script below, before React loads.
    setTheme?: (mode: ThemeMode) => void;
  }
}

// Runs in <head> before first paint, so the page never flashes the wrong theme.
// data-mode is what was picked; data-theme is what that works out to right now.
// "system" is the default and is stored as nothing at all.
export const themeScript = `(function () {
  var root = document.documentElement;
  var query = window.matchMedia("(prefers-color-scheme: dark)");
  // The colour of the phone's browser bar. Made here and not in the metadata,
  // because Next writes its own tags again on every page change.
  var bar = document.createElement("meta");
  bar.name = "theme-color";
  document.head.appendChild(bar);
  function read() {
    try {
      var saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch (e) {
      return "system";
    }
  }
  function apply(mode) {
    var dark = mode === "dark" || (mode === "system" && query.matches);
    root.dataset.mode = mode;
    root.dataset.theme = dark ? "dark" : "light";
    bar.content = dark ? "#000000" : "#f5f5f5";
    window.dispatchEvent(new Event("themechange"));
  }
  window.setTheme = function (mode) {
    try {
      if (mode === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", mode);
    } catch (e) {}
    apply(mode);
  };
  query.addEventListener("change", function () {
    apply(root.dataset.mode);
  });
  window.addEventListener("storage", function (event) {
    if (event.key === "theme" || event.key === null) apply(read());
  });
  apply(read());
})();`;
