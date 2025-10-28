'use client';

import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/wishlist-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface AddToWishlistButtonProps {
  gameId: string;
}

export function AddToWishlistButton({ gameId }: AddToWishlistButtonProps) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full bg-black/50 text-white hover:bg-accent hover:text-accent-foreground"
      >
        <Heart className="h-5 w-5" />
      </Button>
    );
  }

  const inWishlist = isInWishlist(gameId);

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(gameId);
    } else {
      addToWishlist(gameId);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleToggleWishlist}
      className={cn(
        'rounded-full bg-black/50 text-white hover:bg-accent hover:text-accent-foreground transition-colors duration-200',
        inWishlist && 'bg-accent text-accent-foreground'
      )}
      aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart className={cn('h-5 w-5', inWishlist && 'fill-current')} />
    </Button>
  );
}
