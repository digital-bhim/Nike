import { NextResponse } from "next/server";
import { appendOrderToSheet, type StoredOrder } from "@/lib/google-sheets";
import { sendOrderEmails } from "@/lib/email";
import { validateOrder } from "@/lib/order-validation";

export const runtime = "nodejs";

type IntegrationError = Error & { code?: number; status?: number };

function publicOrderError(error: unknown) {
  const integrationError = error as IntegrationError;
  if (integrationError?.code === 403 || integrationError?.status === 403) {
    return "Order service is temporarily unavailable. Please contact support so we can take your order manually.";
  }
  if (error instanceof Error && error.message.startsWith("Server configuration")) return error.message;
  return "We couldn't save your order right now. Please try again shortly or contact support.";
}

function googleDateSerial(date: Date, timeZone: string) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(date).map(({ type, value }) => [type, value]));
  return Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute), Number(parts.second)) / 86400000 + 25569;
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin")?.replace(/\/$/, "");
    const sameOrigin = new URL(request.url).origin.replace(/\/$/, "");
    const configuredOrigins = [process.env.FRONTEND_URL, process.env.NEXT_PUBLIC_SITE_URL]
      .filter((value): value is string => Boolean(value?.trim()))
      .map((value) => value.trim().replace(/\/$/, ""));
    const allowedOrigins = new Set([sameOrigin, ...configuredOrigins]);
    if (origin && !allowedOrigins.has(origin)) return NextResponse.json({ error: "This origin is not allowed." }, { status: 403 });
    if (!request.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ error: "Content-Type must be application/json." }, { status: 415 });

    const body = await request.json();
    const result = validateOrder(body);
    if (!result.data) return NextResponse.json({ error: "Please correct the highlighted fields.", fields: result.errors }, { status: 400 });

    const now = new Date();
    const order: StoredOrder = {
      ...result.data,
      orderId: `NPS-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`,
      createdAt: new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", dateStyle: "medium", timeStyle: "short" }).format(now),
      createdAtSerial: googleDateSerial(now, "Asia/Kathmandu"),
      paymentMethod: "Cash On Delivery",
      status: "New Order",
    };

    await appendOrderToSheet(order);
    try {
      await sendOrderEmails(order);
    } catch (emailError) {
      console.error("Order saved, but email delivery failed", { orderId: order.orderId, error: emailError });
      return NextResponse.json({ error: `Order ${order.orderId} was saved, but confirmation email delivery failed. Please contact support before trying again.`, orderId: order.orderId }, { status: 502 });
    }
    return NextResponse.json({ success: true, order: { orderId: order.orderId, productName: order.productName, quantity: order.quantity, totalPrice: order.totalPrice } });
  } catch (error) {
    console.error("Order submission failed", error);
    return NextResponse.json({ error: publicOrderError(error) }, { status: 500 });
  }
}
