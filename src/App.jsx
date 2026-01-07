 import Home from "./Pages/Home";
import About from "./Pages/About";
import Navbar from "./components/Navbar";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>

      {/* ✅ Tailwind global wrapper (NEW ADD) */}
      <div className="min-h-screen bg-white text-gray-800">

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* 
          <Route path="/academics" element={<Academics />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          */}
        </Routes>

        {/* <Footer /> */}
      </div>

    </BrowserRouter>
  );
}

export default App;




// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Navbar from "./components/Navbar";



// import {BrowserRouter,Routes,Route} from "react-router-dom";
// function App(){
//   return(
//     <BrowserRouter>
//      <Navbar/>
//      <Routes>
//       <Route path="/"element={<Home/>}/>
//        <Route path="/about" element={<About/>}/>
//       {/* < Route path="/academics" element={< Academics/>}/>
//       <Route path="/admission" element={< Admission/>}/>
//       <Route path="/contact" element={<Contact/>}/>
//       <Route path="/gallery" element={<Gallery/>}/>  */}
//      </Routes>
//       {/* <Footer/>  */}
    

//     </BrowserRouter>
//   );
// }
// export default App;
