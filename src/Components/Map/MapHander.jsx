import { useMap, useMapEvents } from "react-leaflet";
import useMarkers from "../../Hooks/useMarkers";
import { useEffect } from "react";

export default function MapHandler() {
    const markersProvider = useMarkers();
    const map = useMap();

    useEffect(() => {
        markersProvider.setMap(map);
    });

    useMapEvents({
        click(e) {
            markersProvider.initPendingMarker(e.latlng.lat, e.latlng.lng);
        }
    });

    return null;
}