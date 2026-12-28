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
                  QRCode.toDataURL(url, { width: 420, margin: 2 }).then(setQr);
                    }, [url]);

                      const downloadPng = () => {
                          if (!qr) return;
                              const c = document.createElement("canvas");
                                  c.width = 800; c.height = 1120;
                                      const ctx = c.getContext("2d")!;
                                          ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, 800, 1120);
                                              ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 18; ctx.strokeRect(18, 18, 764, 1084);
                                                  ctx.fillStyle = "#ea580c"; ctx.fillRect(45, 45, 710, 140);
                                                      ctx.fillStyle = "#ffffff"; ctx.textAlign = "center";
                                                          ctx.font = "bold 40px sans-serif"; ctx.fillText("🙏 Braj Yatra Ride", 400, 110);
                                                              ctx.font = "24px sans-serif"; ctx.fillText("Vrindavan • Mathura • Govardhan • Barsana", 400, 155);
                                                                  ctx.fillStyle = "#0f172a"; ctx.font = "bold 32px sans-serif";
                                                                      ctx.fillText(mode === "hotel" ? "Book Fixed-Fare E-Rickshaw, Auto & Cab" : "Drivers: 15 Days FREE Pilgrim Rides!", 400, 260);
                                                                          ctx.fillStyle = "#c2410c"; ctx.font = "bold 24px sans-serif";
                                                                              ctx.fillText(mode === "hotel" ? "No Haggling • 15-Sec Instant Booking" : "0% Commission • Keep 100% Cash/UPI", 400, 305);
                                                                                  const img = new Image();
                                                                                      img.onload = () => {
                                                                                            ctx.drawImage(img, 190, 355, 420, 420);
                                                                                                  ctx.fillStyle = "#0f172a"; ctx.font = "bold 26px sans-serif";
                                                                                                        ctx.fillText(mode === "hotel" ? "Scan QR • Pay Cash/UPI Directly to Driver" : "Scan QR • Join in 30 Seconds", 400, 855);
                                                                                                              ctx.fillStyle = "#64748b"; ctx.font = "22px monospace";
                                                                                                                    ctx.fillText(mode === "hotel" ? `Partner: ${code} • ${sub}` : `${sub}/driver`, 400, 920);
                                                                                                                          const a = document.createElement("a");
                                                                                                                                a.download = (mode === "hotel" ? `Standee_${code}.png` : "Driver_Sticker.png");
                                                                                                                                      a.href = c.toDataURL("image/png");
                                                                                                                                            a.click();
                                                                                                                                                };
                                                                                                                                                    img.src = qr;
                                                                                                                                                      };

                                                                                                                                                        return (
                                                                                                                                                            <div className="min-h-screen bg-slate-100 p-4 max-w-lg mx-auto space-y-4">
                                                                                                                                                                  <div className="bg-white p-4 rounded-2xl shadow space-y-3">
                                                                                                                                                                          <h1 className="text-lg font-bold text-orange-700">🖨️ QR Standee & Sticker Generator</h1>
                                                                                                                                                                                  <div className="grid grid-cols-2 gap-2">
                                                                                                                                                                                            <button onClick={() => setMode("hotel")} className={"py-2 rounded-xl text-xs font-bold " + (mode === "hotel" ? "bg-orange-600 text-white" : "bg-slate-100 text-slate-900")}>🏨 Hotel Standee</button>
                                                                                                                                                                                                      <button onClick={() => setMode("driver")} className={"py-2 rounded-xl text-xs font-bold " + (mode === "driver" ? "bg-orange-600 text-white" : "bg-slate-100 text-slate-900")}>🛺 Driver Sticker</button>
                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                      {mode === "hotel" && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Partner Code" className="w-full border p-2.5 rounded-xl text-sm font-mono uppercase text-slate-900" />}
                                                                                                                                                                                                                              <button onClick={downloadPng} className="w-full bg-emerald-600 text-white font-extrabold py-3.5 rounded-xl shadow">⬇️ Download Standee Image (PNG)</button>
                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                          <div className="bg-white border-4 border-orange-600 rounded-3xl p-6 text-center space-y-4 shadow-lg text-slate-950">
                                                                                                                                                                                                                                                  <div className="bg-orange-600 text-white py-2.5 px-4 rounded-2xl">
                                                                                                                                                                                                                                                            <p className="text-xl font-extrabold">🙏 Braj Yatra Ride</p>
                                                                                                                                                                                                                                                                      <p className="text-xs text-orange-100">Vrindavan • Mathura • Govardhan • Barsana</p>
                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                      <p className="text-lg font-extrabold">{mode === "hotel" ? "Book Fixed-Fare E-Rickshaw, Auto & Cab" : "Drivers: 15 Days FREE Pilgrim Rides!"}</p>
                                                                                                                                                                                                                                                                                              <div className="flex justify-center py-2">{qr && <img src={qr} alt="QR" className="w-56 h-56 border-4 border-amber-200 rounded-2xl p-2" />}</div>
                                                                                                                                                                                                                                                                                                      <p className="text-sm font-bold">{mode === "hotel" ? "📱 Scan QR • Pay Cash/UPI Directly to Driver" : "📲 Scan QR • Join in 30 Seconds"}</p>
                                                                                                                                                                                                                                                                                                              <p className="text-xs font-mono text-slate-500">{mode === "hotel" ? "ID: " + code + " • " + sub : sub + "/driver"}</p>
                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                          );
                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                          