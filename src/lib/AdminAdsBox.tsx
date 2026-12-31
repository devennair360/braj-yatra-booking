"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type AdRow = { id: string; title_en: string; subtitle_en: string };

export default function AdminAdsBox() {
  const [ads, setAds] = useState<AdRow[]>([]);
    const [tagEn, setTagEn] = useState("Braj Partner • Satvik");
      const [tagHi, setTagHi] = useState("ब्रज सहयोगी • सात्विक");
        const [titleEn, setTitleEn] = useState("");
          const [titleHi, setTitleHi] = useState("");
            const [subEn, setSubEn] = useState("");
              const [subHi, setSubHi] = useState("");
                const [phone, setPhone] = useState("");
                  const [mapQ, setMapQ] = useState("");

                    const load = () => {
                        supabase.from("featured_ads").select("*").order("created_at", { ascending: false }).then(({ data }) => {
                              if (data) setAds(data as AdRow[]);
                                  });
                                    };
                                      useEffect(() => { load(); }, []);

                                        const addAd = async () => {
                                            if (!titleEn || !subEn) return alert("Enter Shop Name & Offer");
                                                await supabase.from("featured_ads").insert({
                                                      tag_en: tagEn, tag_hi: tagHi, title_en: titleEn, title_hi: titleHi || titleEn,
                                                            subtitle_en: subEn, subtitle_hi: subHi || subEn, phone, map_query: mapQ || titleEn
                                                                });
                                                                    setTitleEn(""); setTitleHi(""); setSubEn(""); setSubHi(""); setPhone(""); setMapQ("");
                                                                        load();
                                                                          };

                                                                            const delAd = async (id: string) => {
                                                                                await supabase.from("featured_ads").delete().eq("id", id);
                                                                                    load();
                                                                                      };

                                                                                        return (
                                                                                            <div className="bg-slate-800 p-4 rounded-2xl border border-amber-500/40 space-y-2.5 text-white">
                                                                                                  <p className="font-bold text-sm text-amber-300">🌟 Manage Pilgrim Ads ({ads.length})</p>
                                                                                                        <div className="grid grid-cols-2 gap-1.5 text-xs">
                                                                                                                <input value={tagEn} onChange={(e) => setTagEn(e.target.value)} placeholder="Tag EN" className="p-2 rounded bg-slate-700" />
                                                                                                                        <input value={tagHi} onChange={(e) => setTagHi(e.target.value)} placeholder="Tag HI" className="p-2 rounded bg-slate-700" />
                                                                                                                                <input value={titleEn} onChange={(e) => setTitleEn(e.target.value)} placeholder="Shop Name (EN)*" className="p-2 rounded bg-slate-700" />
                                                                                                                                        <input value={titleHi} onChange={(e) => setTitleHi(e.target.value)} placeholder="दुकान का नाम (हिंदी)" className="p-2 rounded bg-slate-700" />
                                                                                                                                                <input value={subEn} onChange={(e) => setSubEn(e.target.value)} placeholder="Offer/Place (EN)*" className="p-2 rounded bg-slate-700" />
                                                                                                                                                        <input value={subHi} onChange={(e) => setSubHi(e.target.value)} placeholder="ऑफ़र/पता (हिंदी)" className="p-2 rounded bg-slate-700" />
                                                                                                                                                                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit Phone" className="p-2 rounded bg-slate-700" />
                                                                                                                                                                        <input value={mapQ} onChange={(e) => setMapQ(e.target.value)} placeholder="Google Map Place" className="p-2 rounded bg-slate-700" />
                                                                                                                                                                              </div>
                                                                                                                                                                                    <button onClick={addAd} className="w-full bg-amber-500 text-slate-950 font-extrabold py-2 rounded-xl text-xs">+ Publish Live Ad</button>
                                                                                                                                                                                          <div className="space-y-1.5 pt-1">
                                                                                                                                                                                                  {ads.map((a) => (
                                                                                                                                                                                                            <div key={a.id} className="bg-slate-700 p-2 rounded-xl flex justify-between items-center text-xs">
                                                                                                                                                                                                                        <div><p className="font-bold">{a.title_en}</p><p className="text-slate-300">{a.subtitle_en}</p></div>
                                                                                                                                                                                                                                    <button onClick={() => delAd(a.id)} className="bg-red-600 px-2.5 py-1 rounded-lg font-bold">Del</button>
                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                      ))}
                                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                  );
                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                  