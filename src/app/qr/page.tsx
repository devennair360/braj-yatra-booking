"use client";
import { useState } from "react";

export default function QrStandeeGenerator() {
  const [mode, setMode] = useState<"hotel" | "driver">("hotel");
  const [partnerName, setPartnerName] = useState("HOTEL_VRINDAVAN");
  const baseUrl = "https://360thirdeye.in";

  const cleanCode = partnerName.trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_") || "DIRECT";
  const targetUrl = mode === "hotel" ? `${baseUrl}?ref=${cleanCode}` : `${baseUrl}/driver`;
  const qrImgUrl = `https://qrserver.com{encodeURIComponent(targetUrl)}`;

  return (
    <div className="min-h-screen bg-slate-100 p-4 max-w-lg mx-auto space-y-4">
      <div className="bg-white p-4 rounded-2xl shadow space-y-3 print:hidden">
        <h1 className="text-lg font-bold text-orange-700">🖨️ QR Standee & Sticker Generator</h1>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setMode("hotel")} className={"py-2 rounded-xl text-xs font-bold " + (mode === "hotel" ? "bg-orange-600 text-white" : "bg-slate-100")}>🏨 Hotel / Ashram Standee</button>
          <button onClick={() => setMode("driver")} className={"py-2 rounded-xl text-xs font-bold " + (mode === "driver" ? "bg-orange-600 text-white" : "bg-slate-100")}>🛺 Driver Trial Sticker</button>
        </div>
        {mode === "hotel" && (
          <input value={partnerName} onChange={(e) => setPartnerName(e.target.value)} placeholder="Partner Code (e.g. RADHA_ASHRAM)" className="w-full border p-2.5 rounded-xl text-sm font-mono uppercase" />
        )}
        <button onClick={() => window.print()} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl shadow">
          📄 Print / Save as PDF (A5 Card)
        </button>
      </div>

      <div className="bg-white border-4 border-orange-600 rounded-3xl p-6 text-center space-y-4 shadow-lg">
        <div className="bg-orange-600 text-white py-2.5 px-4 rounded-2xl">
          <p className="text-xl font-extrabold">🙏 ब्रज यात्रा सवारी (Braj Yatra Ride)</p>
          <p className="text-xs text-orange-100">वृंदावन • मथुरा • गोवर्धन • बरसाना</p>
        </div>

        {mode === "hotel" ? (
          <>
            <p className="text-lg font-extrabold text-slate-900">
              फिक्स रेट ई-रिक्शा, ऑटो और टैक्सी बुक करें<br />
              <span className="text-sm font-semibold text-orange-700">No Haggling • Fixed Govt-Style Fares • 15-Sec Booking</span>
            </p>
            <div className="flex justify-center py-2">
              <img src={qrImgUrl} alt="Scan to Book Ride" className="w-56 h-56 border-4 border-amber-200 rounded-2xl p-2" />
            </div>
            <p className="text-sm font-bold text-slate-800">📱 कैमरा खोलें • QR स्कैन करें • सीधे ड्राइवर को कैश/UPI दें</p>
            <p className="text-[11px] font-mono text-slate-400">Partner ID: {cleanCode} • yatra.360thirdeye.in</p>
          </>
        ) : (
          <>
            <p className="text-lg font-extrabold text-slate-900">
              ड्राइवर भाइयों के लिए 15 दिन फ्री यात्री बुकिंग!<br />
              <span className="text-sm font-semibold text-emerald-700">0% Commission • Keep 100% Cash/UPI Directly</span>
            </p>
            <div className="flex justify-center py-2">
              <img src={qrImgUrl} alt="Driver Registration QR" className="w-56 h-56 border-4 border-emerald-200 rounded-2xl p-2" />
            </div>
            <p className="text-sm font-bold text-slate-800">📲 QR स्कैन करें और 30 सेकंड में जुड़ें</p>
            <p className="text-[11px] font-mono text-slate-400">yatra.360thirdeye.in/driver</p>
          </>
        )}
      </div>
    </div>
  );
}
