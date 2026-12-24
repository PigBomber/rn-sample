import React, {useCallback, useState} from 'react';
import {HomeScreen} from './src/screens/HomeScreen';
import {MallScreen} from './src/screens/MallScreen';
import {ProfileScreen} from './src/screens/ProfileScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'mall':
      return <MallScreen onBack={goBack} />;
    case 'profile':
      return <ProfileScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
