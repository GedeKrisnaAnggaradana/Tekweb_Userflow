import ProductCard from "../../components/ProductCard";
import { useOutletContext } from "react-router-dom";

export default function Dashboard() {
  // Ambil data produk yang sudah difilter dari context Outlet
  const { products: filteredProducts } = useOutletContext();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Jelajahi Produk Kami</h1>
      
      {/* Tampilkan pesan jika tidak ada produk yang cocok */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-slate-500 text-lg">Oops! Produk yang Anda cari tidak ditemukan.</p>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* Gunakan data yang sudah difilter untuk dirender */}
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} p={item} />
          ))}
        </div>
      )}
    </div>
  );
}