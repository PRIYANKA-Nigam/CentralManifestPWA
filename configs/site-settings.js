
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

      // Add this after the personality logo is created.
      appleTouchIcon: null
    },

    "technologytalents.blogspot.com": {
      siteId: "blogger-two",
      siteName: "Technology Talents",
      manifest: CDN + "manifests/blogger-two.json",
      themeColor: "#17365D",

      appleTouchIcon:
        CDN + "icons/techblogs/apple-touch-icon.png"
    }
  };

  const hostname = window.location.hostname.toLowerCase();
  const settings = sites[hostname];

  if (!settings) {
    console.warn("No PWA settings found for:", hostname);
    return;
  }

  // Make the selected site's settings available to other PWA scripts.
  window.PWA_SITE_SETTINGS = settings;

  // Add or update the manifest link.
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

  // Add or update theme color.
  let themeMeta = document.querySelector(
    'meta[name="theme-color"]'
  );

  if (!themeMeta) {
    themeMeta = document.createElement("meta");
    themeMeta.name = "theme-color";
    document.head.appendChild(themeMeta);
  }

  themeMeta.content = settings.themeColor;

  // Add Apple touch icon only when an actual logo is available.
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

  console.log(
    "PWA settings loaded:",
    settings.siteName,
    settings.siteId
  );
})();
