import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Part from "@/models/part";

// GET: Mengambil semua data suku cadang
export async function GET() {
  try {
    await connectDB();
    // Mengambil data dan mengurutkannya dari yang terbaru
    const parts = await Part.find({}).sort({ createdAt: -1 }); 
    
    return NextResponse.json({ success: true, data: parts }, { status: 200 });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data suku cadang" }, 
      { status: 500 }
    );
  }
}

// POST: Menambahkan data suku cadang baru (Nanti dipanggil oleh Admin di Dashboard)
export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Membuat dokumen baru di MongoDB
    const newPart = await Part.create(body);
    
    return NextResponse.json({ success: true, data: newPart }, { status: 201 });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menambahkan suku cadang baru" }, 
      { status: 500 }
    );
  }
}