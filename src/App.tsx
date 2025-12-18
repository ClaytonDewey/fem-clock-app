// import { useEffect } from 'react';
import useGeolocation from './hooks/useGeoLocation';

const App = () => {
  const { latitude, longitude, error, loading } = useGeolocation();

  // useEffect(() => {
  //   document.body.classList.add('daytime');
  //   return () => {
  //     document.body.classList.remove('daytime');
  //   };
  // }, []);
  // https://docs.zenquotes.io/zenquotes-documentation/

  return (
    <div>
      <h1 className='text-preset-3'>App</h1>
      {loading && <p>Fetching location...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (
        <p>
          Your current location:
          <br />
          Latitude: {latitude?.toFixed(4)}
          <br />
          Longitude: {longitude?.toFixed(4)}
        </p>
      )}
      <p>Remember to grant location permission in your browser!</p>
    </div>
  );
};
export default App;
