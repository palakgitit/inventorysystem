import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navbar";
import Home from "./components/Home";
import ProductForm from "./components/ProductForm";
import View from "./components/View";
import './index.css'

function App() {
  return (
    <Router>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/addproduct" element={<ProductForm />} />
        <Route path="/view" element={<View />} />
      </Routes>
    </Router>
  );
}

export default App;