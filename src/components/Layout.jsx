import { Outlet, NavLink } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import scanIcon from "../assets/scaner.png";
import cartIcon from "../assets/cart.svg";
import heartIcon from "../assets/heart.svg";
import userIcon from "../assets/user.svg";
import homeIcon from "../assets/home.svg";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />

      <div className="md:hidden h-[80px]"></div>
      <Footer />
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white shadow-[0_-4px_25px_rgba(0,0,0,0.05)] z-50 rounded-t-[20px] px-6 h-[70px] flex justify-between items-center text-[#A5A5A5]">

        <NavLink
          to="/"
          className={({ isActive }) => `transition ${isActive ? "text-[#46A358]" : "hover:text-[#46A358]"}`}>
          <img src={homeIcon} alt="Home" className="w-[24px] h-[24px] object-contain" />
        </NavLink>

        <button className="hover:text-[#46A358] transition">
          <img src={heartIcon} alt="Heart" className="w-[24px] h-[24px] object-contain" />
        </button>

        <div className="relative -mt-[35px] z-10">
          <div className="bg-[#f8f8f8] p-[6px] rounded-full shadow-[0_-5px_10px_-5px_rgba(0,0,0,0.1)]">
            <button className="bg-[#46A358] w-[56px] h-[56px] rounded-full flex justify-center items-center shadow-[0_4px_12px_rgba(70,163,88,0.4)] text-white hover:bg-[#3d944f] transition">
              <img src={scanIcon} alt="Scan" className="w-[26px] h-[26px] object-contain" />
            </button>
          </div>
        </div>

        <button className="hover:text-[#46A358] transition">
          <img src={cartIcon} alt="Cart" className="w-[24px] h-[24px] object-contain" />
        </button>

        <button className="hover:text-[#46A358] transition">
          <img src={userIcon} alt="User" className="w-[24px] h-[24px] object-contain opacity-70 hover:opacity-100" />
        </button>

      </div>
    </>
  );
}

export default Layout;
