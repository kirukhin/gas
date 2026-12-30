
import { useEffect } from "react";
import { useRouter } from "next/router";

const YM_ID = 103957835;
const GA_ID = "G-72KHXSLFN1";

export default function AnalyticsRouter() {
  const router = useRouter();

  useEffect(() => {
    window.__blitzgasTrackingState =
      window.__blitzgasTrackingState || {
        lastPath: null,
        lastLocation: null,
      };

    const sendHit = (url) => {
      if (!window.__blitzgasAnalyticsEnabled) return;

      const state = window.__blitzgasTrackingState;

      const pageUrl = new URL(
        url || window.location.href,
        window.location.origin
      );

      const pagePath =
        pageUrl.pathname + pageUrl.search + pageUrl.hash;

      if (pagePath === state.lastPath) return;

      const currentLocation = pageUrl.href;
      const referer =
        state.lastLocation || document.referrer;

      state.lastPath = pagePath;
      state.lastLocation = currentLocation;

      if (typeof window.ym === "function") {
        try {
          window.ym(YM_ID, "hit", pagePath, {
            referer,
            title: document.title,
          });
        } catch (error) {
          console.error("Yandex Metrika hit error:", error);
        }
      }

      if (typeof window.gtag === "function") {
        try {
          window.gtag("event", "page_view", {
            page_path: pagePath,
            page_location: currentLocation,
            page_title: document.title,
            page_referrer: referer,
          });
        } catch (error) {
          console.error("Google Analytics hit error:", error);
        }
      }
    };

    const handleRouteChange = (url) => {
      sendHit(url);
    };

    const handleAnalyticsReady = () => {
      sendHit(window.location.href);
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    window.addEventListener(
      "blitzgas-analytics-ready",
      handleAnalyticsReady
    );

    if (window.__blitzgasAnalyticsEnabled) {
      sendHit(window.location.href);
    }

    return () => {
      router.events.off(
        "routeChangeComplete",
        handleRouteChange
      );

      window.removeEventListener(
        "blitzgas-analytics-ready",
        handleAnalyticsReady
      );
    };
  }, [router.events]);

  return null;
}
