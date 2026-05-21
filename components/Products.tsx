'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'

const PRODUCTS = [
  {
    id: 'hair-oil',
    name: 'Premium Hair Oil',
    price: 20,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80',
    description: 'Nourishing blend of argan and jojoba oils for silky, lustrous hair.',
    rating: 4.9,
    reviews: 124,
  },
  {
    id: 'pomade',
    name: 'Styling Pomade',
    price: 15,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    description: 'Medium hold with a natural finish. Perfect for defining any style.',
    rating: 4.8,
    reviews: 89,
  },
  {
    id: 'soap',
    name: 'Natural Hair Soap',
    price: 10,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80',
    description: 'Handcrafted with shea butter and coconut oil for a deep cleanse.',
    rating: 4.7,
    reviews: 203,
  },
]

type CartItem = {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

export default function Products() {
  const [added, setAdded] = useState<Record<string, boolean>>({})

  const addToCart = (product: (typeof PRODUCTS)[0]) => {
    const cart: CartItem[] = JSON.parse(localStorage.getItem('luxe-cart') || '[]')
    const existing = cart.find((item) => item.id === product.id)
    if (existing) {
      existing.quantity += 1
    } else {
      cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 })
    }
    localStorage.setItem('luxe-cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('luxe-cart-update'))

    setAdded((prev) => ({ ...prev, [product.id]: true }))
    setTimeout(() => setAdded((prev) => ({ ...prev, [product.id]: false })), 1500)
  }

  return (
    <section id="products" className="py-20 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-bronze tracking-widest uppercase text-sm mb-3">Our Collection</p>
          <h2 className="text-4xl md:text-5xl font-bold text-navy tracking-wide">Premium Products</h2>
          <div className="w-16 h-0.5 bg-bronze mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-cream-dark rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="bg-cream-dark overflow-hidden h-52">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-navy font-bold text-lg">{product.name}</h3>
                  <span className="text-bronze font-bold text-xl">${product.price}</span>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? 'text-bronze fill-bronze' : 'text-bronze/30'}
                    />
                  ))}
                  <span className="text-navy/50 text-xs ml-1">({product.reviews})</span>
                </div>

                <p className="text-navy/60 text-sm leading-relaxed mb-6 flex-1">{product.description}</p>

                <button
                  onClick={() => addToCart(product)}
                  className={`w-full py-3 rounded-xl font-bold tracking-widest uppercase text-sm transition-all cursor-pointer ${
                    added[product.id]
                      ? 'bg-green-600 text-white'
                      : 'bg-navy hover:bg-navy-light text-cream'
                  }`}
                >
                  {added[product.id] ? '✓ Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
