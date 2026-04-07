"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

async function hashSHA256(message: string) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { login } = useAuthStore();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const hashedPass = await hashSHA256(password);
      
      const res = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: hashedPass })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Login failed");
      
      login(data.access_token, data.refresh_token, { email: data.email });
      router.push("/profile");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <main 
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-8 bg-gray-100"
      // Simulated legacy background-image-holder
      style={{ backgroundImage: "linear-gradient(to bottom right, rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/images/login-background.jpg')" }}
    >
      <div className="w-full max-w-lg bg-white rounded-lg shadow-sm border border-gray-200 p-8 md:p-10 flex flex-col items-center text-center">
        
        <h2 className="text-[28px] font-bold text-gray-800 mb-6">Login to continue</h2>
        
        {/* Legacy Social Buttons Panel */}
        <div className="w-full flex flex-col gap-3 mb-6">
          <Button 
            className="w-full bg-[#3b5998] hover:bg-[#2d4373] text-white rounded-md border-0" 
            onClick={() => console.log('Facebook')}
          >
            <i className="fab fa-facebook-f mr-2" /> Login with Facebook
          </Button>
          <Button 
            className="w-full bg-[#db4437] hover:bg-[#c23321] text-white rounded-md border-0" 
            onClick={() => console.log('Google')}
          >
            <i className="fab fa-google mr-2" /> Login with Google
          </Button>
          <Button 
            className="w-full bg-[#007bb5] hover:bg-[#005983] text-white rounded-md border-0" 
            onClick={() => console.log('LinkedIn')}
          >
            <i className="fab fa-linkedin-in mr-2" /> Login with LinkedIn
          </Button>
        </div>

        <hr className="w-full border-t border-gray-200 mb-6" />

        <p className="text-gray-500 text-lg mb-6">Sign in or create an account</p>
        
        {error && <div className="w-full mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">{error}</div>}

        <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full text-left">
          <div className="flex flex-col gap-1.5">
            <Input 
              type="text" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Username or Email"
              className="py-3"
              required 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="py-3"
              required 
            />
          </div>

          <Button type="submit" variant="default" className="mt-2 w-full py-3">
            LOGIN
          </Button>
        </form>
        
        <div className="mt-8 flex flex-col gap-2 text-sm text-gray-500">
          <span className="block">
            Dont have an account yet? <a href="/register" className="text-[var(--color-brand-main)] hover:underline ml-1">Create account</a>
          </span>
          <span className="block">
            Forgot your password? <a href="/forgot-password" className="text-[var(--color-brand-main)] hover:underline ml-1">Recover account</a>
          </span>
        </div>
      </div>
    </main>
  );
}
