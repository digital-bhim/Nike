import Image from "next/image";
import Link from "next/link";
import ProductShowcase from "@/components/ProductShowcase";
import { BuyLink } from "@/components/BuyLink";
import { CheckIcon, HeadsetIcon, ShieldIcon, TruckIcon } from "@/components/Icons";
import { products } from "@/lib/products";

const testimonials = [
  { quote: "Really happy with my purchase! The shoes look exactly as I expected, feel comfortable, and go perfectly with my everyday outfits.", name: "Rahul Sharma", label: "Excellent quality" },
  { quote: "I love the design and overall look of these sneakers. They are stylish, comfortable, and easy to pair with different clothes.", name: "Suman Thapa", label: "Great style" },
  { quote: "Got my sneakers at a great price during the offer. The design is amazing, and I'm really satisfied with my purchase.", name: "Aayush Karki", label: "Worth the price" },
  { quote: "These sneakers are perfect for everyday use. Ordering was simple, and the shopping experience was smooth.", name: "Priya Gurung", label: "Comfortable fit" },
  { quote: "Great collection of Nike sneakers. There are different styles to choose from, and I found exactly what I was looking for.", name: "Bikash Tamang", label: "Highly recommended" },
];

const faqs = [
  ["Are all shoe models available in stock?", "We carry a selection of popular styles. Availability can vary by model and size; our representative will confirm your choice by phone after you order."],
  ["How can I choose the correct shoe size?", "Select your preferred size during checkout. If you are unsure, add a note in the location field or discuss sizing with our representative during the confirmation call."],
  ["Do you deliver across Nepal?", "Yes. We offer free delivery across Nepal on this launch offer, subject to service availability in your exact location."],
  ["How long does delivery take?", "Delivery usually takes 2–5 business days in major cities. Remote areas may require additional time."],
  ["What payment methods do you accept?", "This funnel accepts Cash on Delivery only. You pay when your order arrives."],
  ["Can I return or exchange my shoes?", "Eligible unused products in their original packaging may be exchanged. Confirm the applicable terms with our representative before accepting delivery."],
  ["Is the 10% discount permanent?", "No. This is a limited launch offer and may end without notice."],
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#070708] text-white">
      <div className="bg-[#e63946] px-4 py-2 text-center text-xs font-extrabold uppercase tracking-[.18em] text-white">10% launch offer · Free delivery across Nepal</div>
      <header className="section-wrap flex h-20 items-center justify-between">
        <Link href="/" className="font-display text-lg font-black tracking-[-.04em] sm:text-xl">NIKE <span className="text-[#e63946]">PREMIUM</span> STORE</Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/65 md:flex"><a href="#collection">Collection</a><a href="#benefits">Why us</a><a href="#reviews">Reviews</a><a href="#faq">FAQs</a></nav>
        <BuyLink slug={products[0].slug} className="small-button">Order now</BuyLink>
      </header>

      <section className="section-wrap grid min-h-[calc(100svh-7rem)] items-center gap-12 py-16 lg:grid-cols-[.8fr_1.2fr] lg:py-10">
        <div className="relative z-10">
          <p className="kicker">New season · Premium icons</p>
          <h1 className="font-display text-[clamp(3.3rem,8vw,7.5rem)] font-bold leading-[.86] tracking-[-.075em]">OWN THE<br/><span className="text-[#e63946]">MOMENT.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">Five iconic silhouettes. Everyday comfort. Premium style that moves with you—from the street to wherever the day takes you.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="#collection" className="primary-button">Explore the collection</a><BuyLink slug={products[0].slug} className="secondary-button">Buy with cash on delivery</BuyLink></div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-white/55"><span className="flex items-center gap-2"><CheckIcon className="size-4 text-[#e63946]"/>10% off</span><span className="flex items-center gap-2"><CheckIcon className="size-4 text-[#e63946]"/>Free delivery</span><span className="flex items-center gap-2"><CheckIcon className="size-4 text-[#e63946]"/>Pay on arrival</span></div>
        </div>
        <div className="relative min-h-[430px] sm:min-h-[620px] lg:min-h-[720px]">
          <div className="absolute left-[10%] top-[12%] size-[70%] rounded-full bg-[#e63946]/20 blur-[90px]" />
          <div className="absolute inset-0 -rotate-3 overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#111216] shadow-2xl shadow-black/60">
            <Image src="/products/air-jordan-1-studio.png" alt="Black and white Air Jordan 1 sneaker in a premium studio setting" fill priority sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-5 right-0 rounded-2xl border border-white/10 bg-black/75 p-5 backdrop-blur-xl sm:right-[-2rem]"><p className="text-xs font-bold uppercase tracking-[.2em] text-white/45">Launch price</p><p className="mt-1 font-display text-2xl font-bold">From NPR 16,650</p></div>
        </div>
      </section>

      <ProductShowcase />

      <section id="benefits" className="bg-[#f5f5f5] py-24 text-[#222] sm:py-32">
        <div className="section-wrap">
          <p className="kicker !text-[#e63946]">Built for your rotation</p><h2 className="section-title max-w-3xl !text-[#111]">Style that works as hard as you do.</h2>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[{n:"01",t:"All-day comfort",d:"Supportive fits and cushioned designs for daily activities and casual outings."},{n:"02",t:"Iconic Nike style",d:"Recognizable silhouettes that bring a confident finish to almost any outfit."},{n:"03",t:"Quality & durability",d:"Constructed for regular use with practical materials and considered detailing."}].map((item) => <article key={item.n} className="group rounded-[2rem] border border-black/10 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl"><span className="font-display text-sm font-bold text-[#e63946]">{item.n}</span><h3 className="mt-16 font-display text-2xl font-bold">{item.t}</h3><p className="mt-3 leading-7 text-black/55">{item.d}</p></article>)}
          </div>
          <div className="mt-10 text-center"><a href="#collection" className="primary-button">Find your pair</a></div>
        </div>
      </section>

      <section className="section-wrap py-20">
        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {[{I:ShieldIcon,t:"Cash on Delivery",d:"Pay only when it arrives"},{I:TruckIcon,t:"Free Nepal delivery",d:"No hidden delivery fee"},{I:HeadsetIcon,t:"Human confirmation",d:"We call before dispatch"},{I:CheckIcon,t:"Easy ordering",d:"Complete in under a minute"}].map(({I,t,d}) => <div key={t} className="bg-[#0d0e10] p-7"><I className="size-7 text-[#e63946]"/><h3 className="mt-5 font-bold">{t}</h3><p className="mt-1 text-sm text-white/45">{d}</p></div>)}
        </div>
      </section>

      <section id="reviews" className="section-wrap py-20 sm:py-28">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="kicker">Worn. Loved. Repeated.</p><h2 className="section-title max-w-2xl">What customers say.</h2></div><div className="flex gap-1 text-[#e63946]" aria-label="5 out of 5 stars">★★★★★</div></div>
        <div className="mt-12 grid gap-5 lg:grid-cols-6">{testimonials.map((item,index) => <figure key={item.name} className={`rounded-[1.75rem] border border-white/10 bg-white/[.04] p-7 ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}><div className="text-sm tracking-widest text-[#e63946]">★★★★★</div><blockquote className="mt-6 text-lg leading-8 text-white/75">“{item.quote}”</blockquote><figcaption className="mt-7"><strong className="block">{item.name}</strong><span className="text-sm text-white/40">{item.label}</span></figcaption></figure>)}</div>
      </section>

      <section id="faq" className="bg-[#f5f5f5] py-24 text-[#222] sm:py-32"><div className="section-wrap grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="kicker !text-[#e63946]">Need to know</p><h2 className="section-title !text-[#111]">Questions, answered.</h2><p className="mt-5 max-w-sm leading-7 text-black/55">Still unsure? Place your order and our representative will call before anything ships.</p></div><div className="divide-y divide-black/10 border-y border-black/10">{faqs.map(([q,a],i) => <details key={q} className="group py-6" open={i===0}><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold"><span>{q}</span><span className="text-2xl font-light text-[#e63946] group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-4 leading-7 text-black/55">{a}</p></details>)}</div></div></section>

      <section className="section-wrap py-24 sm:py-32"><div className="relative overflow-hidden rounded-[2.5rem] bg-[#e63946] px-7 py-20 text-center sm:px-16"><div className="absolute -left-20 -top-28 size-80 rounded-full border-[50px] border-white/10"/><div className="absolute -bottom-40 -right-20 size-96 rounded-full border-[60px] border-black/10"/><p className="relative text-sm font-black uppercase tracking-[.2em]">Your next favorite pair is here</p><h2 className="relative mx-auto mt-5 max-w-4xl font-display text-4xl font-bold leading-none tracking-[-.05em] sm:text-7xl">Step into something iconic.</h2><p className="relative mx-auto mt-6 max-w-xl text-white/80">Save 10%, get free delivery across Nepal, and pay only when your order arrives.</p><a href="#collection" className="relative mt-9 inline-flex min-h-14 items-center justify-center rounded-full bg-black px-8 font-extrabold text-white transition hover:scale-[1.02]">Shop the collection</a></div></section>

      <footer className="border-t border-white/10"><div className="section-wrap flex flex-col gap-6 py-10 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between"><p className="font-display font-bold text-white">NIKE <span className="text-[#e63946]">PREMIUM</span> STORE</p><p>Cash on Delivery · Free delivery across Nepal</p><p>Independent demo storefront. Nike trademarks belong to their respective owner.</p></div></footer>
    </main>
  );
}
