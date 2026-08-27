import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = { title: "Fresh Fruits | JSMT EXPORT — Nature's Freshness, Carefully Sourced" };

const fruits = [
  {name:"Mango", img:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=700&q=80", season:"Apr — Jul", appearance:"Golden-yellow, aromatic, firm-to-soft as per stage"},
  {name:"Pomegranate", img:"https://images.unsplash.com/photo-1615484477778-ca3b03c8c8d7?w=700&q=80", season:"Year-round (peak Oct–Feb)", appearance:"Deep red arils, glossy skin"},
  {name:"Grapes", img:"https://images.unsplash.com/photo-1596364555484-47e6ddac53ca?w=700&q=80", season:"Dec — Apr", appearance:"Plump, uniform bunches"},
  {name:"Orange / Citrus", img:"https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?w=700&q=80", season:"Nov — Feb", appearance:"Bright orange, juicy segments"},
  {name:"Banana", img:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700&q=80", season:"Year-round", appearance:"Even colour, stage coordinated"},
  {name:"Papaya", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80", season:"Year-round", appearance:"Orange flesh, tropical aroma"},
  {name:"Guava", img:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=700&q=80", season:"Aug — Mar", appearance:"Pale green to yellow, fragrant"},
  {name:"Apple", img:"https://images.unsplash.com/photo-1568702846914-96b305d2aa34?w=700&q=80", season:"Seasonal / Stored", appearance:"Crisp, variety per availability"},
];

export default function FreshFruits(){
  return (
    <div>
      <PageHero title="Nature's Freshness, Carefully Sourced." subtitle="Fresh fruits for professional buyers — selection focused on freshness, appearance and buyer specifications. Availability confirmed on enquiry." image="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920&q=80" breadcrumbs={[{label:"Home",href:"/"},{label:"Fresh Fruits",href:"/fresh-fruits"}]} />

      <section className="py-14 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-full bg-[#0A1931] text-white font-bold tracking-widest uppercase">Fresh • Seasonal • Enquire for Availability</span>
            <span className="px-3 py-1.5 rounded-full border border-[#0A1931]/15 text-[#0A1931]/60">No fixed availability claims — contact for current lots</span>
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {fruits.map(f=>(
              <div key={f.name} className="group overflow-hidden rounded-2xl bg-white border border-[#0A1931]/10 hover:border-[#C5A253]/30 hover:shadow-lg transition flex flex-col sm:flex-row">
                <div className="sm:w-[42%] h-[220px] sm:h-auto overflow-hidden shrink-0">
                  <img src={f.img} alt={f.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-6 flex-1">
                  <h3 className="font-heading text-xl font-bold text-[#0A1931]">{f.name}</h3>
                  <div className="mt-2 space-y-1.5 text-sm text-[#0A1931]/60">
                    <div><span className="font-bold text-[#0A1931]">Appearance:</span> {f.appearance}</div>
                    <div><span className="font-bold text-[#0A1931]">Seasonal availability (indicative):</span> {f.season}</div>
                    <div className="text-xs italic">Packaging & quantity coordinated per buyer requirement.</div>
                  </div>
                  <Link href="/contact" className="mt-4 inline-flex px-5 py-2.5 bg-[#C5A253] text-[#0A1931] text-xs font-black tracking-widest uppercase rounded-sm hover:bg-[#D4AF37] transition">Check Availability</Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#0A1931] text-white border border-[#C5A253]/20 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-[#C5A253] text-xs tracking-[0.24em] font-bold uppercase">Need a specific fruit or bulk quantity?</div>
              <div className="font-heading text-xl font-bold mt-1">Talk to JSMT EXPORT for current availability.</div>
            </div>
            <div className="flex gap-3">
              <a href="tel:7887669999" className="px-6 py-3 bg-[#C5A253] text-[#0A1931] font-black tracking-widest uppercase text-xs rounded-sm">Call 7887669999</a>
              <Link href="/contact" className="px-6 py-3 border border-white/20 text-white font-black tracking-widest uppercase text-xs rounded-sm">Enquire Now</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
