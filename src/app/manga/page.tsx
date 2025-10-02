import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function MangaPage() {
  const mangaList = [
    {
      title: "Attack on Titan",
      description:
        "Humanity lives within cities surrounded by enormous walls due to the Titans, gigantic humanoid beings.",
      rating: 9.0,
      author: "Hajime Isayama",
      status: "Completed",
      genres: ["Action", "Drama", "Horror"],
      image: "/attack-on-titan-manga-cover.png",
    },
    {
      title: "My Hero Academia",
      description: "In a world where people with superpowers are the norm, Izuku Midoriya dreams of becoming a hero.",
      rating: 8.3,
      author: "Kohei Horikoshi",
      status: "Ongoing",
      genres: ["Action", "School", "Superhero"],
      image: "/my-hero-academia-manga-cover.png",
    },
    {
      title: "Demon Slayer",
      description: "Tanjiro Kamado joins the Demon Slayer Corps to save his sister and avenge his family.",
      rating: 8.7,
      author: "Koyoharu Gotouge",
      status: "Completed",
      genres: ["Action", "Historical", "Supernatural"],
      image: "/demon-slayer-manga-cover.png",
    },
    {
      title: "Tokyo Ghoul",
      description: "A college student is transformed into a half-ghoul after a deadly encounter.",
      rating: 8.4,
      author: "Sui Ishida",
      status: "Completed",
      genres: ["Action", "Horror", "Supernatural"],
      image: "/tokyo-ghoul-manga-cover.jpg",
    },
    {
      title: "Chainsaw Man",
      description: "Denji becomes a devil hunter to pay off his father's debt, merging with his pet devil Pochita.",
      rating: 8.9,
      author: "Tatsuki Fujimoto",
      status: "Ongoing",
      genres: ["Action", "Horror", "Supernatural"],
      image: "/chainsaw-man-manga-cover.png",
    },
    {
      title: "Jujutsu Kaisen",
      description: "High school student Yuji Itadori joins a secret organization of Jujutsu Sorcerers.",
      rating: 8.6,
      author: "Gege Akutami",
      status: "Ongoing",
      genres: ["Action", "School", "Supernatural"],
      image: "/jujutsu-kaisen-manga-cover.png",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-primary">Manga Recommendations</h1>
        <p className="text-xl text-muted-foreground">Explore incredible manga series from talented authors worldwide</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mangaList.map((manga, index) => (
          <Card
            key={index}
            className="hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
          >
            <CardContent className="p-6 flex gap-4">
              <img
                src={manga.image || "/placeholder.svg"}
                alt={manga.title}
                className="w-24 h-32 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1">
                <CardTitle className="mb-2 text-balance">{manga.title}</CardTitle>
                <CardDescription className="mb-3 text-pretty">{manga.description}</CardDescription>
                <div className="flex flex-wrap gap-2 mb-3">
                  {manga.genres.map((genre) => (
                    <Badge key={genre} variant="secondary">
                      {genre}
                    </Badge>
                  ))}
                </div>
                <div className="space-y-1 text-sm">
                  <div className="text-muted-foreground">
                    Author: <span className="text-foreground">{manga.author}</span>
                  </div>
                  <div className="text-muted-foreground">
                    Status:{" "}
                    <span className={manga.status === "Ongoing" ? "text-accent" : "text-chart-3"}>{manga.status}</span>
                  </div>
                  <div className="text-muted-foreground">
                    Rating: <span className="text-primary font-bold">⭐ {manga.rating}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
