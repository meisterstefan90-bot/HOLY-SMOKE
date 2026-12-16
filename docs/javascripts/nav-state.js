/* Speichert den manuell gewählten Auf-/Zu-Status der Seitennavigation. */
(() => {
  // Neue Versionskennung: frühere, nicht mehr passende Menü-IDs werden ignoriert.
  const storageKey = "horizon-navigation-expanded-v2";

  const getNavigationToggles = () =>
    Array.from(document.querySelectorAll("input.md-nav__toggle[id^='__nav_']"));

  const readState = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch (_) {
      return [];
    }
  };

  const writeState = () => {
    const expanded = getNavigationToggles()
      .filter((toggle) => toggle.checked)
      .map((toggle) => toggle.id);
    localStorage.setItem(storageKey, JSON.stringify(expanded));
  };

  const restoreState = () => {
    const expanded = new Set(readState());
    getNavigationToggles().forEach((toggle) => {
      // Nur bewusst geöffnete Bereiche wieder öffnen. Der aktive Pfad bleibt
      // dadurch immer sichtbar und wird nie durch einen alten Status geschlossen.
      if (expanded.has(toggle.id)) {
        toggle.checked = true;
      }
      toggle.addEventListener("change", writeState);
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", restoreState, { once: true });
  } else {
    restoreState();
  }
})();
