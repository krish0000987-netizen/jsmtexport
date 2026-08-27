import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

export const metadata = { title: "About JSMT EXPORT | Rooted in Agriculture. Driven by Trust." };

export default function About(){
  return (
    <div>
      <PageHero title="Rooted in Agriculture. Driven by Trust." subtitle="JSMT EXPORT is an agriculture-focused trading business built on product quality, responsible sourcing and dependable buyer relationships." image="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80" breadcrumbs={[{label:"Home", href:"/"},{label:"About Us", href:"/about-us"}]} />

      <section className="py-16 lg:py-20 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionHeading eyebrow="COMPANY INTRODUCTION" title="Quality-first agricultural trade from Aurangabad." subtitle="We deal in fresh agricultural fruits, farm produce and premium spices — aiming to provide dependable sourcing and professional supply." />
            <p className="mt-6 text-[#0A1931]/65 leading-relaxed">JSMT EXPORT focuses on understanding buyer requirements — product, quantity, packaging and timing — and coordinating sourcing accordingly. Every enquiry is treated with attention to freshness, suitability and clear communication, forming the basis of long-term business relationships.</p>
            <p className="mt-4 text-[#0A1931]/65 leading-relaxed">Operating from New Nandanvan Colony, Near Chandmari Masjid, Aurangabad, Maharashtra, we maintain a customer-centric, product-focused approach — without inflated claims, just honest agricultural trading.</p>
            <div className="mt-6 p-4 rounded-xl bg-[#0A1931] text-white border border-[#C5A253]/20">
              <div className="text-[#C5A253] text-xs tracking-[0.2em] font-bold uppercase">At a glance</div>
              <div className="mt-2 text-sm text-white/70">Phone: <a href="tel:7887669999" className="text-white font-bold">7887669999</a> • Address: New Nandanvan Colony, Near Chandmari Masjid, Aurangabad, Maharashtra, India</div>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-2xl border border-[#0A1931]/10">
              <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=80" alt="Agriculture" className="w-full h-[300px] object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80" alt="fresh" className="h-[200px] w-full object-cover rounded-2xl border border-[#0A1931]/10" />
              <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80" alt="spices" className="h-[200px] w-full object-cover rounded-2xl border border-[#0A1931]/10" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0A1931] relative overflow-hidden">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-white/5 border border-[#C5A253]/20 backdrop-blur">
            <div className="text-[#C5A253] text-xs tracking-[0.24em] font-bold uppercase">Our Vision</div>
            <h3 className="mt-3 font-heading text-2xl font-bold text-white leading-tight">To build a trusted and professional agricultural trading brand known for quality products and dependable business relationships.</h3>
            <div className="mt-4 h-1 w-12 bg-[#C5A253] rounded-full" />
          </div>
          <div className="p-8 rounded-2xl bg-[#C5A253] text-[#0A1931]">
            <div className="text-xs tracking-[0.24em] font-bold uppercase opacity-60">Our Mission</div>
            <ul className="mt-3 space-y-2 text-sm font-medium leading-relaxed">
              <li>• Sourcing quality agricultural products</li>
              <li>• Maintaining product standards</li>
              <li>• Understanding buyer requirements</li>
              <li>• Providing professional coordination</li>
              <li>• Building long-term relationships</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8F6F1]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="VALUES" title="What guides us" centered />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {t:"Trust", d:"Honest dealing and transparent communication.", img:"https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80"},
              {t:"Quality", d:"Product suitability and freshness come first.", img:"https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=600&q=80"},
              {t:"Integrity", d:"Doing what we commit — no inflated claims.", img:"https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80"},
              {t:"Reliability", d:"Coordinated supply with buyer timelines.", img:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80"},
              {t:"Customer Focus", d:"Requirements understood before sourcing.", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80"},
              {t:"Continuous Improvement", d:"Refining sourcing and service with every enquiry.", img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"},
            ].map(v=>(
              <div key={v.t} className="overflow-hidden rounded-2xl bg-white border border-[#0A1931]/10 group hover:shadow-lg transition">
                <div className="h-[180px] overflow-hidden"><img src={v.img} alt={v.t} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" /></div>
                <div className="p-6">
                  <div className="text-[#C5A253] text-xs tracking-[0.2em] font-bold uppercase">VALUE</div>
                  <h3 className="font-heading font-bold text-[#0A1931] text-lg">{v.t}</h3>
                  <p className="mt-1 text-sm text-[#0A1931]/60">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center flex flex-wrap gap-3 justify-center">
            <Link href="/products" className="px-7 py-3 bg-[#0A1931] text-white font-bold tracking-widest uppercase text-xs rounded-sm">View Products</Link>
            <Link href="/contact" className="px-7 py-3 border border-[#0A1931] text-[#0A1931] font-bold tracking-widest uppercase text-xs rounded-sm">Enquire Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
