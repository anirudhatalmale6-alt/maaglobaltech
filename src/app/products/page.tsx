import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Smartphone } from "lucide-react";
import AnimatedHero from "@/components/AnimatedHero";
import { products } from "@/data/products";

export const metadata = {
  title: "Products & Innovation | MAA Global Tech",
  description:
    "Proprietary technology products developed and owned by MAA Global Tech Inc, including Texsy, a venue-based social discovery platform.",
};

export default function ProductsPage() {
  return (
    <>
      <AnimatedHero label="Products & Innovation" titleWhite="Innovation Beyond" titleGradient="IT Services">
        <p className="text-lg text-gray-300 leading-relaxed">
          Alongside IT consulting, technology solutions, software development and IT staffing, MAA Global Tech
          builds its own digital products. They show our product innovation and software development capabilities
          in action.
        </p>
      </AnimatedHero>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto space-y-10">
          {products.map((p) => (
            <div
              key={p.slug}
              className="grid lg:grid-cols-5 gap-10 items-center rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-sm hover:shadow-xl hover:shadow-primary-100/40 transition-shadow"
            >
              <div className="lg:col-span-3">
                <div className="flex items-center gap-4">
                  <Image src={p.icon} alt={`${p.name} app icon`} width={72} height={72} className="rounded-2xl shadow-md" />
                  <div>
                    <p className="text-primary-500 font-semibold text-xs tracking-widest uppercase">{p.category}</p>
                    <h2 className="text-3xl font-bold text-navy-800">{p.name}</h2>
                  </div>
                </div>
                <p className="mt-5 text-xl font-semibold text-navy-800">{p.tagline}</p>
                <p className="mt-3 text-gray-500 leading-relaxed">{p.summary}</p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-4 py-1.5 font-medium text-primary-600">
                    <MapPin size={14} /> {p.status}
                  </span>
                  {p.platforms.map((pl) => (
                    <span key={pl} className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-4 py-1.5 text-gray-600">
                      <Smartphone size={14} /> {pl}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/products/${p.slug}/`}
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white font-bold rounded-lg hover:bg-primary-600 transition-colors shadow-md shadow-primary-500/20"
                >
                  Explore {p.name} <ArrowRight size={18} />
                </Link>
              </div>
              <div className="lg:col-span-2 flex justify-center gap-4">
                <Image src={`/products/${p.slug}/screen-1.jpg`} alt={`${p.name} screenshot`} width={600} height={1300} className="w-40 sm:w-48 h-auto rounded-2xl shadow-xl" />
                <Image src={`/products/${p.slug}/screen-4.jpg`} alt={`${p.name} screenshot`} width={600} height={1300} className="w-40 sm:w-48 h-auto rounded-2xl shadow-xl mt-10" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
