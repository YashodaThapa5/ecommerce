import { Route, Routes,  } from "react-router-dom"
import Navbar from "./components/NavBar"
import Home from "./pages/home"
import ShopPage from "./pages/ShopPage"
import ProductDetailPage from "./pages/ProductDetailPage"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import Register from "./pages/Register"


const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/Shop" element={<ShopPage />} />
       <Route path="/Shop/:id" element={<ProductDetailPage />} />
       <Route path = "/Cart" element = {<Cart />} />
       <Route path="/Login" element={<Login />} />
       <Route path="/Register" element = {<Register />} />
      </Routes>
    </div>
  )
}
export default App