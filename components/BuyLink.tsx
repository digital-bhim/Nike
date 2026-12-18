"use client";

import Link from "next/link";

export function BuyLink({ slug, quantity = 1, children, className = "" }: { slug: string; quantity?: number; children: React.ReactNode; className?: string }) {
  return <Link href={`/checkout?product=${encodeURIComponent(slug)}&quantity=${quantity}`} className={className}>{children}</Link>;
}
