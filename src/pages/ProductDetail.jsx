import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../config/axios.config";

import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

import heart from "../assets/heart.svg";
import facebook from "../assets/facebook.svg";
import twitter from "../assets/twitter.svg";
import linkedin from "../assets/linkedin.svg";
import email from "../assets/email.svg";
import starFilled from "../assets/star-filled.svg";
import starEmpty from "../assets/star-empty.svg";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const [activeTab, setActiveTab] = useState("description");
  const [selectedSize, setSelectedSize] = useState("S");
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [reviewPage, setReviewPage] = useState(1);
  const [reviewTotalPages, setReviewTotalPages] = useState(1);
  const [loadingReviews, setLoadingReviews] = useState(false);

  useEffect(() => {
    const fetchProductData = async () => {
      setLoading(true);

      const res1 = await api.get(`/products/${id}`);
      setProduct(res1.data);

      const res2 = await api.get('/products?limit=10');
      const related = res2.data.products.filter(item => item._id !== id);
      setRelatedProducts(related.slice(0, 5));

      setLoading(false);
    };

    fetchProductData();
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const fetchReviewsData = async () => {
      setLoadingReviews(true);

      const res = await api.get(`/reviews?product_id=${id}&page=${reviewPage}&limit=5`);
      setReviews(res.data.reviews || []);
      
      const total = res.data.count || 0;
      setReviewTotalPages(Math.ceil(total / 5) || 1);

      setLoadingReviews(false);
    };

    id && fetchReviewsData();
  }, [id, reviewPage]);

  useEffect(() => {
    const imagesCount = product?.pictures?.length || 0;

    const interval = imagesCount > 1
      ? setInterval(() => {
          setActiveImageIndex(prev => (prev + 1 >= imagesCount ? 0 : prev + 1));
        }, 3000)
      : null;

    return () => clearInterval(interval);
  }, [product]);

  const images = product?.pictures?.length > 0
    ? product.pictures.slice(0, 4)
    : product?.image 
      ? [product.image, product.image, product.image, product.image] 
      : [];
  
  const displayImages = images.length > 0
    ? [...images, ...Array(4 - images.length).fill(images[0])].slice(0, 4)
    : [];

  const increment = () => setQuantity(quantity + 1);
  const decrement = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  return loading ? (
    <div className="text-center py-20">
      <p className="text-xl text-gray-500">Loading</p>
    </div>
  ) : !product ? (
    <div className="text-center py-20">
      <p className="text-xl text-gray-500">Product not found</p>
    </div>
  ) : (
    <div>
      <div className="max-w-[1200px] mx-auto py-8 px-4 font-sans">
        <p className="text-[15px] mb-10 text-gray-500">
          <span className="font-bold text-black">Home</span> / Shop
        </p>
        <div className="flex flex-col md:flex-row gap-6 lg:gap-12">
          <div className="w-full md:w-1/2 flex flex-col-reverse lg:flex-row gap-4 lg:gap-6 items-stretch">
            <div className="flex lg:flex-col justify-between gap-4 overflow-x-auto lg:overflow-y-auto [&::-webkit-scrollbar]:hidden w-full lg:w-[100px] xl:w-[120px] shrink-0">
              {displayImages.map((img, index) => {
                const borderColor = activeImageIndex === index ? "border-[#46A358]" : "border-transparent";

                return (
                  <div
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={"min-w-[80px] w-[80px] h-[80px] lg:min-w-full lg:w-full lg:h-[100px] xl:h-[120px] bg-[#FBFBFB] p-2 flex shrink-0 items-center justify-center cursor-pointer border-2 transition-all duration-300 " + borderColor}>
                    <img src={img} className="max-w-full max-h-full object-contain" />
                  </div>
                )
              })}
            </div>

            <div className="flex-1 bg-[#FBFBFB] flex items-center justify-center p-6 lg:p-12 relative min-h-[300px] lg:min-h-[448px] xl:min-h-[528px]">
              {displayImages.length > 0 ? (
                <img
                  key={activeImageIndex}
                  src={displayImages[activeImageIndex]}
                  className="max-w-full max-h-[300px] lg:max-h-[448px] xl:max-h-[528px] object-contain transition-opacity duration-500 animate-[fadeIn_0.5s_ease-in-out]" />
              ) : (
                <div className="w-full h-[300px] flex items-center justify-center text-gray-400">
                  No image available
                </div>
              )} 
              <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M17.5 17.5L13.875 13.875" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 mt-2">

            <h1 className="text-[24px] lg:text-[28px] text-[#3D3D3D] font-bold">
              {product.name ? product.name : product.title}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#46A358]/30 pb-4 mb-4 mt-4 gap-2 sm:gap-0">
              <p className="text-[#46A358] text-[20px] lg:text-[22px] font-bold">
                ${product.price}
              </p>

              <div className="flex items-center gap-3">
                <div className="flex gap-[2px]">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const starImage = star <= 4 ? starFilled : starEmpty;
                    return <img key={star} src={starImage} alt="star" className="w-[15px]" />;
                  })}
                </div>
                <p className="text-[13px] sm:text-[15px] text-[#3D3D3D]">{reviews.length} Customer Reviews</p>
              </div>
            </div>

            <div className="mb-6 mt-6">
              <h3 className="text-[#3D3D3D] font-bold text-[15px] mb-2">Short Description:</h3>
              <p className="text-[#727272] text-[14px] leading-[24px]">
                {product.description ? product.description : "The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground."}
              </p>
            </div>

            <div className="mb-6 mt-6">
              <h3 className="text-[#3D3D3D] font-bold text-[15px] mb-3">Size:</h3>
              <div className="flex gap-2">

                {['S', 'M', 'L', 'XL'].map((size) => {
                  const styles = selectedSize === size
                    ? "w-[28px] h-[28px] rounded-full text-[14px] flex items-center justify-center font-bold border border-[#46A358] text-[#46A358] cursor-pointer"
                    : "w-[28px] h-[28px] rounded-full text-[14px] flex items-center justify-center font-medium border border-gray-300 text-gray-500 cursor-pointer";

                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={styles}>
                      {size}
                    </button>
                  )
                })}

              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 mt-6 lg:mt-8 mb-6">

              <div className="flex items-center gap-4 lg:gap-5">
                <button
                  onClick={decrement}
                  className="w-[33px] h-[33px] rounded-full bg-[#46A358] text-white text-[24px] flex items-center justify-center pb-1">
                  -
                </button>
                <span className="text-[20px] font-bold w-[20px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={increment}
                  className="w-[33px] h-[33px] rounded-full bg-[#46A358] text-white text-[24px] flex items-center justify-center pb-1">
                  +
                </button>
              </div>

              <div className="flex gap-2 lg:gap-3 flex-wrap sm:flex-nowrap w-full sm:w-auto mt-2 sm:mt-0 justify-between sm:justify-start">
                <button className="bg-[#46A358] text-white whitespace-nowrap px-4 lg:px-8 py-2 rounded font-bold text-[13px] lg:text-[14px] uppercase flex-1 sm:flex-auto">
                  Buy Now
                </button>
                <button className="border border-[#46A358] text-[#46A358] whitespace-nowrap px-4 lg:px-8 py-2 bg-white rounded font-bold text-[13px] lg:text-[14px] uppercase flex-1 sm:flex-auto">
                  Add to cart
                </button>
                <button className="border border-[#46A358] min-w-[40px] w-[40px] lg:min-w-[42px] lg:w-[42px] h-[40px] rounded flex items-center justify-center shrink-0">
                  <img src={heart} className="w-[20px]" />
                </button>
              </div>
            </div>

            <div className="text-[15px] flex flex-col gap-3 mt-7">
              <p><span className="text-[#A5A5A5] w-[80px] inline-block">SKU:</span> <span className="text-[#727272]">1995751877966</span></p>
              <p><span className="text-[#A5A5A5] w-[80px] inline-block">Categories:</span> <span className="text-[#727272]">{product.category ? product.category : "Potter Plants"}</span></p>
              <p><span className="text-[#A5A5A5] w-[80px] inline-block">Tags:</span> <span className="text-[#727272]">Home, Garden, Plants</span></p>

              <div className="flex items-center gap-4 mt-2">
                <span className="text-[#3D3D3D] font-bold">Share this products:</span>
                <div className="flex items-center gap-4">
                  <a href="#"><img src={facebook} alt="Facebook" className="w-[16px] h-[16px] object-contain cursor-pointer" /></a>
                  <a href="#"><img src={twitter} alt="Twitter" className="w-[16px] h-[16px] object-contain cursor-pointer" /></a>
                  <a href="#"><img src={linkedin} alt="LinkedIn" className="w-[16px] h-[16px] object-contain cursor-pointer" /></a>
                  <a href="#"><img src={email} alt="Email" className="w-[16px] h-[16px] object-contain cursor-pointer" /></a>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-28">

          <div className="flex gap-8 border-b border-[#EAEAEA]">
            <button
              onClick={() => setActiveTab('description')}
              className={"pb-3 text-[17px] font-bold mb-[-1px] " + (activeTab === 'description' ? 'text-[#46A358] border-b-[3px] border-[#46A358]' : 'text-[#3D3D3D]')}>
              Product Description
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={"pb-3 text-[17px] font-bold mb-[-1px] " + (activeTab === 'reviews' ? 'text-[#46A358] border-b-[3px] border-[#46A358]' : 'text-[#3D3D3D]')}>
              Reviews ({reviews.length})
            </button>
          </div>

          <div className="text-[#727272] text-[14px] leading-[24px] pt-4 mt-2 mb-10">

            {activeTab === 'description' ? (
              <div>
                <p className="mb-4">
                  The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground.
                </p>
                <p className="mb-4">
                  Pellentesque aliquet, sem eget laoreet ultrices, ipsum metus feugiat sem, quis fermentum turpis eros eget velit. Donec ac tempus ante. Fusce ultricies massa massa. Fusce aliquam.
                </p>
              </div>
            ) : null}

            {activeTab === 'reviews' ? (
              <div className="flex flex-col gap-6">

                {loadingReviews ? (
                  <div className="text-center py-10">
                    <p className="text-gray-500">Loading reviews...</p>
                  </div>
                ) : reviews.length === 0 ? (
                  <p>No reviews yet.</p>
                ) : (
                  reviews.map((review, index) => {
                    return (
                      <div key={index} className="border-b border-[#EAEAEA] pb-4">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-[#EAEAEA] rounded-full flex items-center justify-center font-bold text-[#3D3D3D]">U</div>
                          <div>
                            <p className="font-bold text-[#3D3D3D] text-[15px]">
                              {review.reviewerName || "Anonymous User"}
                            </p>
                            <div className="flex gap-[2px]">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <img key={star} src={starFilled} alt="star" className="w-[12px]" />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="text-[#727272]">{review.comment}</p>
                      </div>
                    )
                  })
                )}

                {!loadingReviews && reviewTotalPages > 1 && (
                  <Pagination
                    page={reviewPage}
                    setPage={setReviewPage}
                    totalPages={reviewTotalPages} />
                )}
              </div>
            ) : null}

          </div>

        </div>

        {relatedProducts.length > 0 ? (
          <div className="mt-32 pt-1 border-b border-[#EAEAEA]">

            <div className="border-b border-[#EAEAEA] mb-8 relative h-[30px]">
              <h2 className="text-[#46A358] font-bold text-[17px] pb-2 border-b-[2px] border-[#46A358] inline-block absolute bottom-[-1px]">
                Releted Products
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 pb-10">
              {relatedProducts.map(relProduct => (
                <ProductCard key={relProduct._id} product={relProduct} />
              ))}
            </div>

          </div>
        ) : null}

      </div>
    </div>
  );
}

export default ProductDetail;