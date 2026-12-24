
(function () {
  "use strict";

  const CDN =
    "https://cdn.jsdelivr.net/gh/PRIYANKA-Nigam/CentralManifestPWA@master/";

  const RAW =
    "https://raw.githubusercontent.com/PRIYANKA-Nigam/CentralManifestPWA/master/";

  const sites = {
    "get2logics.blogspot.com": {
      siteId: "blogger-one",
      siteName: "Get2Logics",
      manifest: RAW + "manifests/blogger-one.json",
      themeColor: "#17365D",
      iconFolder: "personality",
      appleTouchIcon: null
    },

    "technologytalents.blogspot.com": {
      siteId: "blogger-two",
      siteName: "Techblogs",
      manifest: RAW + "manifests/blogger-two.json",
      themeColor: "#17365D",
      iconFolder: "techblogs",
      appleTouchIcon:
        CDN + "icons/techblogs/apple-touch-icon.png"
    }
  };

  const hostname = location.hostname.toLowerCase();
  const settings = sites[hostname];

  if (!settings) {
    console.warn("No PWA settings for:", hostname);
    return;
  }

  window.PWA_SITE_SETTINGS = settings;

  // Theme color
  let theme = document.querySelector(
    'meta[name="theme-color"]'
  );

  if (!theme) {
    theme = document.createElement("meta");
    theme.name = "theme-color";
    document.head.appendChild(theme);
  }

  theme.content = settings.themeColor;

  // Apple touch icon
  if (settings.appleTouchIcon) {
    let apple = document.querySelector(
      'link[rel="apple-touch-icon"]'
    );

    if (!apple) {
      apple = document.createElement("link");
      apple.rel = "apple-touch-icon";
      document.head.appendChild(apple);
    }

    apple.href = settings.appleTouchIcon;
  }

  console.log("PWA settings loaded:", settings);
})();
