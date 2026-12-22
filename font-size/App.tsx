import React, {useCallback, useState} from 'react';
import {ArticleScreen} from './src/screens/ArticleScreen';
import {FeedScreen} from './src/screens/FeedScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'article':
      return <ArticleScreen onBack={goBack} />;
    case 'feed':
      return <FeedScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
