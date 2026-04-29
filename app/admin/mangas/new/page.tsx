"use client";

import { useAuth } from "@/lib/AuthContext";
import Nav from "@/components/Nav";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronLeft, Save, Upload, Info, Image as ImageIcon } from "lucide-react";

export default function NewMangaPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !user.isAdmin)) {
      router.push("/");
    }
  }, [user, loading, router]);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    artist: "",
    type: "manga",
    status: "ongoing",
    synopsis: "",
    genres: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("SERIES DATA SAVED SUCCESSFULLY (MOCKED)");
    router.push("/admin");
  };

  if (loading || !user || !user.isAdmin) return null;

  return (
    <main className="bg-[#f5f5f0] min-h-screen text-black pb-24">
      <Nav />
      
      <div className="container max-w-4xl">
        <header className="mb-12 border-b-2 border-foreground pb-8 flex justify-between items-end">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="hover:text-red">
              <ChevronLeft size={32} />
            </Link>
            <div>
              <h1 className="text-6xl font-bold mb-2 uppercase">NEW SERIES</h1>
              <p className="text-xs font-bold text-red tracking-widest uppercase">CREATE ENTRY IN DATABASE</p>
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Metadata Section */}
          <div className="md:col-span-8 flex flex-col gap-8">
            <div className="border-all p-8 bg-white">
              <div className="flex items-center gap-2 mb-6 border-b pb-4">
                <Info size={18} className="text-red" />
                <h3 className="font-bold text-sm uppercase tracking-widest">BASIC INFORMATION</h3>
              </div>
              
              <div className="grid gap-6">
                <div>
                  <label className="text-[10px] font-bold uppercase mb-2 block opacity-40">Series Title</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-transparent border-all border-black/10 focus:border-red outline-none p-4 font-bold"
                    placeholder="ENTER TITLE..."
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-bold uppercase mb-2 block opacity-40">Author</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-all border-black/10 focus:border-red outline-none p-4 font-bold"
                      placeholder="AUTHOR NAME"
                      value={formData.author}
                      onChange={(e) => setFormData({...formData, author: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase mb-2 block opacity-40">Artist</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-all border-black/10 focus:border-red outline-none p-4 font-bold"
                      placeholder="ARTIST NAME"
                      value={formData.artist}
                      onChange={(e) => setFormData({...formData, artist: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-bold uppercase mb-2 block opacity-40">Format</label>
                    <select 
                      className="w-full bg-transparent border-all border-black/10 focus:border-red outline-none p-4 font-bold uppercase"
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                      <option value="manga">Manga</option>
                      <option value="manhwa">Manhwa</option>
                      <option value="manhua">Manhua</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase mb-2 block opacity-40">Status</label>
                    <select 
                      className="w-full bg-transparent border-all border-black/10 focus:border-red outline-none p-4 font-bold uppercase"
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    >
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                      <option value="hiatus">Hiatus</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase mb-2 block opacity-40">Synopsis</label>
                  <textarea 
                    rows={6}
                    className="w-full bg-transparent border-all border-black/10 focus:border-red outline-none p-4 font-bold text-sm resize-none"
                    placeholder="ENTER STORY SUMMARY..."
                    value={formData.synopsis}
                    onChange={(e) => setFormData({...formData, synopsis: e.target.value})}
                  ></textarea>
                </div>
              </div>
            </div>
          </div>

          {/* Cover & Assets */}
          <div className="md:col-span-4 flex flex-col gap-8">
            <div className="border-all p-8 bg-white">
              <div className="flex items-center gap-2 mb-6 border-b pb-4">
                <ImageIcon size={18} className="text-red" />
                <h3 className="font-bold text-sm uppercase tracking-widest">VISUAL ASSETS</h3>
              </div>
              
              <div className="aspect-[3/4] bg-black/5 border-all border-dashed flex flex-col items-center justify-center text-center p-8 mb-4 hover:border-red transition-all cursor-pointer">
                <Upload size={32} className="opacity-20 mb-4" />
                <span className="text-[10px] font-bold uppercase opacity-40">DRAG COVER IMAGE HERE OR CLICK TO UPLOAD</span>
              </div>
              <p className="text-[8px] font-bold opacity-30 uppercase">MAX SIZE: 2MB | JPG, PNG, WEBP</p>
            </div>

            <button type="submit" className="btn btn-primary w-full py-6 flex items-center justify-center gap-3 font-black text-lg">
              <Save size={24} /> SAVE SERIES
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
