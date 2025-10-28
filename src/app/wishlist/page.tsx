'use client';

import { useWishlist } from '@/context/wishlist-context';
import { games } from '@/lib/data';
import { GameCard } from '@/components/game-card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { HeartCrack } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const wishlistGames = games.filter((game) => wishlist.includes(game.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold mb-4 text-primary animate-fade-in-down">
          Your Wishlist
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
          Games you want to play later. Your next adventure awaits!
        </p>
      </div>

      {wishlistGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
          {wishlistGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 flex flex-col items-center">
            <HeartCrack className="w-24 h-24 text-muted-foreground/50 mb-4"/>
          <p className="text-2xl font-headline text-foreground/80">Your wishlist is empty.</p>
          <p className="text-muted-foreground mt-2 mb-6">Browse the catalog to find games you might like.</p>
          <Button asChild>
            <Link href="/">Browse Games</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
