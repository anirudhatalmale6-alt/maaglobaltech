"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function AnimatedHero({
  label,
  titleWhite,
  titleGradient,
  imageSrc,
  imageAlt,
  children,
}: {
  label: string;
  titleWhite: string;
  titleGradient: string;
  imageSrc?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-primary-800 text-white">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className={`grid ${imageSrc ? "lg:grid-cols-2 gap-12 items-center" : ""}`}>
          <div className={`${imageSrc ? "" : "max-w-3xl"} transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">{label}</p>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
              {titleWhite}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary-300">
                {titleGradient}
              </span>
            </h1>
            <div className={`transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              {children}
            </div>
          </div>
          {imageSrc && (
            <div className={`hidden lg:block transition-all duration-1000 delay-500 ${mounted ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-12 scale-95"}`}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10">
                <Image
                  src={imageSrc}
                  alt={imageAlt || ""}
                  width={600}
                  height={400}
                  className="object-cover w-full h-[360px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-navy-900/20" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
