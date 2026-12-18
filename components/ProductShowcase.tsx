"use client";

import Image from "next/image";
import { useState } from "react";
import { money, products } from "@/lib/products";
import { CheckIcon } from "./Icons";
import { BuyLink } from "./BuyLink";

export default function ProductShowcase() {
  const [selected, setSelected] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const product = products[selected];
  const showPrevious = () => setSelected((current) => (current - 1 + products.length) % products.length);
  const showNext = () => setSelected((current) => (current + 1) % products.length);

  return (
    <section id="collection" className="section-wrap py-24 sm:py-32">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="kicker">The collection</p><h2 className="section-title max-w-2xl">Five icons. One hard choice.</h2></div>
        <p className="max-w-md text-white/55">Choose your pair, set the quantity, and order in under a minute. No card required.</p>
      </div>
      <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-[#101114] shadow-[0_35px_100px_rgba(0,0,0,.35)] lg:grid-cols-[1.15fr_.85fr]">
        <div className="bg-[radial-gradient(circle_at_65%_25%,#303543_0%,#17191f_42%,#0b0c0f_100%)] p-4 sm:p-7 lg:p-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black shadow-2xl shadow-black/40">
            <div className="absolute inset-x-0 top-0 bottom-[4.6rem] bg-[radial-gradient(circle_at_65%_25%,#232731_0%,#0a0b0e_65%)] p-2 sm:p-3">
              <Image key={product.slug} src={product.image} alt={product.name} fill priority sizes="(max-width:1024px) 100vw, 58vw" className="gallery-image object-cover" />
            </div>
            <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/65 px-3 py-2 text-[.65rem] font-black uppercase tracking-[.16em] backdrop-blur-md sm:left-5 sm:top-5 sm:px-4 sm:text-xs">10% launch offer</div>
            <div className="absolute inset-x-0 bottom-0 flex h-[4.6rem] items-center justify-between gap-4 border-t border-white/10 bg-[#0c0d10] px-4 sm:px-5">
              <div><p className="text-[.65rem] font-bold uppercase tracking-[.2em] text-white/60">Featured model</p><p className="mt-1 font-display text-lg font-bold sm:text-2xl">{product.name}</p></div>
              <span className="rounded-full border border-white/15 bg-black/55 px-3 py-2 text-xs font-bold tabular-nums backdrop-blur-md">{String(selected + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</span>
            </div>
            <button type="button" onClick={showPrevious} aria-label="Previous product" className="gallery-arrow left-3 sm:left-4">‹</button>
            <button type="button" onClick={showNext} aria-label="Next product" className="gallery-arrow right-3 sm:right-4">›</button>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2 sm:mt-4 sm:gap-3" role="list" aria-label="Choose a sneaker model">
            {products.map((item, index) => (
              <button key={item.slug} type="button" role="listitem" onClick={() => setSelected(index)} aria-label={`View ${item.name}`} aria-current={selected === index ? "true" : undefined} className={`group relative aspect-[4/3] min-w-0 overflow-hidden rounded-lg border-2 bg-black transition sm:rounded-xl ${selected === index ? "border-[#e63946] shadow-[0_0_0_2px_#e6394640]" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <Image src={item.image} alt="" fill sizes="(max-width:640px) 18vw, 110px" className="object-cover transition duration-300 group-hover:scale-105" />
                <span className={`absolute inset-x-0 bottom-0 h-1 bg-[#e63946] transition-transform ${selected === index ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
          <p className="kicker">{product.eyebrow}</p>
          <h3 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{product.name}</h3>
          <p className="mt-5 text-lg leading-8 text-white/60">{product.description}</p>
          <ul className="mt-7 space-y-3 text-white/80">
            {["All-day comfort", "Iconic Nike style", "Quality, durable construction"].map((benefit) => <li key={benefit} className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-full bg-[#e63946] text-white"><CheckIcon className="size-4" /></span>{benefit}</li>)}
          </ul>
          <div className="mt-9 flex items-end gap-4"><span className="font-display text-3xl font-bold sm:text-4xl">{money(product.price)}</span><span className="pb-1 text-lg text-white/40 line-through">{money(product.regularPrice)}</span></div>
          <p className="mt-2 text-sm font-semibold text-[#ff6673]">Free delivery across Nepal</p>
          <div className="mt-8 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[.03] p-3">
            <span className="pl-2 text-sm font-semibold text-white/65">Quantity</span>
            <div className="flex items-center gap-1"><button className="quantity-button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button><span className="w-10 text-center font-bold">{quantity}</span><button className="quantity-button" onClick={() => setQuantity((q) => Math.min(10, q + 1))} aria-label="Increase quantity">+</button></div>
          </div>
          <div className="mt-4 flex justify-between px-2 text-sm"><span className="text-white/50">Order total</span><strong>{money(product.price * quantity)}</strong></div>
          <BuyLink slug={product.slug} quantity={quantity} className="primary-button mt-7 w-full">Order now — pay on delivery</BuyLink>
          <p className="mt-4 text-center text-xs text-white/40">You’ll review your order before submitting.</p>
        </div>
      </div>
    </section>
  );
}
