export const VEHS = [
      { id: "e_rickshaw", label: "🛺 E-Rickshaw (4 Seats)", gate: "Vidyapeeth Barricade (250m walk)" },
        { id: "auto", label: "🚕 Auto Rickshaw (3 Seats)", gate: "Harinikunj Crossing (400m walk)" },
          { id: "sedan", label: "🚗 AC Sedan (4 Seats)", gate: "Multi-Level Parking / Sunrakh Rd" },
            { id: "suv", label: "🚙 SUV Innova (7 Seats)", gate: "Multi-Level Parking / Sunrakh Rd" },
              { id: "traveller", label: "🚐 Tempo Traveller (17 Seats)", gate: "Chhatikara / Rukmini Vihar Parking" }
              ];

              const COORDS: Record<string, [number, number]> = {
                "Banke Bihari": [27.5804, 77.6908], "Prem Mandir": [27.5718, 77.6722],
                  "ISKCON": [27.5739, 77.6778], "Nidhivan": [27.5819, 77.6989],
                    "Chhatikara": [27.5625, 77.6485], "Mathura Junction": [27.4764, 77.6728],
                      "Janmabhoomi": [27.5048, 77.6698], "Bus Stand": [27.4882, 77.6754],
                        "Govardhan": [27.4975, 77.4648], "Barsana": [27.6478, 77.3765]
                        };

                        export function calcRoadKm(a: string, b: string): number {
                          const findC = (t: string) => Object.entries(COORDS).find(([k]) => t.includes(k))?.[1];
                            const c1 = findC(a), c2 = findC(b);
                              if (!c1 || !c2) return a && b && a !== b ? 6 : 2;
                                const R = 6371, dLat = (c2[0] - c1[0]) * Math.PI / 180, dLon = (c2[1] - c1[1]) * Math.PI / 180;
                                  const x = Math.sin(dLat / 2) ** 2 + Math.cos(c1[0] * Math.PI / 180) * Math.cos(c2[0] * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
                                    return Math.max(2, Math.round(R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)) * 1.35 * 10) / 10);
                                    }
export function ringLoud(r?: { quoted_fare?: number; pickup_text?: string; drop_text?: string }, voiceOn = true) {
    try {
        const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
            [784, 1175].forEach((freq, i) => {
                  const osc = ctx.createOscillator();
                        osc.type = "sawtooth"; osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.16);
                              osc.connect(ctx.destination); osc.start(ctx.currentTime + i * 0.16); osc.stop(ctx.currentTime + i * 0.16 + 0.14);
                                  });
                                      navigator.vibrate?.([500, 150, 500, 150, 500]);
                                          if (voiceOn && typeof window !== "undefined" && "speechSynthesis" in window) {
                                                const text = r?.pickup_text
                                                        ? `नई बुकिंग आई है! ${r.pickup_text} से ${r.drop_text}, किराया ${r.quoted_fare} रुपये`
                                                                : "नई बुकिंग अलर्ट चालू है";
                                                                      setTimeout(() => {
                                                                              window.speechSynthesis.cancel();
                                                                                      const msg = new SpeechSynthesisUtterance(text);
                                                                                              msg.lang = "hi-IN"; msg.rate = 0.95;
                                                                                                      window.speechSynthesis.speak(msg);
                                                                                                            }, 400);
                                                                                                                }
                                                                                                                    if (r && typeof Notification !== "undefined" && Notification.permission === "granted") {
                                                                                                                          new Notification("New Ride • ₹" + r.quoted_fare, { body: r.pickup_text + " ➔ " + r.drop_text });
                                                                                                                              }
                                                                                                                                } catch {}
                                                                                                                                }


    
        
            
                  
                        
                              
                                  
                                      
                                          
                                                
                                                      
                                                              
                                                                    
                                                                          
                                                                                
                                                                                      
                                                                                          
                                                                                              
                                                                                                    
                                                                                                        
                                                                                                          
                                                                                                          


    
         
            
                  
                        
                              
                                  
                                      
                                          
                                                
                                                    
                                                    
                                                      
export const OUTSTATION_ROUTES: Record<string, { km: number; sedan: number; suv: number; traveller: number }> = {
    "Agra (Taj Mahal / Cantt)": { km: 65, sedan: 1600, suv: 2300, traveller: 3800 },
      "Noida / Greater Noida": { km: 145, sedan: 2900, suv: 4200, traveller: 6800 },
        "Delhi / IGI Airport": { km: 165, sedan: 3300, suv: 4700, traveller: 7500 },
          "Gurugram / Faridabad": { km: 155, sedan: 3100, suv: 4500, traveller: 7200 },
            "Aligarh": { km: 65, sedan: 1600, suv: 2300, traveller: 3800 },
              "Jaipur": { km: 235, sedan: 4600, suv: 6500, traveller: 10500 }
              };
