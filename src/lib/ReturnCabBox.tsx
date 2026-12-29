"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ReturnCabBox({ user, plate }: { user: any; plate: string }) {
  const [city, setCity] = useState("");
    const [fare, setFare] = useState("");
      const [time, setTime] = useState("");
        const [car, setCar] = useState<"sedan" | "suv" | "traveller">("sedan");

          const post = async () => {
              if (!city.trim() || !fare || Number(fare) < 300) return alert("Enter destination city & valid fare");
                  const { error } = await supabase.from("outstation_cabs").insert({
                        driver_id: user.id, driver_name: user.full_name, driver_phone: user.phone,
                              plate_number: plate || "UP85CAB", vehicle_category: car,
                                    destination_city: city.trim(), departure_time: time.trim() || "Flexible", fixed_fare: Number(fare)
                                        });
                                            if (error) return alert(error.message);
                                                alert(`Posted! ${car.toUpperCase()} to ${city.trim()} for ₹${fare}`);
                                                    setCity(""); setFare(""); setTime("");
                                                      };

                                                        return (
                                                            <div className="bg-slate-800 p-4 rounded-2xl space-y-2 border border-amber-500/40">
                                                                  <p className="font-bold text-sm text-amber-300">🛣️ Post Return Cab (Any City • Set Your Fare)</p>
                                                                        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Destination City (e.g. Delhi, Agra, Kanpur)" className="w-full p-2.5 rounded-xl bg-slate-700 text-sm font-bold text-white" />
                                                                              <div className="grid grid-cols-3 gap-2">
                                                                                      <select value={car} onChange={(e) => setCar(e.target.value as any)} className="p-2.5 rounded-xl bg-slate-700 text-xs font-bold text-white"><option value="sedan">AC Sedan</option><option value="suv">SUV</option><option value="traveller">Traveller</option></select>
                                                                                              <input type="number" value={fare} onChange={(e) => setFare(e.target.value)} placeholder="Fare ₹" className="p-2.5 rounded-xl bg-slate-700 text-sm font-bold text-white" />
                                                                                                      <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="Time (4 PM)" className="p-2.5 rounded-xl bg-slate-700 text-xs text-white" />
                                                                                                            </div>
                                                                                                                  <button onClick={post} className="w-full bg-amber-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm">Post Return Cab {fare ? `• ₹${fare}` : ""}</button>
                                                                                                                      </div>
                                                                                                                        );
                                                                                                                        }
                                                                                                                        