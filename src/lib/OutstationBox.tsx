"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { OUTSTATION_ROUTES } from "@/lib/fares";

const HI_CITIES: Record<string, string> = {
  "Agra (Taj Mahal / Cantt)": "आगरा (ताजमहल / कैंट)",
    "Noida / Greater Noida": "नोएडा / ग्रेटर नोएडा",
      "Delhi / IGI Airport": "दिल्ली / आईजीआई एयरपोर्ट",
        "Gurugram / Faridabad": "गुरुग्राम / फरीदाबाद",
          "Aligarh": "अलीगढ़",
            "Jaipur": "जयपुर"
            };

            export default function OutstationBox({ hi, onBook }: { hi?: boolean; onBook: (city: string, veh: string, fare: number) => void }) {
              const [city, setCity] = useState("Delhi / IGI Airport");
                const [veh, setVeh] = useState<"sedan" | "suv" | "traveller">("sedan");
                  const [cabs, setCabs] = useState<any[]>([]);
                    const [search, setSearch] = useState("");

                      useEffect(() => {
                          supabase.from("outstation_cabs").select("*").eq("status", "available").order("fixed_fare", { ascending: true }).then(({ data }) => data && setCabs(data));
                            }, []);

                              const fare = OUTSTATION_ROUTES[city]?.[veh] || 3300;
                                const shownCabs = search.trim() ? cabs.filter((c) => c.destination_city.toLowerCase().includes(search.toLowerCase())) : cabs;

                                  return (
                                      <div className="space-y-3">
                                            {cabs.length > 0 && (
                                                    <div className="bg-emerald-50 border-2 border-emerald-500 p-3 rounded-xl space-y-2">
                                                              <p className="text-xs font-extrabold text-emerald-900">🟢 {hi ? `वृंदावन में उपलब्ध रिटर्न कैब (${shownCabs.length}):` : `Live Return Cabs in Vrindavan (${shownCabs.length}):`}</p>
                                                                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={hi ? "शहर खोजें (जैसे Delhi, Agra)..." : "Filter city (e.g. Delhi, Agra)..."} className="w-full p-2 rounded-lg border border-emerald-300 bg-white text-xs font-semibold" />
                                                                                  {shownCabs.map((c) => (<div key={c.id} className="bg-white border border-emerald-300 p-2.5 rounded-lg flex justify-between items-center text-xs"><div><p className="font-extrabold text-slate-950">➔ {c.destination_city} • ₹{c.fixed_fare}</p><p className="text-slate-700">{c.vehicle_category.toUpperCase()} ({c.plate_number}) • {c.driver_name} • {c.departure_time}</p></div><a href={"tel:" + c.driver_phone} className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg font-bold">📞 {hi ? "कॉल" : "Call"}</a></div>))}
                                                                                          </div>
                                                                                                )}
                                                                                                      <p className="text-xs font-bold text-orange-800">{hi ? "बाहर शहर जाने के लिए गंतव्य चुनें (वन-वे कैब):" : "Select Destination City (Standard One-Way Cab):"}</p>
                                                                                                            <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full p-3 rounded-xl border-2 border-orange-300 font-bold bg-white text-slate-950">
                                                                                                                    {Object.keys(OUTSTATION_ROUTES).map((c) => <option key={c} value={c}>{hi ? HI_CITIES[c] || c : c} (~{OUTSTATION_ROUTES[c].km} {hi ? "किमी" : "km"})</option>)}
                                                                                                                          </select>
                                                                                                                                <div className="space-y-1.5">
                                                                                                                                        {(["sedan", "suv", "traveller"] as const).map((v) => (<div key={v} onClick={() => setVeh(v)} className={"flex justify-between items-center p-2.5 rounded-xl border-2 cursor-pointer " + (veh === v ? "border-orange-600 bg-orange-50" : "border-slate-200")}><span className="font-bold text-sm">{v === "sedan" ? (hi ? "🚗 एसी सेडान (4 सीट)" : "🚗 AC Sedan (4 Seats)") : v === "suv" ? (hi ? "🚙 एसयूवी इनोवा (7 सीट)" : "🚙 SUV Innova (7 Seats)") : (hi ? "🚐 टेम्पो ट्रैवलर (17 सीट)" : "🚐 Tempo Traveller (17 Seats)")}</span><span className="font-extrabold text-orange-700">₹{OUTSTATION_ROUTES[city]?.[v]}</span></div>))}
                                                                                                                                              </div>
                                                                                                                                                    <button onClick={() => onBook(city, veh, fare)} className="w-full bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow">{hi ? "आउटस्टेशन कैब बुक करें" : "Request Outstation Cab"} • ₹{fare}</button>
                                                                                                                                                        </div>
                                                                                                                                                          );
                                                                                                                                                          }
                                                                                                                                                          