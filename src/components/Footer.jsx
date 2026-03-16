import logo from '../assets/logo.svg';
import facebook from '../assets/facebook.svg';
import instagram from '../assets/Instagram.svg';
import twitter from '../assets/twitter.svg';
import linkedin from '../assets/linkedin.svg';
import youtube from '../assets/youtube.svg';

import locationIcon from '../assets/location.svg';
import messageIcon from '../assets/message.svg';
import callingIcon from '../assets/calling.svg';
import paymentIcon from '../assets/payment.png';

import gardenCare from '../assets/plant-renovation.svg';
import plantRenovation from '../assets/plant-renovation.svg';
import wateringGarden from '../assets/watering-garden.svg';

function Footer() {
   return (
      <footer className="mt-20 bg-[#FBFBFB] pt-14 text-[#3D3D3D] font-sans">
         <div className="max-w-[1200px] mx-auto px-4 xl:px-0">
            <div className="flex flex-col lg:flex-row justify-between mb-16 gap-8 lg:gap-10">
               <div className="flex-1 w-full lg:max-w-[250px]">
                  <img src={gardenCare} alt="Garden Care" className="w-[85px] mb-4" />
                  <h3 className="font-bold text-[17px] mb-2">Garden Care</h3>
                  <p className="text-[#727272] text-[13px] leading-[22px]">We are an online plant shop offering a wide range of cheap and trendy plants.</p>
               </div>

               <div className="flex-1 w-full lg:max-w-[250px] border-t lg:border-t-0 lg:border-l border-[#EAEAEA] pt-6 lg:pt-0 lg:pl-8">
                  <img src={plantRenovation} alt="Plant Renovation" className="w-[85px] mb-4" />
                  <h3 className="font-bold text-[17px] mb-2">Plant Renovation</h3>
                  <p className="text-[#727272] text-[13px] leading-[22px]">We are an online plant shop offering a wide range of cheap and trendy plants.</p>
               </div>

               <div className="flex-1 w-full lg:max-w-[250px] border-t lg:border-t-0 lg:border-l border-[#EAEAEA] pt-6 lg:pt-0 lg:pl-8">
                  <img src={wateringGarden} alt="Watering Graden" className="w-[85px] mb-4" />
                  <h3 className="font-bold text-[17px] mb-2">Watering Graden</h3>
                  <p className="text-[#727272] text-[13px] leading-[22px]">We are an online plant shop offering a wide range of cheap and trendy plants.</p>
               </div>

               <div className="flex-1 w-full lg:max-w-[400px]">
                  <h3 className="font-bold text-[18px] mb-4">Would you like to join newsletters?</h3>
                  <div className="flex h-[40px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.06)] rounded-[6px] mb-4 bg-white">
                     <input type="email" placeholder="enter your email address..." className="bg-transparent flex-1 pl-4 text-[14px] outline-none text-[#3D3D3D] placeholder-[#A5A5A5] rounded-l-[6px]" />
                     <button className="bg-[#46A358] text-white font-bold px-8 text-[15px] rounded-r-[6px] hover:bg-[#3b8a4a] transition">Join</button>
                  </div>
                  <p className="text-[#727272] text-[13px] leading-[22px]">
                     We usually post offers and challenges in newsletter. We're your online houseplant destination. We offer a wide range of houseplants and accessories shipped directly from our (greenhouse to yours!
                  </p>
               </div>
            </div>
         </div>

         <div className="bg-[#ecf6ee] border-y border-[#46A358]/20 py-6 px-4 xl:px-0">
            <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
               <img src={logo} alt="GreenShop" className="h-[34px]" />
               <div className="flex items-center gap-3 text-[14px] text-[#3D3D3D] flex-1 max-w-[300px]">
                  <img src={locationIcon} alt="Location" className="w-[20px]" />
                  <span>70 West Buckingham Ave. Farmingdale, NY 11735</span>
               </div>
               <div className="flex items-center gap-3 text-[14px] text-[#3D3D3D]">
                  <img src={messageIcon} alt="Email" className="w-[20px]" />
                  <span>contact@greenshop.com</span>
               </div>
               <div className="flex items-center gap-3 text-[14px] text-[#3D3D3D]">
                  <img src={callingIcon} alt="Phone" className="w-[20px]" />
                  <span>+88 01911 717 490</span>
               </div>
            </div>
         </div>

         <div className="py-10 border-b border-[#EAEAEA] px-4 xl:px-0 pb-20 md:pb-10">
            <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
               <div>
                  <h3 className="font-bold text-[18px] mb-4">My Account</h3>
                  <ul className="flex flex-col gap-2 text-[#3D3D3D] text-[14px]">
                     <li><a href="#" className="hover:text-[#46A358]">My Account</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Our stores</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Contact us</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Career</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Specials</a></li>
                  </ul>
               </div>
               <div>
                  <h3 className="font-bold text-[18px] mb-4">Help & Guide</h3>
                  <ul className="flex flex-col gap-2 text-[#3D3D3D] text-[14px]">
                     <li><a href="#" className="hover:text-[#46A358]">Help Center</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">How to Buy</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Shipping & Delivery</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Product Policy</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">How to Return</a></li>
                  </ul>
               </div>
               <div>
                  <h3 className="font-bold text-[18px] mb-4">Categories</h3>
                  <ul className="flex flex-col gap-2 text-[#3D3D3D] text-[14px]">
                     <li><a href="#" className="hover:text-[#46A358]">House Plants</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Potter Plants</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Seeds</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Small Plants</a></li>
                     <li><a href="#" className="hover:text-[#46A358]">Accessories</a></li>
                  </ul>
               </div>
               <div>
                  <h3 className="font-bold text-[18px] mb-4">Social Media</h3>
                  <div className="flex items-center gap-3 mb-8">
                     <a href="#" className="w-[30px] h-[30px] rounded flex items-center justify-center border border-[#EAEAEA] hover:border-[#46A358] transition group">
                        <img src={facebook} alt="Facebook" className="w-[16px] h-[16px] object-contain opacity-70 group-hover:opacity-100" style={{ filter: 'invert(52%) sepia(49%) saturate(415%) hue-rotate(76deg) brightness(96%) contrast(85%)' }} />
                     </a>
                     <a href="#" className="w-[30px] h-[30px] rounded flex items-center justify-center border border-[#EAEAEA] hover:border-[#46A358] transition group">
                        <img src={instagram} alt="Instagram" className="w-[16px] h-[16px] object-contain opacity-70 group-hover:opacity-100" style={{ filter: 'invert(52%) sepia(49%) saturate(415%) hue-rotate(76deg) brightness(96%) contrast(85%)' }} />
                     </a>
                     <a href="#" className="w-[30px] h-[30px] rounded flex items-center justify-center border border-[#EAEAEA] hover:border-[#46A358] transition group">
                        <img src={twitter} alt="Twitter" className="w-[16px] h-[16px] object-contain opacity-70 group-hover:opacity-100" style={{ filter: 'invert(52%) sepia(49%) saturate(415%) hue-rotate(76deg) brightness(96%) contrast(85%)' }} />
                     </a>
                     <a href="#" className="w-[30px] h-[30px] rounded flex items-center justify-center border border-[#EAEAEA] hover:border-[#46A358] transition group">
                        <img src={linkedin} alt="LinkedIn" className="w-[16px] h-[16px] object-contain opacity-70 group-hover:opacity-100" style={{ filter: 'invert(52%) sepia(49%) saturate(415%) hue-rotate(76deg) brightness(96%) contrast(85%)' }} />
                     </a>
                     <a href="#" className="w-[30px] h-[30px] rounded flex items-center justify-center border border-[#EAEAEA] hover:border-[#46A358] transition group">
                        <img src={youtube} alt="YouTube" className="w-[16px] h-[16px] object-contain opacity-70 group-hover:opacity-100" style={{ filter: 'invert(52%) sepia(49%) saturate(415%) hue-rotate(76deg) brightness(96%) contrast(85%)' }} />
                     </a>
                  </div>
                  <h3 className="font-bold text-[18px] mb-4">We accept</h3>
                  <img src={paymentIcon} alt="Payment Methods" className="h-[26px]" />
               </div>
            </div>
         </div>

         <div className="py-3 text-center text-[#3D3D3D] text-[14px]">
            c 2021 GreenShop. All Rights Reserved.
         </div>
      </footer>
   );
}

export default Footer;
