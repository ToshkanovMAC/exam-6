import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "../components/Layout"
import Home from "../pages/Home"
import ProductDetail from "../pages/ProductDetail"

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="product/:id" element={<ProductDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter