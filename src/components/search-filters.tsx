'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Search, X } from 'lucide-react';

interface SearchFiltersProps {
  platforms: string[];
  genres: string[];
  years: number[];
}

export function SearchFilters({ platforms, genres, years }: SearchFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [platform, setPlatform] = useState(searchParams.get('platform') || 'all');
  const [genre, setGenre] = useState(searchParams.get('genre') || 'all');
  const [year, setYear] = useState(searchParams.get('year') || 'all');
  const [sort, setSort] = useState(searchParams.get('sort') || 'popularity');

  const createQueryString = useCallback(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set('q', searchTerm);
    if (platform !== 'all') params.set('platform', platform);
    if (genre !== 'all') params.set('genre', genre);
    if (year !== 'all') params.set('year', year);
    if (sort !== 'popularity') params.set('sort', sort);
    return params.toString();
  }, [searchTerm, platform, genre, year, sort]);

  useEffect(() => {
    const queryString = createQueryString();
    router.push(`${pathname}?${queryString}`);
  }, [router, pathname, createQueryString]);
  
  const clearFilters = () => {
    setSearchTerm('');
    setPlatform('all');
    setGenre('all');
    setYear('all');
    setSort('popularity');
  }

  return (
    <div className="mb-8 p-4 rounded-lg bg-card border border-border/60 shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-center">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for a game..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={platform} onValueChange={setPlatform}>
          <SelectTrigger><SelectValue placeholder="Platform" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Platforms</SelectItem>
            {platforms.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={genre} onValueChange={setGenre}>
          <SelectTrigger><SelectValue placeholder="Genre" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Genres</SelectItem>
            {genres.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={year} onValueChange={setYear}>
          <SelectTrigger><SelectValue placeholder="Year" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            {years.map(y => <SelectItem key={y} value={y.toString()}>{y}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger><SelectValue placeholder="Sort by" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="popularity">Sort by Popularity</SelectItem>
            <SelectItem value="release-year">Sort by Newest</SelectItem>
            <SelectItem value="title">Sort by Title</SelectItem>
          </SelectContent>
        </Select>
      </div>
       <Button variant="ghost" onClick={clearFilters} className="mt-4 text-muted-foreground hover:text-foreground">
          <X className="mr-2 h-4 w-4" /> Clear Filters
        </Button>
    </div>
  );
}
