import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LogoutConfirmationModal from "./LogoutConfirmationModal";
import DarkModeToggle from "./DarkModeToggle";
import logo from "../resources/logo on  line.png"

export const NavBar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("access") ? true : false
  );
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleCloseModal = () => {
    setShowLogoutModal(false);
  };

  const handleConfirmLogout = () => {
    console.log("Confirming logout...");
    setIsLoggedIn(false);
    setShowLogoutModal(false);
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/logout-success");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality
    console.log("Searching for:", searchQuery);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fcf5ea]/90 backdrop-blur-md shadow-sm">
      <nav className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img
              src={logo}
              alt="TechBlog Logo"
              className="h-14 w-auto cursor-pointer hover:scale-105 transition-transform duration-200"
              onClick={() => navigate("/")}
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
                TechBlog
              </h1>
              <p className="text-xs text-gray-500 font-mono">For Developers</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => navigate("/")}
              className="text-sm font-semibold text-gray-700 hover:text-orange-600 transition-colors duration-200 relative group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-200 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => navigate("/create-article")}
              className="text-sm font-semibold text-gray-700 hover:text-orange-600 transition-colors duration-200 relative group"
            >
              Write
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-200 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => navigate("/neetcode")}
              className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-200 relative group"
            >
              NeetCode
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
            </button>
            <button className="text-sm font-semibold text-gray-700 hover:text-green-600 transition-colors duration-200 relative group">
              Topics
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
            </button>
          </div>

          {/* Search and Auth */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden sm:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-52 px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-[#fcf5ea] focus:border-orange-300 transition-all duration-200 placeholder-gray-400"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </form>

            {/* Dark Mode Toggle */}
            <DarkModeToggle />

            {/* Auth Button */}
            <button
              onClick={handleLogoutClick}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-full hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              {isLoggedIn ? "Logout" : "Login"}
            </button>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200">
              <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 pt-4">
          <div className="flex flex-col space-y-4">
            <button
              onClick={() => navigate("/")}
              className="text-sm font-semibold text-gray-700 hover:text-orange-600 transition-colors duration-200 text-left py-2"
            >
              Home
            </button>
            <button
              onClick={() => navigate("/create-article")}
              className="text-sm font-semibold text-gray-700 hover:text-orange-600 transition-colors duration-200 text-left py-2"
            >
              Write Article
            </button>
            <button
              onClick={() => navigate("/neetcode")}
              className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-200 text-left py-2"
            >
              NeetCode Tracker
            </button>
            <button className="text-sm font-semibold text-gray-700 hover:text-green-600 transition-colors duration-200 text-left py-2">
              Topics
            </button>
            <form onSubmit={handleSearch} className="mt-3">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-[#fcf5ea] focus:border-orange-300 transition-all duration-200 placeholder-gray-400"
              />
            </form>
          </div>
        </div>
      </nav>

      <LogoutConfirmationModal
        isOpen={showLogoutModal}
        onClose={handleCloseModal}
        onConfirmLogout={handleConfirmLogout}
      />
    </header>
  );
};

export default NavBar;
