'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Part, KategoriType } from '@/types/part';
import { KATEGORI } from '@/lib/spare_part';

interface PartFormProps {
  partId?: string;
}

export default function PartForm({ partId }: PartFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nama: '',
    kategori: '' as KategoriType,
    harga: '',
    stok: '',
    deskripsi: '',
  });
  const [gambar, setGambar] = useState<File | null>(null);
  const [gambarPreview, setGambarPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (partId) {
      loadPartData();
    } else {
      setFormData((prev) => ({
        ...prev,
        kategori: KATEGORI[0],
      }));
    }
  }, [partId]);

  const loadPartData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/parts`);
      const result = await response.json();

      if (result.success) {
        const part = result.data.find((p: Part) => p._id === partId);
        if (part) {
          setFormData({
            nama: part.nama,
            kategori: part.kategori,
            harga: part.harga.toString(),
            stok: part.stok.toString(),
            deskripsi: part.deskripsi || '',
          });
          setGambarPreview(part.gambar);
          setIsEditing(true);
        }
      }
    } catch (err) {
      console.error('Load part error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
        setError('Tipe file hanya boleh JPEG, PNG, WebP, atau GIF');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran file maksimal 5MB');
        return;
      }

      setGambar(file);
      setError('');

      const reader = new FileReader();
      reader.onloadend = () => {
        setGambarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.nama || !formData.kategori || !formData.harga || !formData.stok) {
      setError('Semua field yang bertanda * harus diisi');
      return;
    }

    if (!isEditing && !gambar) {
      setError('Gambar harus diupload');
      return;
    }

    try {
      setLoading(true);

      const fd = new FormData();
      fd.append('nama', formData.nama);
      fd.append('kategori', formData.kategori);
      fd.append('harga', formData.harga);
      fd.append('stok', formData.stok);
      fd.append('deskripsi', formData.deskripsi);

      if (gambar) {
        fd.append('gambar', gambar);
      }

      const response = await fetch(isEditing ? `/api/parts/${partId}` : '/api/parts', {
        method: isEditing ? 'PUT' : 'POST',
        body: fd,
      });

      const result = await response.json();

      if (result.success) {
        router.push('/admin/parts');
        router.refresh();
      } else {
        setError(result.error || 'Gagal menyimpan part');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan part');
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditing && !gambarPreview) {
    return (
      <div className="bg-main-gradient flex-center">
        <div className="text-center">
          <div className="spinner-lg"></div>
          <p className="mt-4 text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-main-gradient flex flex-col">
      {/* Header */}
      <div className="header-container">
        <div className="header-content max-w-2xl">
          <h1 className="header-title-medium">
            {isEditing ? 'Edit Barang' : 'Tambah Barang Baru'}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        <div className="card-container-large">
          {error && <div className="alert-error mb-6">⚠️ {error}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nama Barang */}
            <div>
              <label className="form-label">
                Nama Barang <span className="required-indicator">*</span>
              </label>
              <input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Contoh: Oil Mesran Super 20W-50 1L"
                required
              />
            </div>

            {/* Kategori */}
            <div>
              <label className="form-label">
                Kategori <span className="required-indicator">*</span>
              </label>
              <select
                name="kategori"
                value={formData.kategori}
                onChange={handleInputChange}
                className="form-select"
                required
              >
                <option value="">Pilih Kategori</option>
                {KATEGORI.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>

            {/* Harga & Stok */}
            <div className="grid-2-kolom">
              <div>
                <label className="form-label">
                  Harga (Rp) <span className="required-indicator">*</span>
                </label>
                <input
                  type="number"
                  name="harga"
                  value={formData.harga}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="45000"
                  required
                  min="0"
                />
              </div>
              <div>
                <label className="form-label">
                  Stok (pcs) <span className="required-indicator">*</span>
                </label>
                <input
                  type="number"
                  name="stok"
                  value={formData.stok}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="10"
                  required
                  min="0"
                />
              </div>
            </div>

            {/* Deskripsi */}
            <div>
              <label className="form-label">Deskripsi</label>
              <textarea
                name="deskripsi"
                value={formData.deskripsi}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder="Deskripsi detail produk (opsional)"
                rows={4}
              />
            </div>

            {/* Gambar */}
            <div>
              <label className="form-label">
                Gambar {!isEditing && <span className="required-indicator">*</span>}
              </label>

              {gambarPreview && (
                <div className="image-preview-container">
                  <Image src={gambarPreview} alt="Preview" fill className="object-cover" />
                </div>
              )}

              <div className="form-dropzone">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-input"
                  {...(isEditing ? {} : { required: true })}
                />
                <label htmlFor="file-input" className="cursor-pointer block">
                  <svg className="mx-auto h-12 w-12 text-slate-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-slate-300 font-semibold">Klik atau drag gambar</p>
                  <p className="text-slate-500 text-sm mt-1">JPEG, PNG, WebP, GIF • Max 5MB</p>
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-6 border-t border-slate-700">
              <button type="submit" disabled={loading} className="btn-submit-half">
                {loading ? 'Menyimpan...' : isEditing ? 'Update' : 'Tambah'}
              </button>
              <button type="button" onClick={() => router.back()} className="btn-flex-secondary">
                Batal
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
