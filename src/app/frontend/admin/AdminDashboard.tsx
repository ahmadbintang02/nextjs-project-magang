'use client';

import Link from 'next/link';
import { useSession, signOut } from '@/lib/admin_login';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

  // Logika untuk mengambil data session admin yang aktif dan mendefinisikan router navigasi
   // Logika untuk mengarahkan pengguna kembali ke halaman login jika sesi tidak aktif atau selesai dimuat
   // Logika untuk menampilkan loading screen ketika status sesi sedang dimuat atau sesi tidak ditemukan
   // Logika untuk melakukan sign out (logout) sesi admin dan mengarahkan kembali ke halaman login admin
export default function AdminDashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) {
      router.push('/admin/login');
    }
  }, [session, isPending, router]);

  if (isPending || !session) {
    return <div className="admin-dashboard-loading">Loading...</div>;
  }

  return (
    <div className="bg-main-gradient">
      <div className="header-container">
        <div className="header-content">
          <h1 className="admin-dashboard-title">Admin Dashboard</h1>
          <p className="admin-dashboard-welcome">Selamat datang, {session.user.name}</p>
        </div>
      </div>

      <main className="admin-dashboard-main">
        <div className="admin-dashboard-grid">
          <Link href="/admin/parts" className="card-interactive">
            <h2 className="admin-dashboard-card-title">📦 Kelola Stok Barang</h2>
            <p className="admin-dashboard-card-desc">Tambah, edit, atau hapus barang</p>
          </Link>

          <Link href="/customer/dashboard" className="card-interactive">
            <h2 className="admin-dashboard-card-title">👁️ Lihat Dashboard Customer</h2>
            <p className="admin-dashboard-card-desc">Preview tampilan customer</p>
          </Link>
        </div>

        <div className="admin-dashboard-logout-wrapper">
          <button
            onClick={async () => {
              await signOut();
              router.push('/admin/login');
            }}
            className="btn-danger"
          >
            Logout
          </button>
        </div>
      </main>
    </div>
  );
}
