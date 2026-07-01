'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Part } from '@/types/part';

export default function AdminPartDashboard() {
  const router = useRouter();
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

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
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeleteLoading(true);
      const response = await fetch(`/api/parts/${id}`, { method: 'DELETE' });
      const result = await response.json();

      if (result.success) {
        setParts(parts.filter((p) => p._id !== id));
        setDeleteConfirm(null);
      } else {
        alert('Gagal menghapus part');
      }
    } catch (err) {
      alert('Gagal menghapus part');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="bg-main-gradient">
      {/* Header */}
      <div className="header-container">
        <div className="header-content">
          <button onClick={() => router.push('/admin/dashboard')} className="btn-link">
            ← Kembali
          </button>
          <div className="flex-between-start">
            <h1 className="header-title-large">Kelola Stok Barang</h1>
            <Link href="/admin/parts/create" className="btn-success">
              + Tambah Barang
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Error Message */}
        {error && <div className="alert-error mb-8">⚠️ {error}</div>}

        {/* Loading */}
        {loading && (
          <div className="flex-center py-20">
            <div className="spinner-lg"></div>
          </div>
        )}

        {/* Parts Table */}
        {!loading && parts.length > 0 && (
          <div className="table-container">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="table-header">
                  <tr>
                    <th className="table-th">Gambar</th>
                    <th className="table-th">Nama Barang</th>
                    <th className="table-th">Kategori</th>
                    <th className="table-th">Harga</th>
                    <th className="table-th">Stok</th>
                    <th className="table-th">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {parts.map((part) => (
                    <tr key={part._id} className="table-row">
                      {/* Image */}
                      <td className="px-6 py-4">
                        <div className="image-container-small">
                          {part.gambar ? (
                            <Image src={part.gambar} alt={part.nama} fill className="object-cover" />
                          ) : (
                            <div className="flex-center h-full text-slate-600">
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Nama */}
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-100 max-w-xs truncate">{part.nama}</p>
                      </td>

                      {/* Kategori */}
                      <td className="px-6 py-4">
                        <span className="badge-blue">{part.kategori}</span>
                      </td>

                      {/* Harga */}
                      <td className="px-6 py-4">
                        <p className="text-price-sm">Rp {part.harga.toLocaleString('id-ID')}</p>
                      </td>

                      {/* Stok */}
                      <td className="px-6 py-4">
                        <p className={`text-sm font-bold ${part.stok > 0 ? 'stock-available' : 'stock-empty'}`}>
                          {part.stok} pcs
                        </p>
                      </td>

                      {/* Aksi */}
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Link href={`/admin/parts/${part._id}/edit`} className="btn-edit">
                            Edit
                          </Link>
                          <button onClick={() => setDeleteConfirm(part._id)} className="btn-delete">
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
          <div className="empty-state-card">
            <svg className="empty-state-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3 className="empty-state-title">Belum ada barang</h3>
            <p className="empty-state-text">Mulai dengan menambahkan barang pertama Anda</p>
            <Link href="/admin/parts/create" className="inline-block btn-success">
              Tambah Barang Pertama
            </Link>
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-backdrop">
          <div className="modal-content-sm">
            <h3 className="text-lg font-bold text-slate-100 mb-4">🗑️ Hapus Barang?</h3>
            <p className="text-slate-400 mb-6">Apakah Anda yakin ingin menghapus barang ini?</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} disabled={deleteLoading} className="btn-modal-cancel">
                Batal
              </button>
              <button onClick={() => handleDelete(deleteConfirm)} disabled={deleteLoading} className="btn-modal-delete">
                {deleteLoading ? 'Menghapus...' : 'Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
