import { BrowserRouter, Route, Routes } from "react-router-dom";
import Users from "./pages/Users";
import Products from "./pages/products";
import AddProduct from "./pages/add-product";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/products/add" element={<AddProduct />} />
        <Route path="/users" element={<Users />} />
        <Route path="/" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

