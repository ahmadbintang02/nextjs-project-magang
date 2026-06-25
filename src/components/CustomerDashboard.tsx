'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Part {
  _id: string;
  nama: string;
  kategori: string;
  harga: number;
  stok: number;
  gambar: string;
  deskripsi?: string;
}

const KATEGORI = [
  'Semua',
  'Oli/Minyak',
  'Busi',
  'Filter',
  'Kampas Rem',
  'Ban/Tire',
  'Aki/Battery',
  'Bearing/Laher',
  'Seal/Packing',
  'Kabel/Wire',
  'Lampu/Light',
  'Timing Belt',
  'Coolant',
  'Lainnya',
];

export default function CustomerDashboard() {
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">Stok Barang Bengkel</h1>
          <p className="text-gray-600 mt-2">Cari dan lihat ketersediaan barang</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter Section */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cari Nama Barang
              </label>
              <input
                type="text"
                placeholder="Cari barang..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Kategori Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kategori
              </label>
              <select
                value={selectedKategori}
                onChange={(e) => setSelectedKategori(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {KATEGORI.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Parts Grid */}
        {!loading && parts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {parts.map((part) => (
              <div
                key={part._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                {/* Image */}
                <div className="relative h-48 bg-gray-200">
                  {part.gambar ? (
                    <Image
                      src={part.gambar}
                      alt={part.nama}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      <svg
                        className="w-12 h-12"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 text-sm mb-2 line-clamp-2">
                    {part.nama}
                  </h3>

                  {/* Kategori Badge */}
                  <div className="mb-2">
                    <span className="inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                      {part.kategori}
                    </span>
                  </div>

                  {/* Harga */}
                  <div className="mb-3">
                    <p className="text-lg font-bold text-gray-800">
                      Rp {part.harga.toLocaleString('id-ID')}
                    </p>
                  </div>

                  {/* Stok Status */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Stok:</span>
                    <span
                      className={`font-semibold ${
                        part.stok > 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {part.stok > 0 ? `${part.stok} pcs` : 'Habis'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && parts.length === 0 && (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              Barang tidak ditemukan
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Coba ubah filter atau cari dengan kata kunci yang berbeda
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
