import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = { title: "FAQ | JSMT EXPORT" };

const faqs = [
  {q:"What products does JSMT EXPORT deal in?", a:"We deal in agricultural fruits, farm produce and premium Indian spices — including seasonal fruits and bulk agricultural products. Categories are shown on our Products pages; availability is confirmed on enquiry."},
  {q:"Can I enquire about bulk quantities?", a:"Yes. Buyers can contact us with product, quantity, packing and destination requirements. We coordinate sourcing and supply accordingly."},
  {q:"How can I check product availability?", a:"Contact us directly via phone (7887669999), WhatsApp or the enquiry form. Current availability and seasonal products are confirmed at the time of enquiry."},
  {q:"Can I request a quotation?", a:"Yes. Enquiries can be submitted through the contact form or via phone/WhatsApp. Please include product, quantity, packing and location so we can respond appropriately."},
  {q:"Do you handle agricultural sourcing requirements?", a:"Yes — requirements can be discussed directly with us. Share your product specifications, quality expectations and timelines; we will coordinate sourcing and communication."},
  {q:"How do I contact JSMT EXPORT?", a:"Phone: 7887669999 • WhatsApp: 7887669999 • Address: New Nandanvan Colony, Near Chandmari Masjid, Aurangabad, Maharashtra, India. You can also use the contact form."},
];

export default function FAQ(){
  return (
    <div>
      <PageHero title="Frequently Asked Questions" subtitle="Answers for product enquiries, bulk quantities, availability, quotations and how to reach JSMT EXPORT." image="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80" breadcrumbs={[{label:"Home",href:"/"},{label:"FAQ",href:"/faq"}]} />

      <section className="py-14 bg-[#FFFDF7]">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4">
            {faqs.map(f=>(
              <details key={f.q} className="group p-6 rounded-2xl bg-white border border-[#0A1931]/10 open:border-[#C5A253]/30 open:shadow-lg transition">
                <summary className="list-none flex items-start justify-between gap-4 cursor-pointer">
                  <h3 className="font-heading font-bold text-[#0A1931] text-[17px] leading-tight">{f.q}</h3>
                  <span className="shrink-0 w-8 h-8 rounded-full border border-[#C5A253]/30 grid place-items-center text-[#C5A253] group-open:rotate-45 transition">+</span>
                </summary>
                <p className="mt-3 text-sm text-[#0A1931]/60 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 p-7 rounded-2xl bg-[#0A1931] border border-[#C5A253]/20 text-white text-center">
            <h3 className="font-heading text-2xl font-bold">Start a Product Enquiry</h3>
            <p className="mt-2 text-white/60 text-sm">Professional sourcing, reliable communication — talk to JSMT EXPORT.</p>
            <div className="mt-5 flex flex-wrap gap-3 justify-center">
              <a href="tel:7887669999" className="px-7 py-3 bg-[#C5A253] text-[#0A1931] font-black tracking-widest uppercase text-xs rounded-sm">Call 7887669999</a>
              <a href="https://wa.me/917887669999" target="_blank" className="px-7 py-3 bg-[#25D366] text-white font-black tracking-widest uppercase text-xs rounded-sm">WhatsApp Us</a>
              <Link href="/contact" className="px-7 py-3 border border-white/20 text-white font-black tracking-widest uppercase text-xs rounded-sm">Contact Form</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
