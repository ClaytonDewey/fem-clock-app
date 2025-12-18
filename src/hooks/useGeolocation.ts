// src/hooks/useGeolocation.ts
import { useState, useEffect } from 'react';

interface LocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
  loading: boolean;
}

const useGeolocation = () => {
  const [location, setLocation] = useState<LocationState>({
    latitude: null,
    longitude: null,
    error: null,
    loading: true,
  });

  useEffect(() => {
    // Check for geolocation support
    if (!('geolocation' in navigator)) {
      // Use setTimeout to defer the state update and avoid cascading render warning
      const timeoutId = setTimeout(() => {
        setLocation((prev) => ({
          ...prev,
          error: 'Geolocation is not supported by your browser',
          loading: false,
        }));
      }, 0);
      return () => clearTimeout(timeoutId);
    }

    const successHandler: PositionCallback = (position) => {
      setLocation((prev) => ({
        ...prev,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        loading: false,
        error: null,
      }));
    };

    const errorHandler: PositionErrorCallback = (error) => {
      setLocation((prev) => ({
        ...prev,
        error: error.message,
        loading: false,
      }));
    };

    // Options for high accuracy and timeout
    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    // Use watchPosition to continuously monitor location changes, or getCurrentPosition for a one-time fetch
    const watcherId = navigator.geolocation.watchPosition(
      successHandler,
      errorHandler,
      options
    );

    // Cleanup function to clear the watcher when the component unmounts
    return () => {
      navigator.geolocation.clearWatch(watcherId);
    };
  }, []);

  return location;
};

export default useGeolocation;
