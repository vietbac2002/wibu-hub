
"use client";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AnimeData } from '@/types/anime';
import axios from 'axios';
import { Film } from 'lucide-react';
import React, { useEffect, useState } from 'react'

type Props = {
    params: Promise<{ id: string }>;
}

export default function AnimeDetail({ params }: Props) {
    const [anime, setAnime] = useState({} as AnimeData);

    const getAnimeById = async () => {
        try {
            const { id } = await params;
            const response = await axios.get(`https://api.jikan.moe/v4/anime/${id}/full`);
            return response.data;
        } catch (error) {

        }
    }

    useEffect(() => {
        const fetchAnime = async () => {
            const { data } = await getAnimeById();
            setAnime(data);
        };

        fetchAnime();
    }, [params]);

    console.log(anime);

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="grid lg:grid-cols-[400px_1fr] gap-8">
                {/* Left Sidebar - Poster */}
                <div className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden shadow-2xl">
                        <Badge className="absolute top-4 left-4 bg-red-600 hover:bg-red-700 z-10">
                            {anime.type}
                        </Badge>
                        <img
                            src={anime.images?.jpg.large_image_url || '/placeholder-image.png'}
                            alt="SPY x FAMILY"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <Button className="bg-pink-600 hover:bg-pink-700">
                            {`Score ${anime.score || 'N/A'}`}
                        </Button>
                        <Button variant="secondary">
                            {`Popularity #${anime.popularity || 'N/A'}`}
                        </Button>
                        <Button className="bg-green-600 hover:bg-green-700">
                            {`Rank #${anime.rank || 'N/A'}`}
                        </Button>
                        <Button variant="destructive">
                            {`Episodes ${anime.episodes || 'N/A'}`}
                        </Button>
                    </div>
                </div>

                {/* Right Content */}
                <div className="space-y-6">
                    {/* External Links */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4">External</h2>
                        <p>{anime?.synopsis  || 'No synopsis available'}</p>
                        <h3 className="text-lg font-semibold mt-4">Genre</h3>
                        <div className="flex flex-wrap gap-2">

                            {
                                anime.genres?.map((genre) => (
                                    <Button key={genre.mal_id} className="bg-yellow-600 hover:bg-yellow-700">
                                        {genre.name}
                                    </Button>
                                ))
                            }
                        </div>
                        <h3 className='text-lg font-semibold mt-4'>Authors</h3>
                        <Button>{anime.status}</Button>

                    </div>

                    {/* Video Embed */}
                    <Card className="bg-zinc-900 border-zinc-800">
                        <CardContent className="p-0">
                            <div className="aspect-video bg-zinc-800 rounded-lg overflow-hidden">
                                <iframe className='w-full h-full' src={`https://www.youtube.com/embed/${anime.trailer?.youtube_id}`} allowFullScreen></iframe>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Related Section */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Related</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {
                                anime?.relations && anime.relations.map((relation, index) => (
                                    <Button key={index

                                    }>{relation.relation}</Button>
                                ))
                            }

                        </div>
                    </div>
                </div>
            </div>
        </main >
    )
}
