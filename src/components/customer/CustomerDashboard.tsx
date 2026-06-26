'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Part } from '@/types/part';
import { KATEGORI_PART } from '@/lib/constants';

export default function CustomerDashboard() {
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPart, setSelectedPart] = useState<Part | null>(null);

  // Fetch parts
  useEffect(() => {
    const fetchParts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();

        if (selectedKategori !== 'Semua') {
          params.append('kategori', selectedKategori);
        }

        if (searchTerm) {
          params.append('search', searchTerm);
        }

        const response = await fetch(`/api/parts?${params.toString()}`);
        const result = await response.json();

        if (result.success) {
          setParts(result.data);
        } else {
          setError(result.error || 'Gagal mengambil data');
        }
      } catch (err) {
        setError('Gagal mengambil data parts');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchParts();
  }, [selectedKategori, searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Stok Bengkel
            </h1>
            <p className="text-slate-400 mt-2">Cari dan lihat ketersediaan barang berkualitas</p>
          </div>
          <Link
            href="/admin/login"
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg"
          >
            Admin Login
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter Section */}
        <div className="bg-slate-800 border border-slate-700 p-6 rounded-xl shadow-lg mb-8 hover:border-slate-600 transition">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                🔍 Cari Nama Barang
              </label>
              <input
                type="text"
                placeholder="Contoh: Oli, Busi, Filter..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            {/* Kategori Filter */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                📦 Kategori
              </label>
              <select
                value={selectedKategori}
                onChange={(e) => setSelectedKategori(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition cursor-pointer"
              >
                {KATEGORI_PART.map((k) => (
                  <option key={k} value={k} className="bg-slate-700">
                    {k}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-900/20 border border-red-700 text-red-300 rounded-lg">
            ⚠️ {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-700 border-t-blue-500"></div>
          </div>
        )}

        {/* Parts Grid */}
        {!loading && parts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {parts.map((part) => (
              <div
                key={part._id}
                onClick={() => setSelectedPart(part)}
                className="group bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-blue-500 hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative h-56 bg-gradient-to-br from-slate-700 to-slate-900 overflow-hidden">
                  {part.gambar ? (
                    <Image
                      src={part.gambar}
                      alt={part.nama}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-600">
                      <svg
                        className="w-16 h-16"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  {/* Nama */}
                  <h3 className="font-bold text-slate-100 text-sm line-clamp-2 group-hover:text-blue-400 transition">
                    {part.nama}
                  </h3>

                  {/* Kategori Badge */}
                  <div>
                    <span className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
                      {part.kategori}
                    </span>
                  </div>

                  {/* Deskripsi Preview */}
                  {part.deskripsi && (
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {part.deskripsi}
                    </p>
                  )}

                  {/* Harga */}
                  <div className="pt-2 border-t border-slate-700">
                    <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                      Rp {part.harga.toLocaleString('id-ID')}
                    </p>
                  </div>

                  {/* Stok Status */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-slate-400">Ketersediaan:</span>
                    <span
                      className={`font-bold text-sm px-3 py-1 rounded-lg ${
                        part.stok > 0
                          ? 'bg-green-900/30 text-green-400'
                          : 'bg-red-900/30 text-red-400'
                      }`}
                    >
                      {part.stok > 0 ? `${part.stok} pcs` : 'Habis'}
                    </span>
                  </div>

                  {/* CTA Button */}
                  {part.deskripsi && (
                    <button className="w-full mt-3 text-sm text-blue-400 hover:text-blue-300 font-semibold transition">
                      Lihat Detail →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && parts.length === 0 && (
          <div className="text-center py-20">
            <svg
              className="mx-auto h-20 w-20 text-slate-700 mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
            <h3 className="text-xl font-bold text-slate-300 mb-2">
              Barang tidak ditemukan
            </h3>
            <p className="text-slate-500">
              Coba ubah filter atau cari dengan kata kunci yang berbeda
            </p>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      {selectedPart && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedPart(null)}
        >
          <div
            className="bg-slate-800 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
              {/* Image */}
              <div className="relative h-96 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl overflow-hidden">
                {selectedPart.gambar ? (
                  <Image
                    src={selectedPart.gambar}
                    alt={selectedPart.nama}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-600">
                    <svg
                      className="w-24 h-24"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="space-y-6">
                {/* Nama */}
                <div>
                  <h2 className="text-3xl font-bold text-slate-100 leading-tight">
                    {selectedPart.nama}
                  </h2>
                </div>

                {/* Kategori */}
                <div>
                  <span className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm px-4 py-2 rounded-lg font-semibold shadow-md">
                    📦 {selectedPart.kategori}
                  </span>
                </div>

                {/* Harga */}
                <div className="bg-slate-700/50 border border-slate-600 p-4 rounded-lg">
                  <p className="text-sm text-slate-400 mb-1">Harga</p>
                  <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                    Rp {selectedPart.harga.toLocaleString('id-ID')}
                  </p>
                </div>

                {/* Stok */}
                <div className="bg-slate-700/50 border border-slate-600 p-4 rounded-lg">
                  <p className="text-sm text-slate-400 mb-2">Ketersediaan</p>
                  <p
                    className={`text-2xl font-bold ${
                      selectedPart.stok > 0
                        ? 'text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400'
                        : 'text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400'
                    }`}
                  >
                    {selectedPart.stok > 0
                      ? `${selectedPart.stok} pcs • Ready Stock`
                      : 'Habis • Tidak Tersedia'}
                  </p>
                </div>

                {/* Deskripsi */}
                {selectedPart.deskripsi && (
                  <div className="bg-slate-700/50 border border-slate-600 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-slate-300 mb-3">
                      Deskripsi Produk
                    </p>
                    <p className="text-slate-300 leading-relaxed text-sm">
                      {selectedPart.deskripsi}
                    </p>
                  </div>
                )}

                {/* Close Button */}
                <button
                  onClick={() => setSelectedPart(null)}
                  className="w-full bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-slate-200 py-3 rounded-lg font-semibold transition-all border border-slate-600 hover:border-slate-500"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
