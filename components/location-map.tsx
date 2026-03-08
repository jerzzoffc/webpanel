'use client'

import { useEffect, useRef } from 'react'
import { MapPin } from 'lucide-react'

interface LocationMapProps {
  latitude?: number
  longitude?: number
  address?: string
  city?: string
  region?: string
  country?: string
}

export default function LocationMap({
  latitude,
  longitude,
  address,
  city,
  region,
  country,
}: LocationMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapRef.current || !latitude || !longitude) return

    // Create a simple canvas-based map or use a static map URL
    const mapContainer = mapRef.current
    mapContainer.innerHTML = ''

    // Create SVG map visualization
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('viewBox', '0 0 400 300')
    svg.setAttribute('class', 'w-full h-full')

    // Background
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
    bg.setAttribute('width', '400')
    bg.setAttribute('height', '300')
    bg.setAttribute('fill', 'url(#mapGradient)')

    // Gradient
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient')
    gradient.setAttribute('id', 'mapGradient')
    gradient.setAttribute('x1', '0%')
    gradient.setAttribute('y1', '0%')
    gradient.setAttribute('x2', '100%')
    gradient.setAttribute('y2', '100%')

    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
    stop1.setAttribute('offset', '0%')
    stop1.setAttribute('stop-color', 'rgba(59, 130, 246, 0.2)')

    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
    stop2.setAttribute('offset', '100%')
    stop2.setAttribute('stop-color', 'rgba(59, 130, 246, 0.05)')

    gradient.appendChild(stop1)
    gradient.appendChild(stop2)
    defs.appendChild(gradient)

    // Marker circle
    const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    marker.setAttribute('cx', '200')
    marker.setAttribute('cy', '150')
    marker.setAttribute('r', '8')
    marker.setAttribute('fill', '#3b82f6')
    marker.setAttribute('class', 'animate-pulse')

    // Marker ring
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    ring.setAttribute('cx', '200')
    ring.setAttribute('cy', '150')
    ring.setAttribute('r', '12')
    ring.setAttribute('fill', 'none')
    ring.setAttribute('stroke', '#3b82f6')
    ring.setAttribute('stroke-width', '1')
    ring.setAttribute('opacity', '0.5')

    svg.appendChild(defs)
    svg.appendChild(bg)
    svg.appendChild(ring)
    svg.appendChild(marker)

    mapContainer.appendChild(svg)
  }, [latitude, longitude])

  return (
    <div className="space-y-4">
      {/* Map Container */}
      <div
        ref={mapRef}
        className="w-full h-64 rounded-lg border border-border/30 bg-gradient-to-br from-card/50 to-card/30 overflow-hidden"
      />

      {/* Location Info */}
      {address && (
        <div className="p-4 rounded-lg bg-card/50 border border-border/30 space-y-2">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground break-all">{address}</p>
              {city && region && country && (
                <p className="text-xs text-foreground/60 mt-1">
                  {city}, {region} - {country}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Coordinates */}
      {latitude && longitude && (
        <div className="grid grid-cols-2 gap-2">
          <div className="p-3 rounded-lg bg-card/50 border border-border/30">
            <p className="text-xs text-foreground/60">Latitude</p>
            <p className="text-sm font-mono text-primary">{latitude.toFixed(4)}</p>
          </div>
          <div className="p-3 rounded-lg bg-card/50 border border-border/30">
            <p className="text-xs text-foreground/60">Longitude</p>
            <p className="text-sm font-mono text-primary">{longitude.toFixed(4)}</p>
          </div>
        </div>
      )}
    </div>
  )
}
