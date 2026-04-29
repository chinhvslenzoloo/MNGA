"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { getSeriesById, getChaptersBySeriesId } from "@/lib/data";
import { useAuth } from "@/lib/AuthContext";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, Menu, Settings, Maximize, Layout, Columns } from "lucide-react";

export default function ReaderPage({ params }: { params: Promise<{ id: string, chapter: string }> }) {
  const { id, chapter: chapterParam } = use(params);
  const { user, saveHistory } = useAuth();
  const series = getSeriesById(id);
  const chapterNumber = parseInt(chapterParam);
  const chapterList = getChaptersBySeriesId(id);
  const chapter = chapterList.find(c => c.number === chapterNumber);
  
  const [layout, setLayout] = useState<'vertical' | 'horizontal'>('vertical');
  const [currentPage, setCurrentPage] = useState(0);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    if (series && chapterNumber) {
      saveHistory(series.id, chapterNumber);
    }
  }, [series, chapterNumber, saveHistory]);

  if (!series || !chapter) notFound();

  const handleNext = () => {
    if (currentPage < chapter.pages.length - 1) {
      setCurrentPage(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white font-mono">
      {/* Top Navigation */}
      <nav className={`fixed top-0 left-0 w-full bg-black/90 backdrop-blur-md border-b border-white/10 p-4 z-50 transition-transform duration-300 ${showControls ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="container p-0 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <Link href={`/series/${series.id}`} className="hover:text-red">
              <ChevronLeft size={24} />
            </Link>
            <div>
              <h1 className="text-sm font-bold m-0 uppercase tracking-tight">{series.title}</h1>
              <p className="text-[10px] font-bold text-red uppercase">CHAPTER {chapter.number}: {chapter.title}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex bg-white/5 p-1">
              <button 
                onClick={() => setLayout('vertical')}
                className={`p-2 transition-colors ${layout === 'vertical' ? 'bg-red text-white' : 'hover:text-red'}`}
              >
                <Layout size={16} />
              </button>
              <button 
                onClick={() => setLayout('horizontal')}
                className={`p-2 transition-colors ${layout === 'horizontal' ? 'bg-red text-white' : 'hover:text-red'}`}
              >
                <Columns size={16} />
              </button>
            </div>
            <button className="p-2 hover:text-red"><Settings size={20} /></button>
          </div>
        </div>
      </nav>

      {/* Reader Content */}
      <div 
        className={`pt-24 pb-32 flex flex-col items-center ${layout === 'horizontal' ? 'max-w-4xl mx-auto' : 'w-full'}`}
        onClick={() => setShowControls(!showControls)}
      >
        {chapter.pages.length > 0 ? (
          layout === 'vertical' ? (
            <div className="flex flex-col w-full max-w-4xl">
              {chapter.pages.map((page, idx) => (
                <img 
                  key={idx} 
                  src={page} 
                  alt={`Page ${idx + 1}`} 
                  className="w-full h-auto mb-4 border-x border-white/5"
                  loading={idx > 2 ? "lazy" : "eager"}
                />
              ))}
            </div>
          ) : (
            <div className="w-full relative group">
              <img 
                src={chapter.pages[currentPage]} 
                alt={`Page ${currentPage + 1}`} 
                className="w-full h-auto border border-white/10"
              />
              
              {/* Horizontal Controls */}
              <div className="absolute top-0 left-0 w-full h-full flex">
                <div 
                  className="w-1/2 h-full cursor-pointer flex items-center justify-start p-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                >
                  <div className="bg-black/50 p-4 border border-white/20"><ChevronLeft size={32} /></div>
                </div>
                <div 
                  className="w-1/2 h-full cursor-pointer flex items-center justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                >
                  <div className="bg-black/50 p-4 border border-white/20"><ChevronRight size={32} /></div>
                </div>
              </div>
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center py-48 border-2 border-dashed border-white/10 w-full max-w-4xl">
            <p className="text-xs font-bold uppercase opacity-40">NO PAGES AVAILABLE FOR THIS CHAPTER</p>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <footer className={`fixed bottom-0 left-0 w-full bg-black/90 backdrop-blur-md border-t border-white/10 p-6 z-50 transition-transform duration-300 ${showControls ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="container p-0 flex justify-between items-center">
          <div className="flex items-center gap-4">
             <span className="text-xs font-bold uppercase opacity-50">PROGRESS</span>
             <div className="w-48 h-1 bg-white/10 relative">
               <div 
                className="h-full bg-red transition-all duration-300" 
                style={{ width: `${((currentPage + 1) / chapter.pages.length) * 100}%` }}
               ></div>
             </div>
             <span className="text-[10px] font-bold">{currentPage + 1} / {chapter.pages.length}</span>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href={chapterNumber > 1 ? `/reader/${series.id}/${chapterNumber - 1}` : "#"}
              className={`btn border-white/20 text-[10px] ${chapterNumber <= 1 ? 'opacity-20 cursor-not-allowed pointer-events-none' : ''}`}
            >
              PREVIOUS CHAPTER
            </Link>
            <Link 
              href={chapterList.some(c => c.number === chapterNumber + 1) ? `/reader/${series.id}/${chapterNumber + 1}` : "#"}
              className={`btn btn-primary text-[10px] ${!chapterList.some(c => c.number === chapterNumber + 1) ? 'opacity-20 cursor-not-allowed pointer-events-none' : ''}`}
            >
              NEXT CHAPTER
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
