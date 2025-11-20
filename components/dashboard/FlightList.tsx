import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Plane, Navigation, Activity } from "lucide-react"

interface Flight {
    id: string
    callsign: string
    latitude: number
    longitude: number
    altitude: number
    speed: number
    status: string
    origin: string
    destination: string
}

interface FlightListProps {
    flights: Flight[]
}

export function FlightList({ flights }: FlightListProps) {
    return (
        <div className="space-y-4">
            {flights.map((flight) => (
                <Link key={flight.id} href={`/flight/${flight.id}`}>
                    <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {flight.callsign}
                            </CardTitle>
                            <Plane className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center mb-2">
                                <div className="text-2xl font-bold">{flight.origin}</div>
                                <div className="flex-1 mx-4 border-t-2 border-dashed border-muted-foreground/30 relative top-1" />
                                <div className="text-2xl font-bold">{flight.destination}</div>
                            </div>
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <div className="flex items-center">
                                    <Activity className="mr-1 h-3 w-3" />
                                    {flight.altitude} ft
                                </div>
                                <div className="flex items-center">
                                    <Navigation className="mr-1 h-3 w-3" />
                                    {flight.speed} kts
                                </div>
                                <div className="font-medium text-primary">
                                    {flight.status}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    )
}
