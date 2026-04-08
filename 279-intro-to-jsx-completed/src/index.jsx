import React from 'react';
import { createRoot } from 'react-dom/client';

// Get the root element
const container = document.getElementById('root');
const root = createRoot(container);

// Render your app
root.render(
  <div>
    <h1>Hello World!</h1>
    <p>This is a paragraph.</p>
  </div>
);