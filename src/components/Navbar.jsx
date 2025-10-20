import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex  gap-10 items-center">
      {/* logo */}
      <Link to="/" className="text-4xl uppercase font-bold tracking-widest">
        Burgur
      </Link>
      {/* nav */}
      <div className="flex justify-center relative items-center">
        <ul
          className={`${
            isOpen ? "flex" : "hidden"
          } flex-col absolute top-16 left-0 w-full items-center gap-6 py-6 text-lg md:flex md:ml-50 md:flex-row md:static md:w-auto md:gap-10 md:py-0   `}
        >
          <Link to="/" className="focus:font-bold focus:underline">
            Home
          </Link>
          <Link to="/menu" className="focus:font-bold focus:underline">
            Menu
          </Link>
          <Link to="/about" className="focus:font-bold focus:underline">
            About
          </Link>
          <Link to="/shop" className="focus:font-bold focus:underline">
            Shop
          </Link>
        </ul>
        {/* menu icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden cursor-pointer "
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </div>
  );
}

export default Navbar;
