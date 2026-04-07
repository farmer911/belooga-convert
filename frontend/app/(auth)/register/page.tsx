"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

async function hashSHA256(message: string) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if(password !== confirm) return setError("Passwords do not match");

    try {
      const hashedPass = await hashSHA256(password);
      
      const res = await fetch("http://localhost:8000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: hashedPass })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Registration failed");
      
      alert(data.message);
      window.location.href = "/login";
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
        
        <h2 className="text-[28px] font-bold text-gray-800 mb-6">Join Belooga</h2>
        
        {/* Legacy Social Buttons Panel (Sign up version) */}
        <div className="w-full flex flex-col gap-3 mb-6">
          <Button 
            className="w-full bg-[#3b5998] hover:bg-[#2d4373] text-white rounded-md border-0" 
            onClick={() => console.log('Facebook')}
          >
            <i className="fab fa-facebook-f mr-2" /> Sign up with Facebook
          </Button>
          <Button 
            className="w-full bg-[#db4437] hover:bg-[#c23321] text-white rounded-md border-0" 
            onClick={() => console.log('Google')}
          >
            <i className="fab fa-google mr-2" /> Sign up with Google
          </Button>
          <Button 
            className="w-full bg-[#007bb5] hover:bg-[#005983] text-white rounded-md border-0" 
            onClick={() => console.log('LinkedIn')}
          >
            <i className="fab fa-linkedin-in mr-2" /> Sign up with LinkedIn
          </Button>
        </div>

        <div className="relative w-full flex items-center justify-center mb-6">
           <hr className="w-full border-t border-gray-200" />
           <span className="absolute bg-white px-2 text-gray-500 font-medium text-sm">OR</span>
        </div>
        
        {error && <div className="w-full mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">{error}</div>}

        <form onSubmit={handleRegister} className="flex flex-col gap-4 w-full text-left">
          <div className="flex flex-col gap-1.5">
            <Input 
              type="text" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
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

          <div className="flex flex-col gap-1.5">
            <Input 
              type="password" 
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Verify password"
              className="py-3"
              required 
            />
          </div>

          <Button type="submit" variant="default" className="mt-2 w-full py-3">
            CREATE ACCOUNT
          </Button>
        </form>
        
        <div className="mt-8 flex flex-col gap-2 text-sm text-gray-500">
          <span className="block">
            Already have an account? <a href="/login" className="text-[var(--color-brand-main)] hover:underline ml-1">Login here</a>
          </span>
        </div>
      </div>
    </main>
  );
}
