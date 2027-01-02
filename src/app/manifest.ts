import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
      name: "Braj Yatra Ride — Vrindavan & Mathura",
          short_name: "Braj Yatra",
              description: "Fixed-fare E-Rickshaw, Auto & Cab in Vrindavan & Mathura (0% Commission)",
                  start_url: "/driver",
                      display: "standalone",
                          background_color: "#0f172a",
                              theme_color: "#ea580c",
                                  icons: [
                                        { src: "/icon", sizes: "192x192", type: "image/png" },
                                              { src: "/icon", sizes: "512x512", type: "image/png" }
                                                  ]
                                                    };
                                                    }
                                                    