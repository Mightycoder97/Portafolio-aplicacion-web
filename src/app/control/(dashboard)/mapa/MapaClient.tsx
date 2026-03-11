'use client'

import { useState, useMemo, useCallback, useRef } from 'react'
import { GoogleMap, useJsApiLoader, Marker, InfoWindow, MarkerClusterer } from '@react-google-maps/api'
import { Search, MapPin, Navigation, ListFilter, Crosshair } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''

const mapContainerStyle = {
    width: '100%',
    height: '100%',
}

const defaultCenter = {
    lat: -12.0464, // Lima
    lng: -77.0428,
}

const mapOptions = {
    disableDefaultUI: true,
    zoomControl: false,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
    styles: [
        {
            featureType: "poi.business",
            stylers: [{ visibility: "off" }]
        },
        {
            featureType: "transit",
            elementType: "labels.icon",
            stylers: [{ visibility: "off" }]
        }
    ]
}

interface SedeMapa {
    id_sede: number
    nombre_comercial: string | null
    direccion: string | null
    frecuencia_servicio: string | null
    distrito: string | null
    coordenadas_gps: string | null
}

interface SedeMapaWithPosition extends SedeMapa {
    position: { lat: number; lng: number }
}

export default function MapaSedesClient({ sedes }: { sedes: SedeMapa[] }) {
    const { isLoaded, loadError } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    })

    const mapRef = useRef<google.maps.Map | null>(null)

    const [selectedSede, setSelectedSede] = useState<SedeMapaWithPosition | null>(null)
    const [searchQuery, setSearchQuery] = useState('')

    const parsedSedes = useMemo(() => {
        return sedes
            .map((sede) => {
                if (!sede.coordenadas_gps) return null
                const parts = sede.coordenadas_gps.split(',')
                if (parts.length !== 2) return null
                const lat = parseFloat(parts[0])
                const lng = parseFloat(parts[1])
                if (isNaN(lat) || isNaN(lng)) return null

                return {
                    ...sede,
                    position: { lat, lng }
                }
            })
            .filter(Boolean) as SedeMapaWithPosition[]
    }, [sedes])

    // Filtrar sedes por barra de búsqueda
    const filteredSedes = useMemo(() => {
        if (!searchQuery.trim()) return parsedSedes
        const term = searchQuery.toLowerCase()
        return parsedSedes.filter(s =>
            (s.nombre_comercial || '').toLowerCase().includes(term) ||
            (s.direccion || '').toLowerCase().includes(term) ||
            (s.distrito || '').toLowerCase().includes(term)
        )
    }, [parsedSedes, searchQuery])

    const onLoad = useCallback((map: google.maps.Map) => {
        mapRef.current = map
        
        // Auto-fit bounds if there are markers
        if (parsedSedes.length > 0) {
            const bounds = new window.google.maps.LatLngBounds()
            parsedSedes.forEach(s => bounds.extend(s.position))
            map.fitBounds(bounds)
        }
    }, [parsedSedes])

    const onUnmount = useCallback(() => {
        mapRef.current = null
    }, [])

    const handleZoomIn = () => mapRef.current?.setZoom((mapRef.current.getZoom() || 12) + 1)
    const handleZoomOut = () => mapRef.current?.setZoom((mapRef.current.getZoom() || 12) - 1)
    
    const handleLocateMe = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const pos = { lat: position.coords.latitude, lng: position.coords.longitude }
                    mapRef.current?.panTo(pos)
                    mapRef.current?.setZoom(14)
                },
                () => alert("No se pudo obtener tu ubicación.")
            )
        }
    }

    if (loadError || !GOOGLE_MAPS_API_KEY) {
        return (
            <div className="h-full w-full flex items-center justify-center bg-rose-50 flex-col gap-4 text-center p-6 border border-rose-100 rounded-2xl">
                <div className="bg-rose-100 p-4 rounded-full">
                    <MapPin className="h-8 w-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-bold text-rose-900">Google Maps No Disponible</h3>
                <p className="text-sm text-rose-700 max-w-md">
                    {loadError ? 
                        "Ha ocurrido un error al cargar la API de Google Maps (ApiProjectMapError). Verifica que la API 'Maps JavaScript API' esté habilitada en tu proyecto de Google Cloud Console." :
                        "Falta configurar la variable NEXT_PUBLIC_GOOGLE_MAPS_API_KEY. Por favor agréguella a su archivo .env.local para visualizar el mapa interactivo."
                    }
                </p>
            </div>
        )
    }

    if (!isLoaded) return (
        <div className="h-full w-full flex items-center justify-center bg-gray-50 flex-col gap-3 rounded-2xl border border-gray-100">
            <div className="h-8 w-8 rounded-full border-4 border-[#1B5E20] border-t-transparent animate-spin" />
            <p className="text-gray-500 font-medium text-sm">Cargando Mapas...</p>
        </div>
    )

    return (
        <div className="relative w-full h-full">
            {/* Glass Panel (Left on Desktop, Bottom on Mobile) */}
            <div className="absolute top-auto bottom-4 left-4 right-4 md:right-auto md:top-6 md:left-6 md:w-[360px] md:bottom-auto max-h-[40vh] md:max-h-[calc(100%-3rem)] bg-white/80 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.1)] rounded-2xl z-10 flex flex-col">
                <div className="p-5 border-b border-gray-100/50">
                    <h2 className="text-lg font-bold text-[#1B5E20] flex items-center gap-2 mb-4">
                        <MapPin className="h-5 w-5" />
                        Directorio de Sedes
                        <span className="ml-auto bg-[#1B5E20] text-white text-[10px] px-2 py-0.5 rounded-full">{filteredSedes.length}</span>
                    </h2>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input 
                            placeholder="Buscar cliente, dirección o distrito..." 
                            className="pl-9 bg-white/90 border-gray-200 focus-visible:ring-[#1B5E20]"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Sede List (Virtualization recommended for production, but standard map is fine for <500 items) */}
                <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-200">
                    {filteredSedes.slice(0, 50).map((sede) => (
                        <button
                            key={sede.id_sede}
                            onClick={() => {
                                setSelectedSede(sede)
                                mapRef.current?.panTo(sede.position)
                                mapRef.current?.setZoom(16)
                            }}
                            className="w-full text-left px-4 py-3 hover:bg-[#1B5E20]/5 rounded-xl transition-colors group border border-transparent hover:border-[#1B5E20]/10"
                        >
                            <p className="font-semibold text-gray-800 text-sm group-hover:text-[#1B5E20] truncate">
                                {sede.nombre_comercial || 'Sin Nombre'}
                            </p>
                            <p className="text-[11px] text-gray-500 truncate mt-0.5">
                                {sede.direccion} {sede.distrito ? `- ${sede.distrito}` : ''}
                            </p>
                            {sede.frecuencia_servicio && (
                                <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[9px] uppercase tracking-wider font-bold">
                                    {sede.frecuencia_servicio}
                                </span>
                            )}
                        </button>
                    ))}
                    {filteredSedes.length > 50 && (
                        <div className="p-4 text-center text-xs text-gray-400 font-medium">
                            Mostrando los primeros 50 resultados.
                        </div>
                    )}
                </div>
            </div>

            {/* Floating Action Buttons (Right) */}
            <div className="absolute right-4 top-4 md:top-auto md:right-6 md:bottom-6 z-10 flex flex-col gap-2">
                <Button 
                    variant="secondary" 
                    size="icon" 
                    className="h-12 w-12 rounded-full shadow-lg bg-white hover:bg-gray-50 text-gray-700"
                    onClick={handleLocateMe}
                >
                    <Crosshair className="h-5 w-5" />
                </Button>
                <div className="flex flex-col bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mt-2">
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-none hover:bg-gray-50" onClick={handleZoomIn}>
                        <span className="text-xl">+</span>
                    </Button>
                    <div className="h-px bg-gray-100 w-full" />
                    <Button variant="ghost" size="icon" className="h-10 w-10 text-gray-500 rounded-none hover:bg-gray-50" onClick={handleZoomOut}>
                        <span className="text-xl font-light">-</span>
                    </Button>
                </div>
            </div>

            <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={defaultCenter}
                zoom={12}
                options={mapOptions}
                onLoad={onLoad}
                onUnmount={onUnmount}
                onClick={() => setSelectedSede(null)}
            >
                {/* Advanced Marker Clustering to heavily optimize performance */}
                <MarkerClusterer
                    options={{
                        imagePath: 'https://developers.google.com/maps/documentation/javascript/examples/markerclusterer/m',
                    }}
                >
                    {(clusterer) => (
                        <>
                            {filteredSedes.map((sede) => (
                                <Marker
                                    key={sede.id_sede}
                                    position={sede.position}
                                    clusterer={clusterer}
                                    onClick={() => setSelectedSede(sede)}
                                    icon={{
                                        path: window.google.maps.SymbolPath.CIRCLE,
                                        fillColor: '#1B5E20',
                                        fillOpacity: 1,
                                        strokeColor: '#ffffff',
                                        strokeWeight: 2,
                                        scale: 8,
                                    }}
                                />
                            ))}
                        </>
                    )}
                </MarkerClusterer>

                {selectedSede && (
                    <InfoWindow
                        position={selectedSede.position}
                        onCloseClick={() => setSelectedSede(null)}
                        options={{ pixelOffset: new window.google.maps.Size(0, -10) }}
                    >
                        <div className="p-2 min-w-[200px]">
                            <h3 className="font-bold text-gray-900 text-sm mb-1">{selectedSede.nombre_comercial}</h3>
                            <p className="text-xs text-gray-600 mb-2">{selectedSede.direccion}</p>
                            {selectedSede.frecuencia_servicio && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">
                                    FREC: {selectedSede.frecuencia_servicio}
                                </span>
                            )}
                            <div className="mt-3 pt-3 border-t border-gray-100 text-right">
                                <a 
                                    href={`/control/sedes?search=${encodeURIComponent(selectedSede.nombre_comercial || '')}`}
                                    className="text-xs font-semibold text-[#1B5E20] hover:underline"
                                >
                                    Ir a Sede →
                                </a>
                            </div>
                        </div>
                    </InfoWindow>
                )}
            </GoogleMap>
        </div>
    )
}
