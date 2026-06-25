import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Part from '@/models/part';
import { uploadImage, deleteImage } from '@/lib/upload';

// PUT /api/parts/[id] - Update part
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const id = params.id;
    const formData = await request.formData();

    // Ambil data
    const nama = formData.get('nama') as string;
    const kategori = formData.get('kategori') as string;
    const harga = formData.get('harga') ? parseFloat(formData.get('harga') as string) : undefined;
    const stok = formData.get('stok') ? parseInt(formData.get('stok') as string) : undefined;
    const deskripsi = formData.get('deskripsi') as string;
    const file = formData.get('gambar') as File | null;

    // Cari part yang akan diupdate
    const existingPart = await Part.findById(id);
    if (!existingPart) {
      return NextResponse.json(
        {
          success: false,
          error: 'Part tidak ditemukan',
        },
        { status: 404 }
      );
    }

    // Update gambar jika ada file baru
    let gambarPath = existingPart.gambar;
    if (file && file.size > 0) {
      // Delete gambar lama
      await deleteImage(existingPart.gambar);
      // Upload gambar baru
      gambarPath = await uploadImage(file);
    }

    // Update part
    const updatedPart = await Part.findByIdAndUpdate(
      id,
      {
        nama: nama || existingPart.nama,
        kategori: kategori || existingPart.kategori,
        harga: harga !== undefined ? harga : existingPart.harga,
        stok: stok !== undefined ? stok : existingPart.stok,
        gambar: gambarPath,
        deskripsi: deskripsi !== '' ? deskripsi : existingPart.deskripsi,
      },
      { new: true }
    );

    return NextResponse.json(
      {
        success: true,
        data: updatedPart,
        message: 'Part berhasil diupdate',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('PUT /api/parts/[id] error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Gagal mengupdate part',
      },
      { status: 500 }
    );
  }
}

// DELETE /api/parts/[id] - Hapus part
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const id = params.id;

    // Cari part yang akan dihapus
    const part = await Part.findById(id);
    if (!part) {
      return NextResponse.json(
        {
          success: false,
          error: 'Part tidak ditemukan',
        },
        { status: 404 }
      );
    }

    // Hapus gambar
    if (part.gambar) {
      await deleteImage(part.gambar);
    }

    // Hapus dokumen dari database
    await Part.findByIdAndDelete(id);

    return NextResponse.json(
      {
        success: true,
        message: 'Part berhasil dihapus',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE /api/parts/[id] error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Gagal menghapus part',
      },
      { status: 500 }
    );
  }
}