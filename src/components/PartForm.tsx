'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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

interface PartFormProps {
  partId?: string;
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

export default function PartForm({ partId }: PartFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nama: '',
    kategori: '',
    harga: '',
    stok: '',
    deskripsi: '',
  });
  const [gambar, setGambar] = useState<File | null>(null);
  const [gambarPreview, setGambarPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Load data jika edit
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
      // Validasi file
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

      // Preview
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

    // Validasi
    if (!formData.nama || !formData.kategori || !formData.harga || !formData.stok) {
      setError('Semua field harus diisi');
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
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEditing ? 'Edit Barang' : 'Tambah Barang Baru'}
      </h1>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nama */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nama Barang *
          </label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Contoh: Oil Mesran Super 20W-50 1L"
            required
          />
        </div>

        {/* Kategori */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kategori *
          </label>
          <select
            name="kategori"
            value={formData.kategori}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Harga (Rp) *
            </label>
            <input
              type="number"
              name="harga"
              value={formData.harga}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="45000"
              required
              min="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stok (pcs) *
            </label>
            <input
              type="number"
              name="stok"
              value={formData.stok}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="10"
              required
              min="0"
            />
          </div>
        </div>

        {/* Deskripsi */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Deskripsi
          </label>
          <textarea
            name="deskripsi"
            value={formData.deskripsi}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Deskripsi detail produk (opsional)"
            rows={4}
          />
        </div>

        {/* Gambar */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gambar {!isEditing && '*'}
          </label>

          {gambarPreview && (
            <div className="mb-4 relative w-full h-48 rounded-lg overflow-hidden bg-gray-200">
              <Image
                src={gambarPreview}
                alt="Preview"
                fill
                className="object-cover"
              />
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            {... (isEditing ? {} : { required: true })}
          />
          <p className="text-sm text-gray-500 mt-2">
            Format: JPEG, PNG, WebP, GIF. Maksimal 5MB
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition font-medium"
          >
            {loading ? 'Menyimpan...' : isEditing ? 'Update' : 'Tambah'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 transition font-medium"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}
