import React, {useCallback, useState} from 'react';
import {StatusBar} from 'react-native';
import {HomeScreen, type Destination} from './src/screens/HomeScreen';
import {GuideScreen} from './src/screens/GuideScreen';
import {WalletScreen} from './src/screens/WalletScreen';
import type {RegionId} from './src/data';

export default function App() {
  const [page, setPage] = useState<'home' | Destination>('home');
  const [region, select] = useState<RegionId>('coast');
  const [saved, setSaved] = useState<RegionId[]>([]);
  const back = useCallback(() => setPage('home'), []);
  const toggle = () => setSaved(list =>
    list.includes(region) ? list.filter(key => key !== region) : [...list, region],
  );

  return (
    <>
      <StatusBar barStyle="dark-content" />
      {page === 'guide' ? (
        <GuideScreen onBack={back} selected={region} onSelect={select}
          saved={saved.includes(region)} onToggle={toggle} />
      ) : page === 'wallet' ? (
        <WalletScreen onBack={back} />
      ) : (
        <HomeScreen onOpen={setPage} savedCount={saved.length} />
      )}
    </>
  );
}
