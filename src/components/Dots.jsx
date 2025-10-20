import { Link } from "react-router-dom";

function Dots() {
  return (
    <div className=" fixed bottom-6 left-0 right-0 flex justify-center items-center gap-6 text-5xl  opacity-50">
      <Link
        to="/"
        className="hover:opacity-100 hover:text-yellow-500 focus:text-yellow-500 transition-all duration-300"
      >
        •
      </Link>
      <Link
        to="/menu"
        className="hover:opacity-100 hover:text-yellow-500 focus:text-yellow-500 transition-all duration-300"
      >
        •
      </Link>
      <Link
        to="/about"
        className="hover:opacity-100 hover:text-yellow-500 focus:text-yellow-500 transition-all duration-300"
      >
        •
      </Link>
    </div>
  );
}

export default Dots;
