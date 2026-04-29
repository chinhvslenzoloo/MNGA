"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import SeriesCard from "@/components/SeriesCard";
import { mockSeries } from "@/lib/data";
import { Filter, Grid3X3, List as ListIcon } from "lucide-react";

export default function BrowsePage() {
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredSeries = mockSeries.filter(s => {
    const matchesFilter = filter === "all" || s.type === filter;
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <main>
      <Nav />
      <div className="container">
        <header className="mb-12">
          <h1 className="text-5xl mb-4">BROWSE</h1>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-y-2 border-foreground py-6">
            <div className="flex gap-4">
              <button 
                onClick={() => setFilter("all")}
                className={`text-xs font-bold uppercase pb-1 border-b-2 transition-all ${filter === "all" ? "border-red text-red" : "border-transparent hover:border-foreground"}`}
              >
                ALL
              </button>
              <button 
                onClick={() => setFilter("manga")}
                className={`text-xs font-bold uppercase pb-1 border-b-2 transition-all ${filter === "manga" ? "border-red text-red" : "border-transparent hover:border-foreground"}`}
              >
                MANGA
              </button>
              <button 
                onClick={() => setFilter("manhwa")}
                className={`text-xs font-bold uppercase pb-1 border-b-2 transition-all ${filter === "manhwa" ? "border-red text-red" : "border-transparent hover:border-foreground"}`}
              >
                MANHWA
              </button>
            </div>

            <div className="w-full md:w-auto flex gap-4 items-center">
              <input 
                type="text" 
                placeholder="SEARCH SERIES..." 
                className="input text-xs font-bold uppercase px-4 py-2 min-w-[240px]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="hidden md:flex gap-2 border-l pl-4">
                <button className="text-red"><Grid3X3 size={20} /></button>
                <button className="opacity-40 hover:opacity-100"><ListIcon size={20} /></button>
              </div>
            </div>
          </div>
        </header>

        <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
          {filteredSeries.map(series => (
            <SeriesCard key={series.id} series={series} />
          ))}
          {filteredSeries.length === 0 && (
            <div className="col-span-full py-24 text-center border-all">
              <p className="text-sm font-bold uppercase opacity-60">No series found matching your criteria.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
