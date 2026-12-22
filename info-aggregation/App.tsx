import React, {useCallback, useState} from 'react';
import {FloatScreen} from './src/screens/FloatScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {NewsScreen} from './src/screens/NewsScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'news':
      return <NewsScreen onBack={goBack} />;
    case 'float':
      return <FloatScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
