"use client";

import { useAuth } from "@/lib/AuthContext";
import { Heart, Star, Eye } from "lucide-react";

interface CommunityStatsProps {
  seriesId: string;
  initialRating: number;
  initialLikes: number;
  views: number;
}

export default function CommunityStats({ seriesId, initialRating, initialLikes, views }: CommunityStatsProps) {
  const { user, likes, toggleLike } = useAuth();
  const isLiked = likes.includes(seriesId);

  return (
    <div className="flex flex-wrap gap-8 py-6 border-y border-foreground/10 mb-12">
      {/* Rating */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">GLOBAL RATING</span>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 text-red">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star 
                key={s} 
                size={14} 
                fill={s <= Math.round(initialRating) ? "#e63329" : "transparent"} 
                className={s <= Math.round(initialRating) ? "text-red" : "text-foreground/20"}
              />
            ))}
          </div>
          <span className="font-bold text-lg">{initialRating.toFixed(1)}</span>
        </div>
      </div>

      {/* Likes */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">COMMUNITY LIKES</span>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => user && toggleLike(seriesId)}
            className={`flex items-center gap-2 transition-all ${isLiked ? 'text-red' : 'hover:text-red opacity-60 hover:opacity-100'}`}
          >
            <Heart size={20} fill={isLiked ? "#e63329" : "transparent"} />
            <span className="font-bold text-lg">{(initialLikes + (isLiked ? 1 : 0)).toLocaleString()}</span>
          </button>
        </div>
      </div>

      {/* Views */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">TOTAL VIEWS</span>
        <div className="flex items-center gap-2">
          <Eye size={20} className="opacity-60" />
          <span className="font-bold text-lg">{views.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
