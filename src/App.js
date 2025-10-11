// import React from "react";
// import Navbar from "./components/Navbar";
// // import Footer from "./components/Footer";
// import Home from "./pages/Home";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Home />
//       {/* <Footer /> */}
//     </>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Services from "./pages/Services"; // ✅ Import Services page
import CaseStudies from "./pages/CaseStudies";
import Careers from "./pages/Careers";
import About from "./pages/About";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} /> {/* ✅ Services Route */}
        <Route path="/casestudies" element={<CaseStudies />} />
         <Route path="/careers" element={<Careers />} />
          <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
