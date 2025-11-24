import { useEffect, useState } from 'react'
const STORAGE_KEY = 'timetechx_products'

export default function Admin() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({name:'',price:'',img:''})

  useEffect(()=>{
    const raw = localStorage.getItem(STORAGE_KEY)
    if(raw) setProducts(JSON.parse(raw))
  },[])

  function save() {
    const next = [...products, { id: Date.now(), name: form.name, price: Number(form.price), img: form.img || '/placeholder.png'}]
    setProducts(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setForm({name:'',price:'',img:''})
  }

  function remove(id) {
    const next = products.filter(p=>p.id!==id)
    setProducts(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin — TimeTechX</h1>
          <a href="/" className="text-sm px-3 py-2 bg-gray-800 text-white rounded">Store</a>
        </header>

        <section className="mt-6 bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold">Add Product</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" className="p-2 border rounded"/>
            <input value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="Price" className="p-2 border rounded"/>
            <input value={form.img} onChange={e=>setForm({...form,img:e.target.value})} placeholder="Image URL (optional)" className="p-2 border rounded"/>
          </div>
          <button onClick={save} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">Add</button>
        </section>

        <section className="mt-4 bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold">Existing Products</h2>
          <div className="mt-2">
            {products.length===0 && <p className="text-sm text-gray-500">No products yet.</p>}
            {products.map(p=>(
              <div key={p.id} className="flex items-center justify-between py-2 border-b">
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-sm text-gray-500">₹{p.price}</div>
                </div>
                <div>
                  <button onClick={()=>remove(p.id)} className="text-red-500 text-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="text-sm text-gray-500 mt-4">Products are saved to browser localStorage — this keeps your site fully static and free to host. For a multi-user or server-backed admin, you can later connect Firebase or Supabase.</p>
      </div>
    </div>
  )
}
