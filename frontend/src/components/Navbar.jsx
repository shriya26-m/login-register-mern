import { Link } from "react-router-dom";
import Logout from "./Logout";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">MyLMS</h1>

        <div className="space-x-4 md:space-x-6 flex items-center">
          
          <Link to="/login" className="hover:text-blue-600 transition">
            Login
          </Link>
          <Link to="/signup" className="hover:text-blue-600 transition">
            Signup
          </Link>
          <Logout />
          <Link to="/login">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Login
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}