import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './compunents/pages/Home'
import About from './compunents/pages/About'
import Product from './compunents/pages/Product'
import Contack from './compunents/pages/Contack'
import Error404 from './compunents/pages/Error404'
import RootLayout from './compunents/common/RootLayout'
import Fingma from './compunents/pages/Fingma'

function App() {
return(
  <>
  <BrowserRouter>
<Routes >
  <Route element={<RootLayout/>}>

  {/* defual http://localhost:5173/# */}
  <Route  path="/" element={<Home/>} />

  {/* About us  */}
  <Route path="/about-us" element={<About/>} />

  {/* Product  */}
  <Route path="/product" element={<Product/>} />

  {/* Contakc us */}
  <Route path="/contact-us" element={<Contack/>}/>

  {/* login page */}
  <Route path="/login-page" element={<Fingma/>}/>



  </Route>
  {/* 404 Not Found */}
  <Route path="*" element={<Error404 />} />
</Routes>

  </BrowserRouter>
  </>
)
}

export default App
