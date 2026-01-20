import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Selection from "./Pages/Selection";
import Blog from "./Pages/Blog";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/selection" element={<Selection />} />
        <Route path="/blog" element={<Blog />} /> {/* Correct path for Blog */}
      </Routes>
    </>
  );
}
