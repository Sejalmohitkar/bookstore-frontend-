// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import Books from "./pages/Books";
// import Admin from "./pages/Admin";
// // import NotFound from "./pages/NotFound";

// function App() {
//   return (
//     <>
//       <Navbar />

//       {/* padding top because navbar is fixed */}
//       <div className="pt-24 min-h-screen">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/books" element={<Books />} />
//           <Route path="/admin" element={<Admin />} />
//           {/* <Route path="*" element={<NotFound />} /> */}
//         </Routes>
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Books from './pages/Books';
import Admin from './pages/Admin';
import NotFound from './pages/PageNotFound';

function App() {
  return (
      <div className="min-h-screen flex flex-col bg-[#fafaf8]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
  );
}

export default App;
