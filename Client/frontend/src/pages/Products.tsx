import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import type { Product } from '../types';

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  
  // Get all possible URL parameters
  const category = searchParams.get('category');
  const gender = searchParams.get('gender');
  const searchQuery = searchParams.get('search');
  const sort = searchParams.get('sort');
  const sale = searchParams.get('sale');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://192.168.1.37:5000/api';
        console.log('🔍 Products API_BASE_URL:', API_BASE_URL);
        const response = await axios.get(`${API_BASE_URL}/products`);
        console.log('📦 All Products loaded:', response.data.length);
        let filteredProducts = response.data;
        
        // Filter by category if specified (luxury)
        if (category) {
          filteredProducts = filteredProducts.filter((product: Product) => 
            product.category.toLowerCase() === category.toLowerCase()
          );
        }
        
        // Filter by gender if specified (men, women, unisex)
        if (gender) {
          filteredProducts = filteredProducts.filter((product: Product) => 
            product.category.toLowerCase() === gender.toLowerCase()
          );
        }
        
        // Filter by sale status if specified
        if (sale === 'true') {
          filteredProducts = filteredProducts.filter((product: Product) => 
            product.isOnSale === true
          );
        }
        
        // Filter by search query if specified
        if (searchQuery) {
          filteredProducts = filteredProducts.filter((product: Product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))
          );
        }
        
        // Apply sorting
        if (sort) {
          switch (sort) {
            case 'bestsellers':
              filteredProducts = filteredProducts.filter((product: Product) => 
                product.isBestSeller === true
              );
              // Sort by order count descending
              filteredProducts.sort((a: Product, b: Product) => (b.orderCount || 0) - (a.orderCount || 0));
              break;
            case 'newest':
              // Sort by creation date (newest first)
              filteredProducts.sort((a: Product, b: Product) => 
                new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
              );
              break;
            case 'price-low-high':
              filteredProducts.sort((a: Product, b: Product) => a.price - b.price);
              break;
            case 'price-high-low':
              filteredProducts.sort((a: Product, b: Product) => b.price - a.price);
              break;
            default:
              break;
          }
        }
        
        setProducts(filteredProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, gender, searchQuery, sort, sale]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#181114] mb-8 text-center">
          {searchQuery 
            ? `Search Results for "${searchQuery}"` 
            : category === 'luxury'
            ? 'Premium Collection'
            : gender 
            ? `${gender.charAt(0).toUpperCase() + gender.slice(1)}'s Fragrances`
            : sort === 'bestsellers'
            ? 'Best Sellers'
            : sort === 'newest'
            ? 'New Arrivals'
            : sale === 'true'
            ? 'Special Offers & Sale'
            : 'All Products'
          }
        </h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Sale Badge */}
                {product.isOnSale && (
                  <div className="absolute top-2 left-2">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                      {product.originalPrice && product.originalPrice > product.price 
                        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                        : (product.discountPercent || 20)
                      }% OFF
                    </span>
                  </div>
                )}
                {/* Best Seller Badge */}
                {product.isBestSeller && !product.isOnSale && (
                  <div className="absolute top-2 left-2">
                    <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                      ⭐ Best Seller
                    </span>
                  </div>
                )}
                {/* Luxury Badge */}
                {product.category === 'luxury' && !product.isOnSale && !product.isBestSeller && (
                  <div className="absolute top-2 left-2">
                    <span className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                      👑 Premium
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-[#181114] text-lg font-medium leading-normal mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-[#886375] text-sm mb-3 line-clamp-2">
                  {product.description || 'Premium fragrance with exquisite notes'}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-[#181114] text-xl font-bold">
                      ${product.price?.toFixed(2)}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-gray-400 text-sm line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <span className="text-[#886375] text-xs capitalize bg-gray-100 px-2 py-1 rounded-full">
                    {product.category === 'luxury' ? 'Premium' : product.category}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#886375] text-lg">No products found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;