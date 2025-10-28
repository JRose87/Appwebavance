"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useToast } from "@/hooks/use-toast";

interface WishlistContextType {
  wishlist: string[];
  addToWishlist: (gameId: string) => void;
  removeFromWishlist: (gameId: string) => void;
  isInWishlist: (gameId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const WISHLIST_STORAGE_KEY = 'games-hub-wishlist';

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (storedWishlist) {
        setWishlist(JSON.parse(storedWishlist));
      }
    } catch (error) {
      console.error("Could not load wishlist from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch (error) {
      console.error("Could not save wishlist to localStorage", error);
    }
  }, [wishlist]);

  const addToWishlist = useCallback((gameId: string) => {
    setWishlist((prev) => {
      if (prev.includes(gameId)) return prev;
      toast({
        title: "Added to Wishlist",
        description: "The game has been added to your wishlist.",
      });
      return [...prev, gameId];
    });
  }, [toast]);

  const removeFromWishlist = useCallback((gameId: string) => {
    setWishlist((prev) => {
      if (!prev.includes(gameId)) return prev;
       toast({
        title: "Removed from Wishlist",
        description: "The game has been removed from your wishlist.",
      });
      return prev.filter((id) => id !== gameId);
    });
  }, [toast]);

  const isInWishlist = useCallback((gameId: string) => {
    return wishlist.includes(gameId);
  }, [wishlist]);

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
