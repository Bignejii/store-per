import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import type { Product } from '../types';
import { Link } from 'react-router-dom';

// Force network IP for now
const API_BASE_URL = 'http://192.168.1.37:5000/api';

const Home = () => {
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [saleProducts, setSaleProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [currentSlide, setCurrentSlide] = useState(0); // Used in carousel navigation
  const [saleSlide, setSaleSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const carouselRef = useRef<HTMLDivElement>(null);
  const saleCarouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bestSellersRes, saleProductsRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/products/best-sellers`),
          axios.get(`${API_BASE_URL}/products/sale-products`)
        ]);
        setBestSellers(bestSellersRes.data);
        setSaleProducts(saleProductsRes.data);
      } catch (error: any) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Auto-slide effect for best sellers
  useEffect(() => {
    if (bestSellers.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = (prev + 1) % bestSellers.length;
        
        // Scroll the carousel
        if (carouselRef.current) {
          const slideWidth = window.innerWidth <= 768 ? window.innerWidth - 32 : 300; // Full width on mobile, 300px on desktop
          const scrollPosition = nextSlide * (slideWidth + 16); // Add gap
          
          carouselRef.current.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
          });
        }
        
        return nextSlide;
      });
    }, 3000); // 3 seconds for better UX

    return () => clearInterval(interval);
  }, [bestSellers.length]);

  // Auto-slide effect for sale products
  useEffect(() => {
    if (saleProducts.length === 0) return;

    const interval = setInterval(() => {
      setSaleSlide((prev) => {
        const nextSlide = (prev + 1) % saleProducts.length;
        
        // Scroll the sale carousel
        if (saleCarouselRef.current) {
          const slideWidth = 200; // w-48 = 192px + gap
          const scrollPosition = nextSlide * slideWidth;
          
          saleCarouselRef.current.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
          });
        }
        
        return nextSlide;
      });
    }, 4000); // 4 seconds for sale products (slightly slower)

    return () => clearInterval(interval);
  }, [saleProducts.length]);

  // Handle manual scroll to sync currentSlide
  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft;
      const slideWidth = 256;
      const newSlide = Math.round(scrollLeft / slideWidth);
      setCurrentSlide(newSlide);
    }
  };

  // Handle manual scroll for sale products
  const handleSaleScroll = () => {
    if (saleCarouselRef.current) {
      const scrollLeft = saleCarouselRef.current.scrollLeft;
      const slideWidth = 200;
      const newSlide = Math.round(scrollLeft / slideWidth);
      setSaleSlide(newSlide);
    }
  };

  // Navigate to specific slide in Best Sellers carousel
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    if (carouselRef.current) {
      const slideWidth = 256;
      carouselRef.current.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
      });
    }
  };

  const goToSaleSlide = (index: number) => {
    setSaleSlide(index);
    if (saleCarouselRef.current) {
      const slideWidth = 200;
      saleCarouselRef.current.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col justify-between overflow-x-hidden" style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}>
      <div>
        {/* Search Bar */}
        <div className="pb-3">
          <div className="px-4 py-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search perfumes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchTerm.trim()) {
                    window.location.href = `/products?search=${encodeURIComponent(searchTerm.trim())}`;
                  }
                }}
                className="w-full px-4 py-3 pl-12 pr-4 text-[#181114] bg-white border border-[#e5dce0] rounded-full focus:outline-none focus:ring-2 focus:ring-[#886375] focus:border-transparent transition-all duration-300"
                style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <svg 
                  className="w-5 h-5 text-[#886375]" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Special Offers Section */}
        {saleProducts.length > 0 && (
          <div className="px-4 py-2">
            <div className="bg-gradient-to-r from-pink-100 to-red-100 rounded-2xl p-4 border border-red-200 relative overflow-hidden">
              {/* LIVE indicator */}
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                  LIVE
                </span>
              </div>
              
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-lg">🔥</span>
                </div>
                <div>
                  <h2 className="text-[#181114] text-xl font-bold leading-tight">Special Offers</h2>
                  <p className="text-gray-600 text-sm">Limited time deals you don't want to miss</p>
                </div>
              </div>

              {/* Sale Products Carousel */}
              <div 
                ref={saleCarouselRef}
                className="flex overflow-x-auto overflow-y-hidden scrollbar-hide scroll-smooth gap-4"
                style={{ scrollSnapType: 'x mandatory' }}
                onScroll={handleSaleScroll}
              >
                {saleProducts.map((product) => (
                  <Link 
                    key={product.id} 
                    to={`/product/${product.id}`} 
                    className="flex-shrink-0 w-48 group"
                    style={{ scrollSnapAlign: 'start' }}
                  >
                    <div className="relative bg-black rounded-xl overflow-hidden">
                      {/* Discount Badge */}
                      <div className="absolute top-2 left-2 z-10">
                        <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded-lg">
                          {product.originalPrice && product.originalPrice > product.price 
                            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                            : (product.discountPercent || 20)
                          }% OFF
                        </span>
                      </div>
                      
                      {/* Product Image */}
                      <div 
                        className="w-full h-48 bg-center bg-cover bg-no-repeat group-hover:scale-105 transition-transform duration-300"
                        style={{ backgroundImage: `url(${product.image})` }}
                      ></div>
                      
                      {/* Product Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-white font-bold text-lg">
                            ${product.price?.toFixed(2) || '0.00'}
                          </span>
                          {product.originalPrice && (
                            <span className="text-gray-300 text-sm line-through">
                              ${product.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs text-gray-300">
                            <span>You Save</span>
                            <span className="text-green-400 font-semibold">
                              ${((product.originalPrice || product.price) - product.price).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* "Grab This Deal" Button */}
                    <button className="w-full mt-3 bg-red-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors">
                      Grab This Deal
                    </button>
                  </Link>
                ))}
              </div>

              {/* Progress Indicator */}
              <div className="flex justify-center mt-4">
                <div className="w-32 h-1 bg-red-200 rounded-full overflow-hidden cursor-pointer" onClick={() => goToSaleSlide((saleSlide + 1) % saleProducts.length)}>
                  <div 
                    className="h-full bg-red-500 rounded-full transition-all duration-300 ease-out"
                    style={{ 
                      width: `${((saleSlide + 1) / saleProducts.length) * 100}%` 
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Horizontal Scrolling Featured Products */}
        {/* <div className="relative carousel-auto-scroll"> */}
          {/* <div className="flex items-center justify-between px-4 mb-3">
            <h2 className="text-[#181114] text-[22px] font-bold leading-tight tracking-[-0.015em]">
              ✨ Featured Products
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => goToSlide(Math.max(0, currentSlide - 1))}
                className="p-2 rounded-full bg-white border border-[#e5dce0] hover:bg-[#f8f5f6] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={currentSlide === 0}
              >
                <svg className="w-4 h-4 text-[#886375]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => goToSlide(Math.min(bestSellers.length - 1, currentSlide + 1))}
                className="p-2 rounded-full bg-white border border-[#e5dce0] hover:bg-[#f8f5f6] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={currentSlide === bestSellers.length - 1}
              >
                <svg className="w-4 h-4 text-[#886375]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div> */}
          
          <div 
            ref={carouselRef}
            className="flex overflow-x-auto overflow-y-hidden scrollbar-hide scroll-smooth"
            style={{ scrollSnapType: 'x mandatory' }}
            onScroll={handleScroll}
          >
            {/* <div className="flex items-stretch p-4 gap-4">
              {bestSellers.map((product) => (
                <Link 
                  key={product.id} 
                  to={`/product/${product.id}`} 
                  className="flex h-full flex-col gap-4 rounded-lg min-w-60 flex-shrink-0 group"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <div 
                      className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg flex flex-col group-hover:scale-105 transition-transform duration-300"
                      style={{ backgroundImage: `url(${product.image})` }}
                    >
                      <div className="absolute top-2 right-2">
                        <span className="bg-[#886375] text-white text-xs font-semibold px-2 py-1 rounded-full">
                          ⭐ Featured
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#181114] text-base font-medium leading-normal group-hover:text-[#886375] transition-colors">
                      {product.name}
                    </p>
                    <p className="text-[#886375] text-sm font-normal leading-normal">
                      ${product.price?.toFixed(2) || 'N/A'}
                    </p>
                  </div>
                </Link>
              ))}
            </div> */}
          </div>

          {/* Pagination Dots */}
          {/* <div className="flex justify-center mt-4 space-x-2">
            {bestSellers.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-[#886375] w-6' 
                    : 'bg-[#e5dce0] hover:bg-[#d1c4c9]'
                }`}
              />
            ))}
          </div> */}
        {/* </div> */}

        {/* Shop by Category */}
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[#181114] text-xl font-bold leading-tight">
              Shop by Category
            </h2>
            <Link 
              to="/products" 
              className="text-[#886375] text-sm font-medium hover:text-[#705968] transition-colors duration-200 flex items-center group"
            >
              View All 
              <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
          
          {/* Premium Collection Banner */}
          <div className="mb-6">
            <Link to="/products?category=luxury" className="block">
              <div className="relative bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl overflow-hidden h-40 md:h-52 group cursor-pointer">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300"></div>
                <img 
                  src="https://www.parfum-similaire.com/cdn/shop/articles/photo_legend.webp?v=1701799208&width=2000"
                  alt="Premium Collection"
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay group-hover:scale-105 transition-transform duration-500"
                />
                <div className="relative h-full flex items-center justify-between p-6 md:p-8">
                  <div className="text-white">
                    <p className="text-sm opacity-90 mb-1">N°5</p>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">Premium Collection</h3>
                    <p className="text-sm md:text-base opacity-90 mb-4">Discover luxury fragrance brands</p>
                    <div className="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors inline-block">
                      Explore Now →
                    </div>
                  </div>
                  <div className="text-white text-right hidden md:block">
                    <p className="text-xs opacity-75">by the name</p>
                    <p className="text-xl font-bold">CHANEL</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            
            {/* Men's Category */}
            <Link to="/products?gender=men" className="group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-slate-100 to-blue-100 rounded-full flex items-center justify-center mb-3 group-hover:from-slate-200 group-hover:to-blue-200 transition-all duration-300 shadow-sm">
                  {/* Cologne bottle icon */}
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 6V4c0-.6.4-1 1-1h6c.6 0 1 .4 1 1v2m-8 0h8v14c0 1.1-.9 2-2 2h-4c-1.1 0-2-.9-2-2V6z"/>
                    <rect x="9" y="4" width="6" height="2" rx="1" fill="currentColor"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 10h4M10 13h4"/>
                  </svg>
                </div>
                <h3 className="text-sm md:text-base font-semibold text-[#181114] group-hover:text-slate-700 transition-colors">
                  Men's
                </h3>
                <p className="text-xs text-gray-500 mt-1">Woody & Fresh</p>
              </div>
            </Link>

            {/* Women's Category */}
            <Link to="/products?gender=women" className="group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center mb-3 group-hover:from-rose-200 group-hover:to-pink-200 transition-all duration-300 shadow-sm">
                  {/* Elegant perfume bottle icon */}
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 4c0-.6.4-1 1-1h4c.6 0 1 .4 1 1v1h1c1.1 0 2 .9 2 2v11c0 1.7-1.3 3-3 3h-6c-1.7 0-3-1.3-3-3V7c0-1.1.9-2 2-2h1V4z"/>
                    <ellipse cx="12" cy="2" rx="2" ry="1" fill="currentColor"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v8"/>
                    <circle cx="12" cy="14" r="1" fill="currentColor"/>
                  </svg>
                </div>
                <h3 className="text-sm md:text-base font-semibold text-[#181114] group-hover:text-rose-600 transition-colors">
                  Women's
                </h3>
                <p className="text-xs text-gray-500 mt-1">Floral & Sweet</p>
              </div>
            </Link>

            {/* Unisex Category */}
            <Link to="/products?gender=unisex" className="group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mb-3 group-hover:from-emerald-200 group-hover:to-teal-200 transition-all duration-300 shadow-sm">
                  {/* Modern unisex bottle icon */}
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 3h4v2l2 1v13c0 1.1-.9 2-2 2H10c-1.1 0-2-.9-2-2V6l2-1V3z"/>
                    <rect x="10" y="2" width="4" height="2" rx="1" fill="currentColor"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 9h2M11 12h2M11 15h2"/>
                  </svg>
                </div>
                <h3 className="text-sm md:text-base font-semibold text-[#181114] group-hover:text-emerald-600 transition-colors">
                  Unisex
                </h3>
                <p className="text-xs text-gray-500 mt-1">Fresh & Clean</p>
              </div>
            </Link>

            {/* Sale Category */}
            <Link to="/products?sale=true" className="group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-red-100 to-orange-100 rounded-full flex items-center justify-center mb-3 group-hover:from-red-200 group-hover:to-orange-200 transition-all duration-300 shadow-sm relative">
                  {/* Sale perfume bottle with discount tag */}
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 6V4c0-.6.4-1 1-1h6c.6 0 1 .4 1 1v2m-8 0h8v14c0 1.1-.9 2-2 2h-4c-1.1 0-2-.9-2-2V6z"/>
                    <rect x="9" y="4" width="6" height="2" rx="1" fill="currentColor"/>
                  </svg>
                  {/* Discount percentage badge */}
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold">%</span>
                  </div>
                </div>
                <h3 className="text-sm md:text-base font-semibold text-[#181114] group-hover:text-red-600 transition-colors">
                  Sale
                </h3>
                <p className="text-xs text-gray-500 mt-1">Best Deals</p>
              </div>
            </Link>

          </div>
        </div>

        {/* Best Sellers Section */}
        {bestSellers.length > 0 && (
          <div className="px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800 leading-tight">Best Sellers</h2>
                    <p className="text-rose-600 text-sm font-medium">Top-rated fragrances loved by customers</p>
                  </div>
                </div>
                <Link 
                  to="/products?sort=bestsellers" 
                  className="text-rose-600 hover:text-rose-700 text-sm font-medium transition-colors flex items-center group"
                >
                  View All
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>

              {/* Products Carousel */}
              <div 
                ref={carouselRef}
                className="overflow-x-auto scrollbar-hide pb-4"
                style={{ scrollBehavior: 'smooth', scrollSnapType: 'x mandatory' }}
                onScroll={handleScroll}
              >
                <div className="flex space-x-4 px-4">
                  {bestSellers.map((product, index) => {
                    const discountedPrice = product.isOnSale && product.originalPrice 
                      ? product.originalPrice * (1 - (product.discountPercent || 0) / 100)
                      : product.price;

                    return (
                      <Link 
                        key={product.id} 
                        to={`/product/${product.id}`}
                        className="min-w-[calc(100vw-2rem)] md:min-w-[300px] max-w-[calc(100vw-2rem)] md:max-w-[300px] group flex-shrink-0"
                        style={{ scrollSnapAlign: 'start' }}
                      >
                      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-white/50 group-hover:shadow-lg group-hover:bg-white transition-all duration-300 transform group-hover:-translate-y-1">
                        {/* Product Image */}
                        <div className="relative mb-4 overflow-hidden rounded-xl">
                          <img 
                            src={product.image || "/api/placeholder/180/180"} 
                            alt={product.name}
                            className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          {/* Best Seller Badge */}
                          <div className="absolute top-3 left-3">
                            <div className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center">
                              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                              </svg>
                              #{index + 1}
                            </div>
                          </div>
                          {/* Sale Badge */}
                          {product.isOnSale && (
                            <div className="absolute top-3 right-3">
                              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
                                -{product.discountPercent}% OFF
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Product Info */}
                        <div className="space-y-2">
                          <h3 className="text-base font-semibold text-slate-800 group-hover:text-rose-700 transition-colors line-clamp-2 leading-tight">
                            {product.name}
                          </h3>
                          <p className="text-xs text-slate-500 capitalize">{product.category}</p>
                          
                          {/* Price and Rating */}
                          <div className="flex items-center justify-between">
                            <div>
                              {product.isOnSale && product.originalPrice ? (
                                <div className="space-y-1">
                                  <p className="text-lg font-bold text-red-600">
                                    ${discountedPrice.toFixed(2)}
                                  </p>
                                  <p className="text-xs text-slate-400 line-through">
                                    ${product.originalPrice.toFixed(2)}
                                  </p>
                                </div>
                              ) : (
                                <p className="text-lg font-bold text-slate-800">
                                  ${product.price.toFixed(2)}
                                </p>
                              )}
                            </div>
                            <div className="flex flex-col items-end">
                              <div className="flex items-center text-amber-500 mb-1">
                                {[...Array(5)].map((_, i) => (
                                  <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                  </svg>
                                ))}
                              </div>
                              <span className="text-xs text-rose-600 font-medium">
                                {product.orderCount || 0} sold
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                  })}
                </div>
              </div>
          </div>
        )}
      </div>

      
      <div className="h-5"></div>
      
      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-800 to-slate-900 text-white mt-16 border-t border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Brand Section */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent mb-4">
                Fragrance Store
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Discover your signature scent with our curated collection of premium perfumes and colognes.
              </p>
            </div>

            {/* Contact Section */}
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-4 text-amber-300">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-400 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  <a href="tel:+1234567890" className="text-slate-300 hover:text-amber-300 transition-colors duration-200">
                    +1 (234) 567-8900
                  </a>
                </div>
                <div className="flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-400 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  <a href="mailto:info@fragrancestore.com" className="text-slate-300 hover:text-amber-300 transition-colors duration-200">
                    info@fragrancestore.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media Section */}
            <div className="text-center md:text-right">
              <h4 className="text-lg font-semibold mb-4 text-amber-300">Follow Us</h4>
              <div className="flex justify-center md:justify-end space-x-4">
                
                {/* Instagram Icon */}
                <a 
                  href="https://instagram.com/yourstore" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center group-hover:from-amber-400 group-hover:to-orange-400 transition-all duration-300 transform group-hover:scale-110 shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                </a>

                {/* TikTok Icon */}
                <a 
                  href="https://tiktok.com/@yourstore" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center group-hover:from-slate-600 group-hover:to-slate-700 transition-all duration-300 transform group-hover:scale-110 shadow-lg border border-slate-600">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </div>
                </a>
              </div>
              
              <p className="text-slate-400 text-sm mt-4">
                Stay updated with our latest fragrances and exclusive offers
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-600 mt-8 pt-6 text-center">
            <p className="text-slate-400 text-sm">
              © 2025 Fragrance Store. All rights reserved. | Made with ❤️ for perfume lovers
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;