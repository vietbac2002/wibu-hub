"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"
import { getAnimeByQuery, getTopAnime } from "@/services/anime-service"
import Search from "@/components/search"

export default function FeaturedSection() {


  const [topAnime, setTopAnime] = useState([])
  const [query, setQuery] = useState("")
  const [animes, setAnimes] = useState([])

  useEffect(() => {
    const fetchTopAnime = async () => {
      const anime = await getTopAnime()
      setTopAnime(anime)
    }

    fetchTopAnime()
  }, [])


  useEffect(() => {
    const fetchAnime = async () => {
      if (query.length > 0) {
        const anime = await getAnimeByQuery(query)
        setAnimes(anime)
      } else {
        setAnimes([])
      }
    }
    fetchAnime()
  }, [query])

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-balance">
          Welcome to <span className="text-primary">OtakuHub</span>
        </h1>
        <p className="text-xl text-muted-foreground text-pretty">
          Discover the best anime and manga recommendations from our passionate community
        </p>
      </div>

      <Search animes={animes} query={query} setQuery={setQuery} />
      <section>
        <h2 className="text-3xl font-bold mb-6 text-primary">Featured Anime</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topAnime.map((anime: any, index) => (
            <Card
              key={anime.mal_id}
              className="hover:scale-105 transition-transform duration-300 float-animation"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="p-0">
                <img
                  src={anime.images?.jpg?.large_image_url || "/placeholder.svg"}
                  alt={anime.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="mb-2">{anime.title}</CardTitle>
                {/* <CardDescription className="mb-3 text-pretty">{anime.synopsis}</CardDescription> */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {anime.genres.map((genre: any) => (
                    <Badge key={genre.mal_id} variant="secondary">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">{anime.year}</span>
                  <span className="text-primary font-bold">⭐ {anime.score}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-6 text-primary">Featured Manga</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* {featuredManga.map((manga, index) => (
            <Card key={index} className="hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6 flex gap-4">
                <img
                  src={manga.image || "/placeholder.svg"}
                  alt={manga.title}
                  className="w-24 h-32 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1">
                  <CardTitle className="mb-2">{manga.title}</CardTitle>
                  <CardDescription className="mb-3 text-pretty">{manga.description}</CardDescription>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {manga.genres.map((genre) => (
                      <Badge key={genre} variant="secondary">
                        {genre}
                      </Badge>
                    ))}
                  </div>
                  <div className="space-y-1 text-sm">
                    <div>
                      Author: <span className="text-foreground">{manga.author}</span>
                    </div>
                    <div>
                      Status: <span className="text-accent">{manga.status}</span>
                    </div>
                    <div>
                      Rating: <span className="text-primary font-bold">⭐ {manga.rating}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))} */}
        </div>
      </section>
    </div>
  )
}
