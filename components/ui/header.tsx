import Link from "next/link"
import { Plane } from "lucide-react"

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <div className="mr-4 flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <Plane className="h-6 w-6" />
                        <span className="hidden font-bold sm:inline-block">
                            FlightTrack
                        </span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link
                            href="/"
                            className="transition-colors hover:text-foreground/80 text-foreground"
                        >
                            Dashboard
                        </Link>
                        <Link
                            href="#"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Flights
                        </Link>
                        <Link
                            href="#"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Airports
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}
