'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { handleGetRecommendations } from '@/app/recommendations/actions';
import { useWishlist } from '@/context/wishlist-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Lightbulb, AlertTriangle } from 'lucide-react';
import { games } from '@/lib/data';
import { GameCard } from './game-card';
import type { PersonalizedGameRecommendationsOutput } from '@/ai/flows/personalized-game-recommendations';

export default function RecommendationsClient() {
  const { wishlist } = useWishlist();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<PersonalizedGameRecommendationsOutput | null>(null);

  const getRecommendations = async () => {
    setLoading(true);
    setError(null);
    setRecommendations(null);

    const purchaseHistory = ['Elden Ring', 'Cyber-Punk 2077'];
    const viewingBehavior = ['Helldivers 2', 'The Last of Us Part I', "Baldur's Gate 3"];
    const wishlistTitles = games
      .filter((game) => wishlist.includes(game.id))
      .map((game) => game.title);
      
    const result = await handleGetRecommendations({
      purchaseHistory,
      viewingBehavior,
      wishlist: wishlistTitles,
    });

    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setLoading(false);
  };
  
  const recommendedGames = recommendations
    ? games.filter(game => recommendations.recommendations.includes(game.title))
    : [];

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="text-center">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Ready for your next game?</CardTitle>
          <CardDescription>Click the button below to generate recommendations based on your recent activity, purchases, and wishlist.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={getRecommendations} disabled={loading} size="lg">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Lightbulb className="mr-2 h-5 w-5" />
                Generate Recommendations
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Card className="mt-8 bg-destructive/20 border-destructive">
            <CardHeader className="flex-row items-center gap-4">
                <AlertTriangle className="h-8 w-8 text-destructive" />
                <div>
                    <CardTitle className="text-destructive">Error</CardTitle>
                    <CardDescription className="text-destructive/80">{error}</CardDescription>
                </div>
            </CardHeader>
        </Card>
      )}

      {recommendations && (
        <div className="mt-8">
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl text-primary">AI Reasoning</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-foreground/80 italic">"{recommendations.reasoning}"</p>
                </CardContent>
            </Card>

          <h2 className="font-headline text-3xl font-bold mb-6 text-center">Here are your recommendations:</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {recommendedGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
