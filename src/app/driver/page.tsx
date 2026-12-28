"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DriverPortal() {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [cat, setCat] = useState("e_rickshaw");
  const [plate, setPlate] = useState("");
  const [lic, setLic] = useState("");
  const [driver, setDriver] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [rides, setRides] = useState<any[]>([]);
  const [utr, setUtr] = useState("");
  const [plan, setPlan] = useState("weekly_pass");

  const loginOrRegister = async () => {
    const cleanPhone = phone.trim();
    if (cleanPhone.length < 10) return alert("10 अंकों का मोबाइल नंबर डालें / Enter 10-digit phone");
    let { data: u } = await supabase.from("users").select("*").eq("phone", cleanPhone).single();
    if (!u) {
      if (!name || !plate || !lic) return alert("नया रजिस्ट्रेशन: नाम, गाड़ी नंबर और लाइसेंस भरें");
      const { data: newU, error: uErr } = await supabase.from("users").insert({ phone: cleanPhone, full_name: name, role: "driver" }).select("*").single();
      if (uErr) return alert(uErr.message);
      u = newU;
      await supabase.from("drivers").insert({ user_id: u.id, license_no: lic, kyc_status: "approved", is_online: true });
      await supabase.from("vehicles").insert({ driver_id: u.id, category: cat, plate_number: plate.toUpperCase() });
    }
    const { data: d } = await supabase.from("drivers").select("*").eq("user_id", u.id).single();
    setUser(u);
    setDriver(d);
    loadRides();
  };

  const loadRides = async () => {
    const { data } = await supabase.from("bookings").select("*").in("status", ["searching", "accepted"]).order("created_at", { ascending: false });
    if (data) setRides(data);
  };

  useEffect(() => {
    if (!driver) return;
    const t = setInterval(loadRides, 5000);
    return () => clearInterval(t);
  }, [driver]);

  const toggleOnline = async () => {
    const next = !driver.is_online;
    await supabase.from("drivers").update({ is_online: next }).eq("user_id", user.id);
    setDriver({ ...driver, is_online: next });
  };

  const acceptRide = async (id: string) => {
    await supabase.from("bookings").update({ driver_id: user.id, status: "accepted" }).eq("id", id);
    alert("सवारी स्वीकार की गई! यात्री को कॉल करें। / Ride Accepted!");
    loadRides();
  };

  const payUtr = async () => {
    const amt = plan === "weekly_pass" ? 99 : plan === "monthly_pass" ? 299 : 500;
    const { data, error } = await supabase.rpc("submit_driver_payment", { p_driver_id: user.id, p_plan_type: plan, p_amount: amt, p_utr: utr });
    if (error) return alert(error.message);
    alert(data.message);
    if (data.success) {
      setUtr("");
      const { data: d } = await supabase.from("drivers").select("*").eq("user_id", user.id).single();
      setDriver(d);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 max-w-md mx-auto space-y-4 pb-16">
      <div className="bg-orange-600 p-4 rounded-2xl shadow">
        <h1 className="text-xl font-bold">🛺 ब्रज यात्रा ड्राइवर पार्टनर</h1>
        <p className="text-xs text-orange-100">0% कमीशन • सीधा यात्री से कैश/UPI लें</p>
      </div>

      {!driver ? (
        <div className="bg-slate-800 p-4 rounded-2xl space-y-3">
          <p className="text-sm text-amber-300 font-bold">लॉगिन करें या नया ड्राइवर रजिस्टर करें (15 दिन फ्री ट्रायल)</p>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={10} placeholder="मोबाइल नंबर (10 अंक)" className="w-full p-3 rounded-xl bg-slate-700 text-white font-bold" />
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="पूरा नाम (नये ड्राइवर के लिए)" className="w-full p-3 rounded-xl bg-slate-700 text-white" />
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="w-full p-3 rounded-xl bg-slate-700 text-white">
            <option value="e_rickshaw">ई-रिक्शा (E-Rickshaw)</option>
            <option value="auto">ऑटो रिक्शा (Auto)</option>
            <option value="sedan">टैक्सी सेडान (Sedan)</option>
            <option value="suv">एसयूवी (SUV)</option>
            <option value="traveller">टेम्पो ट्रैवलर (Traveller)</option>
          </select>
          <input value={plate} onChange={(e) => setPlate(e.target.value)} placeholder="गाड़ी नंबर (जैसे UP85AT1234)" className="w-full p-3 rounded-xl bg-slate-700 text-white uppercase" />
          <input value={lic} onChange={(e) => setLic(e.target.value)} placeholder="ड्राइविंग लाइसेंस नंबर" className="w-full p-3 rounded-xl bg-slate-700 text-white uppercase" />
          <button onClick={loginOrRegister} className="w-full bg-emerald-500 text-slate-950 font-extrabold py-3.5 rounded-xl">आगे बढ़ें (Continue)</button>
        </div>
      ) : (
        <>
          <div className="bg-slate-800 p-4 rounded-2xl flex justify-between items-center">
            <div>
              <p className="font-bold text-lg">{user.full_name}</p>
              <p className="text-xs text-emerald-400">पास वैधता: {driver.pass_expiry_date} • वॉलेट: ₹{driver.wallet_balance}</p>
            </div>
            <button onClick={toggleOnline} className={"px-4 py-2.5 rounded-xl font-extrabold text-sm " + (driver.is_online ? "bg-emerald-500 text-slate-950" : "bg-red-600 text-white")}>
              {driver.is_online ? "🟢 ONLINE" : "🔴 OFFLINE"}
            </button>
          </div>

          <div className="bg-slate-800 p-4 rounded-2xl space-y-3">
            <h2 className="font-bold text-amber-400">लाइव यात्री बुकिंग ({rides.length})</h2>
            {rides.length === 0 ? <p className="text-xs text-slate-400">नई सवारी की प्रतीक्षा है...</p> : rides.map((r) => (
              <div key={r.id} className="bg-slate-700 p-3.5 rounded-xl space-y-2 border border-slate-600">
                <div className="flex justify-between"><span className="text-xs bg-orange-600 px-2 py-0.5 rounded font-bold uppercase">{r.vehicle_category}</span><span className="font-extrabold text-emerald-400 text-lg">₹{r.quoted_fare}</span></div>
                <p className="text-sm font-bold">📍 {r.pickup_text} ➔ {r.drop_text}</p>
                {r.status === "searching" ? (
                  <button onClick={() => acceptRide(r.id)} className="w-full bg-emerald-500 text-slate-950 font-extrabold py-2.5 rounded-lg">✅ सवारी स्वीकार करें (ACCEPT)</button>
                ) : (
                  <a href={"tel:" + r.passenger_phone} className="block w-full bg-blue-600 text-white text-center font-bold py-2.5 rounded-lg">📞 यात्री को कॉल करें ({r.passenger_phone})</a>
                )}
              </div>
            ))}
          </div>

          <div className="bg-slate-800 p-4 rounded-2xl space-y-2.5 border border-slate-700">
            <p className="font-bold text-sm text-amber-300">पास रिचार्ज / ऑटो-अनलॉक (12-अंक UPI UTR)</p>
            <select value={plan} onChange={(e) => setPlan(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-700 text-sm">
              <option value="weekly_pass">₹99 — 7 दिन अनलिमिटेड पास</option>
              <option value="monthly_pass">₹299 — 30 दिन अनलिमिटेड पास</option>
              <option value="wallet_topup">₹500 — टैक्सी लीड वॉलेट टॉप-अप</option>
            </select>
            <div className="flex gap-2">
              <input value={utr} onChange={(e) => setUtr(e.target.value)} maxLength={12} placeholder="12-digit UTR डालें" className="flex-1 p-2.5 rounded-xl bg-slate-700 text-sm font-mono" />
              <button onClick={payUtr} className="bg-orange-600 px-4 rounded-xl font-bold text-sm">Unlock</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
