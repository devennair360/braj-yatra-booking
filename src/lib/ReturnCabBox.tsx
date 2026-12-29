"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ReturnCabBox({ user, driver, plate }: { user: any; driver: any; plate: string }) {
  const [dir, setDir] = useState<"from_vrn" | "to_vrn">("from_vrn");
    const [city, setCity] = useState("");
      const [fare, setFare] = useState("");
        const [time, setTime] = useState("");
          const [car, setCar] = useState<"sedan" | "suv" | "traveller">("sedan");

            const today = new Date().toISOString().split("T")[0];
              const isActive = (driver?.pass_expiry_date && driver.pass_expiry_date >= today) || Number(driver?.wallet_balance || 0) >= 50;

                const post = async () => {
                    if (!isActive) return alert("Please activate your Pass or Wallet first!");
                        if (!city.trim() || !fare || Number(fare) < 300) return alert("Enter city & valid fare");
                            const routeLabel = dir === "from_vrn" ? `Vrindavan ➔ ${city.trim()}` : `${city.trim()} ➔ Vrindavan`;
                                const { error } = await supabase.from("outstation_cabs").insert({
                                      driver_id: user.id, driver_name: user.full_name, driver_phone: user.phone,
                                            plate_number: plate || "UP85CAB", vehicle_category: car,
                                                  destination_city: routeLabel, departure_time: time.trim() || "Flexible", fixed_fare: Number(fare)
                                                      });
                                                          if (error) return alert(error.message);
                                                              alert(`Posted! ${routeLabel} (${car.toUpperCase()}) for ₹${fare}`);
                                                                  setCity(""); setFare(""); setTime("");
                                                                    };

                                                                      if (!isActive) {
                                                                          return (
                                                                                <div className="bg-slate-800/70 p-4 rounded-2xl border border-red-500/40 text-xs text-amber-200">
                                                                                        🔒 <b>Outstation Return Cab Pool</b> is exclusively for Active Pass / Wallet drivers. Renew below to unlock!
                                                                                              </div>
                                                                                                  );
                                                                                                    }

                                                                                                      return (
                                                                                                          <div className="bg-slate-800 p-4 rounded-2xl space-y-2 border border-amber-500/40">
                                                                                                                <p className="font-bold text-sm text-amber-300">🛣️ Post Return Cab (Paid Member Feature)</p>
                                                                                                                      <div className="grid grid-cols-2 gap-1.5">
                                                                                                                              <button onClick={() => setDir("from_vrn")} className={"py-1.5 rounded-lg text-xs font-bold " + (dir === "from_vrn" ? "bg-amber-500 text-slate-950" : "bg-slate-700 text-white")}>Vrindavan ➔ Other City</button>
                                                                                                                                      <button onClick={() => setDir("to_vrn")} className={"py-1.5 rounded-lg text-xs font-bold " + (dir === "to_vrn" ? "bg-amber-500 text-slate-950" : "bg-slate-700 text-white")}>Other City ➔ Vrindavan</button>
                                                                                                                                            </div>
                                                                                                                                                  <input value={city} onChange={(e) => setCity(e.target.value)} placeholder={dir === "from_vrn" ? "Destination City (e.g. Delhi, Agra)" : "Pickup City (e.g. Delhi Airport, Agra)"} className="w-full p-2.5 rounded-xl bg-slate-700 text-sm font-bold text-white" />
                                                                                                                                                        <div className="grid grid-cols-3 gap-2">
                                                                                                                                                                <select value={car} onChange={(e) => setCar(e.target.value as any)} className="p-2.5 rounded-xl bg-slate-700 text-xs font-bold text-white"><option value="sedan">AC Sedan</option><option value="suv">SUV</option><option value="traveller">Traveller</option></select>
                                                                                                                                                                        <input type="number" value={fare} onChange={(e) => setFare(e.target.value)} placeholder="Fare ₹" className="p-2.5 rounded-xl bg-slate-700 text-sm font-bold text-white" />
                                                                                                                                                                                <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="Time (4 PM)" className="p-2.5 rounded-xl bg-slate-700 text-xs text-white" />
                                                                                                                                                                                      </div>
                                                                                                                                                                                            <button onClick={post} className="w-full bg-amber-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm">Post Return Cab {fare ? `• ₹${fare}` : ""}</button>
                                                                                                                                                                                                </div>
                                                                                                                                                                                                  );
                                                                                                                                                                                                  }
                                                                                                                                                                                                  