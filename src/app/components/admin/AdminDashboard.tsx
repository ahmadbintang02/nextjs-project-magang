'use client';

import Link from 'next/link';
import { useSession, signOut } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminDashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) {
      router.push('/admin/login');
    }
  }, [session, isPending, router]);

  if (isPending || !session) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-slate-400">Selamat datang, {session.user.name}</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/admin/parts"
            className="bg-slate-800 border border-slate-700 p-6 rounded-xl hover:border-blue-500 hover:shadow-lg transition cursor-pointer"
          >
            <h2 className="text-2xl font-bold text-slate-100 mb-2">
              📦 Kelola Stok Barang
            </h2>
            <p className="text-slate-400">Tambah, edit, atau hapus barang</p>
          </Link>

          <Link
            href="/customer/dashboard"
            className="bg-slate-800 border border-slate-700 p-6 rounded-xl hover:border-blue-500 hover:shadow-lg transition cursor-pointer"
          >
            <h2 className="text-2xl font-bold text-slate-100 mb-2">
              👁️ Lihat Dashboard Customer
            </h2>
            <p className="text-slate-400">Preview tampilan customer</p>
          </Link>
        </div>

        <div className="mt-8">
          <button
            onClick={async () => {
              await signOut();
              router.push('/admin/login');
            }}
            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Logout
          </button>
        </div>
      </main>
    </div>
  );
}