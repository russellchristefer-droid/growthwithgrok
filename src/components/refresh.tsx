import { useEffect } from "react";

/** Reload an open tab when a newer deploy is on the server. */
export function Refresh() {
  useEffect(() => {
    const current = document.querySelector('meta[name="build-id"]')?.getAttribute("content") ?? "";
    if (!current) return;
    let stopped = false;

    const check = async () => {
      if (stopped || document.visibilityState === "hidden") return;
      try {
        const res = await fetch("/__grok/build-id", { cache: "no-store" });
        if (!res.ok) return;
        const next = (await res.text()).trim();
        if (next && next !== current) window.location.reload();
      } catch {
        /* A missed check retries on the next focus. */
      }
    };

    const onShow = () => {
      if (document.visibilityState === "visible") void check();
    };
    document.addEventListener("visibilitychange", onShow);
    window.addEventListener("focus", onShow);
    window.addEventListener("pageshow", onShow);
    const timer = window.setInterval(() => void check(), 60_000);
    void check();

    return () => {
      stopped = true;
      document.removeEventListener("visibilitychange", onShow);
      window.removeEventListener("focus", onShow);
      window.removeEventListener("pageshow", onShow);
      window.clearInterval(timer);
    };
  }, []);

  return null;
}
