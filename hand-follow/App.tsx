import React, {useCallback, useState} from 'react';
import {EditorScreen} from './src/screens/EditorScreen';
import {FeedScreen} from './src/screens/FeedScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'feed':
      return <FeedScreen onBack={goBack} />;
    case 'editor':
      return <EditorScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
