import React, {useEffect, useState} from 'react';
import {StatusBar} from 'react-native';
import {HomeScreen} from './src/screens/HomeScreen';
import {MusicScreen} from './src/screens/MusicScreen';
import {ReadingScreen} from './src/screens/ReadingScreen';
import type {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');

  useEffect(() => {
    StatusBar.setBarStyle(route === 'music' ? 'light-content' : 'dark-content', true);
  }, [route]);

  if (route === 'reading') {
    return <ReadingScreen onBack={() => setRoute('home')} />;
  }
  if (route === 'music') {
    return <MusicScreen onBack={() => setRoute('home')} />;
  }
  return <HomeScreen onOpen={setRoute} />;
}
