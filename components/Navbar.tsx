'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  const updateCount = () => {
    try {
      const cart = JSON.parse(localStorage.getItem('luxe-cart') || '[]')
      setCartCount(cart.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0))
    } catch {
      setCartCount(0)
    }
  }

  useEffect(() => {
    updateCount()
    window.addEventListener('luxe-cart-update', updateCount)
    window.addEventListener('storage', updateCount)
    return () => {
      window.removeEventListener('luxe-cart-update', updateCount)
      window.removeEventListener('storage', updateCount)
    }
  }, [])

  return (
    <nav className="bg-navy text-cream sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-widest text-bronze hover:text-cream transition-colors"
        >
          LUXE
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm tracking-widest uppercase hover:text-bronze transition-colors">
            Home
          </Link>
          <Link href="/#products" className="text-sm tracking-widest uppercase hover:text-bronze transition-colors">
            Products
          </Link>
          <Link href="/#newsletter" className="text-sm tracking-widest uppercase hover:text-bronze transition-colors">
            Newsletter
          </Link>
          <Link href="/cart" className="relative hover:text-bronze transition-colors" aria-label="Cart">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-bronze text-navy text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile nav */}
        <div className="flex md:hidden items-center gap-4">
          <Link href="/cart" className="relative hover:text-bronze transition-colors" aria-label="Cart">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-bronze text-navy text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="hover:text-bronze transition-colors"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-navy-light border-t border-navy-light px-6 pb-4 flex flex-col gap-1">
          <Link
            href="/"
            className="text-sm tracking-widest uppercase hover:text-bronze transition-colors py-3 border-b border-white/10"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/#products"
            className="text-sm tracking-widest uppercase hover:text-bronze transition-colors py-3 border-b border-white/10"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            href="/#newsletter"
            className="text-sm tracking-widest uppercase hover:text-bronze transition-colors py-3"
            onClick={() => setMenuOpen(false)}
          >
            Newsletter
          </Link>
        </div>
      )}
    </nav>
  )
}
