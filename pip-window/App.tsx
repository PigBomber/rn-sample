import React, {useCallback, useState} from 'react';
import {HomeScreen} from './src/screens/HomeScreen';
import {VideoScreen} from './src/screens/VideoScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'video':
      return <VideoScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
