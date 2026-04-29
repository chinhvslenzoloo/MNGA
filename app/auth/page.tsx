"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/Nav";
import { useAuth } from "@/lib/AuthContext";
import { useRouter } from "next/navigation";
import { User, Mail, ShieldCheck, Lock, ArrowRight } from "lucide-react";

export default function AuthPage() {
  const { user, signInWithGoogle, signInWithGithub, signInFake, loading } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user && !loading) {
      router.push("/");
    }
  }, [user, loading, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, any email/password triggers the fake login
    if (email && password) {
      signInFake();
    }
  };

  if (loading) return null;

  return (
    <main>
      <Nav />
      <div className="container flex justify-center items-center py-24">
        <div className="w-full max-w-md border-all p-8 md:p-12">
          <header className="mb-12 border-b-2 border-foreground pb-6">
            <h1 className="text-4xl mb-2">ACCESS</h1>
            <p className="text-xs font-bold tracking-widest text-red">SECURE AUTHENTICATION</p>
          </header>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 mb-12">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase opacity-60 flex items-center gap-2">
                <Mail size={12} /> Email Address
              </label>
              <input 
                type="email" 
                placeholder="USER@ANTIGRAVITY.IO" 
                className="input text-xs font-bold uppercase"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase opacity-60 flex items-center gap-2">
                <Lock size={12} /> Password
              </label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="input text-xs font-bold"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary flex justify-between items-center py-4 px-6">
              <span className="font-bold">SIGN IN</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="flex items-center gap-4 my-8">
            <div className="h-[1px] bg-foreground/10 flex-1"></div>
            <span className="text-[10px] font-bold opacity-30">OR CONTINUE WITH</span>
            <div className="h-[1px] bg-foreground/10 flex-1"></div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={signInWithGoogle}
                className="btn flex items-center justify-center gap-3 py-3 hover:bg-black hover:text-white group"
              >
                <Mail className="group-hover:text-red transition-colors" size={18} />
                <span className="text-[10px] font-bold">GOOGLE</span>
              </button>

              <button 
                onClick={signInWithGithub}
                className="btn flex items-center justify-center gap-3 py-3 hover:bg-black hover:text-white group"
              >
                <User className="group-hover:text-red transition-colors" size={18} />
                <span className="text-[10px] font-bold">GITHUB</span>
              </button>
            </div>

            <button 
              onClick={signInFake}
              className="btn bg-black text-white flex items-center justify-center gap-4 py-4 hover:bg-red transition-colors"
            >
              <ShieldCheck size={20} />
              <span className="font-bold">DEMO LOGIN</span>
            </button>
          </div>

          <div className="mt-12 pt-8 border-t">
            <p className="text-[10px] leading-relaxed opacity-60 uppercase">
              By accessing this terminal, you agree to the protocols of the Antigravity Collective.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
