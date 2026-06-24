"use client";

import { useState } from "react";

// Data dummy untuk simulasi tampilan e-commerce.
// Ubah menjadi [] jika ingin melihat tampilan saat data kosong.
const DUMMY_PRODUK = [
  { id: 1, nama: "Oli Mesran Super 20W-50 1L", kategori: "Oli", harga: 45000, stok: 12, foto: "https://images.unsplash.com/photo-1635843109355-1033fa27e4df?q=80&w=300&auto=format&fit=crop" },
  { id: 2, nama: "Busi NGK C7HSA", kategori: "Suku Cadang", harga: 15000, stok: 25, foto: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=300&auto=format&fit=crop" },
  { id: 3, nama: "Kampas Rem Depan Honda Vario", kategori: "Suku Cadang", harga: 35000, stok: 8, foto: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=300&auto=format&fit=crop" },
];

export default function HomePage() {
  const [produk, setProduk] = useState(DUMMY_PRODUK); 
  const [kategoriAktif, setKategoriAktif] = useState("Semua");

  const kategoriList = ["Semua", "Oli", "Suku Cadang", "Aksesoris"];

  const produkDifilter = kategoriAktif === "Semua" 
    ? produk 
    : produk.filter(p => p.kategori === kategoriAktif);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* 1. NAVIGATION BAR */}
      <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Brand Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-black text-slate-950 text-xl shadow-lg shadow-amber-500/20">
                G
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Garasi<span className="text-amber-500">Ku</span>
              </span>
            </div>
            
            {/* Nav Links */}
            <div className="hidden md:flex space-x-8 font-medium text-sm text-slate-400">
              <a href="#" className="text-amber-400 transition-colors">Katalog Suku Cadang</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Tentang Bengkel</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Kontak</a>
            </div>

            {/* Admin Login Button */}
            <div>
              <a 
                href="/login" 
                className="inline-flex items-center justify-center px-4 py-2 border border-slate-700 text-sm font-semibold rounded-lg text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-amber-400 transition-all shadow-md"
              >
                Masuk Admin
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="relative bg-slate-900 border-b border-slate-800 py-16 px-4 overflow-hidden">
        {/* Efek Cahaya Gradasi di Latar Belakang */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Cari Suku Cadang Motor Jadi Lebih Mudah
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
            Pantau ketersediaan sparepart dan oli untuk motor kesayanganmu
          </p>
        </div>
      </header>

      {/* 3. MAIN CATALOG CONTAINER */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Kategori Filter Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-3 border-b border-slate-800 scrollbar-none">
          {kategoriList.map((kat) => (
            <button
              key={kat}
              onClick={() => setKategoriAktif(kat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                kategoriAktif === kat
                  ? "bg-amber-500 text-slate-950 border-amber-500 shadow-md shadow-amber-500/10"
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>

        {/* 4. GRID PRODUK / EMPTY STATE */}
        {produkDifilter.length === 0 ? (
          /* TAMPILAN JIKA DATA KOSONG */
          <div className="text-center py-20 bg-slate-900 border border-dashed border-slate-800 rounded-2xl max-w-md mx-auto p-6 shadow-xl">
            <div className="w-16 h-16 bg-slate-950 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl border border-slate-800">
              ⚙️
            </div>
            <h3 className="text-lg font-bold text-slate-200">Katalog Masih Kosong</h3>
            <p className="text-slate-400 text-sm mt-1 max-w-xs mx-auto">
              Saat ini mekanik kami belum memasukkan data suku cadang untuk kategori ini. Hubungi bengkel langsung untuk info stok.
            </p>
            <button 
              onClick={() => setKategoriAktif("Semua")}
              className="mt-5 text-xs font-bold text-amber-400 hover:text-amber-300 underline transition-colors"
            >
              Kembali ke Semua Kategori
            </button>
          </div>
        ) : (
          /* TAMPILAN JIKA DATA ADA */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {produkDifilter.map((prod) => (
              <div key={prod.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg hover:border-slate-700 transition-all group flex flex-col">
                {/* Image Container */}
                <div className="h-44 bg-slate-950 relative overflow-hidden flex items-center justify-center">
                  <span className="text-[10px] absolute top-2 right-2 bg-slate-900/90 text-amber-400 font-bold px-2 py-0.5 rounded-md backdrop-blur-sm border border-slate-800">
                    {prod.kategori}
                  </span>
                  <img 
                    src={prod.foto} 
                    alt={prod.nama}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
                
                {/* Info Produk */}
                <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="font-bold text-slate-200 line-clamp-2 group-hover:text-amber-400 transition-colors text-sm md:text-base">
                      {prod.nama}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Stok di Garasi: <span className="font-semibold text-slate-300">{prod.stok} pcs</span>
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                    <span className="text-base font-black text-white">
                      Rp {prod.harga.toLocaleString("id-ID")}
                    </span>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-2 py-1 rounded border border-emerald-500/20">
                      Ready Stock
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 5. FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 mt-12 text-center text-xs text-slate-500">
        <p>© 2026 GarasiKu Dashboard. Aplikasi Manajemen Bengkel Motor Modern.</p>
      </footer>

    </div>
  );
}