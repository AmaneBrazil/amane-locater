import { useState, useEffect } from "react";
import MarkersContext from '../Contexts/MarkersContext';

export default function({ children }) {
    const [markers, setMarkers] = useState(() => {
        const data = localStorage.getItem('markers');

        if (!data) {
            return [];
        }

        return JSON.parse(data);
    });

    const [map, setMap] = useState(null);

    useEffect(() => {
        localStorage.setItem('markers', JSON.stringify(markers));
    }, [markers]);

    const [pendingMarker, setPendingMarker] = useState(null);

    const initPendingMarker = (lat, lng) => {
        setPendingMarker(() => {
            const newMarker = {
                id: crypto.randomUUID(),
                title: '',
                description: '',
                category: {
                    id: 'general',
                    value: 'Geral'
                },
                lat,
                lng
            };

            console.log(newMarker);

            return newMarker;
        });
    }

    const clearPendingMarker = () => {
        if (pendingMarker == null) {
            return;
        }

        setPendingMarker(() => null);
    }

    const addMarker = () => {
        if (pendingMarker == null) {
            return;
        }

        setMarkers(prev => [
            ...prev,
            pendingMarker
        ]);

        setPendingMarker(() => null);
    }

    const deleteMarker = (markerId) => {
        const filteredMarkers = markers.filter((marker) => {
            return markerId != marker.id;
        });

        setMarkers(() => filteredMarkers);
    }

    return (
        <MarkersContext.Provider
            value={{
                markers,
                setMarkers,
                pendingMarker,
                setPendingMarker,
                addMarker,
                clearPendingMarker,
                initPendingMarker,
                deleteMarker,
                map,
                setMap
            }}
        >
            {children}
        </MarkersContext.Provider>
    );
}