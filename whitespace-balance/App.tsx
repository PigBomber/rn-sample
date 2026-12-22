import React, {useCallback, useState} from 'react';
import {HomeScreen} from './src/screens/HomeScreen';
import {HotScreen} from './src/screens/HotScreen';
import {NewsScreen} from './src/screens/NewsScreen';
import {StockScreen} from './src/screens/StockScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'news':
      return <NewsScreen onBack={goBack} />;
    case 'hot':
      return <HotScreen onBack={goBack} />;
    case 'stocks':
      return <StockScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
