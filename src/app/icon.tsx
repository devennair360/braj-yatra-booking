import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
      (
            <div style={{ background: "#ea580c", width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white", borderRadius: 96 }}>
                    <div style={{ fontSize: 180 }}>🛺</div>
                            <div style={{ fontSize: 64, fontWeight: 900, marginTop: 10 }}>BRAJ YATRA</div>
                                  </div>
                                      ),
                                          { ...size }
                                            );
                                            }
                                            