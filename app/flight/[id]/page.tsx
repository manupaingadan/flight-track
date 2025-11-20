"use client"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/ui/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Plane, Navigation, Activity, Clock, MapPin } from "lucide-react"
import { MOCK_FLIGHTS } from "@/lib/data"
import dynamic from "next/dynamic"

// Reuse the map component
const FlightMap = dynamic(() => import("@/components/map/FlightMap"), {
    ssr: false,
    loading: () => (
        <div className="h-[400px] w-full rounded-xl border bg-muted/50 flex items-center justify-center">
            <p className="text-muted-foreground">Loading Map...</p>
        </div>
    ),
})

export default function FlightPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const flight = MOCK_FLIGHTS.find((f) => f.id === id)

    if (!flight) {
        notFound()
    }

    // Simulate live updates for this specific flight
    const [currentFlight, setCurrentFlight] = useState(flight)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentFlight((prev) => ({
                ...prev,
                latitude: prev.latitude + (Math.random() - 0.5) * 0.05,
                longitude: prev.longitude + (Math.random() - 0.5) * 0.05,
                altitude: Math.max(0, prev.altitude + (Math.random() - 0.5) * 50),
                speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 5),
            }))
        }, 2000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />
            <main className="flex-1 container py-6 space-y-6">
                <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">{currentFlight.callsign}</h1>
                        <p className="text-muted-foreground">
                            {currentFlight.airline} • {currentFlight.aircraft}
                        </p>
                    </div>
                    <div className="ml-auto">
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
                            {currentFlight.status}
                        </span>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="col-span-2">
                        <CardHeader>
                            <CardTitle>Live Tracking</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 sm:p-6">
                            <div className="h-[400px] w-full rounded-xl overflow-hidden border">
                                <FlightMap flights={[currentFlight]} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Route Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold">{currentFlight.origin}</div>
                                        <div className="text-xs text-muted-foreground">Origin</div>
                                    </div>
                                    <Plane className="h-6 w-6 text-muted-foreground rotate-90" />
                                    <div className="text-center">
                                        <div className="text-3xl font-bold">{currentFlight.destination}</div>
                                        <div className="text-xs text-muted-foreground">Destination</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Flight Telemetry</CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <Activity className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm font-medium">Altitude</span>
                                    </div>
                                    <span className="font-bold">{Math.round(currentFlight.altitude).toLocaleString()} ft</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <Navigation className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm font-medium">Ground Speed</span>
                                    </div>
                                    <span className="font-bold">{Math.round(currentFlight.speed)} kts</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <MapPin className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm font-medium">Coordinates</span>
                                    </div>
                                    <span className="font-mono text-xs">
                                        {currentFlight.latitude.toFixed(4)}, {currentFlight.longitude.toFixed(4)}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    )
}
