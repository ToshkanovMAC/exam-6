import { Link, useLocation } from "react-router-dom";

import logo from "../assets/logo.svg";
import search from "../assets/search.svg";
import cart from "../assets/cart.svg";
import loginIcon from "../assets/login.svg";

function Navbar() {
  const location = useLocation();

  const homeClass = location.pathname === "/"
    ? "cursor-pointer font-bold border-b-2 border-[#46A358] pb-1 transition-all"
    : "cursor-pointer font-normal border-b-2 border-transparent hover:border-[#46A358] hover:font-bold pb-1 transition-all";

  const shopClass = (location.pathname.includes("/product") || location.pathname === "/shop")
    ? "cursor-pointer font-bold border-b-2 border-[#46A358] pb-1 transition-all"
    : "cursor-pointer font-normal border-b-2 border-transparent hover:border-[#46A358] hover:font-bold pb-1 transition-all";
  return (
    <header className="border-b border-[#EAEAEA]">

      <div className="max-w-[1200px] mx-auto flex items-center justify-between py-5 px-4 xl:px-0">

        <Link to="/">
          <img src={logo} alt="logo" className="h-8" />
        </Link>

        <ul className="hidden md:flex items-center gap-10 text-[16px]">

          <li className={homeClass}>
            <Link to="/">Home</Link>
          </li>

          <li className={shopClass}>
            Shop
          </li>

          <li className="cursor-pointer font-normal border-b-2 border-transparent hover:border-[#46A358] hover:font-bold pb-1 transition-all">
            Plant Care
          </li>

          <li className="cursor-pointer font-normal border-b-2 border-transparent hover:border-[#46A358] hover:font-bold pb-1 transition-all">
            Blogs
          </li>

        </ul>

        <div className="flex items-center gap-6">

          <img src={search} className="w-5 cursor-pointer" />

          <img src={cart} className="w-5 cursor-pointer" />

          <button className="bg-[#46A358] text-white px-6 py-2 rounded flex items-center gap-2 hover:bg-[#3d944f] transition font-bold text-[16px] leading-[20px] uppercase">

            <img src={loginIcon} className="w-4"/>
            Login
          </button>

        </div>

      </div>

    </header>
  );
}

export default Navbar;