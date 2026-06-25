/**
 * SEED SCRIPT - Jalankan hanya sekali untuk membuat admin user pertama
 *
 * Cara menjalankan:
 * npx ts-node scripts/seed-admin.ts
 *
 * atau jika tidak bisa, edit ini di file sesuai dengan setup Anda
 */

import mongoose from 'mongoose';
import { hash } from 'bcryptjs';
import path from 'path';
import dotenv from 'dotenv';

// Muat file .env.local secara manual
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function seedAdmin() {
  try {
    // Connect ke MongoDB
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI tidak ditemukan di .env.local');
    }

    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    // Get atau create users collection
    const db = mongoose.connection.db;
    const usersCollection = db?.collection('users');

    if (!usersCollection) {
      throw new Error('Gagal akses collection users');
    }

    // Cek apakah admin sudah ada
    const adminExists = await usersCollection.findOne({
      email: 'admin@bengkel.local',
    });

    if (adminExists) {
      console.log('⚠️  Admin sudah ada di database');
      process.exit(0);
    }

    // Hash password
    const hashedPassword = await hash('admin123', 10);

    // Create admin user
    const adminUser = {
      email: 'admin@bengkel.local',
      name: 'Administrator',
      password: hashedPassword, // Better Auth akan handle ini dengan benar
      emailVerified: new Date(),
      image: null,
      role: 'admin', // Custom field
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await usersCollection.insertOne(adminUser);

    console.log('✅ Admin user berhasil dibuat!');
    console.log('');
    console.log('📧 Email: admin@bengkel.local');
    console.log('🔑 Password: admin123');
    console.log('');
    console.log('⚠️  PENTING: Ubah password setelah login pertama!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

seedAdmin();