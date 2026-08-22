import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest { return { name:"Quick WhatsApp", short_name:"Quick WA", description:"Open a WhatsApp chat without saving the number.", start_url:"/", display:"standalone", background_color:"#eaf8f0", theme_color:"#20b967", icons:[{ src:"/favicon.svg", sizes:"any", type:"image/svg+xml" }] }; }
