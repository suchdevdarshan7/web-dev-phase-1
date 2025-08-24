import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router-dom'
import MovieCard from './Components/MovieCard.jsx'
import { MovieProvider } from "./context/MovieContext.jsx";
import CartComponent from './Components/CartComponent.jsx'

const router = createBrowserRouter([

  {
    path: '/',
    element: <App/>
  },
  {
    path: "/:id",
    element: <MovieCard/>
  },
  {
    path: '/cart',
    element: <CartComponent/>
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MovieProvider>

    <RouterProvider router={router}/>

    </MovieProvider>
  </StrictMode>,
)
