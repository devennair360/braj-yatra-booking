"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function OutstationBox({ hi, phone, setPhone, onBook }: { hi?: boolean; phone: string; setPhone: (v: string) => void; onBook: (city: string, veh: string, fare: number) => void }) {
  const [city, setCity] = useState("");
    const [tripType, setTripType] = useState<"Round-Trip" | "One-Way Drop">("Round-Trip");
      const [veh, setVeh] = useState<"sedan" | "suv" | "traveller">("sedan");
        const [cabs, setCabs] = useState<any[]>([]);
          const [search, setSearch] = useState("");

            useEffect(() => {
                supabase.from("outstation_cabs").select("*").eq("status", "available").order("fixed_fare", { ascending: true }).then(({ data }) => data && setCabs(data));
                  }, []);

                    const shownCabs = search.trim() ? cabs.filter((c) => c.destination_city.toLowerCase().includes(search.toLowerCase())) : cabs;

                      const handleReq = () => {
                          if (!city.trim()) return alert(hi ? "कृपया शहर का नाम लिखें" : "Please enter destination city");
                              onBook(`${city.trim()} (${tripType})`, veh, 0);
                                };

                                  return (
                                      <div className="space-y-3">
                                            <div className="bg-emerald-50 border-2 border-emerald-500 p-3 rounded-xl space-y-2">
                                                    <p className="text-xs font-extrabold text-emerald-900">🟢 {hi ? `उपलब्ध रिटर्न कैब (${shownCabs.length}):` : `Live Return Cabs Available (${shownCabs.length}):`}</p>
                                                            {cabs.length > 0 && <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={hi ? "शहर खोजें (जैसे Delhi, Agra)..." : "Filter city (e.g. Delhi, Agra)..."} className="w-full p-2 rounded-lg border border-emerald-300 bg-white text-xs font-semibold" />}
                                                                    {shownCabs.length === 0 ? (
                                                                              <p className="text-xs text-slate-700">{hi ? "अभी कोई रिटर्न कैब पोस्ट नहीं है — नीचे अपनी आउटस्टेशन रिक्वेस्ट भेजें।" : "No return cabs posted right now — send your outstation request below."}</p>
                                                                                      ) : shownCabs.map((c) => (
                                                                                                <div key={c.id} className="bg-white border border-emerald-300 p-2.5 rounded-lg flex justify-between items-center text-xs">
                                                                                                            <div><p className="font-extrabold text-slate-950">➔ {c.destination_city} • ₹{c.fixed_fare}</p><p className="text-slate-700">{c.vehicle_category} ({c.plate_number}) • {c.departure_time}</p></div>
                                                                                                                        <a href={"tel:" + c.driver_phone} className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg font-bold">📞 {hi ? "कॉल" : "Call"}</a>
                                                                                                                                  </div>
                                                                                                                                          ))}
                                                                                                                                                </div>

                                                                                                                                                      <p className="text-xs font-bold text-orange-800">{hi ? "आउटस्टेशन / राउंड-ट्रिप कैब बुक करें:" : "Request Outstation / Round-Trip Cab:"}</p>
                                                                                                                                                            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder={hi ? "शहर लिखें (जैसे Delhi Airport, Agra, Jaipur)" : "Enter City (e.g. Delhi Airport, Agra, Jaipur)"} className="w-full p-3 rounded-xl border-2 border-orange-300 font-bold bg-white text-slate-950 text-sm" />
                                                                                                                                                                  <div className="grid grid-cols-2 gap-1.5">
                                                                                                                                                                          <button type="button" onClick={() => setTripType("Round-Trip")} className={"py-2 rounded-xl text-xs font-bold border-2 " + (tripType === "Round-Trip" ? "border-orange-600 bg-orange-50 text-orange-900" : "border-slate-200 text-slate-700")}>🔄 {hi ? "राउंड-ट्रिप (आना-जाना)" : "Round-Trip"}</button>
                                                                                                                                                                                  <button type="button" onClick={() => setTripType("One-Way Drop")} className={"py-2 rounded-xl text-xs font-bold border-2 " + (tripType === "One-Way Drop" ? "border-orange-600 bg-orange-50 text-orange-900" : "border-slate-200 text-slate-700")}>➔ {hi ? "वन-वे ड्रॉप" : "One-Way Drop"}</button>
                                                                                                                                                                                        </div>
                                                                                                                                                                                              <div className="grid grid-cols-3 gap-1.5 text-center">
                                                                                                                                                                                                      {(["sedan", "suv", "traveller"] as const).map((v) => (
                                                                                                                                                                                                                <button key={v} type="button" onClick={() => setVeh(v)} className={"p-2.5 rounded-xl border-2 text-xs font-bold " + (veh === v ? "border-orange-600 bg-orange-50 text-orange-900" : "border-slate-200 text-slate-800")}>
                                                                                                                                                                                                                            {v === "sedan" ? (hi ? "🚗 सेडान" : "🚗 Sedan") : v === "suv" ? (hi ? "🚙 इनोवा" : "🚙 SUV") : (hi ? "🚐 ट्रैवलर" : "🚐 Traveller")}
                                                                                                                                                                                                                                      </button>
                                                                                                                                                                                                                                              ))}
                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                          <input type="tel" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={hi ? "आपका 10 अंकों का मोबाइल नंबर" : "Your 10-digit mobile number"} className="w-full bg-white text-slate-950 placeholder:text-slate-500 border-2 border-orange-400 p-3 rounded-xl font-bold" />
                                                                                                                                                                                                                                                                <button type="button" onClick={handleReq} className="w-full bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow">{hi ? "ड्राइवर कॉल मँगवाएँ" : "Request Cab Quotes"} ➔</button>
                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                      