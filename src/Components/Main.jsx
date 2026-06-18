import Map from './Map/Map.jsx';
import MarkerForm from './Map/MarkerForm/MarkerForm.jsx';
import useMarkers from '../Hooks/useMarkers.js';
import MarkerList from './Map/MarkerList/MarkerList.jsx';

import './Main.css';

function Main() {
    const { pendingMarker } = useMarkers();

    return (
        <main className='main-map-body'>
            {
                pendingMarker && (
                    <MarkerForm />
                )
            }
            <Map />
            <MarkerList />
        </main>
  )
}

export default Main
