import React, {useCallback, useState} from 'react';
import {BoardScreen} from './src/screens/BoardScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {TransferScreen} from './src/screens/TransferScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'transfer':
      return <TransferScreen onBack={goBack} />;
    case 'board':
      return <BoardScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
