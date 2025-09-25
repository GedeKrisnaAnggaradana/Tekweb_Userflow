import React from 'react';
import { useCart } from '../../utils/CartContext'; 
import { Link } from 'react-router-dom';

function Cart() {
  const { cart, updateQty, removeFromCart } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(number);
  };

  // Tampilan Elegan untuk Keranjang Kosong
  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <svg className="mx-auto h-24 w-24 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h2 className="mt-6 text-2xl font-bold text-slate-800">Keranjang Belanja Anda Kosong</h2>
        <p className="mt-2 text-slate-500">Sepertinya Anda belum menambahkan produk apapun.</p>
        <Link 
          to="/" 
          className="mt-8 inline-block bg-slate-800 text-white px-8 py-3 rounded-xl font-medium hover:bg-slate-700 transition-colors duration-300 shadow-md hover:shadow-lg"
        >
          Mulai Belanja
        </Link>
      </div>
    );
  }

  // Tampilan Elegan untuk Keranjang dengan Item
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8 text-slate-800">Keranjang Belanja</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Kolom Kiri: Daftar Item */}
        <div className="md:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-md p-4 flex items-center gap-4 transition-shadow duration-300 hover:shadow-lg">
              <img src={item.img} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
              <div className="flex-grow">
                <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
                <p className="text-slate-600">{formatRupiah(item.price)}</p>
              </div>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) => updateQty(item.id, parseInt(e.target.value))}
                  min="1"
                  className="w-16 text-center border border-slate-300 rounded-lg py-1 focus:outline-none focus:ring-2 focus:ring-slate-500"
                />
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-slate-400 hover:text-red-500 transition-colors duration-300"
                  title="Hapus item"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Kolom Kanan: Ringkasan Pesanan */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
            <h2 className="text-xl font-bold mb-4 text-slate-800">Ringkasan Pesanan</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>{formatRupiah(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Ongkos Kirim</span>
                <span>Gratis</span>
              </div>
              <div className="border-t border-slate-200 my-4"></div>
              <div className="flex justify-between font-bold text-lg text-slate-800">
                <span>Total</span>
                <span>{formatRupiah(subtotal)}</span>
              </div>
            </div>
            <Link 
              to="/checkout" 
              className="mt-6 w-full block text-center bg-slate-800 text-white py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              Lanjutkan ke Checkout
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Cart;