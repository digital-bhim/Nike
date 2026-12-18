import nodemailer from "nodemailer";
import type { StoredOrder } from "./google-sheets";
import { money } from "./products";

const esc = (value: string | number) => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] || character);

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Server configuration is missing ${name}.`);
  return value;
}

const shell = (brand: string, content: string) => `<!doctype html><html><body style="margin:0;background:#f3f4f6;font-family:Arial,sans-serif;color:#222"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f4f6;padding:28px 12px"><tr><td align="center"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fff;border-radius:18px;overflow:hidden"><tr><td style="background:#050505;padding:26px 32px;color:#fff;font-weight:800;font-size:19px;letter-spacing:.04em">${esc(brand)}<span style="color:#e63946">.</span></td></tr><tr><td style="padding:34px 32px">${content}</td></tr><tr><td style="padding:22px 32px;background:#fafafa;color:#777;font-size:12px">Cash On Delivery · This is an automated order message.</td></tr></table></td></tr></table></body></html>`;
const row = (label: string, value: string | number) => `<tr><td style="padding:9px 0;color:#777;font-size:14px">${esc(label)}</td><td align="right" style="padding:9px 0;font-weight:700;font-size:14px">${esc(value)}</td></tr>`;

export async function sendOrderEmails(order: StoredOrder) {
  const brand = process.env.BRAND_NAME?.trim() || "NIKE PREMIUM STORE";
  const businessEmail = required("BUSINESS_EMAIL");
  const from = required("EMAIL_FROM");
  const host = required("SMTP_HOST");
  const port = Number(required("SMTP_PORT"));
  const user = required("SMTP_USER");
  const pass = required("SMTP_PASS");
  const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });

  const businessHtml = shell(brand, `<div style="display:inline-block;background:#fde8ea;color:#b51f2b;border-radius:999px;padding:7px 12px;font-weight:700;font-size:12px">NEW ORDER</div><h1 style="font-size:28px;margin:20px 0 8px">New order received</h1><p style="color:#666;margin:0 0 26px">Order ${esc(order.orderId)} · ${esc(order.createdAt)}</p><h2 style="font-size:16px;margin:26px 0 8px">Customer details</h2><table role="presentation" width="100%">${row("Customer", order.name)}${row("Phone", order.phone)}${row("Email", order.email)}${row("Location", order.location)}</table><h2 style="font-size:16px;margin:26px 0 8px">Product details</h2><table role="presentation" width="100%">${row("Product", order.productName)}${row("Quantity", order.quantity)}${row("Price per piece", money(order.pricePerPiece))}${row("Total", money(order.totalPrice))}${row("Payment", order.paymentMethod)}${row("Status", order.status)}</table><div style="margin-top:28px;padding:18px;border-left:4px solid #e63946;background:#fff4f5;font-weight:700">Please call the customer soon to confirm this order.</div>`);
  const customerHtml = shell(brand, `<h1 style="font-size:28px;margin:0 0 12px">Thank you, ${esc(order.name)}!</h1><p style="font-size:16px;line-height:1.7;color:#555">We have received your order successfully. Our sales representative will call you soon to confirm your order.</p><div style="margin:26px 0;padding:22px;border:1px solid #eee;border-radius:14px"><p style="margin:0 0 16px;color:#777;font-size:13px">ORDER ${esc(order.orderId)}</p><table role="presentation" width="100%">${row("Product", order.productName)}${row("Quantity", order.quantity)}${row("Total price", money(order.totalPrice))}${row("Payment method", order.paymentMethod)}</table></div><p style="line-height:1.7;color:#555">Questions? Reply to this email and our team will help.</p><p style="margin-top:26px">Thank you,<br><strong>${esc(brand)}</strong></p>`);

  await Promise.all([
    transporter.sendMail({ from, to: businessEmail, replyTo: order.email, subject: `New Product Order Received - ${order.orderId}`, html: businessHtml }),
    transporter.sendMail({ from, to: order.email, replyTo: from, subject: `Your Order Has Been Received - ${brand}`, html: customerHtml }),
  ]);
}
