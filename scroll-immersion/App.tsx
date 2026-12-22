import React, {useCallback, useState} from 'react';
import {FavoritesScreen} from './src/screens/FavoritesScreen';
import {FeedScreen} from './src/screens/FeedScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {MessageListScreen} from './src/screens/MessageListScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'messages':
      return <MessageListScreen onBack={goBack} />;
    case 'feed':
      return <FeedScreen onBack={goBack} />;
    case 'favorites':
      return <FavoritesScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
