"use client";

import { useEffect, useState } from "react";

export default function SiteConnectivity() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const updateStatus = () => setOffline(!navigator.onLine);
    updateStatus();
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/service-worker.js").catch((error: unknown) => {
        console.error("Unable to register the offline page.", error);
      });
    }

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  if (!offline) return null;

  return (
    <div role="status" aria-live="polite" className="fixed inset-x-0 top-0 z-[120] flex flex-wrap items-center justify-center gap-3 bg-[#3b080d] px-4 py-3 text-center text-sm font-semibold text-white shadow-lg">
      <span>You appear to be offline. KHPES News may not be able to load new pages.</span>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="min-h-10 border border-white px-4 py-2 underline underline-offset-2 hover:bg-white hover:text-[#3b080d] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#3b080d]"
      >
        Try again
      </button>
    </div>
  );
}
