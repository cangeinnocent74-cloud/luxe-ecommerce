import Stripe from 'stripe'
import { Resend } from 'resend'
import type { NextRequest } from 'next/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json() as { sessionId: string }

    if (!sessionId) {
      return Response.json({ error: 'Missing session ID' }, { status: 400 })
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['line_items'],
    })

    const customerEmail = session.customer_details?.email
    const customerName = session.customer_details?.name || 'Valued Customer'
    const lineItems = session.line_items?.data || []
    const total = ((session.amount_total ?? 0) / 100).toFixed(2)

    const itemRows = lineItems
      .map(
        (item) =>
          `<tr>
            <td style="padding:8px 0;color:#1a2744;">${item.description}</td>
            <td style="padding:8px 0;text-align:right;color:#1a2744;">${item.quantity}</td>
            <td style="padding:8px 0;text-align:right;color:#b5883d;font-weight:bold;">$${((item.amount_total ?? 0) / 100).toFixed(2)}</td>
          </tr>`
      )
      .join('')

    const emailHtml = `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#f5f0e8;padding:40px 24px;">
        <h1 style="color:#b5883d;text-align:center;letter-spacing:0.15em;font-size:24px;margin-bottom:4px;">■ LUXE ■</h1>
        <p style="text-align:center;color:#1a2744;opacity:0.6;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:32px;">Premium Hair Care</p>

        <div style="background:#1a2744;color:#f5f0e8;border-radius:16px;padding:32px;margin-bottom:24px;">
          <h2 style="margin:0 0 8px;font-size:20px;">Order Confirmed ✓</h2>
          <p style="margin:0;opacity:0.7;font-size:14px;">Hi ${customerName}, thank you for your order!</p>
        </div>

        <div style="background:white;border-radius:16px;padding:24px;margin-bottom:24px;">
          <h3 style="color:#1a2744;font-size:14px;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:16px;">Order Details</h3>
          <table style="width:100%;border-collapse:collapse;">
            <thead>
              <tr style="border-bottom:1px solid #ede6d6;">
                <th style="padding:8px 0;text-align:left;color:#1a2744;opacity:0.5;font-size:12px;font-weight:600;text-transform:uppercase;">Item</th>
                <th style="padding:8px 0;text-align:right;color:#1a2744;opacity:0.5;font-size:12px;font-weight:600;text-transform:uppercase;">Qty</th>
                <th style="padding:8px 0;text-align:right;color:#1a2744;opacity:0.5;font-size:12px;font-weight:600;text-transform:uppercase;">Price</th>
              </tr>
            </thead>
            <tbody>${itemRows}</tbody>
            <tfoot>
              <tr style="border-top:2px solid #ede6d6;">
                <td colspan="2" style="padding:12px 0;font-weight:bold;color:#1a2744;">Total</td>
                <td style="padding:12px 0;text-align:right;font-weight:bold;color:#b5883d;font-size:18px;">$${total}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <p style="color:#1a2744;opacity:0.6;font-size:13px;text-align:center;line-height:1.6;">
          Your order will be prepared within 1–2 business days.<br/>
          Delivery takes 3–5 business days.
        </p>

        <p style="color:#b5883d;font-size:11px;text-align:center;letter-spacing:0.08em;margin-top:32px;">
          © 2026 LUXE. Premium Hair Care.
        </p>
      </div>
    `

    const emails: string[] = []
    if (customerEmail) emails.push(customerEmail)
    if (process.env.ADMIN_EMAIL) emails.push(process.env.ADMIN_EMAIL)

    if (emails.length > 0) {
      await resend.emails.send({
        from: 'LUXE <onboarding@resend.dev>',
        to: emails,
        subject: `✓ Order Confirmed — LUXE`,
        html: emailHtml,
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('Order email error:', error)
    return Response.json({ error: 'Failed to send order email' }, { status: 500 })
  }
}
