import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import type { Product } from '../types';

interface UseProductDataReturn {
  bestSellers: Product[];
  saleProducts: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useProductData = (): UseProductDataReturn => {
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [saleProducts, setSaleProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [bestSellersRes, saleProductsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/products/best-sellers'),
        axios.get('http://localhost:5000/api/products/sale-products')
      ]);
      
      setBestSellers(bestSellersRes.data);
      setSaleProducts(saleProductsRes.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    bestSellers,
    saleProducts,
    loading,
    error,
    refetch: fetchData
  };
};