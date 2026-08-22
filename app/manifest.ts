import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest { return {
  id:"/", name:"Quick WhatsApp", short_name:"Quick WA",
  description:"Open a WhatsApp chat without saving the number.",
  start_url:"/", scope:"/", display:"standalone",
  background_color:"#eaf8f0", theme_color:"#20b967",
  icons:[
    { src:"/icon-192.png", sizes:"192x192", type:"image/png", purpose:"any" },
    { src:"/icon-512.png", sizes:"512x512", type:"image/png", purpose:"any" },
    { src:"/icon-maskable-512.png", sizes:"512x512", type:"image/png", purpose:"maskable" }
  ]
}; }
