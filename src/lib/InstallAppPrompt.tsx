"use client";
import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
    }

    export default function InstallAppPrompt() {
      const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
        const [showBanner, setShowBanner] = useState(false);
          const [manualTip, setManualTip] = useState(false);

            useEffect(() => {
                if (window.matchMedia("(display-mode: standalone)").matches) return;
                    if ("serviceWorker" in navigator) {
                          navigator.serviceWorker.register("/sw.js").catch(() => {});
                              }
                                  const timer = setTimeout(() => setShowBanner(true), 1500);
                                      const handler = (e: Event) => {
                                            e.preventDefault();
                                                  setDeferred(e as BeforeInstallPromptEvent);
                                                        setShowBanner(true);
                                                            };
                                                                window.addEventListener("beforeinstallprompt", handler);
                                                                    return () => {
                                                                          clearTimeout(timer);
                                                                                window.removeEventListener("beforeinstallprompt", handler);
                                                                                    };
                                                                                      }, []);

                                                                                        if (!showBanner) return null;

                                                                                          const installNow = async () => {
                                                                                              if (deferred) {
                                                                                                    await deferred.prompt();
                                                                                                          const res = await deferred.userChoice;
                                                                                                                if (res.outcome === "accepted") setShowBanner(false);
                                                                                                                    } else {
                                                                                                                          setManualTip(!manualTip);
                                                                                                                              }
                                                                                                                                };

                                                                                                                                  return (
                                                                                                                                      <div className="fixed bottom-3 left-3 right-3 max-w-md mx-auto z-50 bg-gradient-to-r from-orange-600 to-amber-600 text-white p-3.5 rounded-2xl shadow-2xl border-2 border-amber-300 space-y-2">
                                                                                                                                            <div className="flex items-center justify-between gap-2">
                                                                                                                                                    <div className="flex items-center gap-2.5">
                                                                                                                                                              <span className="text-2xl">📲</span>
                                                                                                                                                                        <div>
                                                                                                                                                                                    <p className="font-extrabold text-xs">Braj Yatra App इंस्टॉल करें</p>
                                                                                                                                                                                                <p className="text-[11px] text-orange-100">होम स्क्रीन पर लगाएं (बिना बार-बार लिंक खोले)</p>
                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                          <div className="flex items-center gap-1.5 shrink-0">
                                                                                                                                                                                                                                    <button type="button" onClick={installNow} className="bg-white text-orange-700 font-extrabold text-xs px-3 py-2 rounded-xl shadow active:scale-95">
                                                                                                                                                                                                                                                Install App
                                                                                                                                                                                                                                                          </button>
                                                                                                                                                                                                                                                                    <button type="button" onClick={() => setShowBanner(false)} className="bg-black/25 text-white text-xs font-bold px-2 py-2 rounded-xl">✕</button>
                                                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                        {manualTip && (
                                                                                                                                                                                                                                                                                                <div className="bg-black/30 p-2 rounded-xl text-[11px] font-bold text-amber-100 text-center">
                                                                                                                                                                                                                                                                                                          👉 ब्राउज़र के ऊपर/नीचे <b>≡ (Menu)</b> या <b>⋮ (3 Dots)</b> दबाएँ ➔ <b>"Add to Home Screen / Install App"</b> चुनें!
                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                        )}
                                                                                                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                                                                                              );
                                                                                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                                                                                              