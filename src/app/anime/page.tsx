
"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { getRecommendations } from "@/services/recommend-service"
import { Command, CommandInput, CommandList, CommandEmpty } from "@/components/ui/command"
import { getAnimeByQuery } from "@/services/anime-service"
import { Badge } from "@/components/ui/badge"

export default function AnimePage() {
    const [query, setQuery] = useState("")
    const [animeRecommend, setAnimeRecommend] = useState([])
    const [animes, setAnimes] = useState([])
    useEffect(() => {
        const fetchAnimeRecommend = async () => {
            const response = await getRecommendations();
            setAnimeRecommend(response);
        }

        fetchAnimeRecommend();
    }, [])

    useEffect(() => {
        const fetchAnimes = async () => {
            if (query.length > 2) {
                const response = await getAnimeByQuery(query);
                setAnimes(response);
            } else {
                setAnimes([])
            }
        }

        fetchAnimes();
    }, [query])



    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-4 text-primary">Anime Recommendations</h1>
                <p className="text-xl text-muted-foreground">
                    Discover amazing anime series and movies curated by our community
                </p>
              
            </div>

            {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {animeRecommend.length > 0 && animeRecommend.map((anime: any,index:number) => (
                    <Card
                        key={index}
                        className="hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                    >
                        <CardHeader className="p-0">
                            <img
                                src={anime?.entry[0]?.images?.jpg?.large_image_url || "/placeholder.svg"}
                                alt={anime?.entry[0]?.title}
                                className="w-full h-48 object-cover rounded-t-lg"
                            />
                        </CardHeader>
                        <CardContent className="p-4">
                            <CardTitle className="mb-2 text-balance">{anime?.entry[0].title}</CardTitle>
                            <CardDescription className="mb-3 text-pretty">{anime.description}</CardDescription>
                            <div className="flex flex-wrap gap-2 mb-3">
                                
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">{anime.year}</span>
                                <span className="text-primary font-bold">⭐ {anime.rating}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div> */}
        </div>
    )
}
