import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Something from './App.jsx'
import Index from './Index.jsx';

// let base = document.createElement('section');
// let base = root.innerHTML = `
// `;

let root = document.getElementById('root');
// root.appendChild(base);

createRoot(root).render(
  // <StrictMode>
    <Index/>
    
  // </StrictMode>,
)
