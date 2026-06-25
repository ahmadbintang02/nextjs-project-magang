import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Part from '@/models/part';
import { uploadImage } from '@/lib/upload';

// GET /api/parts - Ambil semua parts atau filter
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    // Ambil query parameters untuk filter
    const searchParams = request.nextUrl.searchParams;
    const kategori = searchParams.get('kategori');
    const search = searchParams.get('search');

    // Build filter query
    const filter: any = {};

    if (kategori && kategori !== 'Semua') {
      filter.kategori = kategori;
    }

    if (search) {
      filter.nama = { $regex: search, $options: 'i' }; // Case-insensitive search
    }

    // Query dengan sort terbaru
    const parts = await Part.find(filter).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        data: parts,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/parts error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Gagal mengambil data parts',
      },
      { status: 500 }
    );
  }
}

// POST /api/parts - Tambah part baru dengan upload gambar
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const formData = await request.formData();

    // Ambil data dari form
    const nama = formData.get('nama') as string;
    const kategori = formData.get('kategori') as string;
    const harga = parseFloat(formData.get('harga') as string);
    const stok = parseInt(formData.get('stok') as string);
    const deskripsi = formData.get('deskripsi') as string;
    const file = formData.get('gambar') as File;

    // Validasi input
    if (!nama || !kategori || !harga || stok === null || !file) {
      return NextResponse.json(
        {
          success: false,
          error: 'Semua field harus diisi dan gambar harus diupload',
        },
        { status: 400 }
      );
    }

    // Upload gambar
    const gambarPath = await uploadImage(file);

    // Buat dokumen baru
    const newPart = await Part.create({
      nama,
      kategori,
      harga,
      stok,
      gambar: gambarPath,
      deskripsi: deskripsi || undefined,
    });

    return NextResponse.json(
      {
        success: true,
        data: newPart,
        message: 'Part berhasil ditambahkan',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/parts error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Gagal menambahkan part',
      },
      { status: 500 }
    );
  }
}