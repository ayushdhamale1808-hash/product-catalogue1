export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <img src={product.img} alt={product.name} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <div className="text-gray-600">₹{product.price}</div>
      <button onClick={onAdd} className="mt-3 w-full bg-blue-600 text-white py-2 rounded">Add to cart</button>
    </div>
  )
}
