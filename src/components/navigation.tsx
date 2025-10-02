"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navigation() {
    const pathname = usePathname()
    const navItems = [
        { id: "/", label: "Home", icon: "🏠" },
        { id: "anime", label: "Anime", icon: "📺" },
        { id: "manga", label: "Manga", icon: "📚" },
        { id: "community", label: "Community", icon: "👥" },
        { id: "contact", label: "Contact", icon: "📧" },
        {
            id: "timeline", label: "Timeline", icon: "🕒"
        }
    ]

    return (
        <nav className="fixed left-0 top-0 h-full w-64 bg-card border-r border-border p-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-primary glow-animation">OtakuHub</h1>
                <p className="text-sm text-muted-foreground mt-2">Your anime & manga destination</p>
            </div>

            <div className="space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.id}
                        href={`/${item.id}`}
                        className="block w-full"
                    >
                        <Button
                            key={item.id}
                            variant={pathname === item.id ? "default" : "ghost"}
                            className="w-full justify-start text-left"
                        >
                            <span className="mr-3 text-lg">{item.icon}</span>
                            {item.label}
                        </Button>
                    </Link>
                ))}
            </div>

            <div className="absolute bottom-6 left-6 right-6">
                <div className="text-xs text-muted-foreground text-center">Made with ❤️ for otaku</div>
            </div>
        </nav>
    )
}
