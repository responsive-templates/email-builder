import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function renderRoute(route: string): string {
  return renderToString(
    <React.StrictMode>
      <App initialPath={route} />
    </React.StrictMode>,
  );
}
