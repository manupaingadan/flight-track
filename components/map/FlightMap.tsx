"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Fix for default marker icon
const icon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
})

interface Flight {
    id: string
    callsign: string
    latitude: number
    longitude: number
    altitude: number
    speed: number
    status: string
}

interface FlightMapProps {
    flights: Flight[]
}

export default function FlightMap({ flights }: FlightMapProps) {
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) {
        return (
            <div className="h-[600px] w-full rounded-xl border bg-muted/50 flex items-center justify-center">
                <p className="text-muted-foreground">Loading Map...</p>
            </div>
        )
    }

    return (
        <div className="h-[600px] w-full rounded-xl border overflow-hidden">
            <MapContainer
                center={[20, 0]}
                zoom={2}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {flights.map((flight) => (
                    <Marker
                        key={flight.id}
                        position={[flight.latitude, flight.longitude]}
                        icon={icon}
                    >
                        <Popup>
                            <div className="p-2">
                                <h3 className="font-bold text-lg">{flight.callsign}</h3>
                                <div className="text-sm space-y-1 mt-2">
                                    <p>Altitude: {flight.altitude} ft</p>
                                    <p>Speed: {flight.speed} kts</p>
                                    <p>Status: {flight.status}</p>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    )
}
