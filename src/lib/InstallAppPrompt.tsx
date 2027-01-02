"use client";
import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
    }

    export default function InstallAppPrompt() {
      const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
        const [hide, setHide] = useState(false);

          useEffect(() => {
              if ("serviceWorker" in navigator) {
                    navigator.serviceWorker.register("/sw.js").catch(() => {});
                        }
                            const handler = (e: Event) => {
                                  e.preventDefault();
                                        setDeferred(e as BeforeInstallPromptEvent);
                                            };
                                                window.addEventListener("beforeinstallprompt", handler);
                                                    return () => window.removeEventListener("beforeinstallprompt", handler);
                                                      }, []);

                                                        if (!deferred || hide) return null;

                                                          const installNow = async () => {
                                                              await deferred.prompt();
                                                                  const res = await deferred.userChoice;
                                                                      if (res.outcome === "accepted") setDeferred(null);
                                                                        };

                                                                          return (
                                                                              <div className="fixed bottom-3 left-3 right-3 max-w-md mx-auto z-50 bg-gradient-to-r from-orange-600 to-amber-600 text-white p-3.5 rounded-2xl shadow-2xl border-2 border-amber-300 flex items-center justify-between gap-2 animate-bounce">
                                                                                    <div className="flex items-center gap-2.5">
                                                                                            <span className="text-2xl">📲</span>
                                                                                                    <div>
                                                                                                              <p className="font-extrabold text-xs">Braj Yatra App इंस्टॉल करें</p>
                                                                                                                        <p className="text-[11px] text-orange-100">1 क्लिक में फोन स्क्रीन पर लगाएं</p>
                                                                                                                                </div>
                                                                                                                                      </div>
                                                                                                                                            <div className="flex items-center gap-1.5 shrink-0">
                                                                                                                                                    <button onClick={installNow} className="bg-white text-orange-700 font-extrabold text-xs px-3 py-2 rounded-xl shadow active:scale-95">
                                                                                                                                                              Install App
                                                                                                                                                                      </button>
                                                                                                                                                                              <button onClick={() => setHide(true)} className="bg-black/25 text-white text-xs font-bold px-2 py-2 rounded-xl">✕</button>
                                                                                                                                                                                    </div>
                                                                                                                                                                                        </div>
                                                                                                                                                                                          );
                                                                                                                                                                                          }
                                                                                                                                                                                          