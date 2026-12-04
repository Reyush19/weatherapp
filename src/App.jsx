import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import About from "./about.jsx";
import Contact from "./contact.jsx";
import Home from "./home.jsx";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;