import { Link } from 'react-router-dom';
import banner1 from '../assets/banner1.png';
import banner2 from '../assets/banner2.png';
import arrowRight from '../assets/arrow-right.svg';

function Banners() {
  return (
    <section className="max-w-[1200px] mx-auto pb-16 px-4 xl:px-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#FBFBFB] flex items-center justify-between overflow-hidden relative group">
          <div className="w-1/2 h-[250px] relative">
            <img
              src={banner1}
              alt="Summer Cactus"
              className="absolute bottom-0 max-h-[250px] object-cover" />
          </div>
          <div className="w-1/2 p-6 flex flex-col items-end text-right z-10">
            <h3 className="font-black text-[20px] leading-[26px] mb-3 uppercase">
              SUMMER CACTUS <br /> & SUCCULENTS
            </h3>
            <p className="text-[#727272] text-[14px] leading-[22px] mb-5">
              We are an online plant shop offering a wide range of cheap and trendy plants
            </p>
            <Link to="/shop" className="bg-[#46A358] text-white px-6 py-2 rounded-[6px] font-bold text-[14px] flex items-center gap-2 hover:bg-[#3b8a4a] transition">
              Find More <img src={arrowRight} alt="arrow" className="w-[16px] filter brightness-0 invert" />
            </Link>
          </div>
        </div>
        <div className="bg-[#FBFBFB] flex items-center justify-between overflow-hidden relative group">
          <div className="w-1/2 h-[250px] relative">
            <img
              src={banner2}
              alt="Styling Trends"
              className="absolute bottom-0 max-h-[250px] object-cover" />
          </div>
          <div className="w-1/2 p-6 flex flex-col items-end text-right z-10">
            <h3 className="font-black text-[20px] leading-[26px] mb-3 uppercase">
              STYLING TRENDS <br /> & MUCH MORE
            </h3>
            <p className="text-[#727272] text-[14px] leading-[22px] mb-5">
              We are an online plant shop offering a wide range of cheap and trendy plants
            </p>
            <Link to="/shop" className="bg-[#46A358] text-white px-6 py-2 rounded-[6px] font-bold text-[14px] flex items-center gap-2 hover:bg-[#3b8a4a] transition">
              Find More <img src={arrowRight} alt="arrow" className="w-[16px] filter brightness-0 invert" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banners;
