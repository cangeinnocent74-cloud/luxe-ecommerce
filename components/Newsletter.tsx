'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage(data.message || 'Welcome to LUXE!')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <section id="newsletter" className="bg-navy text-cream py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-bronze tracking-widest uppercase text-sm mb-3">Stay Connected</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-wide">
          Join the LUXE Circle
        </h2>
        <p className="text-cream/70 mb-10 text-lg">
          Exclusive offers, hair care tips, and early access to new products.
        </p>

        {status === 'success' ? (
          <div className="bg-bronze/20 border border-bronze rounded-lg px-8 py-6">
            <p className="text-bronze font-semibold text-lg">✓ {message}</p>
            <p className="text-cream/70 mt-2 text-sm">Check your inbox for a welcome message.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-5 py-3 rounded-lg bg-cream text-navy placeholder-navy/50 focus:outline-none focus:ring-2 focus:ring-bronze text-sm"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-bronze hover:bg-bronze-dark text-navy font-bold px-8 py-3 rounded-lg tracking-widest uppercase text-sm transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              {status === 'loading' ? 'Joining...' : 'Join Now'}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="text-red-400 mt-4 text-sm">{message}</p>
        )}

        <p className="text-cream/40 mt-6 text-xs">
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
