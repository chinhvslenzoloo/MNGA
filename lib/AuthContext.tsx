"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider, GithubAuthProvider, signOut } from "firebase/auth";
import { auth } from "./firebase";

interface HistoryItem {
  seriesId: string;
  chapterNumber: number;
  timestamp: number;
}

interface AuthContextType {
  user: any | null;
  loading: boolean;
  bookmarks: string[];
  likes: string[];
  history: HistoryItem[];
  signInWithGoogle: () => Promise<void>;
  signInWithGithub: () => Promise<void>;
  signInFake: () => Promise<void>;
  logout: () => Promise<void>;
  toggleBookmark: (seriesId: string) => void;
  toggleLike: (seriesId: string) => void;
  saveHistory: (seriesId: string, chapterNumber: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [likes, setLikes] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load local data for bookmarks, likes and history
  useEffect(() => {
    const savedBookmarks = localStorage.getItem("antigravity_bookmarks");
    const savedLikes = localStorage.getItem("antigravity_likes");
    const savedHistory = localStorage.getItem("antigravity_history");
    if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks));
    if (savedLikes) setLikes(JSON.parse(savedLikes));
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem("antigravity_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("antigravity_likes", JSON.stringify(likes));
  }, [likes]);

  useEffect(() => {
    localStorage.setItem("antigravity_history", JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signInWithGithub = async () => {
    const provider = new GithubAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signInFake = async () => {
    setUser({
      uid: "fake-user-id",
      email: "admin@antigravity.io",
      displayName: "SYSTEM ADMIN",
      photoURL: "https://placehold.co/100x100/e63329/white?text=SA",
      isAdmin: true,
    });
  };

  const logout = async () => {
    if (user?.uid === "fake-user-id") {
      setUser(null);
    } else {
      await signOut(auth);
    }
  };

  const toggleBookmark = (seriesId: string) => {
    setBookmarks(prev => 
      prev.includes(seriesId) 
        ? prev.filter(id => id !== seriesId) 
        : [...prev, seriesId]
    );
  };

  const toggleLike = (seriesId: string) => {
    setLikes(prev => 
      prev.includes(seriesId) 
        ? prev.filter(id => id !== seriesId) 
        : [...prev, seriesId]
    );
  };

  const saveHistory = (seriesId: string, chapterNumber: number) => {
    setHistory(prev => {
      // Remove old entry for this series if it exists
      const filtered = prev.filter(h => h.seriesId !== seriesId);
      return [{ seriesId, chapterNumber, timestamp: Date.now() }, ...filtered].slice(0, 50);
    });
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      bookmarks, 
      likes,
      history,
      signInWithGoogle, 
      signInWithGithub, 
      signInFake, 
      logout,
      toggleBookmark,
      toggleLike,
      saveHistory
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
