"use client";

import { useAuth } from "@/lib/AuthContext";
import { Star, BookmarkCheck } from "lucide-react";

export default function LibraryButton({ seriesId }: { seriesId: string }) {
  const { user, bookmarks, toggleBookmark } = useAuth();
  
  const isBookmarked = bookmarks.includes(seriesId);

  if (!user) return null;

  return (
    <button 
      onClick={() => toggleBookmark(seriesId)}
      className={`w-full font-bold text-xs flex items-center justify-center gap-2 transition-colors py-2 ${isBookmarked ? 'bg-red text-white' : 'hover:text-red'}`}
    >
      {isBookmarked ? (
        <>
          <BookmarkCheck size={14} className="fill-white" /> SAVED TO LIBRARY
        </>
      ) : (
        <>
          <Star size={14} className="fill-red text-red group-hover:fill-white" /> ADD TO LIBRARY
        </>
      )}
    </button>
  );
}
