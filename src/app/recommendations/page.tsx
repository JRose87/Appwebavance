import RecommendationsClient from '@/components/recommendations-client';

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold mb-4 text-primary animate-fade-in-down">
          For You
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
          Personalized game recommendations powered by AI, based on your activity and wishlist.
        </p>
      </div>
      <RecommendationsClient />
    </div>
  );
}
