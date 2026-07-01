'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Part } from '@/types/part';
import { KATEGORI_PART } from '@/lib/spare_part';

export default function CustomerDashboard() {
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPart, setSelectedPart] = useState<Part | null>(null);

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
      } finally {
        setLoading(false);
      }
    };

    fetchParts();
  }, [selectedKategori, searchTerm]);

  return (
    <div className="bg-main-gradient">
      {/* Header */}
      <div className="header-container">
        <div className="header-content flex-between">
          <div>
            <h1 className="header-title-large">Stok Bengkel</h1>
            <p className="text-slate-400 mt-2">Cari dan lihat ketersediaan barang berkualitas</p>
          </div>
          <Link href="/admin/login" className="btn-orange-login">
            Admin Login
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter Section */}
        <div className="card-container-medium mb-8">
          <div className="grid-cols-responsive">
            {/* Search */}
            <div>
              <label className="form-label-semi-mb">🔍 Cari Nama Barang</label>
              <input
                type="text"
                placeholder="Contoh: Oli, Busi, Filter..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
              />
            </div>

            {/* Kategori Filter */}
            <div>
              <label className="form-label-semi-mb">📦 Kategori</label>
              <select
                value={selectedKategori}
                onChange={(e) => setSelectedKategori(e.target.value)}
                className="form-select"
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
        {error && <div className="alert-error mb-8">⚠️ {error}</div>}

        {/* Loading */}
        {loading && (
          <div className="flex-center py-20">
            <div className="spinner-lg"></div>
          </div>
        )}

        {/* Parts Grid */}
        {!loading && parts.length > 0 && (
          <div className="grid-cols-parts">
            {parts.map((part) => (
              <div key={part._id} onClick={() => setSelectedPart(part)} className="customer-card group">
                {/* Image Container */}
                <div className="customer-card-image-container">
                  {part.gambar ? (
                    <Image
                      src={part.gambar}
                      alt={part.nama}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex-center h-full text-slate-600">
                      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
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
                    <span className="badge-blue-shadow">{part.kategori}</span>
                  </div>

                  {/* Deskripsi Preview */}
                  {part.deskripsi && (
                    <p className="text-xs-muted line-clamp-2 leading-relaxed">
                      {part.deskripsi}
                    </p>
                  )}

                  {/* Harga */}
                  <div className="pt-2 border-t border-slate-700">
                    <p className="text-price-medium">Rp {part.harga.toLocaleString('id-ID')}</p>
                  </div>

                  {/* Stok Status */}
                  <div className="flex-between pt-2">
                    <span className="text-xs-muted">Ketersediaan:</span>
                    <span className={`badge-status ${part.stok > 0 ? 'badge-status-green' : 'badge-status-red'}`}>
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
          <div className="empty-state">
            <svg className="empty-state-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3 className="empty-state-title">Barang tidak ditemukan</h3>
            <p className="text-slate-500">Coba ubah filter atau cari dengan kata kunci yang berbeda</p>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      {selectedPart && (
        <div className="modal-backdrop" onClick={() => setSelectedPart(null)}>
          <div className="modal-content-lg" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-1 md:grid-2-kolom gap-6 p-8">
              {/* Image */}
              <div className="image-container-modal">
                {selectedPart.gambar ? (
                  <Image src={selectedPart.gambar} alt={selectedPart.nama} fill className="object-cover" />
                ) : (
                  <div className="flex-center h-full text-slate-600">
                    <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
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
                  <span className="badge-blue-lg">📦 {selectedPart.kategori}</span>
                </div>

                {/* Harga */}
                <div className="modal-detail-box">
                  <p className="text-sm text-slate-400 mb-1">Harga</p>
                  <p className="text-price-lg">Rp {selectedPart.harga.toLocaleString('id-ID')}</p>
                </div>

                {/* Stok */}
                <div className="modal-detail-box">
                  <p className="text-sm text-slate-400 mb-2">Ketersediaan</p>
                  <p
                    className={`text-2xl font-bold ${
                      selectedPart.stok > 0
                        ? 'text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400'
                        : 'text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400'
                    }`}
                  >
                    {selectedPart.stok > 0 ? `${selectedPart.stok} pcs • Ready Stock` : 'Habis • Tidak Tersedia'}
                  </p>
                </div>

                {/* Deskripsi */}
                {selectedPart.deskripsi && (
                  <div className="modal-detail-box">
                    <p className="text-sm font-semibold text-slate-300 mb-3">Deskripsi Produk</p>
                    <p className="text-slate-300 leading-relaxed text-sm">{selectedPart.deskripsi}</p>
                  </div>
                )}

                {/* Close Button */}
                <button onClick={() => setSelectedPart(null)} className="btn-modal-close">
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
