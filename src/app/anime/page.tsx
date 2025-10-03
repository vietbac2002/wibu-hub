
"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { getRecommendations } from "@/services/recommend-service"
import { getAnimeByQuery } from "@/services/anime-service"
import { Badge } from "@/components/ui/badge"
import { AnimeData } from "@/types/anime"
import AnimeSearch from "@/components/text-search"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function AnimePage() {
    // const [query, setQuery] = useState("")
    // const [animeRecommend, setAnimeRecommend] = useState([])
    // const [animes, setAnimes] = useState([])
    // useEffect(() => {
    //     const fetchAnimeRecommend = async () => {
    //         const response = await getRecommendations();
    //         setAnimeRecommend(response);
    //     }

    //     fetchAnimeRecommend();
    // }, [])

    const [selectedAnime, setSelectedAnime] = useState<AnimeData | null>(null);

    const handleAnimeSelect = (anime: AnimeData) => {
        setSelectedAnime(anime);
        console.log('Selected anime:', anime);
        // You could open a modal, navigate to detail page, etc.
    };

    return (
        <div className="min-h-screen bg-gradient-to-br">
            <div className="space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4 text-primary">Anime Recommendations</h1>
                    <p className="text-xl text-muted-foreground">
                        Discover amazing anime series and movies curated by our community
                    </p>
                </div>
            </div>
            <AnimeSearch
                defaultQuery="Demon Slayer"
                limit={6}
                onAnimeSelect={handleAnimeSelect}
            />

        </div>
    );


}