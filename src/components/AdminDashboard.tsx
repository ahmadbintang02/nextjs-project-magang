'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Part {
  _id: string;
  nama: string;
  kategori: string;
  harga: number;
  stok: number;
  gambar: string;
}

const KATEGORI = [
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

export default function AdminDashboard() {
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Fetch parts
  useEffect(() => {
    fetchParts();
  }, []);

  const fetchParts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/parts');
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

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/parts/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        setParts(parts.filter((p) => p._id !== id));
        setDeleteConfirm(null);
      } else {
        alert('Gagal menghapus part');
      }
    } catch (err) {
      alert('Gagal menghapus part');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Kelola Stok Barang</h1>
            <p className="text-gray-600 mt-2">Admin Dashboard</p>
          </div>
          <Link
            href="/admin/parts/create"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            + Tambah Barang
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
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

        {/* Parts Table */}
        {!loading && parts.length > 0 && (
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Gambar
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Nama
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Kategori
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Harga
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Stok
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {parts.map((part) => (
                  <tr key={part._id} className="border-b hover:bg-gray-50">
                    {/* Image */}
                    <td className="px-6 py-4">
                      <div className="relative w-12 h-12 rounded overflow-hidden bg-gray-200">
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
                              className="w-6 h-6"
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
                    </td>

                    {/* Nama */}
                    <td className="px-6 py-4 text-sm text-gray-800 font-medium">
                      {part.nama}
                    </td>

                    {/* Kategori */}
                    <td className="px-6 py-4 text-sm">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                        {part.kategori}
                      </span>
                    </td>

                    {/* Harga */}
                    <td className="px-6 py-4 text-sm text-gray-800 font-semibold">
                      Rp {part.harga.toLocaleString('id-ID')}
                    </td>

                    {/* Stok */}
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`font-semibold ${
                          part.stok > 0
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {part.stok} pcs
                      </span>
                    </td>

                    {/* Aksi */}
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Link
                          href={`/admin/parts/${part._id}/edit`}
                          className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600 transition"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => setDeleteConfirm(part._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Empty State */}
        {!loading && parts.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg">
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
              Belum ada barang
            </h3>
            <p className="mt-1 text-sm text-gray-500 mb-4">
              Mulai dengan menambahkan barang pertama Anda
            </p>
            <Link
              href="/admin/parts/create"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Tambah Barang Pertama
            </Link>
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm mx-auto">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Hapus Barang?
            </h3>
            <p className="text-gray-600 mb-6">
              Apakah Anda yakin ingin menghapus barang ini? Tindakan ini tidak bisa
              dibatalkan.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 transition"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
