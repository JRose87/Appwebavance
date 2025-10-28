import type { Game } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { AddToWishlistButton } from '@/components/add-to-wishlist-button';
import { Badge } from './ui/badge';

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const coverImage = PlaceHolderImages.find(img => img.id === game.coverImage);

  return (
    <Card className="group relative w-full overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/30">
        <Link href={`/games/${game.id}`} className="absolute inset-0 z-10" aria-label={`View details for ${game.title}`}>
            <span className="sr-only">View details for {game.title}</span>
        </Link>
        <CardContent className="p-0">
        <div className="relative h-64 w-full">
            {coverImage && (
                <Image
                src={coverImage.imageUrl}
                alt={`Cover art for ${game.title}`}
                data-ai-hint={coverImage.imageHint}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="font-headline text-lg font-bold text-white truncate">{game.title}</h3>
            <div className="flex justify-between items-center mt-2">
                <Badge variant="secondary" className="text-xs bg-primary/20 text-primary border-primary/30">{game.genre}</Badge>
                <p className="text-sm font-semibold text-accent">{game.price}</p>
            </div>
        </div>
        </CardContent>
        <div className="absolute top-2 right-2 z-20">
            <AddToWishlistButton gameId={game.id} />
        </div>
    </Card>
  );
}
