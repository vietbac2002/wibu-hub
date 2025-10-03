"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"
import { getAnimeByQuery, getTopAnime } from "@/services/anime-service"
import axios from "axios"
import { JikanResponse } from "@/types/anime"
import { Calendar, Star } from "lucide-react"
import { AnimeSeason, Daum, PaginationData } from "@/types/anime-season"
import { PaginationCard } from "@/components/pagination-card"
export default function FeaturedSection() {


  const [topAnime, setTopAnime] = useState([])
  const [animes, setAnimes] = useState<Daum[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({} as PaginationData)




  const getAnimeSeason = async () => {
    try {
      const response = await axios.get(`https://api.jikan.moe/v4/seasons/now?page=${page}&limit=10`);

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }
      const data: AnimeSeason = response.data;
      setAnimes(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch anime data');
      setAnimes([]);
    } finally {
      setLoading(false);
    }

  }

  useEffect(() => {
    getAnimeSeason()
  }, [page])


  const truncateText = (text: string | null, maxLength: number) => {
    if (!text) return 'No description available';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };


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

      <div className="text-left space-y-4">
        <div className="flex items-center justify-center gap-3">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Anime Season Now
          </h1>
        </div>
      </div>


      {!loading && animes.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {animes.map((anime) => (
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
                    {anime.title}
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
      <PaginationCard pagination={pagination} setPage={setPage} />

    </div>
  )
}
