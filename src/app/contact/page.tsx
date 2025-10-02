import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-4 text-primary">Get in Touch</h1>
                <p className="text-xl text-muted-foreground">
                    Have questions, suggestions, or want to contribute? We'd love to hear from you!
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-primary">Send us a Message</CardTitle>
                        <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium mb-2 block">Name</label>
                                <Input placeholder="Your name" />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-2 block">Email</label>
                                <Input type="email" placeholder="your.email@example.com" />
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Subject</label>
                            <Input placeholder="What's this about?" />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Message</label>
                            <Textarea placeholder="Tell us more about your inquiry..." className="min-h-[120px]" />
                        </div>
                        <Button className="w-full glow-animation">Send Message</Button>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-primary">Connect With Us</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="text-2xl">📧</div>
                                <div>
                                    <div className="font-medium">Email</div>
                                    <div className="text-sm text-muted-foreground">hello@otakuhub.com</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="text-2xl">🐦</div>
                                <div>
                                    <div className="font-medium">Twitter</div>
                                    <div className="text-sm text-muted-foreground">@OtakuHubOfficial</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="text-2xl">💬</div>
                                <div>
                                    <div className="font-medium">Discord</div>
                                    <div className="text-sm text-muted-foreground">Join our server</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="text-2xl">📱</div>
                                <div>
                                    <div className="font-medium">Reddit</div>
                                    <div className="text-sm text-muted-foreground">r/OtakuHub</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-primary">Contribute</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">
                                Want to help make OtakuHub even better? Here are some ways you can contribute:
                            </p>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2">
                                    <span className="text-accent">•</span>
                                    Submit anime and manga recommendations
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-accent">•</span>
                                    Write reviews and guides
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-accent">•</span>
                                    Help moderate community discussions
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-accent">•</span>
                                    Report bugs and suggest features
                                </li>
                            </ul>
                            <Button variant="outline" className="w-full bg-transparent">
                                Learn More About Contributing
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
