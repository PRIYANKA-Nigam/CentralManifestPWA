
(() => {

  let deferredPrompt = null;

  const installButton =
    document.querySelector("[data-pwa-install]");

  const iosHelp =
    document.querySelector("[data-pwa-ios-help]");

  const isInstalled = () => {

    return (
      window.matchMedia(
        "(display-mode: standalone)"
      ).matches ||
      window.navigator.standalone === true
    );

  };

  // Hide installation controls if already installed
  if (isInstalled()) {

    if (installButton) {
      installButton.hidden = true;
    }

    if (iosHelp) {
      iosHelp.hidden = true;
    }

    return;

  }

  // Receive browser installation event
  window.addEventListener(
    "beforeinstallprompt",
    event => {

      event.preventDefault();

      deferredPrompt = event;

      if (installButton) {
        installButton.hidden = false;
      }

    }
  );

  // Handle installation
  if (installButton) {

    installButton.addEventListener(
      "click",
      async () => {

        if (!deferredPrompt) return;

        deferredPrompt.prompt();

        const result =
          await deferredPrompt.userChoice;

        console.log(
          "PWA installation:",
          result.outcome
        );

        deferredPrompt = null;

        installButton.hidden = true;

      }
    );

  }

  // Installation completed
  window.addEventListener(
    "appinstalled",
    () => {

      if (installButton) {
        installButton.hidden = true;
      }

    }
  );

  // iPhone/iPad manual installation instructions
  const isIOS =
    /iphone|ipad|ipod/i.test(
      navigator.userAgent
    );

  if (isIOS && iosHelp) {
    iosHelp.hidden = false;
  }

})();
