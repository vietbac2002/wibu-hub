import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function CommunityPage() {
    const discussions = [
        {
            title: "Best Anime of 2024 - What's Your Top Pick?",
            author: "AnimeExpert42",
            replies: 127,
            lastActivity: "2 hours ago",
            tags: ["Discussion", "2024", "Recommendations"],
            preview: "Let's discuss the standout anime series that made 2024 an incredible year for anime fans...",
        },
        {
            title: "Manga vs Anime: Attack on Titan Ending Discussion",
            author: "TitanSlayer",
            replies: 89,
            lastActivity: "5 hours ago",
            tags: ["Attack on Titan", "Spoilers", "Analysis"],
            preview: "Now that both the manga and anime have concluded, let's compare how each medium handled...",
        },
        {
            title: "Hidden Gem Recommendations Thread",
            author: "OtakuScout",
            replies: 203,
            lastActivity: "1 day ago",
            tags: ["Hidden Gems", "Recommendations", "Underrated"],
            preview: "Share those amazing anime and manga that deserve more recognition! I'll start with...",
        },
        {
            title: "Studio Ghibli Movie Marathon - Join Us!",
            author: "GhibliFan",
            replies: 45,
            lastActivity: "3 days ago",
            tags: ["Studio Ghibli", "Event", "Movies"],
            preview: "Planning a virtual movie marathon this weekend! We'll be watching classic Ghibli films...",
        },
    ]

    const topMembers = [
        { name: "AnimeGuru", posts: 1247, reputation: 9.8 },
        { name: "MangaMaster", posts: 892, reputation: 9.5 },
        { name: "OtakuSensei", posts: 756, reputation: 9.3 },
        { name: "AnimeCritic", posts: 634, reputation: 9.1 },
    ]

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-4 text-primary">Community Hub</h1>
                <p className="text-xl text-muted-foreground">
                    Connect with fellow otaku and share your passion for anime and manga
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold">Recent Discussions</h2>
                        <Button className="glow-animation">Start New Topic</Button>
                    </div>

                    <div className="space-y-4">
                        {discussions.map((discussion, index) => (
                            <Card key={index} className="hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <CardTitle className="text-lg mb-2 text-balance hover:text-primary cursor-pointer transition-colors">
                                                {discussion.title}
                                            </CardTitle>
                                            <CardDescription className="text-pretty">{discussion.preview}</CardDescription>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {discussion.tags.map((tag) => (
                                            <Badge key={tag} variant="outline">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-0">
                                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                                        <span>By {discussion.author}</span>
                                        <div className="flex gap-4">
                                            <span>{discussion.replies} replies</span>
                                            <span>{discussion.lastActivity}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-primary">Community Stats</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-primary">12,847</div>
                                <div className="text-sm text-muted-foreground">Active Members</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-accent">3,291</div>
                                <div className="text-sm text-muted-foreground">Discussions</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-chart-3">45,672</div>
                                <div className="text-sm text-muted-foreground">Total Posts</div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-primary">Top Contributors</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {topMembers.map((member, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between items-center p-2 rounded-lg hover:bg-muted/50 transition-colors"
                                >
                                    <div>
                                        <div className="font-medium">{member.name}</div>
                                        <div className="text-sm text-muted-foreground">{member.posts} posts</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-primary font-bold">⭐ {member.reputation}</div>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
