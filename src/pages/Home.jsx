import { useEffect, useState } from "react";
import api from "../config/axios.config";

import Hero from "../components/Hero";
import searchIcon from "../assets/search.svg";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Banners from "../components/Banners";
import BlogPosts from "../components/BlogPosts";

function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    api.get(`/products?page=${page}&limit=9`)
      .then(res => {
        setProducts(res.data.products || []);
        const total = res.data.count || 0;
        const remainder = total % 9;
        const pagesCount = parseInt(total / 9) + (remainder > 0 ? 1 : 0) || 1;
        
        setTotalPages(pagesCount);
      })
      .catch(() => {})
      .finally(() => {
        setLoading(false);
        window.scrollTo(0, 0);
      });

  }, [page]);

  return (
    <>
      <div className="md:hidden px-4 mt-6">
        <div className="flex items-center bg-[#F8F8F8] rounded-[10px] px-4 py-3 shadow-sm border border-transparent focus-within:border-[#46A358] transition-colors">
          <img src={searchIcon} alt="search" className="w-[20px] mr-3 opacity-50" />
          <input
            type="text"
            placeholder="Find your plants"
            className="bg-transparent w-full outline-none text-[15px] placeholder:text-[#A5A5A5]" />
        </div>
      </div>

      <Hero />

      <section className="py-16">

        <div className="max-w-[1200px] mx-auto px-4 xl:px-0">

          <div className="md:hidden flex gap-6 mt-4 mb-3 pb-1 overflow-x-auto text-[15px]">
            <button className="text-[#46A358] font-bold border-b-[3px] border-[#46A358] pb-[6px] whitespace-nowrap">All Plants</button>
            <button className="text-[#727272] hover:text-[#46A358] transition pb-[6px] whitespace-nowrap">New Arrivals</button>
            <button className="text-[#727272] hover:text-[#46A358] transition pb-[6px] whitespace-nowrap">Sale</button>
          </div>

          {loading ? (
            <div className="col-span-3 text-center py-20">
              <p className="text-xl text-gray-500">Loading...</p>
            </div>
          ) : (
            <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 transition-opacity duration-300 ${loading ? 'opacity-50' : 'opacity-100'}`}>
              {products.map(product => (
                <ProductCard
                  key={product._id}
                  product={product} />
              ))}
            </div>
          )}

          {!loading && totalPages > 1 && (
            <Pagination
              page={page}
              setPage={setPage}
              totalPages={totalPages} />
          )}

        </div>

      </section>

      <Banners />
      <BlogPosts />
    </>
  );
}

export default Home;