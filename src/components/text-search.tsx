import React, { useState, useEffect } from 'react';
import { Search, Star, Calendar, TrendingUp, Loader2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { AnimeData, JikanResponse } from '@/types/anime';
import { Command, CommandInput } from './ui/command';
import { Daum } from '@/types/recommendation';
import { PaginationData } from '@/types/anime-season';
import { PaginationCard } from './pagination-card';
import Link from 'next/link';

// TypeScript Interfaces for Jikan API


interface AnimeSearchProps {
    defaultQuery?: string;
    limit?: number;
    onAnimeSelect?: (anime: AnimeData) => void;
}

// Main Component
const AnimeSearch: React.FC<AnimeSearchProps> = ({
    defaultQuery = 'Naruto',
    onAnimeSelect
}) => {
    const [query, setQuery] = useState(defaultQuery);
    const [searchInput, setSearchInput] = useState(defaultQuery);
    const [animeList, setAnimeList] = useState<AnimeData[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] = useState({} as PaginationData);
    const [page, setPage] = useState(1)


    useEffect(() => {
        fetchAnime(query);
    }, [query, page]);

    const fetchAnime = async (searchQuery: string) => {
        if (!searchQuery.trim()) return;

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(searchQuery)}&page=${page}&limit=9&order_by=score&sort=desc`
            );

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const data: JikanResponse = await response.json();
            setPagination(data.pagination);
            setAnimeList(data.data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch anime data');
            setAnimeList([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        if (searchInput.trim()) {
            setQuery(searchInput);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const truncateText = (text: string | null, maxLength: number) => {
        if (!text) return 'No description available';
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    };

    return (
        <div className="w-full max-w-7xl mx-auto p-6 space-y-6">

            <Command className="rounded-lg border shadow-md md:min-w-[450px]">
                <CommandInput placeholder="Type a command or search..." value={searchInput}
                    onValueChange={(e) => setSearchInput(e.toLowerCase())}
                    onKeyUp={handleKeyPress}
                />
            </Command>
            {/* Error State */}
            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {/* Loading State */}
            {loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pagination.items && [...Array(pagination.items.total)].map((_, i) => (
                        <Card key={i} className="overflow-hidden">
                            <Skeleton className="h-64 w-full" />
                            <CardContent className="p-4 space-y-3">
                                <Skeleton className="h-6 w-3/4" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-2/3" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Results Grid */}
            {!loading && animeList.length > 0 && (
                <>
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            Results for "{query}"
                        </h2>
                        <Badge variant="secondary" className="text-sm">
                            {animeList.length} anime found
                        </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {animeList.map((anime) => (
                            <Card
                                key={anime.mal_id}
                                className="overflow-hidden hover:shadow-xl transition-transform duration-300 cursor-pointer group float-animation"
                            // onClick={() => onAnimeSelect?.(anime)}
                            >
                                {/* Anime Image */}
                                <div className="relative h-64 overflow-hidden bg-gray-100">
                                    <img
                                        src={anime.images.jpg.large_image_url}
                                        alt={anime.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />

                                    {anime.score && (
                                        <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full font-bold flex items-center gap-1 shadow-lg">
                                            <Star className="w-4 h-4 fill-current" />
                                            {anime.score.toFixed(1)}
                                        </div>
                                    )}

                                    {anime.rank && (
                                        <div className="absolute top-3 left-3 bg-purple-600 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                                            #{anime.rank}
                                        </div>
                                    )}
                                </div>

                                {/* Anime Info */}
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-xl line-clamp-2 group-hover:text-blue-600 transition-colors">
                                        <Link href={`/anime/${anime.mal_id}`}>{anime.title}</Link>
                                    </CardTitle>
                                    {anime.title_english && anime.title_english !== anime.title && (
                                        <CardDescription className="text-sm">
                                            {anime.title_english}
                                        </CardDescription>
                                    )}
                                </CardHeader>

                                <CardContent className="space-y-3">
                                    {/* Meta Info */}
                                    <div className="flex flex-wrap gap-2">
                                        {anime.type && (
                                            <Badge variant="outline">{anime.type}</Badge>
                                        )}
                                        {anime.year && (
                                            <Badge variant="outline" className="flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                {anime.year}
                                            </Badge>
                                        )}
                                        {anime.episodes && (
                                            <Badge variant="outline">
                                                {anime.episodes} eps
                                            </Badge>
                                        )}
                                    </div>

                                    {/* Genres */}
                                    {anime.genres.length > 0 && (
                                        <div className="flex flex-wrap gap-1">
                                            {anime.genres.slice(0, 3).map((genre) => (
                                                <Badge key={genre.mal_id} variant="secondary" className="text-xs">
                                                    {genre.name}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}

                                    {/* Synopsis */}
                                    <p className="text-sm text-gray-600 line-clamp-3">
                                        {truncateText(anime.synopsis, 150)}
                                    </p>

                                    {/* Stats */}
                                    {anime.scored_by && (
                                        <div className="text-xs text-gray-500 pt-2 border-t">
                                            Scored by {anime.scored_by.toLocaleString()} users
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </>
            )}

            {/* No Results */}
            {!loading && !error && animeList.length === 0 && query && (
                <Card className="p-12 text-center ">
                    <AlertCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                        No anime found
                    </h3>
                    <p className="text-gray-500">
                        Try searching with a different term or check your spelling
                    </p>
                </Card>
            )}
            {pagination && <PaginationCard pagination={pagination} setPage={setPage} />}
        </div>
    );
};


export default AnimeSearch;