"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Kita masukkan username ke dalam parameter email
    const { error: authError } = await signIn.email({ 
      email: username, 
      password 
    });

    if (authError) {
      setError("Username atau Password salah.");
    } else {
      router.push("/dashboard");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleLogin} className="max-w-sm w-full p-8 bg-white border rounded-lg shadow-sm space-y-4">
        <h1 className="text-xl font-bold text-center">Login Admin GarasiKu</h1>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        
        <input 
          type="text" 
          placeholder="Username" 
          required 
          onChange={(e) => setUsername(e.target.value)} 
          className="w-full p-2 border rounded" 
        />
        <input 
          type="password" 
          placeholder="Password" 
          required 
          onChange={(e) => setPassword(e.target.value)} 
          className="w-full p-2 border rounded" 
        />
        
        <button type="submit" disabled={loading} className="w-full py-2 bg-black text-white rounded">
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>
    </div>
  );
}