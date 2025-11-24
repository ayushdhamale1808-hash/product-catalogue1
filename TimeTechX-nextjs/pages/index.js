import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

const STORAGE_KEY = 'timetechx_products'
const CART_KEY = 'timetechx_cart'

export default function Home() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      setProducts(JSON.parse(raw))
    } else {
      const seed = [
        { id: 1, name: 'TimeTechX Classic Watch', price: 2999, img: '/placeholder.png' },
        { id: 2, name: 'TimeTechX Sport Band', price: 1499, img: '/placeholder.png' },
        { id: 3, name: 'TimeTechX Charger', price: 499, img: '/placeholder.png' },
      ]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
      setProducts(seed)
    }
    const rawCart = localStorage.getItem(CART_KEY)
    if (rawCart) setCart(JSON.parse(rawCart))
  }, [])

  function addToCart(p) {
    const next = [...cart, p]
    setCart(next)
    localStorage.setItem(CART_KEY, JSON.stringify(next))
  }

  function removeFromCart(idx) {
    const next = cart.filter((_,i)=>i!==idx)
    setCart(next)
    localStorage.setItem(CART_KEY, JSON.stringify(next))
  }

  const total = cart.reduce((s,i)=>s+i.price,0)

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">TimeTechX</h1>
        <a href="/admin" className="text-sm px-3 py-2 bg-gray-800 text-white rounded">Admin</a>
      </header>

      <main className="max-w-6xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map(p=>(
              <ProductCard key={p.id} product={p} onAdd={()=>addToCart(p)} />
            ))}
          </div>
        </section>

        <aside className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold">Cart</h3>
          {cart.length===0 ? <p className="text-sm text-gray-500">No items in cart.</p> : (
            <div>
              {cart.map((it,idx)=>(
                <div key={idx} className="flex justify-between py-2">
                  <div>
                    <div className="font-medium">{it.name}</div>
                    <div className="text-sm text-gray-500">₹{it.price}</div>
                  </div>
                  <button onClick={()=>removeFromCart(idx)} className="text-red-500 text-sm">Remove</button>
                </div>
              ))}
              <div className="mt-4 font-bold">Total: ₹{total}</div>
              <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded">Checkout</button>
            </div>
          )}
        </aside>
      </main>
    </div>
  )
}
