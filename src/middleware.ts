import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Proteksi routes admin
  if (pathname.startsWith("/admin")) {
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });

      if (!session) {
        return NextResponse.redirect(new URL("/admin/login", request.url));
      }

      // Cek role admin (opsional, sesuaikan dengan schema Anda)
      // if (session.user.role !== 'admin') {
      //   return NextResponse.redirect(new URL("/dashboard", request.url));
      // }
    } catch (error) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};