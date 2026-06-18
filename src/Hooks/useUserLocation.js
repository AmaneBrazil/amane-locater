import { useEffect, useState } from "react";

const SAO_PAULO_CENTER = {
    lat: -23.55052,
    lng: -46.633308
};

export default function useUserLocation() {
    const [location, setLocation] = useState(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            setLocation(SAO_PAULO_CENTER);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                })
            },
            error => {
                console.error(error);
                setLocation(SAO_PAULO_CENTER);
            }
        );
    }, []);

    return { location };
}