import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import { Outlet, Link } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Product from "./pages/Product"
import ProductDetail from "./components/ProductDetail"

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />} >
            <Route index element={<Home />} />
            <Route path="/Product" element={<Product />} />
            <Route path="/Product/:id" element={<ProductDetail />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div >
  );
}

export default App;
