import { useEffect } from 'react';

const App = () => {
  useEffect(() => {
    document.body.classList.add('daytime');
    return () => {
      document.body.classList.remove('daytime');
    };
  }, []);

  return (
    <div>
      <h1 className='text-preset-3'>App</h1>
    </div>
  );
};
export default App;
