"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckIcon } from "@/components/Icons";
import { money } from "@/lib/products";

export default function ThankYouContent() {
  const params = useSearchParams();
  const orderId = params.get("orderId") || "Confirmed";
  const product = params.get("product") || "Nike Premium Sneakers";
  const quantity = Math.max(1, Number.parseInt(params.get("quantity") || "1", 10) || 1);
  const total = Math.max(0, Number(params.get("total")) || 0);

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#070708] px-4 py-12 text-white">
      <div className="absolute left-1/2 top-[-18rem] size-[34rem] -translate-x-1/2 rounded-full bg-[#e63946]/25 blur-[120px]"/>
      <section className="relative w-full max-w-2xl overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#111216] p-7 shadow-2xl sm:p-12">
        <div className="grid size-16 place-items-center rounded-full bg-[#e63946]"><CheckIcon className="size-9"/></div>
        <p className="mt-8 text-xs font-black uppercase tracking-[.2em] text-[#ff6673]">Order {orderId}</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-.05em] sm:text-6xl">Thank you for your order!</h1>
        <p className="mt-5 text-lg leading-8 text-white/55">We’ve received your order. Our sales representative will call you soon to confirm your order.</p>
        <div className="mt-9 rounded-2xl border border-white/10 bg-white/[.04] p-6"><div className="flex justify-between gap-5 border-b border-white/10 pb-4"><span className="text-white/45">Product ordered</span><strong className="text-right">{product}</strong></div><div className="flex justify-between gap-5 border-b border-white/10 py-4"><span className="text-white/45">Quantity</span><strong>{quantity}</strong></div><div className="flex justify-between gap-5 border-b border-white/10 py-4"><span className="text-white/45">Payment method</span><strong>Cash On Delivery</strong></div><div className="flex justify-between gap-5 pt-4 text-lg"><span className="font-bold">Total price</span><strong className="text-[#ff6673]">{money(total)}</strong></div></div>
        <p className="mt-5 text-sm text-white/40">A confirmation email has been sent to the address provided at checkout.</p>
        <Link href="/" className="primary-button mt-8 w-full sm:w-auto">Back to home</Link>
      </section>
    </main>
  );
}
