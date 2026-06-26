export interface Part {
  _id: string;
  nama: string;
  kategori: string;
  harga: number;
  stok: number;
  gambar: string;
  deskripsi?: string;
}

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