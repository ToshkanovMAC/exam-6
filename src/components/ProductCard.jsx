import { Link } from "react-router-dom";

import cart from "../assets/cart.svg";
import heart from "../assets/heart.svg";
import search from "../assets/search.svg";

function ProductCard({ product }) {

  if (!product) return null;

  return (
    <div className="group relative">

      <div className="bg-[#FBFBFB] p-4 md:p-6 relative overflow-hidden rounded-[20px] md:rounded-none">

        <Link to={`/product/${product._id}`}>

          <img
            src={product.pictures ? product.pictures[0] : (product.main_image ? product.main_image : product.image)}
            alt={product.name ? product.name : product.title}
            className="h-[150px] md:h-[250px] mx-auto object-contain"/>

        </Link>

        {(product.name === "Angel Wing Begonia" || product.title === "Angel Wing Begonia") ? (
          <div className="absolute top-4 left-0 bg-[#46A358] text-white text-[12px] font-bold px-2 py-1 z-10 rounded-r">
            {product.discount ? product.discount : "13"}% OFF
          </div>
        ) : null}

        <div className="md:hidden absolute top-3 right-3 bg-white w-[30px] h-[30px] rounded-full flex items-center justify-center shadow-sm">
          <img src={heart} className="w-[16px] h-[16px]" alt="Heart" />
        </div>

        <div className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 gap-3 opacity-0 group-hover:opacity-100 transition duration-300">

          <button className="bg-white w-[35px] h-[35px] flex items-center justify-center rounded shadow hover:text-[#46A358]">

            <img src={cart} className="w-4" />

          </button>

          <button className="bg-white w-[35px] h-[35px] flex items-center justify-center rounded shadow hover:text-[#46A358]">

            <img src={heart} className="w-4" />

          </button>

          <button className="bg-white w-[35px] h-[35px] flex items-center justify-center rounded shadow hover:text-[#46A358]">

            <img src={search} className="w-4" />

          </button>

        </div>

      </div>

      <div className="mt-3">
        <h3 className="text-[14px] md:text-[16px] leading-[20px] text-[#3D3D3D]">
          {product.name ? product.name : product.title}
        </h3>

        <p className="text-[#46A358] font-bold text-[16px] md:text-[18px] mt-1">
          ${product.price}
        </p>

      </div>

    </div>
  );
}

export default ProductCard;