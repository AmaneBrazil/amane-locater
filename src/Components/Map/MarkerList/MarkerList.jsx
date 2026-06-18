import { useEffect, useState } from "react";
import useMarkers from "../../../Hooks/useMarkers";
import { useMap } from "react-leaflet";
import { LuTrash2 } from "react-icons/lu";

import "./MarkerList.css";

function MarkerList() {
    const { markers, map, deleteMarker } = useMarkers();

    function selectExistentMarker(marker) {
        map.flyTo([marker.lat, marker.lng])
    }

    return (
        <ul className="marker-list">
            {
                markers.map(marker => (
                    <li key={marker.id} onClick={() => selectExistentMarker(marker)}>
                        <span>{marker.title}</span>
                        <LuTrash2 onClick={(ev) => {
                            deleteMarker(marker.id);
                            ev.stopPropagation();
                        }} />
                    </li>
                ))
            }
        </ul>
    );
}

export default MarkerList;