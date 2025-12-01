import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div
      className="
        w-full h-20 flex items-center justify-center
        backdrop-blur-xl bg-slate-900/40 
        border-b border-white/10 shadow-lg
      "
    >
      <ul className="flex items-center gap-10 md:gap-20 text-white text-lg font-medium">

        {/* Account */}
        <li>
          <Link
            to="/account"
            className="
              px-3 py-2 rounded-xl transition
              hover:text-amber-400
              hover:bg-white/10
              active:scale-95
            "
          >
            Account
          </Link>
        </li>

        {/* Kids */}
        <li>
          <Link
            to="/kids"
            className="
              px-3 py-2 rounded-xl transition
              hover:text-amber-400
              hover:bg-white/10
              active:scale-95
            "
          >
            Kids
          </Link>
        </li>

        {/* Home */}
        <li>
          <Link
            to="/home"
            className="
              px-3 py-2 rounded-xl transition
              hover:text-amber-400
              hover:bg-white/10
              active:scale-95
            "
          >
            Home
          </Link>
        </li>

        {/* Adults */}
        <li>
          <Link
            to="/adults"
            className="
              px-3 py-2 rounded-xl transition
              hover:text-amber-400
              hover:bg-white/10
              active:scale-95
            "
          >
            Adults
          </Link>
        </li>

        {/* About Us */}
        <li>
          <Link
            to="/about"
            className="
              px-3 py-2 rounded-xl transition
              hover:text-amber-400
              hover:bg-white/10
              active:scale-95
            "
          >
            About Us
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
