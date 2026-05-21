import { Resend } from 'resend'
import type { NextRequest } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json() as { email: string }

    if (!email || !email.includes('@')) {
      return Response.json({ error: 'Invalid email address' }, { status: 400 })
    }

    const welcomeHtml = `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#f5f0e8;padding:40px 24px;">
        <h1 style="color:#b5883d;text-align:center;letter-spacing:0.15em;font-size:24px;margin-bottom:4px;">■ LUXE ■</h1>
        <p style="text-align:center;color:#1a2744;opacity:0.6;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:32px;">Premium Hair Care</p>

        <div style="background:#1a2744;color:#f5f0e8;border-radius:16px;padding:32px;margin-bottom:24px;text-align:center;">
          <h2 style="margin:0 0 12px;font-size:22px;letter-spacing:0.05em;">Welcome to the LUXE Circle</h2>
          <p style="margin:0;opacity:0.7;font-size:15px;line-height:1.6;">
            Thank you for joining! You'll be the first to know about exclusive offers,
            new products, and premium hair care tips.
          </p>
        </div>

        <div style="background:white;border-radius:16px;padding:24px;margin-bottom:24px;">
          <h3 style="color:#1a2744;font-size:14px;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:16px;">What to expect</h3>
          <ul style="color:#1a2744;opacity:0.7;font-size:14px;line-height:2;padding-left:20px;margin:0;">
            <li>Exclusive subscriber-only discounts</li>
            <li>Early access to new products</li>
            <li>Expert hair care tips &amp; routines</li>
            <li>No spam — ever</li>
          </ul>
        </div>

        <p style="color:#b5883d;font-size:11px;text-align:center;letter-spacing:0.08em;">
          © 2026 LUXE. Premium Hair Care.
        </p>
      </div>
    `

    const sendTo = [email]
    if (process.env.ADMIN_EMAIL && process.env.ADMIN_EMAIL !== email) {
      sendTo.push(process.env.ADMIN_EMAIL)
    }

    await resend.emails.send({
      from: 'LUXE <onboarding@resend.dev>',
      to: sendTo,
      subject: 'Welcome to the LUXE Circle ✨',
      html: welcomeHtml,
    })

    return Response.json({ message: 'Welcome to the LUXE Circle!' })
  } catch (error) {
    console.error('Newsletter error:', error)
    return Response.json({ error: 'Failed to subscribe. Please try again.' }, { status: 500 })
  }
}
