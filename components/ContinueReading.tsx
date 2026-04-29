"use client";

import { useAuth } from "@/lib/AuthContext";
import { mockSeries } from "@/lib/data";
import Link from "next/link";
import { Play, Clock } from "lucide-react";

export default function ContinueReading() {
  const { user, history } = useAuth();

  if (!user || history.length === 0) return null;

  const latest = history[0];
  const series = mockSeries.find(s => s.id === latest.seriesId);

  if (!series) return null;

  return (
    <section className="mb-16">
      <h3 className="text-xs font-bold text-red mb-6 tracking-[0.2em] uppercase">CONTINUE READING</h3>
      <Link 
        href={`/reader/${series.id}/${latest.chapterNumber}`}
        className="flex flex-col md:flex-row items-center gap-8 border-all p-6 hover:border-red transition-all group"
      >
        <div className="w-full md:w-48 aspect-[3/4] bg-black overflow-hidden relative">
          {series.coverUrl ? (
            <img src={series.coverUrl} alt={series.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] font-bold opacity-30">NO COVER</div>
          )}
          <div className="absolute inset-0 bg-red/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <span className="text-[10px] font-bold opacity-50 uppercase mb-2 block flex items-center justify-center md:justify-start gap-2">
            <Clock size={12} /> LAST READ 
          </span>
          <h2 className="text-4xl mb-2 group-hover:text-red transition-colors">{series.title}</h2>
          <p className="text-xs font-bold uppercase mb-6">CHAPTER {latest.chapterNumber}</p>
          <div className="btn btn-primary inline-flex items-center gap-3 py-3 px-6">
            <Play size={16} fill="white" />
            RESUME READING
          </div>
        </div>
      </Link>
    </section>
  );
}
