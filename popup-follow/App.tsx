import React, {useCallback, useState} from 'react';
import {ChatScreen} from './src/screens/ChatScreen';
import {FileScreen} from './src/screens/FileScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'files':
      return <FileScreen onBack={goBack} />;
    case 'chat':
      return <ChatScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
