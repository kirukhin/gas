
import { useEffect, useState } from "react";

const YM_ID = 103957835;
const GA_ID = "G-72KHXSLFN1";

const ACCEPT_KEY = "blitzgas_analytics_accepted";
const DECLINE_KEY = "blitzgas_analytics_declined";

export default function Analytics() {
  const [bannerVisible, setBannerVisible] = useState(false);

  useEffect(() => {
    let accepted = false;
    let declined = false;

    try {
      accepted = localStorage.getItem(ACCEPT_KEY) === "1";
      declined = sessionStorage.getItem(DECLINE_KEY) === "1";
    } catch (error) {
      console.warn("Analytics storage unavailable:", error);
    }

    // Отказ в текущей вкладке: счётчики не запускаем.
    if (declined) {
      window.__blitzgasAnalyticsEnabled = false;
      window[`ga-disable-${GA_ID}`] = true;
      return;
    }

    // До выбора пользователя аналитика работает.
    window.__blitzgasAnalyticsEnabled = true;
    window[`ga-disable-${GA_ID}`] = false;

    setBannerVisible(!accepted);

    // -----------------------------
    // YANDEX METRIKA
    // -----------------------------

    if (!window.__ym_initialized) {
      window.__ym_initialized = true;

      window.ym =
        window.ym ||
        function () {
          (window.ym.a = window.ym.a || []).push(arguments);
        };

      window.ym.l = Date.now();

      window.ym(
        YM_ID,
        "init",
        {
          webvisor: true,
          clickmap: true,
          trackLinks: true,
          accurateTrackBounce: true,
          defer: true,
          trackHash: true,
        }
      );

      const ymScript = document.createElement("script");
      ymScript.async = true;
      ymScript.src =
        "https://mc.yandex.ru/metrika/tag.js?id=" + YM_ID;

      ymScript.onload = () => {
        window.dispatchEvent(new Event("ym-loaded"));
      };

      ymScript.onerror = () => {
        console.error("Yandex Metrika script failed to load");
      };

      document.head.appendChild(ymScript);
    }

    // -----------------------------
    // GOOGLE ANALYTICS 4
    // -----------------------------

    if (!window.__ga_initialized) {
      window.__ga_initialized = true;

      window.dataLayer = window.dataLayer || [];

      window.gtag =
        window.gtag ||
        function () {
          window.dataLayer.push(arguments);
        };

      window.gtag("js", new Date());

      // Аналитика работает сразу.
      // Рекламные функции не используются.
      window.gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });

      // Просмотры страниц отправляет AnalyticsRouter.
      window.gtag("config", GA_ID, {
        send_page_view: false,
      });

      const gaScript = document.createElement("script");
      gaScript.async = true;
      gaScript.src =
        "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;

      gaScript.onload = () => {
        window.dispatchEvent(new Event("ga-loaded"));
      };

      gaScript.onerror = () => {
        console.error("Google Analytics script failed to load");
      };

      document.head.appendChild(gaScript);
    }

    // Сообщаем AnalyticsRouter, что счётчики инициализированы.
    window.dispatchEvent(
      new Event("blitzgas-analytics-ready")
    );
  }, []);

  const acceptAnalytics = () => {
    try {
      localStorage.setItem(ACCEPT_KEY, "1");
      sessionStorage.removeItem(DECLINE_KEY);
    } catch (error) {
      console.warn("Could not save analytics acceptance:", error);
    }

    setBannerVisible(false);
  };

  const declineAnalytics = () => {
    // Сначала запрещаем дальнейшую отправку событий.
    window.__blitzgasAnalyticsEnabled = false;

    try {
      sessionStorage.setItem(DECLINE_KEY, "1");
      localStorage.removeItem(ACCEPT_KEY);
    } catch (error) {
      console.warn("Could not save analytics refusal:", error);
    }

    // GOOGLE: полностью отключаем отправку данных.
    window[`ga-disable-${GA_ID}`] = true;

    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }

    // YANDEX: останавливаем счётчик.
    if (typeof window.ym === "function") {
      try {
        window.ym(YM_ID, "destruct");
      } catch (error) {
        console.error("Yandex Metrika shutdown error:", error);
      }
    }

    // Удаляем уже созданные аналитические cookies.
    const cookieNames = document.cookie
      .split(";")
      .map((cookie) => cookie.trim().split("=")[0])
      .filter((name) =>
        /^(_ga($|_)|_gid$|_gat|_gac_|_ym)/.test(name)
      );

    const hostname = window.location.hostname;
    const rootDomain = hostname
      .split(".")
      .slice(-2)
      .join(".");

    const domains = [
      "",
      `; domain=${hostname}`,
      `; domain=.${rootDomain}`,
    ];

    cookieNames.forEach((name) => {
      domains.forEach((domain) => {
        document.cookie =
          `${name}=; Max-Age=0; path=/${domain}; SameSite=Lax`;
      });
    });

    setBannerVisible(false);
  };

  if (!bannerVisible) return null;

  return (
    <div
      role="dialog"
      aria-label="Использование cookies"
      aria-live="polite"
      style={{
        position: "fixed",
        zIndex: 99999,
        left: "50%",
        bottom: "20px",
        transform: "translateX(-50%)",
        width: "calc(100% - 32px)",
        maxWidth: "680px",
        boxSizing: "border-box",
        padding: "20px 22px",
        background: "#ffffff",
        color: "#292929",
        border: "1px solid #e5e5e5",
        borderRadius: "10px",
        boxShadow: "0 6px 32px rgba(0,0,0,0.14)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          fontSize: "16px",
          fontWeight: 600,
          marginBottom: "9px",
        }}
      >
        Использование cookies
      </div>

      <p
        style={{
          fontSize: "14px",
          lineHeight: 1.5,
          margin: "0 0 16px",
          color: "#555555",
        }}
      >
        Продолжая использовать сайт, вы соглашаетесь
        на использование cookies и сбор данных
        Яндекс Метрикой и Google Analytics для анализа
        посещаемости и улучшения работы сайта.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <button
          type="button"
          onClick={declineAnalytics}
          style={{
            padding: "10px 18px",
            border: "1px solid #d5d5d5",
            borderRadius: "6px",
            background: "#ffffff",
            color: "#333333",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Отказаться
        </button>

        <button
          type="button"
          onClick={acceptAnalytics}
          style={{
            padding: "10px 22px",
            border: "1px solid #333333",
            borderRadius: "6px",
            background: "#333333",
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          ОК
        </button>
      </div>
    </div>
  );
}
