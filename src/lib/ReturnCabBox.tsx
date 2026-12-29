"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const POPULAR_CARS = [
  "Maruti Dzire", "Maruti Ertiga", "Toyota Innova Crysta", "Toyota Innova",
    "Hyundai Aura", "Honda Amaze", "Toyota Etios", "Maruti WagonR",
      "Kia Carens", "Mahindra Bolero", "Tempo Traveller (12 Seater)", "Tempo Traveller (17 Seater)"
      ];

      export default function ReturnCabBox({ user, driver, plate }: { user: any; driver: any; plate: string }) {
        const [vehType, setVehType] = useState("");
          const [open, setOpen] = useState(false);
            const [dir, setDir] = useState<"from_vrn" | "to_vrn">("from_vrn");
              const [city, setCity] = useState("");
                const [model, setModel] = useState("");
                  const [fare, setFare] = useState("");
                    const [time, setTime] = useState("");
                      const [toll, setToll] = useState<"Toll Extra" | "Toll Included">("Toll Extra");

                        useEffect(() => {
                            if (user?.id) {
                                  supabase.from("vehicles").select("category").eq("driver_id", user.id).single().then(({ data }) => {
                                          if (data?.category) setVehType(data.category);
                                                });
                                                    }
                                                      }, [user?.id]);

                                                        // Hide completely for E-Rickshaw & Auto drivers so their screen stays ultra-simple
                                                          if (vehType === "e_rickshaw" || vehType === "auto") return null;

                                                            const today = new Date().toISOString().split("T")[0];
                                                              const isActive = (driver?.pass_expiry_date && driver.pass_expiry_date >= today) || Number(driver?.wallet_balance || 0) >= 50;

                                                                const post = async () => {
                                                                    if (!isActive) return alert("Please activate your Pass or Wallet first!");
                                                                        if (!city.trim() || !model.trim() || !fare || Number(fare) < 300) return alert("Enter city, car model & valid fare");
                                                                            const routeLabel = dir === "from_vrn" ? `Vrindavan ➔ ${city.trim()}` : `${city.trim()} ➔ Vrindavan`;
                                                                                const { error } = await supabase.from("outstation_cabs").insert({
                                                                                      driver_id: user.id, driver_name: user.full_name, driver_phone: user.phone,
                                                                                            plate_number: plate || "UP85CAB", vehicle_category: model.trim(),
                                                                                                  destination_city: routeLabel, departure_time: `${time.trim() || "Flexible"} • ${toll}`, fixed_fare: Number(fare)
                                                                                                      });
                                                                                                          if (error) return alert(error.message);
                                                                                                              alert(`Posted! ${model.trim()} • ${routeLabel} for ₹${fare} (${toll})`);
                                                                                                                  setCity(""); setModel(""); setFare(""); setTime(""); setOpen(false);
                                                                                                                    };

                                                                                                                      if (!open) {
                                                                                                                          return (
                                                                                                                                <button onClick={() => setOpen(true)} className="w-full bg-slate-800 border border-amber-500/50 text-amber-300 font-bold py-3 rounded-2xl text-sm">
                                                                                                                                        🛣️ Outstation Return Cab Post Karein (Tap Here)
                                                                                                                                              </button>
                                                                                                                                                  );
                                                                                                                                                    }

                                                                                                                                                      if (!isActive) {
                                                                                                                                                          return (
                                                                                                                                                                <div className="bg-slate-800/70 p-4 rounded-2xl border border-red-500/40 text-xs text-amber-200">
                                                                                                                                                                        🔒 <b>Outstation Return Cab Pool</b> is exclusively for Active Pass / Wallet drivers. Renew below to unlock!
                                                                                                                                                                              </div>
                                                                                                                                                                                  );
                                                                                                                                                                                    }

                                                                                                                                                                                      return (
                                                                                                                                                                                          <div className="bg-slate-800 p-4 rounded-2xl space-y-2 border border-amber-500/40">
                                                                                                                                                                                                <div className="flex justify-between items-center"><p className="font-bold text-sm text-amber-300">🛣️ Post Return Cab</p><button onClick={() => setOpen(false)} className="text-xs text-slate-400">✕ Close</button></div>
                                                                                                                                                                                                      <div className="grid grid-cols-2 gap-1.5">
                                                                                                                                                                                                              <button onClick={() => setDir("from_vrn")} className={"py-1.5 rounded-lg text-xs font-bold " + (dir === "from_vrn" ? "bg-amber-500 text-slate-950" : "bg-slate-700 text-white")}>Vrindavan ➔ Other City</button>
                                                                                                                                                                                                                      <button onClick={() => setDir("to_vrn")} className={"py-1.5 rounded-lg text-xs font-bold " + (dir === "to_vrn" ? "bg-amber-500 text-slate-950" : "bg-slate-700 text-white")}>Other City ➔ Vrindavan</button>
                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                  <input value={city} onChange={(e) => setCity(e.target.value)} placeholder={dir === "from_vrn" ? "Destination City (e.g. Delhi, Agra)" : "Pickup City (e.g. Delhi Airport, Agra)"} className="w-full p-2.5 rounded-xl bg-slate-700 text-sm font-bold text-white" />
                                                                                                                                                                                                                                        <input list="car-models" value={model} onChange={(e) => setModel(e.target.value)} placeholder="Select or Type Car (e.g. Dzire, Ertiga, Innova)" className="w-full p-2.5 rounded-xl bg-slate-700 text-sm font-bold text-white" />
                                                                                                                                                                                                                                              <datalist id="car-models">{POPULAR_CARS.map((c) => <option key={c} value={c} />)}</datalist>
                                                                                                                                                                                                                                                    <div className="grid grid-cols-2 gap-2">
                                                                                                                                                                                                                                                            <input type="number" value={fare} onChange={(e) => setFare(e.target.value)} placeholder="Your Fare ₹" className="p-2.5 rounded-xl bg-slate-700 text-sm font-bold text-white" />
                                                                                                                                                                                                                                                                    <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="Time (e.g. 4 PM)" className="p-2.5 rounded-xl bg-slate-700 text-sm text-white" />
                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                <div className="grid grid-cols-2 gap-1.5">
                                                                                                                                                                                                                                                                                        <button onClick={() => setToll("Toll Extra")} className={"py-1.5 rounded-lg text-xs font-bold " + (toll === "Toll Extra" ? "bg-orange-600 text-white" : "bg-slate-700 text-slate-300")}>🧾 Toll Extra (FASTag)</button>
                                                                                                                                                                                                                                                                                                <button onClick={() => setToll("Toll Included")} className={"py-1.5 rounded-lg text-xs font-bold " + (toll === "Toll Included" ? "bg-emerald-600 text-white" : "bg-slate-700 text-slate-300")}>✅ Toll Included</button>
                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                            <button onClick={post} className="w-full bg-amber-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm">Post Return Cab {fare ? `• ₹${fare} (${toll})` : ""}</button>
                                                                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                                                                  );
                                                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                                                  