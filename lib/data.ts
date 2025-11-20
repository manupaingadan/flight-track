export interface Flight {
    id: string
    callsign: string
    latitude: number
    longitude: number
    altitude: number
    speed: number
    status: string
    origin: string
    destination: string
    airline: string
    aircraft: string
}

export const MOCK_FLIGHTS: Flight[] = [
    {
        id: "1",
        callsign: "UAL123",
        latitude: 40.7128,
        longitude: -74.006,
        altitude: 32000,
        speed: 450,
        status: "In Air",
        origin: "JFK",
        destination: "LHR",
        airline: "United Airlines",
        aircraft: "Boeing 777-300ER",
    },
    {
        id: "2",
        callsign: "BAW456",
        latitude: 51.5074,
        longitude: -0.1278,
        altitude: 35000,
        speed: 480,
        status: "In Air",
        origin: "LHR",
        destination: "JFK",
        airline: "British Airways",
        aircraft: "Airbus A350-1000",
    },
    {
        id: "3",
        callsign: "AAL789",
        latitude: 34.0522,
        longitude: -118.2437,
        altitude: 28000,
        speed: 420,
        status: "In Air",
        origin: "LAX",
        destination: "HND",
        airline: "American Airlines",
        aircraft: "Boeing 787-9",
    },
    {
        id: "4",
        callsign: "DLH456",
        latitude: 50.1109,
        longitude: 8.6821,
        altitude: 38000,
        speed: 500,
        status: "In Air",
        origin: "FRA",
        destination: "SIN",
        airline: "Lufthansa",
        aircraft: "Boeing 747-8",
    },
    {
        id: "5",
        callsign: "AFR111",
        latitude: 48.8566,
        longitude: 2.3522,
        altitude: 15000,
        speed: 300,
        status: "Climbing",
        origin: "CDG",
        destination: "DXB",
        airline: "Air France",
        aircraft: "Airbus A330-200",
    },
]
