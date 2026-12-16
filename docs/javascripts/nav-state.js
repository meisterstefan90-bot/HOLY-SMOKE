/* Speichert den manuell gewählten Auf-/Zu-Status der Seitennavigation. */
(() => {
  const storageKey = "horizon-navigation-state";

  const getNavigationToggles = () =>
    Array.from(document.querySelectorAll("input.md-nav__toggle[id^='__nav_']"));

  const readState = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch (_) {
      return {};
    }
  };

  const writeState = () => {
    const state = {};
    getNavigationToggles().forEach((toggle) => {
      state[toggle.id] = toggle.checked;
    });
    localStorage.setItem(storageKey, JSON.stringify(state));
  };

  const restoreState = () => {
    const state = readState();
    getNavigationToggles().forEach((toggle) => {
      if (Object.prototype.hasOwnProperty.call(state, toggle.id)) {
        toggle.checked = state[toggle.id];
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
