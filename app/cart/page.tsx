'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'

type CartItem = {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = JSON.parse(localStorage.getItem('luxe-cart') || '[]')
    setCart(stored)
  }, [])

  const saveCart = (updated: CartItem[]) => {
    localStorage.setItem('luxe-cart', JSON.stringify(updated))
    window.dispatchEvent(new Event('luxe-cart-update'))
    setCart(updated)
  }

  const updateQty = (id: string, delta: number) => {
    const updated = cart
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0)
    saveCart(updated)
  }

  const removeItem = (id: string) => {
    saveCart(cart.filter((item) => item.id !== id))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = async () => {
    if (cart.length === 0) return
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Checkout failed. Please try again.')
        setLoading(false)
      }
    } catch {
      alert('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  if (!mounted) return null

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center">
        <ShoppingBag size={64} className="text-bronze/40 mb-6" />
        <p className="text-bronze tracking-widest uppercase text-sm mb-3">Your Cart</p>
        <h1 className="text-3xl font-bold text-navy mb-4">Your cart is empty</h1>
        <p className="text-navy/50 mb-8">Add some premium products to get started.</p>
        <Link
          href="/#products"
          className="bg-navy hover:bg-navy-light text-cream font-bold px-10 py-4 rounded-xl tracking-widest uppercase text-sm transition-colors"
        >
          Shop Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-bronze tracking-widest uppercase text-sm mb-2">Your Cart</p>
        <h1 className="text-4xl font-bold text-navy tracking-wide">Shopping Cart</h1>
        <div className="w-12 h-0.5 bg-bronze mt-4" />
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Items */}
        <div className="md:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white border border-cream-dark rounded-2xl p-5 flex items-center gap-5">
              <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-navy truncate">{item.name}</p>
                <p className="text-bronze font-semibold">${item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.id, -1)}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-navy/20 hover:bg-navy hover:text-cream transition-colors cursor-pointer"
                >
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center font-bold text-navy">{item.quantity}</span>
                <button
                  onClick={() => updateQty(item.id, 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-navy/20 hover:bg-navy hover:text-cream transition-colors cursor-pointer"
                >
                  <Plus size={14} />
                </button>
              </div>
              <div className="text-right min-w-[60px]">
                <p className="font-bold text-navy">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-navy/30 hover:text-red-500 transition-colors cursor-pointer ml-1"
                aria-label="Remove item"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="md:col-span-1">
          <div className="bg-navy text-cream rounded-2xl p-6 sticky top-24">
            <h2 className="text-lg font-bold tracking-wide mb-6 text-bronze">Order Summary</h2>
            <div className="space-y-3 mb-6 text-sm">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-cream/70">
                  <span>{item.name} × {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t border-white/10 pt-3 flex justify-between font-bold text-base">
                <span>Total</span>
                <span className="text-bronze">${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-bronze hover:bg-bronze-dark text-navy font-bold py-4 rounded-xl tracking-widest uppercase text-sm transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
            >
              {loading ? 'Redirecting...' : 'Checkout'}
            </button>
            <Link
              href="/#products"
              className="block text-center text-cream/50 hover:text-cream text-xs mt-4 transition-colors tracking-wide"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
