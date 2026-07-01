import mongoose, { Schema, Document } from 'mongoose';

// 1. Array konstanta tunggal (sumber utama )
export const KATEGORI_LIST = [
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
  'V-Belt/Rantai',
  'Coolant',
  'Lainnya'
] as const;

// 2. TypeScript dari array
export type KategoriType = typeof KATEGORI_LIST[number];

// 3. Interface Utama untuk Frontend / Aplikasi
export interface Part {
  _id: string;
  nama: string;
  kategori: KategoriType;
  harga: number;
  stok: number;
  gambar: string;
  deskripsi?: string;
}

// 4. Integrasi ke Document Mongoose
export interface IPart extends Omit<Part, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// 5. Skema Mongoose
const PartSchema = new Schema<IPart>(
  {
    nama: {
      type: String,
      required: [true, 'Nama barang harus diisi'],
      trim: true,
    },
    kategori: {
      type: String,
      // Ambil data dari array utama
      enum: {
        values: KATEGORI_LIST,
      },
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

const PartModel = mongoose.models.Part || mongoose.model<IPart>('Part', PartSchema);

export default PartModel;