
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

        {/* Logo */}
        <div className="text-xl font-bold text-blue-900">
          ABC Public School
        </div>

        {/* Links */}
        <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-900 border-b-2 border-blue-900 pb-1"
                  : "text-gray-700 hover:text-blue-900"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-900 border-b-2 border-blue-900 pb-1"
                  : "text-gray-700 hover:text-blue-900"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/academics"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-900 border-b-2 border-blue-900 pb-1"
                  : "text-gray-700 hover:text-blue-900"
              }
            >
              Academics
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admissions"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-900 border-b-2 border-blue-900 pb-1"
                  : "text-gray-700 hover:text-blue-900"
              }
            >
              Admissions
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-900 border-b-2 border-blue-900 pb-1"
                  : "text-gray-700 hover:text-blue-900"
              }
            >
              Gallery
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-900 border-b-2 border-blue-900 pb-1"
                  : "text-gray-700 hover:text-blue-900"
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;




// import { NavLink } from "react-router-dom";
// import "./Navbar.css";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <div className="nav-logo">
//           ABC Public School
//         </div>

//         <ul className="nav-links">
//           <li><NavLink to="/">Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/academics">Academics</NavLink></li>
//           <li><NavLink to="/admissions">Admissions</NavLink></li>
//           <li><NavLink to="/gallery">Gallery</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
