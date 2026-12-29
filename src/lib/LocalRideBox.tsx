"use client";
import { VEHS, calcRoadKm } from "@/lib/fares";

export default function LocalRideBox(p: any) {
  const { hi, tab, landmarks, packages, pickup, setPickup, drop, setDrop, veh, setVeh, selPkg, setSelPkg, getFare, submitBooking } = p;
    const km = calcRoadKm(pickup, drop);
      const curVeh = VEHS.find((v) => v.id === veh) || VEHS[0];
        const noEntry = /Banke Bihari|Nidhivan/i.test(pickup + " " + drop);

          return (
              <>
                    {tab === "ride" ? (
                            <>
                                      <datalist id="braj-places">{landmarks.map((l: any) => <option key={l.id} value={l.name_en} />)}</datalist>
                                                <div className="flex gap-1.5">
                                                            <input list="braj-places" value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder={hi ? "1. कहाँ से बैठना है (चुनें या लिखें)" : "1. Pickup (Select or Type)"} className="flex-1 bg-white text-slate-950 placeholder:text-slate-500 border p-3 rounded-xl font-semibold text-sm" />
                                                                        <button onClick={() => navigator.geolocation?.getCurrentPosition((pos) => setPickup("GPS (" + pos.coords.latitude.toFixed(4) + "," + pos.coords.longitude.toFixed(4) + ")"))} className="bg-orange-100 text-orange-950 px-2.5 rounded-xl font-bold text-xs">📍 GPS</button>
                                                                                  </div>
                                                                                            <div className="flex gap-1.5">
                                                                                                        <input list="braj-places" value={drop} onChange={(e) => setDrop(e.target.value)} placeholder={hi ? "2. कहाँ जाना है (चुनें या लिखें)" : "2. Destination (Select or Type)"} className="flex-1 bg-white text-slate-950 placeholder:text-slate-500 border p-3 rounded-xl font-semibold text-sm" />
                                                                                                                    <button onClick={() => { const t = pickup; setPickup(drop); setDrop(t); }} className="bg-slate-100 border px-2.5 rounded-xl font-bold text-sm">⇅</button>
                                                                                                                                {(pickup || drop) && <button onClick={() => { setPickup(""); setDrop(""); }} className="bg-red-50 text-red-700 border px-2.5 rounded-xl font-bold text-xs">✕</button>}
                                                                                                                                          </div>
                                                                                                                                                    {noEntry && <div className="bg-amber-100 border border-amber-500 text-amber-950 p-2 rounded-xl text-xs font-bold">🚧 Gate Rule: "{curVeh.gate}".</div>}
                                                                                                                                                              {pickup && drop && <p className="text-xs font-bold text-emerald-800">📏 {hi ? "अनुमानित दूरी:" : "Est. Distance:"} ~{km} km</p>}
                                                                                                                                                                      </>
                                                                                                                                                                            ) : (
                                                                                                                                                                                    <div className="space-y-2">{packages.map((pkg: any) => (<div key={pkg.id} onClick={() => setSelPkg(pkg)} className={"p-3 rounded-xl border-2 cursor-pointer " + (selPkg?.id === pkg.id ? "border-orange-600 bg-orange-50" : "border-slate-200")}><p className="font-bold text-sm">{hi ? pkg.title_hi : pkg.title_en} ({pkg.duration_hours}h)</p><p className="text-xs text-slate-700">{pkg.description_en}</p></div>))}</div>
                                                                                                                                                                                          )}
                                                                                                                                                                                                <div className="space-y-1.5">{VEHS.map((v) => (<div key={v.id} onClick={() => setVeh(v.id)} className={"flex justify-between items-center p-2.5 rounded-xl border-2 cursor-pointer " + (veh === v.id ? "border-orange-600 bg-orange-50" : "border-slate-200")}><span className="font-bold text-sm">{v.label}</span><span className="font-extrabold text-orange-700">₹{getFare(v.id)}</span></div>))}</div>
                                                                                                                                                                                                      <button onClick={() => submitBooking()} className="w-full bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow">{hi ? "राइड बुक करें" : "Confirm Ride"} • ₹{getFare(veh)}</button>
                                                                                                                                                                                                          </>
                                                                                                                                                                                                            );
                                                                                                                                                                                                            }
                                                                                                                                                                                                            