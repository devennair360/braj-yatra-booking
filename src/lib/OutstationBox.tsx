"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { OUTSTATION_ROUTES } from "@/lib/fares";

export default function OutstationBox({ onBook }: { onBook: (city: string, veh: string, fare: number) => void }) {
  const [city, setCity] = useState("Delhi / IGI Airport");
    const [veh, setVeh] = useState<"sedan" | "suv" | "traveller">("sedan");
      const [cabs, setCabs] = useState<any[]>([]);

        useEffect(() => {
            supabase.from("outstation_cabs").select("*").eq("status", "available").order("created_at", { ascending: false }).then(({ data }) => data && setCabs(data));
              }, []);

                const fare = OUTSTATION_ROUTES[city]?.[veh] || 3300;
                  const matching = cabs.filter((c) => c.destination_city === city);

                    return (
                        <div className="space-y-3">
                              <p className="text-xs font-bold text-orange-800">Select Destination City (Standard One-Way Cab):</p>
                                    <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full p-3 rounded-xl border-2 border-orange-300 font-bold bg-white text-slate-950">{Object.keys(OUTSTATION_ROUTES).map((c) => <option key={c} value={c}>{c} (~{OUTSTATION_ROUTES[c].km} km)</option>)}</select>
                                          {matching.length > 0 && (
                                                  <div className="space-y-1.5">
                                                            <p className="text-xs font-bold text-emerald-800">🟢 Available Return Cabs Standing in Vrindavan:</p>
                                                                      {matching.map((c) => (<div key={c.id} className="bg-emerald-50 border border-emerald-500 p-2.5 rounded-xl flex justify-between items-center text-xs"><div><p className="font-bold">🚗 {c.vehicle_category.toUpperCase()} ({c.plate_number})</p><p className="text-slate-700">{c.driver_name} • {c.departure_time} • ₹{c.fixed_fare}</p></div><a href={"tel:" + c.driver_phone} className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg font-bold">📞 Call</a></div>))}
                                                                              </div>
                                                                                    )}
                                                                                          <div className="space-y-1.5">
                                                                                                  {(["sedan", "suv", "traveller"] as const).map((v) => (<div key={v} onClick={() => setVeh(v)} className={"flex justify-between items-center p-2.5 rounded-xl border-2 cursor-pointer " + (veh === v ? "border-orange-600 bg-orange-50" : "border-slate-200")}><span className="font-bold text-sm uppercase">{v === "sedan" ? "🚗 AC Sedan (4)" : v === "suv" ? "🚙 SUV Innova (7)" : "🚐 Traveller (17)"}</span><span className="font-extrabold text-orange-700">₹{OUTSTATION_ROUTES[city]?.[v]}</span></div>))}
                                                                                                        </div>
                                                                                                              <button onClick={() => onBook(city, veh, fare)} className="w-full bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow">Request Outstation Cab • ₹{fare}</button>
                                                                                                                  </div>
                                                                                                                    );
                                                                                                                    }

                                                                