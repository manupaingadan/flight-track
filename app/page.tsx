"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { Header } from "@/components/ui/header"
import { FlightList } from "@/components/dashboard/FlightList"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Dynamically import the map component to avoid SSR issues with Leaflet
const FlightMap = dynamic(() => import("@/components/map/FlightMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full rounded-xl border bg-muted/50 flex items-center justify-center">
      <p className="text-muted-foreground">Loading Map...</p>
    </div>
  ),
})

import { MOCK_FLIGHTS } from "@/lib/data"

export default function Home() {
  const [flights, setFlights] = useState(MOCK_FLIGHTS)

  // Simulate flight movement
  useEffect(() => {
    const interval = setInterval(() => {
      setFlights((prevFlights) =>
        prevFlights.map((flight) => ({
          ...flight,
          latitude: flight.latitude + (Math.random() - 0.5) * 0.1,
          longitude: flight.longitude + (Math.random() - 0.5) * 0.1,
          altitude: Math.max(0, flight.altitude + (Math.random() - 0.5) * 100),
          speed: Math.max(0, flight.speed + (Math.random() - 0.5) * 10),
        }))
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 container py-6 space-y-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-2/3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Live Flight Map</CardTitle>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <FlightMap flights={flights} />
              </CardContent>
            </Card>
          </div>
          <div className="w-full md:w-1/3 space-y-6">
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle>Active Flights ({flights.length})</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-auto max-h-[600px]">
                <FlightList flights={flights} />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
