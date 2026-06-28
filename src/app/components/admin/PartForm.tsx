'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Part, KategoriType } from '@/types/part';
import { KATEGORI } from '@/lib/constants';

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
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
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

      const response = await fetch(
        isEditing ? `/api/parts/${partId}` : '/api/parts',
        {
          method: isEditing ? 'PUT' : 'POST',
          body: fd,
        }
      );

      const result = await response.json();

      if (result.success) {
        router.push('/admin/parts');
        router.refresh();
      } else {
        setError(result.error || 'Gagal menyimpan part');
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal menyimpan part'
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditing && !gambarPreview) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-700 border-t-blue-500 mx-auto"></div>
          <p className="mt-4 text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header dengan Tombol Back & Title */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">

            {/* Title - Tambah / Edit Barang */}
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              {isEditing ? 'Edit Barang' : 'Tambah Barang Baru'}
            </h1>

            {/* Spacer - Untuk balance */}
            <div className="flex-shrink-0 w-24"></div>
          </div>
        </div>
      </div>

      {/* Main Content - Flex Grow untuk isi ruang */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl shadow-lg hover:border-slate-600 transition">
          {error && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-700 text-red-300 rounded-lg">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nama Barang */}
            <div>
              <label className="block text-sm font-bold text-slate-200 mb-2">
                Nama Barang <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="Contoh: Oil Mesran Super 20W-50 1L"
                required
              />
            </div>

            {/* Kategori */}
            <div>
              <label className="block text-sm font-bold text-slate-200 mb-2">
                Kategori <span className="text-red-400">*</span>
              </label>
              <select
                name="kategori"
                value={formData.kategori}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition cursor-pointer"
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
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-200 mb-2">
                  Harga (Rp) <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  name="harga"
                  value={formData.harga}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="45000"
                  required
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-200 mb-2">
                  Stok (pcs) <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  name="stok"
                  value={formData.stok}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="10"
                  required
                  min="0"
                />
              </div>
            </div>

            {/* Deskripsi */}
            <div>
              <label className="block text-sm font-bold text-slate-200 mb-2">
                Deskripsi
              </label>
              <textarea
                name="deskripsi"
                value={formData.deskripsi}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="Deskripsi detail produk (opsional)"
                rows={4}
              />
            </div>

            {/* Gambar */}
            <div>
              <label className="block text-sm font-bold text-slate-200 mb-2">
                Gambar {!isEditing && <span className="text-red-400">*</span>}
              </label>

              {gambarPreview && (
                <div className="mb-4 relative w-full h-48 rounded-lg overflow-hidden bg-slate-700 border border-slate-600">
                  <Image
                    src={gambarPreview}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div className="bg-slate-700 border-2 border-dashed border-slate-600 rounded-lg p-6 text-center hover:border-blue-500 transition">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-input"
                  {...(isEditing ? {} : { required: true })}
                />
                <label
                  htmlFor="file-input"
                  className="cursor-pointer block"
                >
                  <svg
                    className="mx-auto h-12 w-12 text-slate-500 mb-2"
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
                  <p className="text-slate-300 font-semibold">Klik atau drag gambar</p>
                  <p className="text-slate-500 text-sm mt-1">
                    JPEG, PNG, WebP, GIF • Max 5MB
                  </p>
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-6 border-t border-slate-700">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 shadow-lg"
              >
                {loading ? 'Menyimpan...' : isEditing ? 'Update' : 'Tambah'}
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold py-3 rounded-lg transition border border-slate-600 hover:border-slate-500"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}