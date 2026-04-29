import Nav from "@/components/Nav";
import { getSeriesById, getChaptersBySeriesId } from "@/lib/data";
import LibraryButton from "@/components/LibraryButton";
import CommunityStats from "@/components/CommunityStats";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, BookOpen, Layers, Star } from "lucide-react";

export default async function SeriesDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const series = getSeriesById(id);
  const chapters = getChaptersBySeriesId(id);

  if (!series) notFound();

  return (
    <main>
      <Nav />
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Cover Image */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="border-all sticky top-24">
              {series.coverUrl ? (
                <img 
                  src={series.coverUrl} 
                  alt={series.title} 
                  className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-500"
                />
              ) : (
                <div className="aspect-[3/4] flex items-center justify-center bg-foreground text-background">
                  <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest text-center px-4">NO COVER IMAGE</span>
                </div>
              )}
              <div className="p-4 bg-black text-white text-center border-t">
                <LibraryButton seriesId={series.id} />
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-8 lg:col-span-9">
            <header className="mb-8 border-b-2 border-foreground pb-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-red text-white text-[10px] font-bold px-2 py-1 uppercase">{series.type}</span>
                <span className="border border-foreground text-[10px] font-bold px-2 py-1 uppercase">{series.status}</span>
              </div>
              <h1 className="text-6xl mb-2">{series.title}</h1>
              <p className="text-sm font-bold uppercase opacity-60">BY {series.author} / ART BY {series.artist}</p>
            </header>

            <CommunityStats 
              seriesId={series.id} 
              initialRating={series.rating} 
              initialLikes={series.likes} 
              views={series.views} 
            />

            <section className="mb-12">
              <h3 className="text-xs font-bold text-red mb-4 tracking-widest">SYNOPSIS</h3>
              <p className="text-sm leading-relaxed max-w-3xl">
                {series.synopsis}
              </p>
            </section>

            <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <div className="border-all p-4">
                <span className="text-[10px] font-bold opacity-40 block mb-1">CHAPTERS</span>
                <span className="font-bold">{series.chapters}</span>
              </div>
              <div className="border-all p-4">
                <span className="text-[10px] font-bold opacity-40 block mb-1">GENRES</span>
                <span className="text-[10px] font-bold">{series.genres.join(", ")}</span>
              </div>
              <div className="border-all p-4">
                <span className="text-[10px] font-bold opacity-40 block mb-1">RATING</span>
                <span className="font-bold">4.9/5.0</span>
              </div>
              <div className="border-all p-4">
                <span className="text-[10px] font-bold opacity-40 block mb-1">VIEWS</span>
                <span className="font-bold">1.2M</span>
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center border-b-2 border-foreground mb-6 pb-2">
                <h3 className="text-xs font-bold tracking-widest m-0">CHAPTER LIST</h3>
                <span className="text-[10px] font-bold opacity-40 uppercase">SORT BY: NEWEST</span>
              </div>
              
              <div className="flex flex-col gap-2">
                {chapters.length > 0 ? chapters.map(chapter => (
                  <Link 
                    key={chapter.id} 
                    href={`/reader/${series.id}/${chapter.number}`}
                    className="border-all p-4 flex justify-between items-center hover:bg-black hover:text-white transition-colors group"
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-lg font-bold group-hover:text-red">#{chapter.number}</span>
                      <span className="text-xs font-bold uppercase">{chapter.title}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Clock size={14} className="opacity-40" />
                      <span className="text-[10px] font-bold opacity-40">{chapter.uploadedAt}</span>
                    </div>
                  </Link>
                )) : (
                  <div className="border-all p-12 text-center opacity-40 italic">
                    No chapters available for this series.
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
