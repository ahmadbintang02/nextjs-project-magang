import mongoose, { Schema, Document } from 'mongoose';

export interface IPart extends Document {
  nama: string;
  kategori: 'Oli/Minyak' | 'Busi' | 'Filter' | 'Kampas Rem' | 'Ban/Tire' | 'Aki/Battery' | 'Bearing/Laher' | 'Seal/Packing' | 'Kabel/Wire' | 'Lampu/Light' | 'Timing Belt' | 'Coolant' | 'Lainnya';
  harga: number;
  stok: number;
  gambar: string; // Path ke file gambar
  deskripsi?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PartSchema = new Schema<IPart>(
  {
    nama: {
      type: String,
      required: [true, 'Nama barang harus diisi'],
      trim: true,
    },
    kategori: {
      type: String,
      enum: [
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
      ],
      required: [true, 'Kategori harus dipilih'],
    },
    harga: {
      type: Number,
      required: [true, 'Harga harus diisi'],
      min: [0, 'Harga tidak bisa negatif'],
    },
    stok: {
      type: Number,
      required: [true, 'Stok harus diisi'],
      min: [0, 'Stok tidak bisa negatif'],
    },
    gambar: {
      type: String,
      required: [true, 'Gambar harus diupload'],
    },
    deskripsi: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Hindari re-compile model jika sudah ada
const Part = mongoose.models.Part || mongoose.model<IPart>('Part', PartSchema);

export default Part;