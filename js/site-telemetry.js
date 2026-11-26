(function () {
  "use strict";

  const adsScriptUrl =
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2456627863532019";
  const analyticsScriptUrl =
    "https://www.googletagmanager.com/gtag/js?id=G-9G9RD6BHLN";

  if (
    !Array.from(document.scripts).some((script) =>
      script.src.startsWith(
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",
      ),
    )
  ) {
    const adsScript = document.createElement("script");
    adsScript.async = true;
    adsScript.src = adsScriptUrl;
    adsScript.crossOrigin = "anonymous";
    document.head.appendChild(adsScript);
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  const hasAnalyticsConfig = window.dataLayer.some(
    (entry) => entry && entry[0] === "config" && entry[1] === "G-9G9RD6BHLN",
  );
  if (!hasAnalyticsConfig) {
    window.gtag("js", new Date());
    window.gtag("config", "G-9G9RD6BHLN");
  }

  if (
    !Array.from(document.scripts).some(
      (script) => script.src === analyticsScriptUrl,
    )
  ) {
    const analyticsScript = document.createElement("script");
    analyticsScript.async = true;
    analyticsScript.src = analyticsScriptUrl;
    document.head.appendChild(analyticsScript);
  }
})();
