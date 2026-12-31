

"use client";
import AdminAuditBox from "@/lib/AdminAuditBox";

import AdminAdsBox from "@/lib/AdminAdsBox";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [ledger, setLedger] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);

  const loadAll = async () => {
    const [lRes, dRes, bRes] = await Promise.all([
      supabase.from("driver_ledger").select("*, drivers(user_id, users(full_name, phone))").order("created_at", { ascending: false }).limit(20),
      supabase.from("drivers").select("*, users(full_name, phone), vehicles(category, plate_number)").order("updated_at", { ascending: false }),
      supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(25),
    ]);
    if (lRes.data) setLedger(lRes.data);
    if (dRes.data) setDrivers(dRes.data);
    if (bRes.data) setBookings(bRes.data);
  };

  const checkPin = () => {
    if (pin === "3600") { setUnlocked(true); loadAll(); }
    else alert("Wrong Admin PIN");
  };

  const handleUtrAction = async (entry: any, action: "verified_by_sms" | "rejected_fraud") => {
    await supabase.from("driver_ledger").update({ status: action }).eq("id", entry.id);
    if (action === "rejected_fraud") {
      await supabase.from("drivers").update({ auto_unlock_banned: true, is_online: false }).eq("user_id", entry.driver_id);
      alert("Fraud flagged: Driver banned from auto-unlock & taken offline.");
    }
    loadAll();
  };

  const toggleKyc = async (userId: string, status: string) => {
    await supabase.from("drivers").update({ kyc_status: status, is_online: status === "approved" }).eq("user_id", userId);
    loadAll();
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
        <div className="bg-slate-800 p-6 rounded-2xl w-full max-w-xs space-y-4 text-center">
          <h1 className="text-xl font-bold text-orange-400">🔐 Braj Yatra Admin</h1>
          <input type="password" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value)} placeholder="Enter Admin PIN" className="w-full p-3 rounded-xl bg-slate-700 text-center text-xl font-bold tracking-widest" />
          <button onClick={checkPin} className="w-full bg-orange-600 py-3 rounded-xl font-bold">Unlock Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 p-4 max-w-2xl mx-auto space-y-5 pb-16">
      <div className="flex justify-between items-center bg-slate-900 text-white p-4 rounded-2xl">
        <div><h1 className="text-lg font-bold">🛡️ Braj Yatra Control Panel</h1><p className="text-xs text-slate-400">yatra.360thirdeye.in</p></div>
        <button onClick={loadAll} className="bg-orange-600 px-3 py-1.5 rounded-xl text-xs font-bold">↻ Refresh</button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow space-y-3">
        <h2 className="font-bold text-base text-orange-700">💳 Driver UPI UTR Audit ({ledger.length})</h2>
        {ledger.length === 0 ? <p className="text-xs text-slate-500">No UTR payments submitted yet.</p> : ledger.map((item) => (
          <div key={item.id} className="border rounded-xl p-3 flex flex-wrap justify-between items-center gap-2 text-sm">
            <div>
              <p className="font-bold">₹{item.amount} • UTR: <span className="font-mono text-orange-700">{item.utr_reference}</span></p>
              <p className="text-xs text-slate-500">{item.drivers?.users?.full_name} ({item.drivers?.users?.phone}) • Status: <b>{item.status}</b></p>
            </div>
            {item.status === "auto_unlocked" && (
              <div className="flex gap-1.5">
                <button onClick={() => handleUtrAction(item, "verified_by_sms")} className="bg-emerald-600 text-white px-2.5 py-1 rounded-lg text-xs font-bold">✓ Verify</button>
                <button onClick={() => handleUtrAction(item, "rejected_fraud")} className="bg-red-600 text-white px-2.5 py-1 rounded-lg text-xs font-bold">✕ Fraud Freeze</button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded-2xl shadow space-y-3">
        <h2 className="font-bold text-base text-slate-800">🛺 Registered Drivers ({drivers.length})</h2>
        {drivers.map((d) => (
          <div key={d.user_id} className="border rounded-xl p-3 flex justify-between items-center text-sm">
            <div>
              <p className="font-bold">{d.users?.full_name} ({d.users?.phone})</p>
              <p className="text-xs text-slate-500">{d.vehicles?.[0]?.category} • {d.vehicles?.[0]?.plate_number} • Pass: {d.pass_expiry_date}</p>
            </div>
            <button onClick={() => toggleKyc(d.user_id, d.kyc_status === "approved" ? "rejected" : "approved")} className={"px-3 py-1 rounded-lg text-xs font-bold " + (d.kyc_status === "approved" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800")}>
              {d.kyc_status === "approved" ? "Approved" : "Blocked"}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded-2xl shadow space-y-3">
        <h2 className="font-bold text-base text-slate-800">📋 Recent Bookings & Hotel Referrals ({bookings.length})</h2>
        {bookings.map((b) => (
          <div key={b.id} className="border rounded-xl p-3 text-xs space-y-1">
            <div className="flex justify-between font-bold text-sm"><span>{b.pickup_text} ➔ {b.drop_text}</span><span className="text-emerald-700">₹{b.quoted_fare}</span></div>
            <p className="text-slate-500">Passenger: {b.passenger_phone} • Vehicle: {b.vehicle_category} • Ref: <b className="text-orange-700">{b.referral_partner_code || "DIRECT"}</b> • Status: <b>{b.status}</b></p>
          </div>
        ))}
      </div>
      <AdminAuditBox />
      
      <AdminAdsBox />
    </div>
  );
}
