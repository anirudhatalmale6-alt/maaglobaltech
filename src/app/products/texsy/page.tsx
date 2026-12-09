import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Users,
  MessageCircle,
  MessagesSquare,
  EyeOff,
  WifiOff,
  ShieldAlert,
  Lock,
  Coffee,
  Wine,
  Hotel,
  Plane,
  Globe,
} from "lucide-react";
import AppStoreBadge from "@/components/AppStoreBadge";
import { APP_STORE_URL } from "@/data/products";

export const metadata = {
  title: "Texsy: Venue-Based Social Discovery | MAA Global Tech",
  description:
    "Texsy is a venue-based social discovery platform developed and owned by MAA Global Tech. Discover and connect with people at the same café, hotel or venue. Now live in New York on the App Store.",
};

const steps = [
  { icon: MapPin, title: "Arrive at a venue", desc: "Open Texsy at a café, bar, hotel or any place you are." },
  { icon: Users, title: "See who's here", desc: "Texsy shows the people who are at the same place as you, right now." },
  { icon: MessageCircle, title: "Say hi", desc: "Start a chat with anyone at your venue in seconds, then meet in person." },
  { icon: MessagesSquare, title: "Keep talking", desc: "Your chats stay with you, even after you leave the place." },
];

const safety = [
  { icon: EyeOff, title: "Hide from discovery", desc: "Stay invisible whenever you want and keep browsing." },
  { icon: WifiOff, title: "Appear offline", desc: "Chat on your own terms, when it suits you." },
  { icon: ShieldAlert, title: "Block & report", desc: "Block or report anyone, anytime, in one tap." },
  { icon: Lock, title: "Your location, your choice", desc: "Your exact location is never shown to other people." },
];

const places = [
  { icon: Coffee, label: "Coffee shops" },
  { icon: Wine, label: "Bars & rooftops" },
  { icon: Hotel, label: "Hotels & lobbies" },
  { icon: Plane, label: "Airport lounges" },
];

export default function TexsyPage() {
  return (
    <>
      {/* Hero, in Texsy's own black & crimson */}
      <section className="relative overflow-hidden bg-[#0b0b0d] text-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#b91c2e]/25 blur-3xl" />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <nav className="text-sm text-gray-400 flex flex-wrap gap-1">
              <Link href="/" className="hover:text-white">Home</Link> /
              <Link href="/products/" className="hover:text-white">Products &amp; Innovation</Link> /
              <span className="text-white">Texsy</span>
            </nav>
            <p className="mt-6 inline-block rounded-full border border-white/15 px-4 py-1.5 text-xs text-gray-300">
              A proprietary technology product of MAA Global Tech
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Image src="/products/texsy/texsy-icon.png" alt="Texsy app icon" width={80} height={80} className="rounded-2xl" />
              <div>
                <p className="text-[#e0364a] font-semibold text-xs tracking-[0.3em] uppercase">Driven by connection</p>
                <h1 className="text-4xl sm:text-5xl font-bold">Texsy</h1>
              </div>
            </div>
            <p className="mt-6 text-3xl sm:text-4xl font-bold leading-tight text-balance">
              The people worth meeting are already <span className="text-[#e0364a]">in the room.</span>
            </p>
            <p className="mt-5 text-lg text-gray-300 leading-relaxed max-w-xl">
              Texsy shows you who is at the same café, bar, hotel or venue as you, right now. No endless swiping
              through a whole city: just real people at the same place, ready to say hi.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AppStoreBadge href={APP_STORE_URL} />
              <a
                href="https://texsy.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#b91c2e] px-6 py-3 font-semibold hover:bg-[#d4243a] transition-colors"
              >
                <Globe size={18} /> Visit texsy.app
              </a>
            </div>
            <p className="mt-5 text-sm text-gray-400">
              Now live in New York &middot; iPhone today, Android coming soon &middot; 18+ only &middot; Free to join
            </p>
          </div>
          <div className="flex justify-center gap-4 sm:gap-6">
            <Image src="/products/texsy/screen-1.jpg" alt="Texsy: meet people here, right now" width={600} height={1300} priority className="w-40 sm:w-60 h-auto rounded-3xl shadow-2xl shadow-black/60" />
            <Image src="/products/texsy/screen-2.jpg" alt="Texsy: no swiping, real people nearby" width={600} height={1300} priority className="w-40 sm:w-60 h-auto rounded-3xl shadow-2xl shadow-black/60 mt-12" />
          </div>
        </div>
      </section>

      {/* The idea */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary-500 font-semibold text-sm tracking-widest uppercase mb-3">Why MAA Global Tech built Texsy</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 text-balance">
            Most apps show you a whole city. Texsy shows you the room you&apos;re in.
          </h2>
          <p className="mt-5 text-lg text-gray-500 leading-relaxed">
            Most social apps connect you with people who could be miles away, and the conversation rarely turns
            into a real meeting. Texsy works the other way round: it only shows people at the same physical place as you, at
            the same moment. You already share a spot, so saying hi and meeting in person is easy.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {places.map((p) => (
              <div key={p.label} className="flex flex-col items-center gap-2 rounded-xl border border-gray-100 p-5">
                <p.icon size={28} className="text-primary-500" />
                <span className="text-sm font-medium text-navy-800">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-primary-500 font-semibold text-sm tracking-widest uppercase mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-800">Four simple steps</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-8 border border-gray-100 text-center">
                <div className="w-16 h-16 rounded-full bg-[#b91c2e]/10 flex items-center justify-center mx-auto mb-5">
                  <s.icon size={28} className="text-[#b91c2e]" />
                </div>
                <h3 className="text-lg font-bold text-navy-800 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screens */}
      <section className="section-padding bg-[#0b0b0d] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#e0364a] font-semibold text-sm tracking-widest uppercase mb-3">Inside the app</p>
            <h2 className="text-3xl sm:text-4xl font-bold">See Texsy in action</h2>
          </div>
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:overflow-visible">
            {[1, 2, 3, 4, 5].map((n) => (
              <Image
                key={n}
                src={`/products/texsy/screen-${n}.jpg`}
                alt={`Texsy app screenshot ${n}`}
                width={600}
                height={1300}
                className="w-48 shrink-0 snap-center lg:w-full h-auto rounded-2xl"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-primary-500 font-semibold text-sm tracking-widest uppercase mb-3">Privacy &amp; safety</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-800">You&apos;re always in control</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {safety.map((s) => (
              <div key={s.title} className="p-8 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all">
                <s.icon size={28} className="text-primary-500 mb-4" />
                <h3 className="font-bold text-navy-800 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-[#0b0b0d] via-[#2a0a10] to-[#b91c2e] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold">Stop swiping through a city. Meet the room.</h2>
          <p className="mt-4 text-gray-200 text-lg">Download Texsy free on the App Store. Now live in New York.</p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <AppStoreBadge href={APP_STORE_URL} />
            <a href="https://texsy.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold hover:underline">
              texsy.app <ArrowRight size={18} />
            </a>
          </div>
          <p className="mt-10 text-sm text-gray-300">Developed as a digital product initiative of MAA Global Tech.</p>
          <Link href="/products/" className="mt-4 inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white">
            <ArrowLeft size={16} /> Products &amp; Innovation
          </Link>
        </div>
      </section>
    </>
  );
}
