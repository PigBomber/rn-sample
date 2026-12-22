import React, {useCallback, useState} from 'react';
import {HomeScreen} from './src/screens/HomeScreen';
import {NewsListScreen} from './src/screens/NewsListScreen';
import {WallpaperGridScreen} from './src/screens/WallpaperGridScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'wallpapers':
      return <WallpaperGridScreen onBack={goBack} />;
    case 'news':
      return <NewsListScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
