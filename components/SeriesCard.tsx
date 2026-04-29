import Link from "next/link";
import { Series } from "@/lib/data";

export default function SeriesCard({ series }: { series: Series }) {
  return (
    <Link href={`/series/${series.id}`} className="group block border-all hover:border-red transition-colors">
      <div className="aspect-[3/4] relative overflow-hidden bg-[#f5f5f0] flex items-center justify-center border-b">
        {series.coverUrl ? (
          <img 
            src={series.coverUrl} 
            alt={series.title} 
            className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        ) : (
          <div className="text-[10px] font-bold opacity-20 uppercase tracking-tighter text-center px-4">
            NO COVER IMAGE
          </div>
        )}
        <div className="absolute top-0 right-0 bg-black text-white px-2 py-1 text-[10px] font-bold border-l border-b border-white">
          {series.type}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg leading-tight mb-1 group-hover:text-red transition-colors">{series.title}</h3>
        <p className="text-xs font-bold uppercase opacity-60 mb-2">{series.author}</p>
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-bold border px-1 uppercase">{series.status}</span>
          <span className="text-[10px] font-bold">{series.chapters} CH.</span>
        </div>
      </div>
    </Link>
  );
}
