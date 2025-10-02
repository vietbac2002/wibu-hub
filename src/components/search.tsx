import { Command, CommandInput, CommandList } from "@/components/ui/command"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
export default function Search({ animes, query, setQuery }: { animes: any[], query: string, setQuery: (query: string) => void }) {
    return (
        <div className="fixed top-10 right-0 flex justify-center px-4 z-20">
            <Command className="rounded-lg border shadow-md md:min-w-[250px] mt-1.5">
                <CommandInput placeholder="Type a command or search..." value={query} onValueChange={e => setQuery(e)} />
                <CommandList>

                    {animes.length > 0 ? animes.map((anime: any, index: number) => (
                        <Card key={index} className="m-2 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                            <CardContent>
                                <div className="flex justify-between">
                                    <div>
                                        <img src={
                                            anime?.images?.jpg?.large_image_url || "/placeholder.svg"
                                        } alt="" className="w-24 h-36 object-cover rounded-md" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">{anime.title}</h3>
                                        {anime.genres && anime.genres.map((genre: any, idx: number) => (
                                            <Badge key={idx} className="text-xs">{genre.name}</Badge>
                                        ))}
                                    </div>
                                </div>

                            </CardContent>
                        </Card>
                    )) : <div></div>
                    }
                </CommandList>
            </Command>
        </div>
    )
}
