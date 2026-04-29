"use client";

import { useAuth } from "@/lib/AuthContext";
import Nav from "@/components/Nav";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LayoutDashboard, BookPlus, Upload, BarChart3, Users, Settings, Plus, FileEdit, Trash2 } from "lucide-react";
import { mockSeries } from "@/lib/data";

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !user.isAdmin)) {
      router.push("/");
    }
  }, [user, loading, router]);

  if (loading || !user || !user.isAdmin) return null;

  return (
    <main className="bg-[#f5f5f0] min-h-screen text-black">
      <Nav />
      
      <div className="container">
        <header className="mb-12 border-b-2 border-foreground pb-8 flex justify-between items-end">
          <div>
            <h1 className="text-6xl font-bold mb-2">TERMINAL</h1>
            <p className="text-xs font-bold text-red tracking-widest uppercase">SYSTEM ADMINISTRATION DASHBOARD</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold opacity-40 uppercase">STATUS</span>
            <div className="flex items-center gap-2 text-green-600 font-bold">
              <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
              SYSTEM ONLINE
            </div>
          </div>
        </header>

        {/* Statistics Overview */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="border-all p-6 bg-white">
            <BarChart3 className="text-red mb-4" size={24} />
            <span className="text-[10px] font-bold opacity-40 block mb-1">TOTAL VIEWS</span>
            <span className="text-4xl font-bold">12.8M</span>
          </div>
          <div className="border-all p-6 bg-white">
            <Users className="text-red mb-4" size={24} />
            <span className="text-[10px] font-bold opacity-40 block mb-1">ACTIVE USERS</span>
            <span className="text-4xl font-bold">45.2K</span>
          </div>
          <div className="border-all p-6 bg-white">
            <BookPlus className="text-red mb-4" size={24} />
            <span className="text-[10px] font-bold opacity-40 block mb-1">SERIES COUNT</span>
            <span className="text-4xl font-bold">{mockSeries.length}</span>
          </div>
          <div className="border-all p-6 bg-white">
            <Upload className="text-red mb-4" size={24} />
            <span className="text-[10px] font-bold opacity-40 block mb-1">STORAGE USED</span>
            <span className="text-4xl font-bold">124GB</span>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Manga Management */}
          <div className="lg:col-span-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold tracking-tight">MANGA MANAGEMENT</h2>
              <Link href="/admin/mangas/new" className="btn btn-primary flex items-center gap-2 text-[10px] py-2">
                <Plus size={14} /> ADD NEW SERIES
              </Link>
            </div>

            <div className="border-all bg-white overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b bg-black text-white">
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest">TITLE</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest">TYPE</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-center">CHAPTERS</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {mockSeries.map(series => (
                    <tr key={series.id} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-14 bg-black flex-shrink-0">
                            <img src={series.coverUrl} className="w-full h-full object-cover grayscale" />
                          </div>
                          <span className="font-bold text-sm uppercase">{series.title}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-[10px] font-bold border border-black px-2 py-1 uppercase">{series.type}</span>
                      </td>
                      <td className="p-4 text-center font-bold text-sm">{series.chapters}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 hover:text-red transition-colors" title="Edit">
                            <FileEdit size={18} />
                          </button>
                          <button className="p-2 hover:text-red transition-colors" title="Upload Chapters">
                            <Upload size={18} />
                          </button>
                          <button className="p-2 hover:text-red transition-colors text-red" title="Delete">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions & Tasks */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight mb-6 uppercase">SYSTEM TOOLS</h2>
            <div className="flex flex-col gap-4">
              <div className="border-all p-6 bg-white hover:border-red transition-all cursor-pointer group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-black text-white group-hover:bg-red transition-colors">
                    <Settings size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm uppercase">Global Settings</h3>
                    <p className="text-[10px] opacity-60 uppercase">Configure site parameters</p>
                  </div>
                </div>
              </div>
              <div className="border-all p-6 bg-white hover:border-red transition-all cursor-pointer group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-black text-white group-hover:bg-red transition-colors">
                    <Upload size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm uppercase">Batch Compression</h3>
                    <p className="text-[10px] opacity-60 uppercase">Optimize chapter images</p>
                  </div>
                </div>
                <div className="w-full h-1 bg-gray-100 mt-4 overflow-hidden">
                  <div className="w-[85%] h-full bg-red"></div>
                </div>
                <span className="text-[8px] font-bold mt-1 block opacity-40">AUTO-OPTIMIZATION ACTIVE: 85% EFFICIENCY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
