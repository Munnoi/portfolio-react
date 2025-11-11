const Navbar = () => {
  return (
    <div>
      <div className="flex items-center justify-between mx-24 my-10">
        <h1 className="text-3xl font-bold">Midhun Binoy</h1>
        <ul className="flex items-center gap-5 font-semibold text-xl">
          <li>
            <a href="#" className="relative group">
              Home
              <span className="absolute -bottom-1.5 left-0 w-0 group-hover:w-full h-1 bg-black transition-all duration-300"></span>
            </a>
          </li>
          <li>
            <a href="#" className="relative group">
              About
              <span className="absolute -bottom-1.5 left-0 w-0 group-hover:w-full h-1 bg-black transition-all duration-300"></span>
            </a>
          </li>
          <li>
            <a href="#" className="relative group">
              Projects
              <span className="absolute -bottom-1.5 left-0 w-0 group-hover:w-full h-1 bg-black transition-all duration-300"></span>
            </a>
          </li>
          <li>
            <a href="#" className="relative group">
              Skills
              <span className="absolute -bottom-1.5 left-0 w-0 group-hover:w-full h-1 bg-black transition-all duration-300"></span>
            </a>
          </li>
          <li>
            <a href="#" className="relative group">
              Contact
              <span className="absolute -bottom-1.5 left-0 w-0 group-hover:w-full h-1 bg-black transition-all duration-300"></span>
            </a>
          </li>
        </ul>
      </div>
      <div className="bg-black h-1 mx-24"></div>
    </div>
  );
};

export default Navbar;
