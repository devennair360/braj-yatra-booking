"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DriverBottomHub({ userId }: { userId: string }) {
  const [open, setOpen] = useState<"darshan" | "fuel" | "pool" | null>(null);
    const [cabs, setCabs] = useState<any[]>([]);

      const loadCabs = () => {
          supabase.from("outstation_cabs").select("*").eq("status", "available").order("created_at", { ascending: false }).then(({ data }) => data && setCabs(data));
            };

              useEffect(() => { if (open === "pool") loadCabs(); }, [open]);

                const toggle = (tab: "darshan" | "fuel" | "pool") => setOpen(open === tab ? null : tab);

                  return (
                      <div className="space-y-2 pt-1">
                            <button onClick={() => toggle("darshan")} className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-2xl flex justify-between items-center text-xs font-bold text-amber-300">
                                    <span>🛕 Darshan Timing & 🚧 Barricade Rules</span><span>{open === "darshan" ? "▲" : "▼"}</span>
                                          </button>
                                                {open === "darshan" && (
                                                        <div className="bg-slate-800/90 p-3.5 rounded-2xl border border-slate-700 space-y-1.5 text-xs text-slate-200">
                                                                  <p>• <b>Banke Bihari:</b> 7:45 AM–12 PM | 5:30 PM–9:30 PM (E-Rickshaw till Vidyapeeth Gate)</p>
                                                                            <p>• <b>Prem Mandir:</b> 8:30 AM–12 PM | 4:30 PM–8:30 PM (Light Show 7:30 PM)</p>
                                                                                      <p>• <b>ISKCON:</b> 4:30 AM–1 PM | 4:15 PM–8:30 PM (Raman Reti Gate)</p>
                                                                                                <p className="text-amber-300 font-bold pt-1">🚧 Weekend/Ekadashi: Cars stop at Multi-Level Parking / Sunrakh Rd.</p>
                                                                                                        </div>
                                                                                                              )}

                                                                                                                    <button onClick={() => toggle("fuel")} className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-2xl flex justify-between items-center text-xs font-bold text-emerald-300">
                                                                                                                            <span>⚡ Nearby EV Charging & CNG Pumps</span><span>{open === "fuel" ? "▲" : "▼"}</span>
                                                                                                                                  </button>
                                                                                                                                        {open === "fuel" && (
                                                                                                                                                <div className="bg-slate-800/90 p-3.5 rounded-2xl border border-slate-700 space-y-2 text-xs">
                                                                                                                                                  <a href="geo:0,0?q=EV+charging+station+Vrindavan" className="block bg-slate-700 p-2.5 rounded-xl font-bold text-white">⚡ Find Nearest EV Charging Station ➔</a>
                                                                                                                                                  <a href="geo:0,0?q=CNG+pump+Vrindavan+Mathura" className="block bg-slate-700 p-2.5 rounded-xl font-bold text-white">⛽ Find Nearest CNG Pump (Chhatikara / NH-19) ➔</a>

                                                                                                                                                  
                                                                                                                                                     
                                                                                                                                                 
                                                                                                                                                                            </div>
                                                                                                                                                                                  )}

                                                                                                                                                                                        <button onClick={() => toggle("pool")} className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-2xl flex justify-between items-center text-xs font-bold text-sky-300">
                                                                                                                                                                                                <span>🔄 Return Cabs Pool & 🆘 Emergency Help</span><span>{open === "pool" ? "▲" : "▼"}</span>
                                                                                                                                                                                                      </button>
                                                                                                                                                                                                            {open === "pool" && (
                                                                                                                                                                                                                    <div className="bg-slate-800/90 p-3.5 rounded-2xl border border-slate-700 space-y-2.5 text-xs">
                                                                                                                                                                                                                              {cabs.length === 0 ? <p className="text-slate-400">No active outstation return cabs right now.</p> : cabs.map((c) => (
                                                                                                                                                                                                                                          <div key={c.id} className="bg-slate-700 p-2.5 rounded-xl flex justify-between items-center">
                                                                                                                                                                                                                                                        <div><p className="font-bold text-white">{c.destination_city} • ₹{c.fixed_fare}</p><p className="text-slate-300">{c.vehicle_category} ({c.plate_number})</p></div>
                                                                                                                                                                                                                                                                      {c.driver_id === userId ? <button onClick={async () => { await supabase.from("outstation_cabs").update({ status: "booked" }).eq("id", c.id); loadCabs(); }} className="bg-red-600 px-2.5 py-1 rounded-lg font-bold">✕ Close</button> : <a href={"tel:" + c.driver_phone} className="bg-emerald-600 px-2.5 py-1 rounded-lg font-bold">📞 Call</a>}
                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                            ))}
                                                                                                                                                                                                                                                                                                      <div className="grid grid-cols-2 gap-2 pt-1 font-bold">
                                                                                                                                                                                                                                                                                                                  <a href="tel:112" className="bg-red-950 border border-red-700 text-red-200 py-2 rounded-xl text-center">🚨 Police (112)</a>
                                                                                                                                                                                                                                                                                                                              <a href="tel:1073" className="bg-slate-700 border border-slate-500 text-white py-2 rounded-xl text-center">🚦 Traffic (1073)</a>
                                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                                                                                                      )}
                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                                                                            }
