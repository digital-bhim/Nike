import { Suspense } from "react";
import ThankYouContent from "./ThankYouContent";

export default function ThankYouPage() {
  return <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[#070708] text-white">Loading order…</main>}><ThankYouContent /></Suspense>;
}
