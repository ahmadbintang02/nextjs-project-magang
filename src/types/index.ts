export interface IPart {
  _id?: string;
  name: string;
  category: string; // Misal: Oli, Busi, Kampas Rem
  price: number;
  stock: number;
  location?: string; // Posisi rak
  imageBase64?: string; // Gambar dikonversi ke Base64 sesuai README
  createdAt?: Date;
  updatedAt?: Date;
}