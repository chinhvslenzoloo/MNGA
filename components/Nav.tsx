"use client";

import Link from "next/link";
import { useAuth } from "@/lib/AuthContext";
import { LogOut, User as UserIcon, Search, Bookmark } from "lucide-react";

export default function Nav() {
  const { user, logout } = useAuth();

  return (
    <nav className="border-b p-4 mb-8">
      <div className="container flex justify-between items-center p-0">
        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-bold tracking-tighter">ANTIGRAVITY</span>
          <span className="text-xs font-bold text-red">MANGA PLATFORM</span>
        </Link>

        <div className="flex items-center gap-8">
          <Link href="/browse" className="text-sm font-bold hover:text-red flex items-center gap-2">
            <Search size={16} /> BROWSE
          </Link>
          
          {user ? (
            <div className="flex items-center gap-6">
              <Link href="/library" className="text-sm font-bold hover:text-red flex items-center gap-2">
                <Bookmark size={16} /> LIBRARY
              </Link>
              <div className="flex items-center gap-2 border-l pl-6">
                <UserIcon size={16} />
                <span className="text-xs font-bold uppercase">{user.displayName || user.email?.split('@')[0]}</span>
                <button onClick={logout} className="ml-2 hover:text-red">
                  <LogOut size={16} />
                </button>
              </div>
            </div>
          ) : (
            <Link href="/auth" className="btn btn-primary text-xs">SIGN IN</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
