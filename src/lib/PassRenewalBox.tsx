"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { supabase } from "@/lib/supabase";

export default function PassRenewalBox({ user, onSuccess }: { user: any; onSuccess: () => void }) {
  const [open, setOpen] = useState(false);
    const [plan, setPlan] = useState("weekly_pass");
      const [utr, setUtr] = useState("");
        const [upiQr, setUpiQr] = useState("");

          const upiId = "devennair24@okhdfcbank";
            const amt = plan === "weekly_pass" ? 99 : plan === "monthly_pass" ? 299 : 500;
              const link = `upi://pay?pa=${upiId}&pn=Braj%20Yatra%20Ride&am=${amt}&cu=INR&tn=${plan}`;

                useEffect(() => { QRCode.toDataURL(link, { width: 220, margin: 1 }).then(setUpiQr).catch(() => {}); }, [link]);

                  const unlock = async () => {
                      const { data, error } = await supabase.rpc("submit_driver_payment", { p_driver_id: user.id, p_plan_type: plan, p_amount: amt, p_utr: utr });
                          if (error) return alert(error.message);
                              alert(data.message);
                                  if (data.success) { setUtr(""); setOpen(false); onSuccess(); }
                                    };

                                      if (!open) return <button onClick={() => setOpen(true)} className="w-full bg-slate-800 border border-slate-600 text-amber-300 font-bold py-3 rounded-2xl text-sm">💳 Renew Pass / Add Wallet (UPI QR)</button>;

                                        return (
                                            <div className="bg-slate-800 p-4 rounded-2xl space-y-3 border border-slate-700">
                                                  <div className="flex justify-between items-center"><p className="font-bold text-sm text-amber-300">Renew Pass (Pay ₹{amt})</p><button onClick={() => setOpen(false)} className="text-xs text-slate-400">✕ Close</button></div>
                                                        <select value={plan} onChange={(e) => setPlan(e.target.value)} className="w-full p-3 rounded-xl bg-slate-700 text-white text-sm font-bold"><option value="weekly_pass">₹99 — 7-Day Pass</option><option value="monthly_pass">₹299 — 30-Day Pass</option><option value="wallet_topup">₹500 — Wallet Top-Up</option></select>
                                                              <div className="bg-white text-slate-900 p-3 rounded-2xl flex flex-col items-center space-y-2">{upiQr && <img src={upiQr} alt="UPI QR" className="w-44 h-44 rounded-lg" />}<p className="text-[11px] font-mono font-bold text-slate-600">UPI: {upiId}</p><a href={link} className="w-full bg-indigo-600 text-white text-center py-2.5 rounded-xl text-xs font-extrabold">📲 Pay ₹{amt} in GPay / PhonePe</a></div>
                                                                    <div className="flex gap-2"><input value={utr} onChange={(e) => setUtr(e.target.value)} maxLength={12} placeholder="12-digit UTR" className="flex-1 p-2.5 rounded-xl bg-slate-700 text-sm font-mono" /><button onClick={unlock} className="bg-orange-600 px-4 rounded-xl font-bold text-sm">Unlock</button></div>
                                                                        </div>
                                                                          );
                                                                          }
                                                                          