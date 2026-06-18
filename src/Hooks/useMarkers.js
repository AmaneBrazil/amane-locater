import { useContext } from "react";
import MarkersContext from '../Contexts/MarkersContext';

export default function useMarkers() {
    const context = useContext(MarkersContext);

    if (!context) {
        throw new Error('useMarkers só pode ser usado dentro de um MarkersProvider');
    }

    return context;
}