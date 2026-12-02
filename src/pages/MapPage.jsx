import { MapContainer, TileLayer, CircleMarker, Polyline, Tooltip } from 'react-leaflet'
import { useTranslation } from 'react-i18next'
import 'leaflet/dist/leaflet.css'
import { cities } from '../data/cities'

export default function MapPage({ shipments }) {
  const { t } = useTranslation()

  const cityName = (name) => t(`cities.${name}`, { defaultValue: name })

  const activeRoutes = shipments.filter(
    (shipment) =>
      shipment.status === 'in_transit' &&
      cities[shipment.origin] &&
      cities[shipment.destination],
  )

  return (
    <div className="isolate h-[70vh] overflow-hidden rounded-xl border border-slate-200">
      <MapContainer center={[41.0, 64.5]} zoom={6} className="h-full w-full">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {activeRoutes.map((shipment) => (
          <Polyline
            key={shipment.id}
            positions={[cities[shipment.origin], cities[shipment.destination]]}
            pathOptions={{ color: '#1D4ED8', weight: 3, dashArray: '6 8' }}
          >
            <Tooltip sticky>
              {shipment.id}: {cityName(shipment.origin)} → {cityName(shipment.destination)}
            </Tooltip>
          </Polyline>
        ))}

        {Object.entries(cities).map(([name, position]) => {
          const count = shipments.filter((shipment) => shipment.origin === name).length
          const hasShipments = count > 0

          return (
            <CircleMarker
              key={name}
              center={position}
              radius={hasShipments ? 9 : 5}
              pathOptions={{
                color: hasShipments ? '#2563EB' : '#94A3B8',
                fillColor: hasShipments ? '#2563EB' : '#94A3B8',
                fillOpacity: hasShipments ? 0.85 : 0.5,
              }}
            >
              <Tooltip>
                {cityName(name)}: {t('map.shipmentsCount', { count })}
              </Tooltip>
            </CircleMarker>
          )
        })}
      </MapContainer>
    </div>
  )
}