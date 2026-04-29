"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import { useAuth } from "@/lib/AuthContext";
import { mockSeries } from "@/lib/data";
import SeriesCard from "@/components/SeriesCard";
import Link from "next/link";
import { Bookmark, Plus, Clock, History } from "lucide-react";

export default function LibraryPage() {
  const { user, loading, bookmarks, history } = useAuth();
  const [activeTab, setActiveTab] = useState<'bookmarks' | 'history'>('bookmarks');

  if (loading) return null;

  if (!user) {
    return (
      <main>
        <Nav />
        <div className="container py-24 text-center border-all my-12">
          <Bookmark size={48} className="mx-auto mb-6 opacity-20" />
          <h1 className="text-3xl mb-4">LOGIN REQUIRED</h1>
          <p className="text-xs font-bold uppercase opacity-60 mb-8 max-w-md mx-auto">
            Please sign in to access your personal library and track your reading progress.
          </p>
          <Link href="/auth" className="btn btn-primary inline-flex py-4 px-8 font-bold">
            GO TO ACCESS
          </Link>
        </div>
      </main>
    );
  }

  const bookmarkedSeries = mockSeries.filter(s => bookmarks.includes(s.id));
  
  const historySeries = history.map(h => {
    const series = mockSeries.find(s => s.id === h.seriesId);
    return series ? { ...series, lastChapter: h.chapterNumber } : null;
  }).filter((s): s is any => s !== null);

  return (
    <main>
      <Nav />
      <div className="container">
        <header className="mb-12">
          <div className="flex justify-between items-end border-b-2 border-foreground pb-8 mb-8">
            <div>
              <h1 className="text-6xl mb-2">LIBRARY</h1>
              <p className="text-xs font-bold text-red tracking-widest uppercase">
                {user.displayName || user.email}'S COLLECTION
              </p>
            </div>
            <Link href="/browse" className="btn flex items-center gap-2 py-2 px-4">
              <Plus size={16} /> <span className="text-[10px] font-bold">ADD MORE</span>
            </Link>
          </div>

          <div className="flex gap-8">
            <button 
              onClick={() => setActiveTab('bookmarks')}
              className={`flex items-center gap-2 pb-4 border-b-2 transition-all text-xs font-bold uppercase tracking-tight ${activeTab === 'bookmarks' ? 'border-red text-red' : 'border-transparent opacity-40 hover:opacity-100'}`}
            >
              <Bookmark size={14} /> BOOKMARKS ({bookmarkedSeries.length})
            </button>
            <button 
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 pb-4 border-b-2 transition-all text-xs font-bold uppercase tracking-tight ${activeTab === 'history' ? 'border-red text-red' : 'border-transparent opacity-40 hover:opacity-100'}`}
            >
              <History size={14} /> HISTORY ({historySeries.length})
            </button>
          </div>
        </header>

        <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
          {activeTab === 'bookmarks' ? (
            bookmarkedSeries.length > 0 ? (
              bookmarkedSeries.map(series => (
                <SeriesCard key={series.id} series={series} />
              ))
            ) : (
              <div className="col-span-full py-24 text-center border-all border-dashed">
                <p className="text-sm font-bold uppercase opacity-40">Your bookmarks list is empty.</p>
              </div>
            )
          ) : (
            historySeries.length > 0 ? (
              historySeries.map(series => (
                <div key={series.id} className="relative">
                  <SeriesCard series={series} />
                  <div className="absolute top-2 right-2 bg-red text-white text-[10px] font-bold px-2 py-1 uppercase">
                    CHAPTER {series.lastChapter}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-24 text-center border-all border-dashed">
                <p className="text-sm font-bold uppercase opacity-40">No reading history yet.</p>
              </div>
            )
          )}
        </section>
      </div>
    </main>
  );
}
