import React, {useCallback, useState} from 'react';
import {ArticleScreen} from './src/screens/ArticleScreen';
import {GalleryScreen} from './src/screens/GalleryScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'gallery':
      return <GalleryScreen onBack={goBack} />;
    case 'article':
      return <ArticleScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
