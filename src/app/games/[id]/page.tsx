import { games } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Separator } from '@/components/ui/separator';
import { AddToWishlistButton } from '@/components/add-to-wishlist-button';

export default function GameDetailPage({ params }: { params: { id: string } }) {
  const game = games.find((g) => g.id === params.id);

  if (!game) {
    notFound();
  }

  const coverImage = PlaceHolderImages.find((img) => img.id === game.coverImage);
  const screenshotImages = game.screenshots.map(id => PlaceHolderImages.find(img => img.id === id));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card className="overflow-hidden sticky top-24">
            {coverImage && (
              <Image
                src={coverImage.imageUrl}
                alt={`Cover for ${game.title}`}
                data-ai-hint={coverImage.imageHint}
                width={600}
                height={800}
                className="w-full h-auto object-cover"
              />
            )}
            <CardContent className="p-4 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                 <Badge className="text-lg" variant="secondary">{game.price}</Badge>
                 <AddToWishlistButton gameId={game.id} />
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                      <div className="flex gap-2 mb-2">
                        <Badge>{game.platform}</Badge>
                        <Badge variant="outline">{game.genre}</Badge>
                        <Badge variant="outline">{game.releaseYear}</Badge>
                      </div>
                      <CardTitle className="font-headline text-4xl lg:text-5xl text-primary">{game.title}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2 text-2xl font-bold text-amber-400">
                      <Star className="h-7 w-7 fill-current" />
                      <span>{game.rating.toFixed(1)}</span>
                  </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-foreground/80 leading-relaxed">{game.description}</CardDescription>
              
              <Separator className="my-8" />

              <div>
                <h3 className="font-headline text-2xl font-bold mb-4">Screenshots</h3>
                <Carousel className="w-full">
                  <CarouselContent>
                    {screenshotImages.map((img, index) => (
                      img && <CarouselItem key={index} className="md:basis-1/2">
                        <Image
                          src={img.imageUrl}
                          alt={`${game.title} screenshot ${index + 1}`}
                          data-ai-hint={img.imageHint}
                          width={800}
                          height={450}
                          className="rounded-lg object-cover"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>

              {game.trailerUrl && (
                  <>
                    <Separator className="my-8" />
                    <div>
                        <h3 className="font-headline text-2xl font-bold mb-4">Trailer</h3>
                        <div className="aspect-video">
                        <iframe
                            className="w-full h-full rounded-lg"
                            src={game.trailerUrl.replace("watch?v=", "embed/")}
                            title={`${game.title} Trailer`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                        </div>
                    </div>
                  </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
