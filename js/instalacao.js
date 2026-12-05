"use strict";

(() => {
  if (!window.isSecureContext || !("serviceWorker" in navigator) || location.protocol === "file:") return;

  const install = document.querySelector("#install-app");
  const instructions = document.querySelector("#install-dialog");
  const appModes = ["fullscreen", "standalone", "minimal-ui"].map(mode => matchMedia(`(display-mode: ${mode})`));
  let installed = false;
  let promptEvent = null;

  function updateInstallButton() {
    install.hidden = installed || navigator.standalone === true || appModes.some(mode => mode.matches);
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    promptEvent = event;
  });

  window.addEventListener("appinstalled", () => {
    installed = true;
    promptEvent = null;
    updateInstallButton();
  });

  install.addEventListener("click", async () => {
    if (promptEvent) {
      const request = promptEvent;
      promptEvent = null;
      install.disabled = true;
      try {
        await request.prompt();
        return;
      } catch {
        // O menu do navegador continua disponível quando o pedido expira.
      } finally {
        install.disabled = false;
      }
    }
    instructions.showModal();
  });

  for (const mode of appModes) mode.addEventListener("change", updateInstallButton);
  updateInstallButton();

  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch(error => {
    console.warn("Não foi possível preparar o provador para uso offline.", error);
  });
})();
