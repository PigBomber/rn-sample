import React, {useCallback, useState} from 'react';
import {CalendarScreen} from './src/screens/CalendarScreen';
import {GuideScreen} from './src/screens/GuideScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const goBack = useCallback(() => setRoute('home'), []);

  switch (route) {
    case 'calendar':
      return <CalendarScreen onBack={goBack} />;
    case 'guide':
      return <GuideScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
