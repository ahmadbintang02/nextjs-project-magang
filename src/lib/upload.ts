import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

const UPLOAD_DIR = join(process.cwd(), 'public', 'uploads');

/**
 * Pastikan folder uploads ada
 */
export async function ensureUploadDir() {
  if (!existsSync(UPLOAD_DIR)) {
    await mkdir(UPLOAD_DIR, { recursive: true });
  }
}

/**
 * Upload file gambar
 * @param file - File dari FormData
 * @returns URL path untuk disimpan ke database
 */
export async function uploadImage(file: File): Promise<string> {
  try {
    await ensureUploadDir();

    // Validasi file
    if (!file) {
      throw new Error('File tidak ditemukan');
    }

    // Validasi tipe file
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Tipe file hanya boleh JPEG, PNG, WebP, atau GIF');
    }

    // Validasi ukuran (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      throw new Error('Ukuran file maksimal 5MB');
    }

    // Generate nama file unik
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(7);
    const ext = file.name.split('.').pop();
    const filename = `${timestamp}-${random}.${ext}`;

    // Convert file ke buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Simpan file
    const filePath = join(UPLOAD_DIR, filename);
    await writeFile(filePath, buffer);

    // Return path untuk disimpan ke database
    const imagePath = `/uploads/${filename}`;
    return imagePath;
  } catch (error) {
    throw new Error(`Upload gambar gagal: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Delete file gambar
 * @param imagePath - Path gambar dari database (contoh: /uploads/file.jpg)
 */
export async function deleteImage(imagePath: string): Promise<void> {
  try {
    if (!imagePath || imagePath === '') return;

    const filename = imagePath.split('/').pop();
    if (!filename) return;

    const filePath = join(UPLOAD_DIR, filename);

    // Check apakah file ada sebelum delete
    if (existsSync(filePath)) {
      const { unlink } = await import('fs/promises');
      await unlink(filePath);
    }
  } catch (error) {
    console.error('Delete gambar gagal:', error);
    // Jangan throw error, lanjut aja
  }
}