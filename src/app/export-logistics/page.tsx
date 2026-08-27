import PageHero from "@/components/PageHero";
import Link from "next/link";
export const metadata = { title: "Export & Logistics | JSMT EXPORT" };

export default function Logistics(){
  return (
    <div>
      <PageHero title="Connecting Agricultural Products With Markets." subtitle="From order requirement to dispatch — professional coordination of product sourcing, packaging and logistics." image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80" breadcrumbs={[{label:"Home",href:"/"},{label:"Export & Logistics",href:"/export-logistics"}]} />

      <section className="py-14 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="text-[#C5A253] text-xs tracking-[0.24em] font-bold uppercase">SUPPLY & LOGISTICS APPROACH</div>
              <h2 className="font-heading text-3xl font-bold text-[#0A1931] mt-2">A clear, coordinated flow — no assumed routes or timelines.</h2>
              <div className="mt-6 relative">
                <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[#C5A253] via-[#C5A253]/30 to-transparent hidden sm:block" />
                {[
                  "Order Requirement",
                  "Product Sourcing",
                  "Quality & Quantity Coordination",
                  "Packaging",
                  "Logistics Coordination",
                  "Dispatch",
                ].map((t,i)=>(
                  <div key={t} className="relative flex gap-4 pb-6 last:pb-0">
                    <div className="hidden sm:grid w-8 h-8 rounded-full bg-[#0A1931] text-[#C5A253] place-items-center text-xs font-black border border-[#C5A253]/30 shrink-0">{i+1}</div>
                    <div className="flex-1 p-4 rounded-xl bg-white border border-[#0A1931]/10">
                      <div className="font-bold text-[#0A1931] text-sm">{t}</div>
                      <div className="text-xs text-[#0A1931]/50 mt-1">Coordinated with buyer communication at every stage.</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#0A1931]/10"><img src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=900&q=80" alt="logistics" className="w-full h-[300px] object-cover" /></div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&q=80" alt="cargo" className="h-[180px] w-full object-cover rounded-2xl border border-[#0A1931]/10" />
                <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80" alt="warehouse" className="h-[180px] w-full object-cover rounded-2xl border border-[#0A1931]/10" />
              </div>
            </div>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {t:"Product Handling", d:"Suitable handling for freshness and appearance."},
              {t:"Packaging Coordination", d:"Packing per buyer requirement — not pre-assumed."},
              {t:"Transportation Coordination", d:"Movement coordinated as per agreed plan."},
              {t:"Dispatch Planning", d:"Timelines discussed and confirmed before dispatch."},
              {t:"Buyer Communication", d:"Updates and coordination through phone/WhatsApp."},
              {t:"No Invented Claims", d:"We do not claim specific ports, routes or partners unless confirmed."},
            ].map(c=>(
              <div key={c.t} className="p-6 rounded-2xl bg-[#0A1931] text-white border border-[#C5A253]/15">
                <div className="w-8 h-0.5 bg-[#C5A253] mb-3" />
                <h3 className="font-bold text-sm tracking-wide">{c.t}</h3>
                <p className="mt-1 text-sm text-white/60">{c.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-[#C5A253] to-[#D4AF37] flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-[#0A1931]"><div className="font-heading font-bold text-lg">Plan a shipment or bulk supply?</div><div className="text-sm opacity-70">Share product, quantity, destination and timeline.</div></div>
            <Link href="/contact" className="px-7 py-3 bg-[#0A1931] text-white font-black tracking-widest uppercase text-xs rounded-sm">Enquire Logistics</Link>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#0A1931] border-t border-[#C5A253]/20">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6 text-white">
          {[
            {h:"Global Maps & Imagery", p:"Cargo trucks, containers, warehouses, ports — professional logistics visuals."},
            {h:"No Fixed Routes", p:"We do not publish assumed shipping routes or delivery times."},
            {h:"Enquiry-Based Coordination", p:"All logistics are coordinated after buyer requirements are confirmed."},
          ].map(i=>(
            <div key={i.h} className="p-5 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[#C5A253] text-xs tracking-widest uppercase font-bold">{i.h}</div>
              <div className="mt-1 text-sm text-white/70">{i.p}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
