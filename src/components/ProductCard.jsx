//import link router dom
import { Link } from "react-router-dom";
//import useCart dari CartContext
import { useCart } from "../utils/CartContext";

//props p(product object dengan field: id, name, slug, price, stock, category, category_name, rating, img) dari dashboard
export default function ProductCard({ p }) {
  const { addToCart } = useCart();
  return (
    <div key={p.id} className="border rounded-lg shadow hover:shadow-lg overflow-hidden flex flex-col">
      {/* Bagian Gambar Produk */}
      <img 
        src={p.img} 
        alt={p.name} 
        className="w-full h-48 object-cover" 
      />

      {/* Bagian Konten (Nama, Harga, Tombol) */}
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="font-semibold text-lg">{p.name}</h2>
        <p className="text-gray-600 mb-2">Rp {p.price.toLocaleString()}</p>
        
        {/* Spacer untuk mendorong tombol ke bawah */}
        <div className="flex-grow"></div>

        <Link
          to={`/product/${p.slug}`}
          state={p}
          className="text-blue-600 hover:underline mt-2 block"
        >
          Lihat Detail
        </Link>
        {/* Fungsi Tambah ke cart */}
        <button
          onClick={() => addToCart(p)}
          className="mt-3 w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center gap-2"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}