import mongoose, { Schema, Document } from 'mongoose';

// 1. Definisikan tipe Kategori sesuai request
export type KategoriType = 
  | 'Oli/Minyak'
  | 'Busi'
  | 'Filter'
  | 'Kampas Rem'
  | 'Ban/Tire'
  | 'Aki/Battery'
  | 'Bearing/Laher'
  | 'Seal/Packing'
  | 'Kabel/Wire'
  | 'Lampu/Light'
  | 'Timing Belt'
  | 'Coolant'
  | 'Lainnya';

// 2. Interface Utama yang kamu minta
export interface Part {
  _id: string;
  nama: string;
  kategori: KategoriType;
  harga: number;
  stok: number;
  gambar: string;
  deskripsi?: string;
}

// 3. Satukan ke Document Mongoose TANPA menulis ulang propertinya
// Omit digunakan untuk membuang '_id' string bawaan interface Part, 
// karena Mongoose Document sudah otomatis menyediakan properti '_id' dengan tipe yang sesuai.
export interface IPart extends Omit<Part, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// 4. Skema Mongoose
const PartSchema = new Schema<IPart>(
  {
    nama: {
      type: String,
      required: [true, 'Nama barang harus diisi'],
      trim: true,
    },
    kategori: {
      type: String,
      // Validasi enum mongoose mengambil tipe langsung dari struktur data array agar sinkron
      enum: [
        'Oli/Minyak', 'Busi', 'Filter', 'Kampas Rem', 'Ban/Tire', 
        'Aki/Battery', 'Bearing/Laher', 'Seal/Packing', 'Kabel/Wire', 
        'Lampu/Light', 'Timing Belt', 'Coolant', 'Lainnya'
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

// Hindari re-compile model, nama disesuaikan agar tidak bentrok dengan interface Part
const PartModel = mongoose.models.Part || mongoose.model<IPart>('Part', PartSchema);

export default PartModel;