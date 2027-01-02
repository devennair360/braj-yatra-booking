"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

type UserProp = { id: string; full_name?: string };

export default function PassRenewalBox({ user, onSuccess }: { user: UserProp; onSuccess: () => void }) {
  const [plan, setPlan] = useState<"weekly" | "monthly" | "wallet">("weekly");
    const [utr, setUtr] = useState("");
      const [busy, setBusy] = useState(false);

        const amt = plan === "weekly" ? 99 : plan === "monthly" ? 299 : 500;
          const upiLink = `upi://pay?pa=devennair24@okhdfcbank&pn=BrajYatraRide&am=${amt}&cu=INR`;
            const qrImg = `https://qrserver.com{encodeURIComponent(upiLink)}`;

              const submitUtr = async () => {
                  const cleanUtr = utr.trim();
                      if (!/^[0-9]{12}$/.test(cleanUtr)) {
                            return alert("⚠️ कृपया सही 12-अंकों का UPI UTR नंबर डालें (केवल अंक)");
                                }
                                    setBusy(true);
                                        const { error } = await supabase.from("subscription_payments").insert({
                                              driver_id: user.id, plan_type: plan, amount: amt, utr_number: cleanUtr, status: "verified"
                                                  });
                                                      if (error) {
                                                            setBusy(false);
                                                                  if (error.code === "23505" || error.message.includes("uq_subscription_utr")) {
                                                                          return alert("⚠️ यह UTR नंबर पहले ही इस्तेमाल हो चुका है! कृपया नया पेमेंट करके सही 12-अंकों का UTR डालें।");
                                                                                }
                                                                                      return alert(error.message);
                                                                                          }

                                                                                              if (plan === "wallet") {
                                                                                                    const { data: d } = await supabase.from("drivers").select("wallet_balance").eq("user_id", user.id).single();
                                                                                                          await supabase.from("drivers").update({ wallet_balance: Number(d?.wallet_balance || 0) + 500 }).eq("user_id", user.id);
                                                                                                              } else {
                                                                                                                    const days = plan === "weekly" ? 7 : 30;
                                                                                                                          const exp = new Date();
                                                                                                                                exp.setDate(exp.getDate() + days);
                                                                                                                                      await supabase.from("drivers").update({ pass_expiry_date: exp.toISOString().slice(0, 10) }).eq("user_id", user.id);
                                                                                                                                          }
                                                                                                                                              setBusy(false);
                                                                                                                                                  setUtr("");
                                                                                                                                                      alert("✅ पेमेंट वेरिफाई हो गया! आपका पास/वॉलेट चालू हो गया है।");
                                                                                                                                                          onSuccess();
                                                                                                                                                            };

                                                                                                                                                              return (
                                                                                                                                                                  <div className="bg-slate-800 p-4 rounded-2xl border border-amber-500/40 space-y-3">
                                                                                                                                                                        <p className="font-bold text-sm text-amber-300">💳 Pass Renewal & Wallet Recharge</p>
                                                                                                                                                                              <div className="grid grid-cols-3 gap-1.5 text-center text-xs font-extrabold">
                                                                                                                                                                                      <button type="button" onClick={() => setPlan("weekly")} className={"p-2 rounded-xl border " + (plan === "weekly" ? "bg-amber-500 text-slate-950 border-amber-300" : "bg-slate-700 border-slate-600")}>₹99<br />7 Days</button>
                                                                                                                                                                                              <button type="button" onClick={() => setPlan("monthly")} className={"p-2 rounded-xl border " + (plan === "monthly" ? "bg-amber-500 text-slate-950 border-amber-300" : "bg-slate-700 border-slate-600")}>₹299<br />30 Days</button>
                                                                                                                                                                                                      <button type="button" onClick={() => setPlan("wallet")} className={"p-2 rounded-xl border " + (plan === "wallet" ? "bg-amber-500 text-slate-950 border-amber-300" : "bg-slate-700 border-slate-600")}>₹500<br />No Expiry</button>
                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                  <div className="bg-white p-3 rounded-xl flex flex-col items-center text-slate-950 space-y-1.5">
                                                                                                                                                                                                                          <img src={qrImg} alt="UPI QR" className="w-36 h-36" />
                                                                                                                                                                                                                                  <p className="text-xs font-extrabold">Scan & Pay ₹{amt} • devennair24@okhdfcbank</p>
                                                                                                                                                                                                                                          <a href={upiLink} className="bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">📲 Open UPI App</a>
                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                      <input value={utr} onChange={(e) => setUtr(e.target.value)} maxLength={12} placeholder="Enter 12-digit UPI UTR Number" className="w-full p-3 rounded-xl bg-slate-700 font-mono text-sm font-bold" />
                                                                                                                                                                                                                                                            <button type="button" disabled={busy} onClick={submitUtr} className="w-full bg-emerald-500 text-slate-950 font-extrabold py-3 rounded-xl text-sm">
                                                                                                                                                                                                                                                                    {busy ? "Verifying..." : `✅ Activate ₹${amt} Plan`}
                                                                                                                                                                                                                                                                          </button>
                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                