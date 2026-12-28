"use client";
import {useSettings} from "./site-settings";
export default function Sticky(){const s=useSettings();
const wa=s.whatsapp?"https://wa.me/"+String(s.whatsapp).replace(/\D/g,""):"/contact";
return <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 overflow-hidden rounded-full bg-[#160A2E] text-center text-sm font-black text-white shadow-2xl lg:hidden">
<a className="py-3.5" href="/visit">{s.sticky1||"Visit"}</a><a className="py-3.5" href="/resources">{s.sticky2||"Sermons"}</a>
<a className="py-3.5" href="/prayer">{s.sticky3||"Prayer"}</a><a className="bg-[#E0A458] py-3.5 text-[#160A2E]" target={s.whatsapp?"_blank":undefined} href={wa}>{s.sticky4||"WhatsApp"}</a></nav>}
