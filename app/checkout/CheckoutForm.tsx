"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getProduct, money } from "@/lib/products";
import { CheckIcon, ShieldIcon, TruckIcon } from "@/components/Icons";

export default function CheckoutForm() {
  const params = useSearchParams();
  const router = useRouter();
  const product = useMemo(() => getProduct(params.get("product")), [params]);
  const initialQuantity = Math.min(10, Math.max(1, Number.parseInt(params.get("quantity") || "1", 10) || 1));
  const [quantity, setQuantity] = useState(initialQuantity);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true); setError(""); setFieldErrors({});
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, productSlug: product.slug, quantity }) });
      const data = await response.json();
      if (!response.ok) { setFieldErrors(data.fields || {}); throw new Error(data.error || "Order submission failed."); }
      const query = new URLSearchParams({ orderId: data.order.orderId, product: data.order.productName, quantity: String(data.order.quantity), total: String(data.order.totalPrice) });
      router.push(`/thank-you?${query}`);
    } catch (submitError) { setError(submitError instanceof Error ? submitError.message : "Order submission failed."); setSubmitting(false); }
  }

  const FieldError = ({ name }: { name: string }) => fieldErrors[name] ? <p className="mt-1 text-sm font-semibold text-[#c62835]">{fieldErrors[name]}</p> : null;
  return (
    <main className="min-h-screen bg-[#f5f5f5] text-[#222]">
      <header className="border-b border-black/10 bg-white"><div className="section-wrap flex h-20 items-center justify-between"><Link href="/" className="font-display text-lg font-black">NIKE <span className="text-[#e63946]">PREMIUM</span> STORE</Link><span className="flex items-center gap-2 text-sm font-bold"><ShieldIcon className="size-5 text-[#e63946]"/>Secure checkout</span></div></header>
      <div className="section-wrap py-10 sm:py-16"><Link href="/#collection" className="text-sm font-bold text-black/50 hover:text-black">‹ Back to collection</Link><div className="mt-7 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <section className="rounded-[2rem] bg-white p-6 shadow-sm sm:p-10"><p className="text-xs font-black uppercase tracking-[.2em] text-[#e63946]">Delivery details</p><h1 className="mt-3 font-display text-4xl font-bold tracking-[-.04em]">Complete your order</h1><p className="mt-3 text-black/50">Pay in cash when your sneakers arrive.</p>
          <form onSubmit={submit} className="mt-9 space-y-5" noValidate>
            <label className="form-label">Full name<input className="form-input" name="name" autoComplete="name" required placeholder="Your full name"/><FieldError name="name"/></label>
            <div className="grid gap-5 sm:grid-cols-2"><label className="form-label">Phone number<input className="form-input" name="phone" type="tel" autoComplete="tel" required placeholder="98XXXXXXXX"/><FieldError name="phone"/></label><label className="form-label">Email address<input className="form-input" name="email" type="email" autoComplete="email" required placeholder="you@example.com"/><FieldError name="email"/></label></div>
            <label className="form-label">Exact location<textarea className="form-input min-h-28 resize-y py-3" name="location" autoComplete="street-address" required placeholder="Kindly share your exact location"/><FieldError name="location"/></label>
            <div className="rounded-2xl border border-black/10 bg-[#fafafa] p-5"><p className="text-xs font-black uppercase tracking-[.16em] text-black/40">Order information</p><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="form-label">Product<input className="form-input !bg-black/[.04]" value={product.name} readOnly/></label><label className="form-label">Quantity<div className="mt-2 flex h-12 items-center justify-between rounded-xl border border-black/15 bg-white px-2"><button type="button" className="size-9 rounded-lg bg-black/5 text-xl" onClick={() => setQuantity(q => Math.max(1,q-1))}>−</button><strong>{quantity}</strong><button type="button" className="size-9 rounded-lg bg-black/5 text-xl" onClick={() => setQuantity(q => Math.min(10,q+1))}>+</button></div></label><label className="form-label">Price per piece<input className="form-input !bg-black/[.04]" value={money(product.price)} readOnly/></label><label className="form-label">Total price<input className="form-input !bg-black/[.04] font-bold" value={money(product.price * quantity)} readOnly/></label></div><FieldError name="product"/><FieldError name="quantity"/></div>
            {error && <div role="alert" className="rounded-xl border border-[#e63946]/25 bg-[#fff0f1] p-4 text-sm font-semibold text-[#a91f2a]">{error}</div>}
            <button disabled={submitting} className="primary-button w-full disabled:cursor-not-allowed disabled:opacity-60">{submitting ? "Submitting Order..." : `Order now — ${money(product.price * quantity)}`}</button>
            <p className="flex items-center justify-center gap-2 text-center text-xs text-black/45"><CheckIcon className="size-4 text-[#e63946]"/>No online payment required</p>
          </form>
        </section>
        <aside className="lg:sticky lg:top-8 lg:self-start"><div className="overflow-hidden rounded-[2rem] bg-[#0c0d0f] text-white"><div className="relative aspect-[4/3]"><Image src={product.image} alt={product.name} fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover"/></div><div className="p-7"><p className="text-sm font-bold text-[#ff6673]">10% launch offer</p><h2 className="mt-2 font-display text-2xl font-bold">{product.name}</h2><div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm"><div className="flex justify-between text-white/55"><span>Subtotal</span><span>{money(product.price * quantity)}</span></div><div className="flex justify-between text-white/55"><span>Delivery</span><span className="font-bold text-white">FREE</span></div><div className="flex justify-between pt-3 text-lg font-bold"><span>Total</span><span>{money(product.price * quantity)}</span></div></div></div></div><div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-white p-4 text-sm font-bold"><TruckIcon className="mb-2 size-5 text-[#e63946]"/>2–5 day delivery</div><div className="rounded-2xl bg-white p-4 text-sm font-bold"><ShieldIcon className="mb-2 size-5 text-[#e63946]"/>Cash on Delivery</div></div></aside>
      </div></div>
    </main>
  );
}
