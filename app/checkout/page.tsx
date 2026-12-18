import { Suspense } from "react";
import CheckoutForm from "./CheckoutForm";

export default function CheckoutPage() {
  return <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[#f5f5f5] text-[#222]">Loading checkout…</main>}><CheckoutForm /></Suspense>;
}
