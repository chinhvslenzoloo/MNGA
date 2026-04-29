"use client";

import { useAuth } from "@/lib/AuthContext";
import Nav from "@/components/Nav";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronLeft, Upload, FileType, CheckCircle2, AlertCircle, Zap } from "lucide-react";
import { getSeriesById } from "@/lib/data";

export default function ChapterUploadPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const seriesId = params.id as string;
  const series = getSeriesById(seriesId);

  useEffect(() => {
    if (!loading && (!user || !user.isAdmin)) {
      router.push("/");
    }
  }, [user, loading, router]);

  const [step, setStep] = useState(1);
  const [compressing, setCompressing] = useState(false);

  const startUpload = () => {
    setStep(2);
    setCompressing(true);
    setTimeout(() => {
      setCompressing(false);
      setStep(3);
    }, 3000);
  };

  if (loading || !user || !user.isAdmin || !series) return null;

  return (
    <main className="bg-[#f5f5f0] min-h-screen text-black pb-24">
      <Nav />
      
      <div className="container max-w-4xl">
        <header className="mb-12 border-b-2 border-foreground pb-8">
          <div className="flex items-center gap-6 mb-4">
            <Link href="/admin" className="hover:text-red">
              <ChevronLeft size={32} />
            </Link>
            <div>
              <h1 className="text-4xl font-bold uppercase">{series.title}</h1>
              <p className="text-xs font-bold text-red tracking-widest uppercase">UPLOAD NEW CHAPTER</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Main Flow */}
          <div className="md:col-span-8">
            <div className="border-all p-8 bg-white">
              {step === 1 && (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mb-8 border-2 border-dashed border-black/20">
                    <Upload size={32} className="opacity-20" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">DRAG & DROP CHAPTER PAGES</h3>
                  <p className="text-xs font-bold uppercase opacity-40 mb-12">ZIP or Individual JPG/PNG/WEBP files</p>
                  
                  <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-12">
                    <div className="border-all p-4">
                      <label className="text-[10px] font-bold uppercase opacity-30 block mb-2">CHAPTER NUMBER</label>
                      <input type="number" className="w-full bg-transparent font-bold outline-none" defaultValue={series.chapters + 1} />
                    </div>
                    <div className="border-all p-4">
                      <label className="text-[10px] font-bold uppercase opacity-30 block mb-2">TITLE (OPTIONAL)</label>
                      <input type="text" className="w-full bg-transparent font-bold outline-none" placeholder="PART II..." />
                    </div>
                  </div>

                  <button 
                    onClick={startUpload}
                    className="btn btn-primary px-12 py-4 font-black"
                  >
                    START OPTIMIZATION & UPLOAD
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="py-24 text-center">
                  <div className="relative w-24 h-24 mx-auto mb-8">
                    <div className="absolute inset-0 border-4 border-red border-t-transparent rounded-full animate-spin"></div>
                    <Zap size={32} className="absolute inset-0 m-auto text-red" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 uppercase">COMPRESSING IMAGES</h3>
                  <p className="text-xs font-bold text-red tracking-widest uppercase mb-8">SMART-OPTIMIZATION ACTIVE (WEBP-80)</p>
                  <div className="w-full h-2 bg-gray-100 mb-2">
                    <div className="w-[60%] h-full bg-red transition-all duration-500"></div>
                  </div>
                  <span className="text-[10px] font-bold opacity-40 uppercase">PROCESSING 24 PAGES... 1.2MB / 8.4MB SAVED</span>
                </div>
              )}

              {step === 3 && (
                <div className="py-24 text-center">
                  <CheckCircle2 size={64} className="text-green-600 mx-auto mb-8" />
                  <h3 className="text-2xl font-bold mb-2 uppercase">UPLOAD COMPLETE</h3>
                  <p className="text-xs font-bold uppercase opacity-40 mb-12">Chapter {series.chapters + 1} is now live on ANTIGRAVITY.</p>
                  
                  <div className="flex justify-center gap-4">
                    <Link href="/admin" className="btn py-3 px-8 font-bold text-xs uppercase">RETURN TO TERMINAL</Link>
                    <Link href={`/reader/${series.id}/${series.chapters + 1}`} className="btn btn-primary py-3 px-8 font-bold text-xs uppercase">PREVIEW CHAPTER</Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar / Info */}
          <div className="md:col-span-4">
            <div className="border-all p-6 bg-black text-white">
              <h4 className="text-xs font-bold text-red mb-4 uppercase tracking-widest">UPLOAD GUIDELINES</h4>
              <ul className="flex flex-col gap-4">
                <li className="flex gap-3">
                  <FileType size={16} className="text-red shrink-0" />
                  <p className="text-[10px] font-bold uppercase leading-relaxed">Images are automatically converted to optimized WebP for faster delivery.</p>
                </li>
                <li className="flex gap-3">
                  <Zap size={16} className="text-red shrink-0" />
                  <p className="text-[10px] font-bold uppercase leading-relaxed">Lossless compression reduces file size by up to 70% with zero visual impact.</p>
                </li>
                <li className="flex gap-3">
                  <AlertCircle size={16} className="text-red shrink-0" />
                  <p className="text-[10px] font-bold uppercase leading-relaxed">Max resolution: 1600px width. Larger images will be resized.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
