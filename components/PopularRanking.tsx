"use client";

import { getPopularSeries } from "@/lib/data";
import Link from "next/link";
import { TrendingUp, Star } from "lucide-react";

export default function PopularRanking() {
  const popular = getPopularSeries().slice(0, 5);

  return (
    <section className="mt-24">
      <header className="flex items-center gap-4 mb-8 border-b-2 border-foreground pb-4">
        <TrendingUp size={24} className="text-red" />
        <h2 className="text-2xl font-bold tracking-tight">POPULAR RANKING</h2>
      </header>

      <div className="flex flex-col gap-4">
        {popular.map((series, index) => (
          <Link 
            key={series.id} 
            href={`/series/${series.id}`}
            className="flex items-center gap-6 p-4 border-all hover:border-red transition-all group"
          >
            <div className="text-4xl font-bold opacity-10 group-hover:opacity-100 group-hover:text-red transition-all min-w-[60px]">
              {String(index + 1).padStart(2, '0')}
            </div>
            
            <div className="w-16 h-20 bg-black flex-shrink-0 overflow-hidden">
              {series.coverUrl ? (
                <img src={series.coverUrl} alt={series.title} className="w-full h-full object-cover grayscale" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[8px] font-bold opacity-30">NO COVER</div>
              )}
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1 group-hover:text-red transition-colors">{series.title}</h3>
              <div className="flex items-center gap-4 text-[10px] font-bold opacity-50 uppercase tracking-widest">
                <span>{series.type}</span>
                <span className="flex items-center gap-1 text-red"><Star size={10} fill="#e63329" /> {series.rating}</span>
                <span>{(series.views / 1000000).toFixed(1)}M VIEWS</span>
              </div>
            </div>

            <div className="hidden md:flex flex-col items-end gap-1">
              <span className="text-[10px] font-bold opacity-30 uppercase tracking-widest">LIKES</span>
              <span className="font-bold">{(series.likes / 1000).toFixed(1)}K</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
