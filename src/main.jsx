import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Something from './App.jsx'
import Index from './Index.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { Story } from './OurStory.jsx';
import { Error404 } from './Error.jsx';
import { Profile } from './Profile.jsx';

// let base = document.createElement('section');
// let base = root.innerHTML = `
// `;

let root = document.getElementById('root');
// root.appendChild(base);

const routelist = createBrowserRouter(
  [
    {
      path:"/",
      element:<Index/>
    },
    {
      path:"/story",
      element: <Story/>
    },
    {
      path:"*",
      element:<Error404 />
    },
    {
      path:"/profile/:id",
      element:<Profile/>
    },
  ]
)

createRoot(root).render(
  // <StrictMode>
    // <Index/>
     <RouterProvider router={routelist}/>
  //  <div>
  //  </div>
  
  //  </StrictMode>
)
