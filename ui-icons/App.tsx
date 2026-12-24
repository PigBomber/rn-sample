import React, {useCallback, useState} from 'react';
import {EditorScreen} from './src/screens/EditorScreen';
import {EntryDetailScreen} from './src/screens/EntryDetailScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {QuickEntriesScreen} from './src/screens/QuickEntriesScreen';
import {ENTRIES} from './src/data';
import type {Entry} from './src/data';
import {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');
  const [entry, setEntry] = useState<Entry | null>(null);
  const goBack = useCallback(() => setRoute('home'), []);
  const goBackToEntries = useCallback(() => setRoute('entries'), []);

  switch (route) {
    case 'entries':
      return (
        <QuickEntriesScreen
          onBack={goBack}
          onOpen={item => {
            setEntry(item);
            setRoute('detail');
          }}
        />
      );
    case 'detail':
      return <EntryDetailScreen entry={entry ?? ENTRIES[0]} onBack={goBackToEntries} />;
    case 'editor':
      return <EditorScreen onBack={goBack} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
