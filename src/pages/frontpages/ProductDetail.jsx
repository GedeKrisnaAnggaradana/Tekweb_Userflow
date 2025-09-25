import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useCart } from "../../utils/CartContext"; // Impor useCart

// Komponen untuk menampilkan bintang rating
const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => {
        const ratingValue = i + 1;
        return (
          <svg
            key={i}
            className={`w-5 h-5 ${
              ratingValue <= rating ? "text-yellow-400" : "text-slate-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
          </svg>
        );
      })}
    </div>
  );
};

export default function ProductDetail() {
  const { slug } = useParams();
  const location = useLocation();
  const p = location.state; // Objek produk dari Link state
  const { addToCart } = useCart(); // Ambil fungsi addToCart

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating || !review.trim()) {
      alert("Harap isi rating dan review.");
      return;
    }
    const newReview = { id: Date.now(), rating, review };
    setReviews([...reviews, newReview]);
    setRating(0);
    setReview("");
  };

  if (!p) {
    return <div>Produk tidak ditemukan.</div>;
  }

  return (
    <div className="py-8">
      {/* --- Bagian Informasi Produk --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Kolom Kiri: Gambar Produk */}
        <div className="bg-white rounded-xl shadow-md p-4 flex justify-center items-center">
          <img src={p.img} alt={p.name} className="max-h-[400px] object-contain" />
        </div>

        {/* Kolom Kanan: Detail & Aksi */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-slate-800">{p.name}</h1>
          <div className="flex items-center gap-4 my-4">
            <StarRating rating={p.rating} />
            <span className="text-sm text-slate-500">({reviews.length} ulasan)</span>
          </div>
          <p className="text-3xl font-semibold text-slate-900 mb-4">{formatRupiah(p.price)}</p>
          <p className="text-slate-600 leading-relaxed mb-6">
            Original {p.name}.
          </p>
          <div className="mt-auto">
            <button 
              onClick={() => addToCart(p)}
              className="w-full bg-slate-800 text-white py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors duration-300 shadow-md"
            >
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>

      {/* --- Bagian Ulasan Pengguna --- */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Ulasan Pengguna</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kolom Kiri: Daftar Ulasan */}
          <div className="md:col-span-2">
            {reviews.length === 0 ? (
              <p className="text-slate-500">Belum ada ulasan untuk produk ini.</p>
            ) : (
              <ul className="space-y-6">
                {reviews.map((r) => (
                  <li key={r.id} className="border-b border-slate-200 pb-4">
                    <StarRating rating={r.rating} />
                    <p className="text-slate-700 mt-2">{r.review}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Kolom Kanan: Form Ulasan */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Tulis Ulasan Anda</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Rating Anda</label>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="focus:outline-none"
                    >
                      <svg className={`w-7 h-7 ${star <= rating ? "text-yellow-400" : "text-slate-300"}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="review" className="block text-sm font-medium text-slate-700 mb-2">Ulasan Anda</label>
                <textarea
                  id="review"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  rows="4"
                  className="w-full border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
                  placeholder="Bagikan pengalaman Anda..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-slate-800 text-white py-2 rounded-lg font-medium hover:bg-slate-700 transition-colors duration-300"
              >
                Kirim Ulasan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}