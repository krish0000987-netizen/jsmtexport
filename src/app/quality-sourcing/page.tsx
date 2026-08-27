import PageHero from "@/components/PageHero";
import Link from "next/link";
export const metadata = { title: "Quality & Sourcing | JSMT EXPORT" };

const steps = [
  {n:"01", t:"Source", d:"Identify suitable agricultural products and suppliers aligned to buyer needs.", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80"},
  {n:"02", t:"Select", d:"Focus on suitable product quality, appearance and buyer requirements.", img:"https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700&q=80"},
  {n:"03", t:"Inspect", d:"Review product condition and quality considerations before coordination.", img:"https://images.unsplash.com/photo-1512621776952-a57141f2eefd?w=700&q=80"},
  {n:"04", t:"Prepare", d:"Coordinate appropriate handling and packaging requirements.", img:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=700&q=80"},
  {n:"05", t:"Supply", d:"Coordinate supply according to agreed requirements and communication.", img:"https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=700&q=80"},
];

export default function Quality(){
  return (
    <div>
      <PageHero title="Quality Begins at the Source." subtitle="Trust is built before the product moves — through careful sourcing, selection and preparation aligned to buyer specs." image="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=80" breadcrumbs={[{label:"Home",href:"/"},{label:"Quality & Sourcing",href:"/quality-sourcing"}]} />

      <section className="py-14 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-[#C5A253] text-xs tracking-[0.24em] font-bold uppercase">SOURCING PHILOSOPHY</div>
            <h2 className="font-heading text-3xl font-bold text-[#0A1931] mt-2">Focused on suitability, not inflated promises.</h2>
            <p className="mt-3 text-[#0A1931]/60 leading-relaxed">Quality requirements vary by product and buyer — and specifications are confirmed during enquiry. We avoid claiming laboratory certifications or unverified standards; instead we coordinate handling, packaging and supply around what was agreed.</p>
          </div>

          <div className="mt-10 grid md:grid-cols-5 gap-6">
            {steps.map(s=>(
              <div key={s.n} className="group overflow-hidden rounded-2xl bg-white border border-[#0A1931]/10 hover:border-[#C5A253]/30 hover:shadow-lg transition">
                <div className="h-[160px] overflow-hidden relative">
                  <img src={s.img} alt={s.t} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#0A1931] text-[#C5A253] grid place-items-center text-xs font-black border border-[#C5A253]/30">{s.n}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-[#0A1931]">{s.t}</h3>
                  <p className="mt-1 text-sm text-[#0A1931]/60 leading-relaxed">{s.d}</p>
                </div>
                <div className="h-1 bg-gradient-to-r from-[#C5A253] to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            ))}
          </div>

          <div className="mt-10 grid lg:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-[#0A1931] text-white border border-[#C5A253]/20">
              <h3 className="font-heading text-xl font-bold">Quality Commitment</h3>
              <p className="mt-2 text-white/60 text-sm leading-relaxed">Every lot is different. Colour, size, aroma, grade and packing are coordinated per enquiry — please share your specifications so we can align sourcing and supply accordingly. This ensures expectations are clear before dispatch.</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>• No fake certifications displayed</li>
                <li>• No invented lab claims</li>
                <li>• Honest communication of suitability</li>
              </ul>
            </div>
            <div className="p-7 rounded-2xl bg-[#F8F6F1] border border-[#0A1931]/10">
              <h3 className="font-heading font-bold text-[#0A1931]">What to include in your enquiry</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#0A1931]/70">
                <li>• Product & variety required</li>
                <li>• Quantity & preferred packing</li>
                <li>• Quality / grade expectations</li>
                <li>• Destination / location</li>
                <li>• Timeline for supply</li>
              </ul>
              <Link href="/contact" className="mt-5 inline-flex px-6 py-3 bg-[#0A1931] text-white font-bold tracking-widest uppercase text-xs rounded-sm">Send Quality Enquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
