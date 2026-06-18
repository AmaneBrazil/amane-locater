import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap
} from "react-leaflet";
import { useState } from "react";
import MapHandler from "./MapHander";
import useMarkers from '../../Hooks/useMarkers';
import useUserLocation from "../../Hooks/useUserLocation";

import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

import './Map.css';
import 'leaflet/dist/leaflet.css';

const defaultIcon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

function Map() {
    const { markers, pendingMarker } = useMarkers();
    const { location } = useUserLocation();

    if (!location) {
        return (
            <p className="map">Aceite ou rejeite a permissão de localização para ativar o mapa.</p>
        );
    }

    return (
        <section className="map">
            <MapContainer
                center={[location.lat, location.lng]}
                zoom={12}
                scrollWheelZoom={false}
                style={{
                    height: "100%",
                    width: "100%"
                }}
            >
                <TileLayer
                    attribution='&copy;<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapHandler />
                {
                    markers.map(marker => (
                        <Marker position={[marker.lat, marker.lng]} icon={defaultIcon} key={marker.id} >
                            <Popup>
                                <p><b>{marker.title}</b></p>
                                <p>Categoria: {marker.category?.value ?? 'N/A'}</p>
                                <p>{marker.description ?? 'N/A'}</p>
                            </Popup>
                        </Marker>
                    ))
                }
                { 
                    pendingMarker && (
                        <Marker position={[pendingMarker.lat, pendingMarker.lng]} />
                    )
                }
            </MapContainer>
        </section>
    );
}

export default Map;