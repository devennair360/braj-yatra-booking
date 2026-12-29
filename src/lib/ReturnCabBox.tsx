"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { OUTSTATION_ROUTES } from "@/lib/fares";

export default function ReturnCabBox({ user, plate }: { user: any; plate: string }) {
  const [city, setCity] = useState("Delhi / IGI Airport");
    const [time, setTime] = useState("Today 4:00 PM");
      const [car, setCar] = useState<"sedan" | "suv" | "traveller">("sedan");

        const post = async () => {
            const fare = OUTSTATION_ROUTES[city]?.[car] || 3000;
                const { error } = await supabase.from("outstation_cabs").insert({
                      driver_id: user.id, driver_name: user.full_name, driver_phone: user.phone,
                            plate_number: plate || "UP85CAB", vehicle_category: car,
                                  destination_city: city, departure_time: time, fixed_fare: fare
                                      });
                                          if (error) return alert(error.message);
                                              alert(`Posted! ${car.toUpperCase()} to ${city} for ₹${fare}`);
                                                };

                                                  return (
                                                      <div className="bg-slate-800 p-4 rounded-2xl space-y-2 border border-amber-500/40">
                                                            <p className="font-bold text-sm text-amber-300">🛣️ Outstation Return Cab (Other City Drivers)</p>
                                                                  <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-700 text-sm font-bold">{Object.keys(OUTSTATION_ROUTES).map((c) => <option key={c} value={c}>{c}</option>)}</select>
                                                                        <div className="grid grid-cols-2 gap-2"><select value={car} onChange={(e) => setCar(e.target.value as any)} className="p-2.5 rounded-xl bg-slate-700 text-sm font-bold"><option value="sedan">AC Sedan</option><option value="suv">SUV Innova</option><option value="traveller">Traveller</option></select><input value={time} onChange={(e) => setTime(e.target.value)} placeholder="Time (4:00 PM)" className="p-2.5 rounded-xl bg-slate-700 text-sm" /></div>
                                                                              <button onClick={post} className="w-full bg-amber-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm">Post Return Cab • ₹{OUTSTATION_ROUTES[city]?.[car]}</button>
                                                                                  </div>
                                                                                    );
                                                                                    }
                                                                                    