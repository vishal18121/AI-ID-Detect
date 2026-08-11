function Navbar() {
    return (
      <nav className="w-full bg-white shadow-md">
  
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
  
          <h1 className="text-2xl font-bold text-blue-600">
            AI-ID Detect
          </h1>
  
          <div className="flex gap-8 text-gray-700">
  
            <a href="#" className="hover:text-blue-600 transition">
              Home
            </a>
  
            <a href="#" className="hover:text-blue-600 transition">
              Upload
            </a>
  
            <a href="#" className="hover:text-blue-600 transition">
              About
            </a>
  
          </div>
  
        </div>
  
      </nav>
    );
  }
  
  export default Navbar;