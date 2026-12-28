"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function QrPage() {
  const [mode, setMode] = useState<"hotel" | "driver">("hotel");
    const [name, setName] = useState("HOTEL_VRINDAVAN");
      const [qr, setQr] = useState("");
        const sub = "yatra.360thirdeye.in";
          const code = name.trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_") || "DIRECT";
            const url = mode === "hotel" ? "https://" + sub + "?ref=" + code : "https://" + sub + "/driver";

              useEffect(() => {
                  QRCode.toDataURL(url, { width: 320, margin: 2 }).then(setQr);
                    }, [url]);

                      return (
                          <div className="min-h-screen bg-slate-100 p-4 max-w-lg mx-auto space-y-4">
                                <div className="bg-white p-4 rounded-2xl shadow space-y-3 print:hidden">
                                        <h1 className="text-lg font-bold text-orange-700">🖨️ QR Standee Generator</h1>
                                                <div className="grid grid-cols-2 gap-2">
                                                          <button onClick={() => setMode("hotel")} className={"py-2 rounded-xl text-xs font-bold " + (mode === "hotel" ? "bg-orange-600 text-white" : "bg-slate-100")}>🏨 Hotel Standee</button>
                                                                    <button onClick={() => setMode("driver")} className={"py-2 rounded-xl text-xs font-bold " + (mode === "driver" ? "bg-orange-600 text-white" : "bg-slate-100")}>🛺 Driver Sticker</button>
                                                                            </div>
                                                                                    {mode === "hotel" && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Partner Code" className="w-full border p-2.5 rounded-xl text-sm font-mono uppercase" />}
                                                                                            <button onClick={() => window.print()} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl">📄 Print / Save PDF</button>
                                                                                                  </div>
                                                                                                        <div className="bg-white border-4 border-orange-600 rounded-3xl p-6 text-center space-y-4 shadow-lg">
                                                                                                                <div className="bg-orange-600 text-white py-2.5 px-4 rounded-2xl">
                                                                                                                          <p className="text-xl font-extrabold">🙏 ब्रज यात्रा सवारी (Braj Yatra Ride)</p>
                                                                                                                                    <p className="text-xs text-orange-100">वृंदावन • मथुरा • गोवर्धन • बरसाना</p>
                                                                                                                                            </div>
                                                                                                                                                    <p className="text-lg font-extrabold text-slate-900">{mode === "hotel" ? "फिक्स रेट ई-रिक्शा, ऑटो और टैक्सी बुक करें" : "ड्राइवर भाइयों के लिए 15 दिन फ्री यात्री बुकिंग!"}</p>
                                                                                                                                                            <div className="flex justify-center py-2">{qr && <img src={qr} alt="QR" className="w-56 h-56 border-4 border-amber-200 rounded-2xl p-2" />}</div>
                                                                                                                                                                    <p className="text-sm font-bold text-slate-800">{mode === "hotel" ? "📱 QR स्कैन करें • सीधे ड्राइवर को कैश/UPI दें" : "📲 QR स्कैन करें और 30 सेकंड में जुड़ें"}</p>
                                                                                                                                                                            <p className="text-xs font-mono text-slate-400">{mode === "hotel" ? "ID: " + code + " • " + sub : sub + "/driver"}</p>
                                                                                                                                                                                  </div>
                                                                                                                                                                                      </div>
                                                                                                                                                                                        );
                                                                                                                                                                                        }
                                                                                                                                                                                        