import {Routes,Route} from "react-router-dom"
import './App.css'
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Product from "./pages/Product"
import Login from "./pages/Login"
import Register from "./pages/Register"
import About from "./pages/About"
import Cart from "./pages/Cart"
import { Footer } from "./components/Footer"

function App() {

  return (
    <>
    <Navbar/>
    
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/products" element={<Product/>}/>
      <Route path="/Login" element={<Login />}/>
      <Route path="/Register" element={<Register />}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/cart" element={<Cart/>}/>
    </Routes>
    <Footer/>
  
    </>
  )
}

export default App
