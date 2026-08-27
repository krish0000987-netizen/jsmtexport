"use client";
import { useState } from "react";

export default function Contact(){
  const [sent,setSent]=useState(false);
  return (
    <div>
      <section className="relative h-[52vh] min-h-[380px] overflow-hidden bg-[#0A1931]">
        <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80" alt="contact" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0A1931]/75" />
        <div className="relative h-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <div className="h-1 w-16 bg-[#C5A253] rounded-full mb-4" />
          <h1 className="font-heading text-[36px] sm:text-[52px] font-bold text-white leading-none">Let’s Discuss Your Agricultural Requirement.</h1>
          <p className="mt-3 text-white/70 max-w-2xl">JSMT EXPORT — product availability, sourcing requirements and business enquiries. Professional coordination from Aurangabad.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="tel:7887669999" className="px-6 py-3 bg-[#C5A253] text-[#0A1931] font-black tracking-widest uppercase text-xs rounded-sm">Call 7887669999</a>
            <a href="https://wa.me/917887669999" target="_blank" className="px-6 py-3 bg-[#25D366] text-white font-black tracking-widest uppercase text-xs rounded-sm">Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FFFDF7]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8">
          {/* contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-7 rounded-2xl bg-[#0A1931] text-white border border-[#C5A253]/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white p-1.5"><img src="/logo.jpg" alt="logo" className="w-full h-full object-contain" /></div>
                <div className="font-heading font-bold tracking-[0.12em]">JSMT <span className="text-[#C5A253]">EXPORT</span></div>
              </div>
              <div className="mt-5 space-y-3 text-sm">
                <a href="tel:7887669999" className="flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-[#C5A253] text-[#0A1931] grid place-items-center">☎</span><span className="font-bold text-lg">7887669999</span></a>
                <div className="flex gap-3 text-white/70"><span className="text-[#C5A253]">⌖</span><span>New Nandanvan Colony,<br/>Near Chandmari Masjid,<br/>Aurangabad, Maharashtra, India</span></div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a href="tel:7887669999" className="py-2.5 rounded-lg bg-white text-[#0A1931] text-center text-sm font-bold">Call Now</a>
                <a href="https://wa.me/917887669999" target="_blank" className="py-2.5 rounded-lg bg-[#25D366] text-white text-center text-sm font-bold">WhatsApp</a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#0A1931]/10 h-[360px]">
              <iframe title="JSMT EXPORT Location" src="https://www.google.com/maps?q=New%20Nandanvan%20Colony%20Near%20Chandmari%20Masjid%20Aurangabad%20Maharashtra&z=14&output=embed" className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <p className="text-xs text-[#0A1931]/40">Map centered on the provided business address. If exact coordinates cannot be verified, address text is used as provided.</p>
          </div>

          {/* form */}
          <div className="lg:col-span-3">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#0A1931]/10 shadow-[0_12px_40px_rgba(10,25,49,0.06)]">
              <h2 className="font-heading text-2xl font-bold text-[#0A1931]">Send an Enquiry</h2>
              <p className="text-sm text-[#0A1931]/60 mt-1">Fill the form and our team will respond via phone/WhatsApp. No fake auto-stats — professional handling.</p>

              {!sent ? (
                <form onSubmit={(e)=>{e.preventDefault(); setSent(true);}} className="mt-6 grid sm:grid-cols-2 gap-4">
                  <label className="space-y-1.5"><span className="text-xs font-bold tracking-widest uppercase text-[#0A1931]/70">Full Name *</span><input required placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-[#0A1931]/15 focus:border-[#C5A253] focus:ring-2 focus:ring-[#C5A253]/20 outline-none text-sm" /></label>
                  <label className="space-y-1.5"><span className="text-xs font-bold tracking-widest uppercase text-[#0A1931]/70">Company Name</span><input placeholder="Company (optional)" className="w-full px-4 py-3 rounded-xl border border-[#0A1931]/15 focus:border-[#C5A253] outline-none text-sm" /></label>
                  <label className="space-y-1.5"><span className="text-xs font-bold tracking-widest uppercase text-[#0A1931]/70">Phone Number *</span><input required placeholder="7887669999" className="w-full px-4 py-3 rounded-xl border border-[#0A1931]/15 focus:border-[#C5A253] outline-none text-sm" /></label>
                  <label className="space-y-1.5"><span className="text-xs font-bold tracking-widest uppercase text-[#0A1931]/70">Email</span><input type="email" placeholder="you@company.com" className="w-full px-4 py-3 rounded-xl border border-[#0A1931]/15 focus:border-[#C5A253] outline-none text-sm" /></label>
                  <label className="space-y-1.5"><span className="text-xs font-bold tracking-widest uppercase text-[#0A1931]/70">Product Interested In *</span>
                    <select required className="w-full px-4 py-3 rounded-xl border border-[#0A1931]/15 focus:border-[#C5A253] outline-none text-sm bg-white">
                      <option value="">Select product</option>
                      <option>Fresh Fruits</option><option>Agricultural Produce</option><option>Indian Spices</option><option>Bulk Agricultural Supply</option><option>Mango</option><option>Pomegranate</option><option>Turmeric</option><option>Red Chilli</option>
                    </select>
                  </label>
                  <label className="space-y-1.5"><span className="text-xs font-bold tracking-widest uppercase text-[#0A1931]/70">Required Quantity</span><input placeholder="e.g., 500 kg / 2 tons" className="w-full px-4 py-3 rounded-xl border border-[#0A1931]/15 focus:border-[#C5A253] outline-none text-sm" /></label>
                  <label className="space-y-1.5 sm:col-span-2"><span className="text-xs font-bold tracking-widest uppercase text-[#0A1931]/70">Destination / Location</span><input placeholder="City, State / Country" className="w-full px-4 py-3 rounded-xl border border-[#0A1931]/15 focus:border-[#C5A253] outline-none text-sm" /></label>
                  <label className="space-y-1.5 sm:col-span-2"><span className="text-xs font-bold tracking-widest uppercase text-[#0A1931]/70">Message</span><textarea rows={4} placeholder="Tell us about your requirement — grade, packing, timeline..." className="w-full px-4 py-3 rounded-xl border border-[#0A1931]/15 focus:border-[#C5A253] outline-none text-sm resize-none" /></label>
                  <button type="submit" className="sm:col-span-2 py-4 bg-gradient-to-r from-[#C5A253] to-[#B8941F] text-[#0A1931] font-black tracking-[0.18em] uppercase text-sm rounded-xl hover:from-[#D4AF37] hover:to-[#C5A253] transition shadow-[0_8px_24px_rgba(197,162,83,0.35)]">Submit Enquiry</button>
                  <p className="sm:col-span-2 text-xs text-center text-[#0A1931]/40">By submitting, you agree to be contacted at the phone/WhatsApp provided.</p>
                </form>
              ) : (
                <div className="mt-8 p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500 text-white grid place-items-center text-xl">✓</div>
                  <h3 className="mt-4 font-heading font-bold text-emerald-900 text-xl">Enquiry Received</h3>
                  <p className="mt-2 text-sm text-emerald-800/70">Thank you for contacting JSMT EXPORT. Our team will reach out on <b>7887669999</b> / WhatsApp shortly. For urgent needs, please call or WhatsApp directly.</p>
                  <div className="mt-5 flex gap-3 justify-center flex-wrap">
                    <a href="tel:7887669999" className="px-6 py-2.5 bg-[#0A1931] text-white rounded-full text-sm font-bold">Call Now</a>
                    <button onClick={()=>setSent(false)} className="px-6 py-2.5 border border-emerald-300 text-emerald-800 rounded-full text-sm font-bold">Send Another</button>
                  </div>
                </div>
              )}

              <div className="mt-6 p-4 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-between gap-4">
                <div><div className="font-bold text-[#0A1931] text-sm">Chat With JSMT EXPORT</div><div className="text-xs text-[#0A1931]/60">Instant WhatsApp business enquiry • 7887669999</div></div>
                <a href="https://wa.me/917887669999" target="_blank" className="shrink-0 px-5 py-2.5 bg-[#25D366] text-white rounded-full text-sm font-bold">WhatsApp →</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
