import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vighnaharta Ortho & Neurocare, Latur",
    short_name: "Vighnaharta",
    description: "Orthopedic & Joint Care and Paediatric Neurology & Rehabilitation in Latur.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#102c4a",
  };
}
