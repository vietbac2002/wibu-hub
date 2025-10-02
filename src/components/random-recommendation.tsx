"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getRandomAnime } from "@/services/random-service"
import formatDate from "@/utils/format-date"

export default function RandomRecommendation() {
    const [currentRecommendation, setCurrentRecommendation] = useState<any>(null)
    const [isAnimating, setIsAnimating] = useState(false)

    const recommendations = [
        // Anime
        {
            type: "anime",
            title: "Mob Psycho 100",
            description: "A psychic middle schooler tries to live a normal life while dealing with his incredible powers.",
            rating: 8.9,
            year: 2016,
            genres: ["Comedy", "Supernatural", "School"],
            image: "/mob-psycho-100-anime-poster.jpg",
        },
        {
            type: "anime",
            title: "Violet Evergarden",
            description: "A former soldier works as an Auto Memory Doll, writing letters for others to understand emotions.",
            rating: 8.5,
            year: 2018,
            genres: ["Drama", "Fantasy", "Slice of Life"],
            image: "/violet-evergarden-anime-poster.jpg",
        },
        {
            type: "anime",
            title: "Hunter x Hunter",
            description: "A young boy searches for his father while becoming a Hunter in this adventure-filled series.",
            rating: 9.1,
            year: 2011,
            genres: ["Adventure", "Fantasy", "Shounen"],
            image: "/hunter-x-hunter-anime-poster.jpg",
        },
        // Manga
        {
            type: "manga",
            title: "Vinland Saga",
            description: "A young Viking warrior seeks revenge but discovers a path to peace in medieval Europe.",
            rating: 9.0,
            author: "Makoto Yukimura",
            status: "Ongoing",
            genres: ["Action", "Adventure", "Historical"],
            image: "/vinland-saga-manga-cover.jpg",
        },
        {
            type: "manga",
            title: "Monster",
            description: "A Japanese surgeon becomes involved in a conspiracy after saving a young boy's life.",
            rating: 9.2,
            author: "Naoki Urasawa",
            status: "Completed",
            genres: ["Drama", "Horror", "Psychological"],
            image: "/monster-manga-cover.jpg",
        },
        {
            type: "manga",
            title: "Spy x Family",
            description: "A spy, an assassin, and a telepath form a fake family for their respective missions.",
            rating: 8.8,
            author: "Tatsuya Endo",
            status: "Ongoing",
            genres: ["Action", "Comedy", "Family"],
            image: "/spy-x-family-manga-cover.jpg",
        },
    ]

    const getRandomRecommendation = async () => {
        // setIsAnimating(true)

        // setTimeout(() => {
        //     const randomIndex = Math.floor(Math.random() * recommendations.length)
        //     setCurrentRecommendation(recommendations[randomIndex])
        //     setIsAnimating(false)
        // }, 500)
        const randomAnime = await getRandomAnime();
        setCurrentRecommendation({
            type: "anime",
            title: randomAnime.title,
            description: randomAnime.dec || "No description available.",
            rating: randomAnime.score || "N/A",
            year: formatDate(randomAnime.aired.from) || "N/A",
            genres: randomAnime.genres ? randomAnime.genres.map((g: any) => g.name) : [],
            image: randomAnime.images?.jpg?.image_url || "/placeholder.svg",
        });
    }

    return (
        <div className="fixed bottom-8 right-8 z-50">
            <div className="space-y-4">
                {currentRecommendation && (
                    <Card
                        className={`w-80 transition-all duration-500 ${isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"} shadow-lg shadow-primary/20`}
                    >
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <Badge variant="outline" className="mb-2">
                                        Random {currentRecommendation.type === "anime" ? "Anime" : "Manga"}
                                    </Badge>
                                    <CardTitle className="text-lg text-balance">{currentRecommendation.title}</CardTitle>
                                </div>
                                <button
                                    onClick={() => setCurrentRecommendation(null)}
                                    className="text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    ✕
                                </button>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="flex gap-3">
                                <img
                                    src={currentRecommendation.image || "/placeholder.svg"}
                                    alt={currentRecommendation.title}
                                    className="w-16 h-20 object-cover rounded flex-shrink-0"
                                />
                                <div className="flex-1">
                                    <CardDescription className="text-sm mb-2 text-pretty">
                                        {currentRecommendation.description}
                                    </CardDescription>
                                    <div className="flex flex-wrap gap-1 mb-2">
                                        {currentRecommendation.genres.slice(0, 2).map((genre: string) => (
                                            <Badge key={genre} variant="secondary" className="text-xs">
                                                {genre}
                                            </Badge>
                                        ))}
                                    </div>
                                    <div className="text-xs space-y-1">
                                        {currentRecommendation.type === "anime" ? (
                                            <div>
                                                Year: <span className="text-foreground">{currentRecommendation.year}</span>
                                            </div>
                                        ) : (
                                            <>
                                                <div>
                                                    Author: <span className="text-foreground">{currentRecommendation.author}</span>
                                                </div>
                                                <div>
                                                    Status: <span className="text-accent">{currentRecommendation.status}</span>
                                                </div>
                                            </>
                                        )}
                                        <div>
                                            Rating: <span className="text-primary font-bold">⭐ {currentRecommendation.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                <Button onClick={getRandomRecommendation} className="w-full glow-animation" disabled={isAnimating}>
                    {isAnimating ? (
                        <span className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                            Finding...
                        </span>
                    ) : (
                        "🎲 Random Recommendation"
                    )}
                </Button>
            </div>
        </div>
    )
}
