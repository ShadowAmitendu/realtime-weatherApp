import React from 'react';
import CurrentData from './CurrentData';
import Forecast from './Forecast';
const App = () => {
  return (
    <div className="w-screen h-screen bg-black flex p-8 font-sans overflow-hidden">
      <div className="w-1/2 h-full">
        <CurrentData />
      </div>
      <div className="w-1/2 h-full pl-16">
      <Forecast />
      </div>

    </div>
  );
};

export default App;