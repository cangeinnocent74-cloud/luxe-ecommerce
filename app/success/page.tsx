'use client'

import { useEffect, useState, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [emailSent, setEmailSent] = useState(false)
  const emailAttempted = useRef(false)

  useEffect(() => {
    localStorage.removeItem('luxe-cart')
    window.dispatchEvent(new Event('luxe-cart-update'))

    if (sessionId && !emailAttempted.current) {
      emailAttempted.current = true
      fetch('/api/order-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      })
        .then((res) => res.ok && setEmailSent(true))
        .catch(() => {})
    }
  }, [sessionId])

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle size={72} className="text-bronze" />
        </div>
        <p className="text-bronze tracking-widest uppercase text-sm mb-3">Order Confirmed</p>
        <h1 className="text-4xl font-bold text-navy mb-4 tracking-wide">Thank You!</h1>
        <div className="w-12 h-0.5 bg-bronze mx-auto mb-6" />
        <p className="text-navy/60 text-lg leading-relaxed mb-3">
          Your order has been placed successfully.
        </p>
        {emailSent && (
          <p className="text-navy/50 text-sm mb-8">
            A confirmation email has been sent to you.
          </p>
        )}
        {!emailSent && (
          <p className="text-navy/50 text-sm mb-8">
            You will receive a confirmation email shortly.
          </p>
        )}

        <div className="bg-cream-dark rounded-2xl p-6 mb-8 text-left">
          <p className="text-navy/50 text-xs tracking-widest uppercase mb-3">What's next</p>
          <ul className="space-y-2 text-navy/70 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-bronze mt-0.5">■</span>
              We'll prepare your order within 1–2 business days.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-bronze mt-0.5">■</span>
              You'll receive a shipping notification with tracking info.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-bronze mt-0.5">■</span>
              Delivery takes 3–5 business days.
            </li>
          </ul>
        </div>

        <Link
          href="/"
          className="bg-navy hover:bg-navy-light text-cream font-bold px-10 py-4 rounded-xl tracking-widest uppercase text-sm transition-colors inline-block"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
