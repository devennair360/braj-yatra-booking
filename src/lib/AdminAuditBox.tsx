"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type DriverRow = { user_id: string; rejected_count?: number; users?: { full_name?: string }; vehicles?: { plate_number?: string }[] };
type BookingRow = { driver_id?: string; status?: string; quoted_fare?: number; passenger_phone?: string; referral_partner_code?: string };

export default function AdminAuditBox() {
  const [drivers, setDrivers] = useState<DriverRow[]>([]);
    const [bookings, setBookings] = useState<BookingRow[]>([]);

      useEffect(() => {
          supabase.from("drivers").select("*, users(full_name, phone), vehicles(plate_number)").then(({ data }) => {
                if (data) setDrivers(data as DriverRow[]);
                    });
                        supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(500).then(({ data }) => {
                              if (data) setBookings(data as BookingRow[]);
                                  });
                                    }, []);

                                      const refCounts: Record<string, number> = {};
                                        bookings.forEach((b) => {
                                            const code = b.referral_partner_code || "DIRECT";
                                                refCounts[code] = (refCounts[code] || 0) + 1;
                                                  });

                                                    return (
                                                        <div className="space-y-3">
                                                              <div className="bg-white p-4 rounded-2xl border border-orange-200 shadow-sm space-y-2">
                                                                      <p className="font-extrabold text-sm text-slate-950">🏨 Hotel & QR Referral Report</p>
                                                                              <div className="flex flex-wrap gap-1.5">
                                                                                        {Object.entries(refCounts).map(([code, count]) => (
                                                                                                    <span key={code} className="bg-orange-100 text-orange-950 border border-orange-300 px-2.5 py-1 rounded-lg text-xs font-extrabold">
                                                                                                                  {code}: {count} Rides
                                                                                                                              </span>
                                                                                                                                        ))}
                                                                                                                                                </div>
                                                                                                                                                      </div>

                                                                                                                                                            <div className="bg-white p-4 rounded-2xl border border-orange-200 shadow-sm space-y-2">
                                                                                                                                                                    <p className="font-extrabold text-sm text-slate-950">📊 Driver Earnings, Rejections & Fraud Check</p>
                                                                                                                                                                            {drivers.map((d) => {
                                                                                                                                                                                      const done = bookings.filter((b) => b.driver_id === d.user_id && b.status === "completed");
                                                                                                                                                                                                const earned = done.reduce((s, b) => s + Number(b.quoted_fare || 0), 0);
                                                                                                                                                                                                          const uniquePhones = new Set(done.map((b) => b.passenger_phone)).size;
                                                                                                                                                                                                                    const isSuspect = done.length >= 3 && uniquePhones <= 1;

                                                                                                                                                                                                                              return (
                                                                                                                                                                                                                                          <div key={d.user_id} className={"p-3 rounded-xl border text-xs space-y-1 " + (isSuspect ? "bg-red-50 border-red-400" : "bg-slate-50 border-slate-200")}>
                                                                                                                                                                                                                                                        <div className="flex justify-between font-extrabold text-slate-950">
                                                                                                                                                                                                                                                                        <span>{d.users?.full_name} ({d.vehicles?.[0]?.plate_number || "No Plate"})</span>
                                                                                                                                                                                                                                                                                        <span className="text-emerald-700">Earned: ₹{earned}</span>
                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                    <div className="flex justify-between text-slate-700 font-semibold">
                                                                                                                                                                                                                                                                                                                                    <span>✅ Done: {done.length} | ✕ Rejected: {d.rejected_count || 0}</span>
                                                                                                                                                                                                                                                                                                                                                    <span>📱 Unique Riders: {uniquePhones}</span>
                                                                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                                                                                {isSuspect && <p className="text-red-700 font-extrabold">🚨 Fraud Alert: Multiple rides from same mobile number!</p>}
                                                                                                                                                                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                                                                                                                                                                              })}
                                                                                                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                                                                                                                          );
                                                                                                                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                                                                                                                          