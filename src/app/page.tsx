"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const VEHS = [
  { id: "e_rickshaw", hi: "🛺 ई-रिक्शा (4 सीट)", en: "🛺 E-Rickshaw (4)" },
  { id: "auto", hi: "🚕 ऑटो रिक्शा (3 सीट)", en: "🚕 Auto (3)" },
  { id: "sedan", hi: "🚗 एसी सेडान (4 सीट)", en: "🚗 AC Sedan (4)" },
  { id: "suv", hi: "🚙 एसयूवी इनोवा (7 सीट)", en: "🚙 SUV Innova (7)" },
  { id: "traveller", hi: "🚐 टेम्पो ट्रैवलर (17)", en: "🚐 Traveller (17)" }
];

const COORDS: Record<string, [number, number]> = {
  "Banke Bihari": [27.5804, 77.6908], "बांके बिहारी": [27.5804, 77.6908],
  "Prem Mandir": [27.5718, 77.6722], "प्रेम मंदिर": [27.5718, 77.6722],
  "ISKCON": [27.5739, 77.6778], "इस्कॉन": [27.5739, 77.6778],
  "Nidhivan": [27.5819, 77.6989], "निधिवन": [27.5819, 77.6989],
  "Chhatikara": [27.5625, 77.6485], "छटीकरा": [27.5625, 77.6485],
  "Mathura Junction": [27.4764, 77.6728], "मथुरा जंक्शन": [27.4764, 77.6728],
  "Janmabhoomi": [27.5048, 77.6698], "जन्मभूमि": [27.5048, 77.6698],
  "Bus Stand": [27.4882, 77.6754], "बस स्टैंड": [27.4882, 77.6754],
  "Govardhan": [27.4975, 77.4648], "गोवर्धन": [27.4975, 77.4648],
  "Barsana": [27.6478, 77.3765], "बरसाना": [27.6478, 77.3765]
};

function calcRoadKm(a: string, b: string): number {
  const findC = (txt: string) => Object.entries(COORDS).find(([k]) => txt.includes(k))?.[1];
  const c1 = findC(a), c2 = findC(b);
  if (!c1 || !c2) return a && b && a !== b ? 6 : 2;
  const R = 6371, dLat = (c2[0] - c1[0]) * Math.PI / 180, dLon = (c2[1] - c1[1]) * Math.PI / 180;
  const x = Math.sin(dLat/2)**2 + Math.cos(c1[0]*Math.PI/180)*Math.cos(c2[0]*Math.PI/180)*Math.sin(dLon/2)**2;
  return Math.max(2, Math.round(R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)) * 1.35 * 10) / 10);
}

export default function Home() {
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [tab, setTab] = useState<"ride" | "pkg">("ride");
  const [landmarks, setLandmarks] = useState<any[]>([]);
  const [fares, setFares] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [veh, setVeh] = useState("e_rickshaw");
  const [selPkg, setSelPkg] = useState<any>(null);
  const [phone, setPhone] = useState("");
  const [doneFare, setDoneFare] = useState<number | null>(null);

  useEffect(() => {
    supabase.from("landmarks").select("*").then(({ data }) => data && setLandmarks(data));
    supabase.from("fare_rules").select("*").then(({ data }) => data && setFares(data));
    supabase.from("pilgrim_packages").select("*").then(({ data }) => data && setPackages(data));
  }, []);

  const roadKm = calcRoadKm(pickup, drop);

  const getFare = (c: string) => {
    if (tab === "pkg" && selPkg) return selPkg.prices[c] || 500;
    const r = fares.find((x) => x.category === c);
    if (!r) return 70;
    const raw = Number(r.base_fare) + Math.max(0, roadKm - Number(r.base_km)) * Number(r.per_km_rate);
    return Math.ceil(raw / 10) * 10;
  };

  const book = async () => {
    if (phone.trim().length < 10) return alert(lang === "hi" ? "10 अंकों का नंबर डालें" : "Enter 10-digit number");
    if (tab === "ride" && !drop) return alert(lang === "hi" ? "गंतव्य चुनें" : "Select destination");
    if (tab === "pkg" && !selPkg) return alert(lang === "hi" ? "पैकेज चुनें" : "Select package");
    const f = getFare(veh);
    const { error } = await supabase.from("bookings").insert({
      passenger_phone: phone.trim(), vehicle_category: veh,
      booking_type: tab === "pkg" ? "package" : "point_to_point",
      package_id: selPkg?.id || null, pickup_text: pickup || "Vrindavan GPS",
      pickup_coords: "POINT(77.6908 27.5804)", drop_text: tab === "pkg" ? selPkg.title_en : drop, quoted_fare: f
    });
    if (error) return alert(error.message);
    setDoneFare(f);
  };

  return (
    <div className="min-h-screen bg-amber-50 p-4 max-w-md mx-auto space-y-3 pb-16">
      <div className="flex justify-between items-center bg-orange-600 text-white p-4 rounded-2xl shadow">
        <div><h1 className="text-xl font-bold">🙏 {lang === "hi" ? "ब्रज यात्रा सवारी" : "Braj Yatra Ride"}</h1><p className="text-xs text-orange-100">{lang === "hi" ? "फिक्स रेट • कोई मोलभाव नहीं" : "Fixed Fares • No Haggling"}</p></div>
        <button onClick={() => setLang(lang === "hi" ? "en" : "hi")} className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">{lang === "hi" ? "English" : "हिंदी"}</button>
      </div>
      <div className="grid grid-cols-2 gap-2 bg-white p-1.5 rounded-xl shadow-sm">
        <button onClick={() => { setTab("ride"); setSelPkg(null); }} className={"py-2 rounded-lg text-sm font-bold " + (tab === "ride" ? "bg-orange-600 text-white" : "text-slate-600")}>{lang === "hi" ? "लोकल सवारी" : "Local Ride"}</button>
        <button onClick={() => setTab("pkg")} className={"py-2 rounded-lg text-sm font-bold " + (tab === "pkg" ? "bg-orange-600 text-white" : "text-slate-600")}>{lang === "hi" ? "दर्शन पैकेज" : "Darshan Tour"}</button>
      </div>
      {doneFare !== null ? (
        <div className="bg-emerald-100 border-2 border-emerald-500 p-4 rounded-2xl space-y-3">
          <p className="font-bold text-lg text-emerald-900">✅ {lang === "hi" ? "बुकिंग कन्फर्म!" : "Booking Confirmed!"}</p>
          <p className="text-sm text-emerald-800">{lang === "hi" ? "तय किराया: ₹" + doneFare + " (सीधे ड्राइवर को कैश या UPI दें)" : "Locked Fare: ₹" + doneFare + " (Pay Cash/UPI directly)"}</p>
          <div className="flex gap-2"><a href="tel:112" className="flex-1 bg-red-600 text-white py-2.5 rounded-xl text-center text-sm font-bold">🚨 SOS 112</a><button onClick={() => setDoneFare(null)} className="flex-1 bg-white py-2.5 rounded-xl text-sm font-bold border">{lang === "hi" ? "नई बुकिंग" : "New Ride"}</button></div>
        </div>
      ) : (
        <div className="bg-white p-4 rounded-2xl shadow space-y-3">
          {tab === "ride" ? (
            <>
              <div className="flex gap-2"><input value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder={lang === "hi" ? "कहाँ से (Pickup)" : "Pickup"} className="flex-1 border p-3 rounded-xl" /><button onClick={() => navigator.geolocation?.getCurrentPosition((p) => setPickup("GPS (" + p.coords.latitude.toFixed(4) + "," + p.coords.longitude.toFixed(4) + ")"))} className="bg-orange-100 text-orange-800 px-3 rounded-xl font-bold text-xs">📍 GPS</button></div>
              <input value={drop} onChange={(e) => setDrop(e.target.value)} placeholder={lang === "hi" ? "कहाँ जाना है (Drop)" : "Destination"} className="w-full border p-3 rounded-xl" />
              {pickup && drop && <p className="text-xs font-bold text-emerald-700">📏 {lang === "hi" ? "अनुमानित दूरी: ~" + roadKm + " किमी" : "Est. Road Distance: ~" + roadKm + " km"}</p>}
              <div className="flex flex-wrap gap-1.5">{landmarks.map((l) => (<button key={l.id} onClick={() => { const n = lang === "hi" ? l.name_hi : l.name_en; if (!pickup) setPickup(n); else setDrop(n); }} className="text-xs bg-orange-50 border border-orange-200 px-2.5 py-1.5 rounded-lg font-medium">{lang === "hi" ? l.name_hi : l.name_en}</button>))}</div>
            </>
          ) : (
            <div className="space-y-2">{packages.map((p) => (<div key={p.id} onClick={() => setSelPkg(p)} className={"p-3 rounded-xl border-2 cursor-pointer " + (selPkg?.id === p.id ? "border-orange-600 bg-orange-50" : "border-slate-100")}><p className="font-bold text-sm">{lang === "hi" ? p.title_hi : p.title_en} ({p.duration_hours}h)</p><p className="text-xs text-slate-600">{lang === "hi" ? p.description_hi : p.description_en}</p></div>))}</div>
          )}
          <div className="space-y-1.5 pt-1">{VEHS.map((v) => (<div key={v.id} onClick={() => setVeh(v.id)} className={"flex justify-between items-center p-2.5 rounded-xl border-2 cursor-pointer " + (veh === v.id ? "border-orange-600 bg-orange-50" : "border-slate-100")}><span className="font-bold text-sm">{lang === "hi" ? v.hi : v.en}</span><span className="font-extrabold text-orange-700">₹{getFare(v.id)}</span></div>))}</div>
          <input type="tel" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={lang === "hi" ? "मोबाइल नंबर (10 अंक)" : "10-digit mobile"} className="w-full border-2 border-orange-300 p-3 rounded-xl font-bold" />
          <button onClick={book} className="w-full bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow">{lang === "hi" ? "सवारी कन्फर्म करें • ₹" + getFare(veh) : "Confirm Ride • ₹" + getFare(veh)}</button>
        </div>
      )}
    </div>
  );
}
