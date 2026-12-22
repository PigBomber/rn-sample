import React, {useCallback, useState} from 'react';
import {HomeScreen} from './src/screens/HomeScreen';
import {MusicScreen} from './src/screens/MusicScreen';
import {ShortVideoScreen} from './src/screens/ShortVideoScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'music':
      return <MusicScreen onBack={goBack} />;
    case 'short-video':
      return <ShortVideoScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
