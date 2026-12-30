import React, {useState} from 'react';
import {ArticleScreen} from './src/screens/ArticleScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {NewsScreen} from './src/screens/NewsScreen';
import type {Route} from './src/types';

export default function App() {
  const [route, setRoute] = useState<Route>('home');

  switch (route) {
    case 'news':
      return (
        <NewsScreen
          onBack={() => setRoute('home')}
          onOpenArticle={() => setRoute('article')}
        />
      );
    case 'article':
      return <ArticleScreen onBack={() => setRoute('home')} />;
    default:
      return <HomeScreen onOpen={setRoute} />;
  }
}
