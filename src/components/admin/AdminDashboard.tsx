'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Part } from '@/types/part';

export default function AdminDashboard() {
  const router = useRouter();
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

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
      setDeleteLoading(true);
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
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="text-blue-400 hover:text-blue-300 flex items-center gap-2 mb-4 font-semibold transition"
          >
            ← Kembali
          </button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Kelola Stok Barang
              </h1>
              <p className="text-slate-400 mt-2">Admin Dashboard</p>
            </div>
            <Link
              href="/admin/parts/create"
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105 font-semibold shadow-lg"
            >
              + Tambah Barang
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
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

        {/* Parts Table */}
        {!loading && parts.length > 0 && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-lg overflow-hidden hover:border-slate-600 transition">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-slate-700 to-slate-800 border-b border-slate-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-200">
                      Gambar
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-200">
                      Nama Barang
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-200">
                      Kategori
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-200">
                      Harga
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-200">
                      Stok
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-200">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {parts.map((part) => (
                    <tr
                      key={part._id}
                      className="hover:bg-slate-700/50 transition"
                    >
                      {/* Image */}
                      <td className="px-6 py-4">
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-slate-700">
                          {part.gambar ? (
                            <Image
                              src={part.gambar}
                              alt={part.nama}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full text-slate-600">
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
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-100 max-w-xs truncate">
                          {part.nama}
                        </p>
                      </td>

                      {/* Kategori */}
                      <td className="px-6 py-4">
                        <span className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs px-3 py-1 rounded-full font-semibold">
                          {part.kategori}
                        </span>
                      </td>

                      {/* Harga */}
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                          Rp {part.harga.toLocaleString('id-ID')}
                        </p>
                      </td>

                      {/* Stok */}
                      <td className="px-6 py-4">
                        <p
                          className={`text-sm font-bold ${
                            part.stok > 0
                              ? 'text-green-400'
                              : 'text-red-400'
                          }`}
                        >
                          {part.stok} pcs
                        </p>
                      </td>

                      {/* Aksi */}
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Link
                            href={`/admin/parts/${part._id}/edit`}
                            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition transform hover:scale-105"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => setDeleteConfirm(part._id)}
                            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition transform hover:scale-105"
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
          </div>
        )}

        {/* Empty State */}
        {!loading && parts.length === 0 && (
          <div className="text-center py-20 bg-slate-800 border border-slate-700 rounded-xl">
            <svg
              className="mx-auto h-16 w-16 text-slate-700 mb-6"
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
            <h3 className="text-xl font-bold text-slate-200 mb-2">
              Belum ada barang
            </h3>
            <p className="text-slate-400 mb-6">
              Mulai dengan menambahkan barang pertama Anda
            </p>
            <Link
              href="/admin/parts/create"
              className="inline-block bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Tambah Barang Pertama
            </Link>
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 max-w-sm mx-auto shadow-2xl">
            <h3 className="text-lg font-bold text-slate-100 mb-4">
              🗑️ Hapus Barang?
            </h3>
            <p className="text-slate-400 mb-6">
              Apakah Anda yakin ingin menghapus barang ini? Tindakan ini tidak bisa
              dibatalkan.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                disabled={deleteLoading}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-200 py-2 rounded-lg transition font-semibold disabled:opacity-50"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                disabled={deleteLoading}
                className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-2 rounded-lg transition font-semibold disabled:opacity-50"
              >
                {deleteLoading ? 'Menghapus...' : 'Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}