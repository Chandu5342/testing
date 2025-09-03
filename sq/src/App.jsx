import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './App.css'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetail'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <BrowserRouter>
           <Routes>
            <Route path='/' element={<Products></Products>}></Route>
              <Route path='/products/:category' element={<Products></Products>}></Route>
              <Route path='/products/:category/:ui' element={<ProductDetails></ProductDetails>}></Route>
           </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
