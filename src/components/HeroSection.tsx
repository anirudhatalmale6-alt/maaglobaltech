"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-primary-800 text-white min-h-[90vh] flex items-center">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "4s" }} />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div className={`transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="flex items-center gap-3 mb-6">
              <Image src="/logo.jpg" alt="MAA Global Tech" width={56} height={56} className="rounded-lg shadow-lg shadow-primary-500/20" />
              <div>
                <span className="text-xs tracking-[0.25em] text-accent font-semibold uppercase">
                  IT Consulting. Solutions. Success.
                </span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] mb-2 whitespace-nowrap">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white">MAA</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary-300 to-accent">Global Tech</span>
            </h1>
            <h2 className={`text-xl sm:text-2xl lg:text-3xl font-bold text-gray-300 mb-6 transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              Technology That Drives <span className="text-white">Business Growth</span>
            </h2>

            <p className={`text-lg text-gray-400 leading-relaxed mb-8 max-w-xl transition-all duration-1000 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              We partner with forward-thinking organizations to deliver innovative
              IT consulting, cloud solutions, and digital transformation services that create measurable impact.
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 mb-10 transition-all duration-1000 delay-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-navy-900 font-bold rounded-lg hover:bg-blue-300 transition-all shadow-lg shadow-accent/20 hover:shadow-accent/40 hover:scale-[1.02]"
              >
                Schedule a Consultation
                <ArrowRight size={18} />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-lg hover:border-accent hover:text-accent transition-all hover:scale-[1.02]"
              >
                Explore Services
              </Link>
            </div>

          </div>

          {/* Right - Consulting Image */}
          <div className={`hidden lg:block relative transition-all duration-1000 delay-500 ${mounted ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-12 scale-95"}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10">
              <Image
                src="/hero-tech.jpg"
                alt="Cloud Technology Solutions"
                width={700}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </section>
  );
}
