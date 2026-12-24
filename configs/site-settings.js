
(function () {
  "use strict";

  const CDN =
    "https://cdn.jsdelivr.net/gh/PRIYANKA-Nigam/CentralManifestPWA@master/";

  const sites = {
    "get2logics.blogspot.com": {
      siteId: "blogger-one",
      siteName: "Get2Logics",
      manifest: CDN + "manifests/blogger-one.json",
      themeColor: "#17365D",
      appleTouchIcon: null
    },

    "technologytalents.blogspot.com": {
      siteId: "blogger-two",
      siteName: "Techblogs",
      manifest: CDN + "manifests/blogger-two.json",
      themeColor: "#17365D",
      appleTouchIcon:
        CDN + "icons/techblogs/apple-touch-icon.png"
    }
  };

  const hostname = window.location.hostname.toLowerCase();
  const settings = sites[hostname];

  if (!settings) {
    console.error("PWA configuration not found:", hostname);
    return;
  }

  // Expose selected site configuration.
  window.PWA_SITE_SETTINGS = settings;

  // Create or update manifest link.
  let manifestLink = document.querySelector(
    'link[rel="manifest"]'
  );

  if (!manifestLink) {
    manifestLink = document.createElement("link");
    manifestLink.rel = "manifest";
    document.head.appendChild(manifestLink);
  }

  manifestLink.href = settings.manifest;
  manifestLink.crossOrigin = "anonymous";

  // Create or update theme color.
  let themeMeta = document.querySelector(
    'meta[name="theme-color"]'
  );

  if (!themeMeta) {
    themeMeta = document.createElement("meta");
    themeMeta.name = "theme-color";
    document.head.appendChild(themeMeta);
  }

  themeMeta.content = settings.themeColor;

  // Add Apple launcher icon when available.
  if (settings.appleTouchIcon) {
    let appleIcon = document.querySelector(
      'link[rel="apple-touch-icon"]'
    );

    if (!appleIcon) {
      appleIcon = document.createElement("link");
      appleIcon.rel = "apple-touch-icon";
      document.head.appendChild(appleIcon);
    }

    appleIcon.href = settings.appleTouchIcon;
  }

  console.log("PWA configuration loaded:", settings);
})();
