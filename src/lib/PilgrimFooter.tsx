"use client";

export default function PilgrimFooter({ hi }: { hi: boolean }) {
  return (
      <div className="space-y-2 pt-1">
            <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-bold text-slate-800">
                    <div className="bg-white border border-orange-200 p-2 rounded-xl">✅ {hi ? "तय किराया" : "No Bargaining"}</div>
                            <div className="bg-white border border-orange-200 p-2 rounded-xl">💵 {hi ? "सीधे ड्राइवर को दें" : "Pay Direct"}</div>
                                    <div className="bg-white border border-orange-200 p-2 rounded-xl">🛡️ {hi ? "वेरिफाइड ड्राइवर" : "Verified Drivers"}</div>
                                          </div>
                                                <div className="flex justify-between items-center bg-white border border-orange-200 px-3.5 py-2.5 rounded-xl text-xs font-bold">
                                                        <a href="tel:112" className="text-red-700">🚨 {hi ? "आपातकालीन पुलिस (112)" : "Emergency SOS (112)"}</a>
                                                                <a href="/driver" className="text-orange-700 underline">🛺 {hi ? "ड्राइवर लॉगिन ➔" : "Driver Login ➔"}</a>
                                                                      </div>
                                                                          </div>
                                                                            );
                                                                            }
                                                                            