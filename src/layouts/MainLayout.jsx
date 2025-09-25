import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState } from "react";
import { products as allProducts } from "../utils/data"; // Impor data produk

export default function MainLayout() {
  // State untuk melacak input pencarian dan pilihan kategori
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua Kategori");

  // Logika untuk memfilter produk
  const filteredProducts = allProducts.filter((product) => {
    // Filter berdasarkan kategori
    const categoryMatch =
      selectedCategory === "Semua Kategori" ||
      product.category_name === selectedCategory;

    // Filter berdasarkan term pencarian (nama produk)
    const searchMatch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header/Navbar */}
      <Navbar />
      
      {/* Search & Filter */}
      <header className="bg-white shadow-sm p-4 md:p-6 border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-2/5">
            <input
              type="text"
              placeholder="Cari produk, merek, atau kata kunci..."
              className="w-full px-4 py-3 pl-12 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-transparent transition-all duration-300 shadow-sm bg-white text-slate-800 placeholder-slate-500"
              // Update state saat pengguna mengetik
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
            />
            {/* ... SVG icon ... */}
            <svg 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" 
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <select 
              className="px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-transparent transition-all duration-300 shadow-sm bg-white text-slate-800"
              // Update state saat kategori dipilih
              onChange={(e) => setSelectedCategory(e.target.value)}
              value={selectedCategory}
            >
              <option>Semua Kategori</option>
              <option>Elektronik</option>
              <option>Fashion</option>
              <option>Kecantikan</option>
              <option>Rumah Tangga</option>
              <option>Olahraga</option>
            </select>
            
            <button className="bg-gradient-to-r from-slate-700 to-slate-800 text-white px-6 py-3 rounded-xl font-medium hover:from-slate-800 hover:to-slate-900 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>
              </svg>
              Filter
            </button>
          </div>
        </div>
      </header>
      
      {/* Main Section */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Kirim produk yang sudah difilter ke komponen anak (Dashboard.jsx) */}
          <Outlet context={{ products: filteredProducts }} />
        </div>
      </main>
      
      {/* Footer (Sesuai kode asli yang Anda berikan) */}
      <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4 text-slate-100">E-Commerce</h3>
              <p className="text-slate-300 max-w-md">
                Platform e-commerce terpercaya dengan berbagai pilihan produk berkualitas. 
                Belanja mudah, aman, dan nyaman hanya di sini.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="bg-slate-700 p-3 rounded-full hover:bg-slate-600 transition-colors duration-300">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-slate-200">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="bg-slate-700 p-3 rounded-full hover:bg-slate-600 transition-colors duration-300">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-slate-200">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                </a>
                <a href="#" className="bg-slate-700 p-3 rounded-full hover:bg-slate-600 transition-colors duration-300">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-slate-200">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4 text-slate-100">Tautan Cepat</h4>
              <ul className="space-y-3 text-slate-300">
                <li><a href="#" className="hover:text-slate-100 transition-colors duration-300 flex items-center gap-2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>Tentang Kami</a></li>
                <li><a href="#" className="hover:text-slate-100 transition-colors duration-300 flex items-center gap-2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>Kebijakan Privasi</a></li>
                <li><a href="#" className="hover:text-slate-100 transition-colors duration-300 flex items-center gap-2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>Syarat & Ketentuan</a></li>
                <li><a href="#" className="hover:text-slate-100 transition-colors duration-300 flex items-center gap-2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>Bantuan & Dukungan</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4 text-slate-100">Kontak</h4>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-3"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg><span>Bali, Indonesia</span></li>
                <li className="flex items-center gap-3"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg><span>Naashop@gmail.com</span></li>
                <li className="flex items-center gap-3"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg><span>+62 81 2371 8255</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-700 mt-8 pt-6 text-center text-slate-400">
            <p>© 2025 E-Commerce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}