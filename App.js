// App.js
import React from 'react';
// Uncomment one of the following lines to test each app
import CounterApp from './CounterApp';
import ColorChangerApp from './ColorChangerApp';

const App = () => {
  return (
    <>
      <CounterApp />
      { <ColorChangerApp /> }
    </>
  );
};

export default App;