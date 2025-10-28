import { GameCard } from '@/components/game-card';
import { SearchFilters } from '@/components/search-filters';
import { games, platforms, genres, releaseYears } from '@/lib/data';
import type { Game } from '@/lib/data';

export default function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const searchTerm = (searchParams.q as string) || '';
  const platform = (searchParams.platform as string) || 'all';
  const genre = (searchParams.genre as string) || 'all';
  const year = (searchParams.year as string) || 'all';
  const sort = (searchParams.sort as string) || 'popularity';

  const filteredGames = games
    .filter((game) => {
      const matchSearch = game.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchPlatform = platform === 'all' || game.platform === platform;
      const matchGenre = genre === 'all' || game.genre === genre;
      const matchYear = year === 'all' || game.releaseYear.toString() === year;
      return matchSearch && matchPlatform && matchGenre && matchYear;
    })
    .sort((a, b) => {
      if (sort === 'release-year') {
        return b.releaseYear - a.releaseYear;
      }
      if (sort === 'title') {
        return a.title.localeCompare(b.title);
      }
      // Default sort by popularity (using rating as a proxy)
      return b.rating - a.rating;
    });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold mb-4 text-primary animate-fade-in-down">
          Game Catalog
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
          Browse our vast collection of games. Use the filters to find your next
          favorite adventure.
        </p>
      </div>

      <SearchFilters
        platforms={platforms}
        genres={genres}
        years={releaseYears}
      />

      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-2xl font-headline text-foreground/80">No games found.</p>
          <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
        </div>
      )}
    </div>
  );
}
