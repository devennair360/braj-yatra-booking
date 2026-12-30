"use client";
import { useState } from "react";
import FeaturedAdSlot from "@/lib/FeaturedAdSlot";

export default function PilgrimFooter({ hi }: { hi: boolean }) {
  const [open, setOpen] = useState(false);

    return (
        <div className="space-y-2 pt-1">
              <FeaturedAdSlot hi={hi} />

                    <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-bold text-slate-800">
                            <div className="bg-white border border-orange-200 p-2 rounded-xl">✅ {hi ? "तय किराया" : "No Bargaining"}</div>
                                    <div className="bg-white border border-orange-200 p-2 rounded-xl">💵 {hi ? "सीधे ड्राइवर को दें" : "Pay Direct"}</div>
                                            <div className="bg-white border border-orange-200 p-2 rounded-xl">🛡️ {hi ? "वेरिफाइड ड्राइवर" : "Verified Drivers"}</div>
                                                  </div>

                                                        <button onClick={() => setOpen(!open)} className="w-full bg-white border border-orange-200 px-3.5 py-2.5 rounded-xl flex justify-between items-center text-xs font-bold text-slate-800">
                                                                <span>ℹ️ {hi ? "कैसे बुक करें और मंदिर गेट नियम" : "How It Works & Temple Gate Guide"}</span>
                                                                        <span>{open ? "▲" : "▼"}</span>
                                                                              </button>
                                                                                    {open && (
                                                                                            <div className="bg-white border border-orange-200 p-3 rounded-xl space-y-1.5 text-xs text-slate-700">
                                                                                                      <p><b>1.</b> {hi ? "अपनी जगह चुनें और तय किराया देखें।" : "Select Pickup & Destination to see fixed fare."}</p>
                                                                                                                <p><b>2.</b> {hi ? "नज़दीकी ड्राइवर तुरंत आपकी राइड स्वीकार करेगा।" : "Nearest verified driver accepts your ride instantly."}</p>
                                                                                                                          <p><b>3.</b> {hi ? "पहुँचने पर सीधे ड्राइवर को Cash या UPI दें।" : "Pay Cash or UPI directly to the driver on drop."}</p>
                                                                                                                                    <p className="text-amber-800 font-bold pt-1">🚧 {hi ? "बांके बिहारी / निधिवन: पुलिस बैरिकेड गेट तक ही गाड़ी जाती है।" : "Banke Bihari / Nidhivan: Vehicles drop up to Police Barricade Gate."}</p>
                                                                                                                                            </div>
                                                                                                                                                  )}

                                                                                                                                                        <div className="flex justify-between items-center bg-white border border-orange-200 px-3.5 py-2.5 rounded-xl text-xs font-bold">
                                                                                                                                                                <a href="tel:112" className="text-red-700">🚨 {hi ? "आपातकालीन पुलिस (112)" : "Emergency SOS (112)"}</a>
                                                                                                                                                                        <a href="/driver" className="text-orange-700 underline">🛺 {hi ? "ड्राइवर लॉगिन ➔" : "Driver Login ➔"}</a>
                                                                                                                                                                              </div>

                                                                                                                                                                                    <div className="bg-orange-100/70 border border-orange-200 p-3 rounded-xl text-center space-y-1">
                                                                                                                                                                                            <p className="text-xs font-extrabold text-orange-900">🙏 {hi ? "राधे राधे • ब्रज धाम यात्रा सेवा" : "Radhe Radhe • Braj Dham Yatra Mobility"}</p>
                                                                                                                                                                                                    <p className="text-[11px] text-slate-700">{hi ? "वृंदावन • मथुरा • गोवर्धन • बरसाना • गोकुल (0% कमीशन)" : "Vrindavan • Mathura • Govardhan • Barsana • Gokul (0% Commission)"}</p>
                                                                                                                                                                                                          </div>
                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                );
                                                                                                                                                                                                                }
                                                                                                                                                                                                                