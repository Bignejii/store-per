import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAdmin } from '../contexts/AdminContext';

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  recentOrders: Array<{
    id: number;
    customerName: string;
    total: number;
    createdAt: string;
  }>;
  topProducts: Array<{
    id: number;
    name: string;
    orderCount: number;
    price: number;
  }>;
}

const AdminDashboard = () => {
  const { admin, logout } = useAdmin();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const API_BASE_URL = 'http://192.168.1.37:5000/api';
        const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
          headers: {
            'Authorization': `Bearer ${admin?.token}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const data = await response.json();
          setStats(data);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (admin?.token) {
      fetchDashboardData();
    }
  }, [admin]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-indigo-600 mx-auto"></div>
            <div className="absolute inset-0 rounded-full h-16 w-16 border-4 border-transparent border-r-purple-600 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading Dashboard</h3>
            <p className="text-gray-600">Fetching your admin data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center py-6 space-y-4 lg:space-y-0">
            <div className="space-y-1">
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 text-base lg:text-lg">Welcome back, <span className="font-semibold text-indigo-600">{admin?.username}</span></p>
              <p className="text-sm text-gray-500">Manage your store from here</p>
            </div>
            <div className="flex flex-wrap gap-2 lg:gap-4">
              <Link
                to="/admin/products"
                className="group relative bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-2.5 rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <span className="font-medium">Products</span>
              </Link>
              <Link
                to="/"
                className="group relative bg-gradient-to-r from-gray-600 to-gray-700 text-white px-4 py-2.5 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span className="font-medium">View Store</span>
              </Link>
              <button
                onClick={logout}
                className="group relative bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2.5 rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-8">
          <div className="group relative bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-white/20 hover:border-blue-200 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Products</p>
                  <div className="p-2 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 group-hover:from-blue-200 group-hover:to-blue-300 transition-all duration-300">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">{stats?.totalProducts || 0}</p>
                <p className="text-sm text-gray-500">Total inventory items</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-white/20 hover:border-green-200 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Orders</p>
                  <div className="p-2 rounded-full bg-gradient-to-r from-green-100 to-green-200 group-hover:from-green-200 group-hover:to-green-300 transition-all duration-300">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.464-.881-6.08-2.33M15 13.291A7.962 7.962 0 0118 11c0-1.014-.21-1.973-.57-2.85M13 16.172a4 4 0 00-5.656 0L5 18.5h14l-2.344-2.328z" />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">{stats?.totalOrders || 0}</p>
                <p className="text-sm text-gray-500">Customer orders</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-white/20 hover:border-yellow-200 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Revenue</p>
                  <div className="p-2 rounded-full bg-gradient-to-r from-yellow-100 to-yellow-200 group-hover:from-yellow-200 group-hover:to-yellow-300 transition-all duration-300">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">${stats?.totalRevenue?.toFixed(2) || '0.00'}</p>
                <p className="text-sm text-gray-500">Total earnings</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-white/20 hover:border-purple-200 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Avg Value</p>
                  <div className="p-2 rounded-full bg-gradient-to-r from-purple-100 to-purple-200 group-hover:from-purple-200 group-hover:to-purple-300 transition-all duration-300">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">${stats?.averageOrderValue?.toFixed(2) || '0.00'}</p>
                <p className="text-sm text-gray-500">Per order</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions & Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-8">
          {/* Quick Actions */}
          <div className="lg:col-span-4">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20 h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Quick Actions</h3>
                <div className="p-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100">
                  <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <div className="space-y-3">
                <Link
                  to="/admin/products/new"
                  className="group block w-full text-left px-4 py-4 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-xl hover:from-green-100 hover:to-green-200 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex items-center">
                    <div className="p-2 rounded-full bg-green-500 mr-4 group-hover:bg-green-600 transition-colors">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 group-hover:text-green-800 transition-colors">Add New Product</span>
                      <p className="text-sm text-gray-600 group-hover:text-green-700 transition-colors">Create and list new items</p>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/admin/products"
                  className="group block w-full text-left px-4 py-4 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex items-center">
                    <div className="p-2 rounded-full bg-blue-500 mr-4 group-hover:bg-blue-600 transition-colors">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 group-hover:text-blue-800 transition-colors">Manage Products</span>
                      <p className="text-sm text-gray-600 group-hover:text-blue-700 transition-colors">Edit, delete and organize</p>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/admin/orders"
                  className="group block w-full text-left px-4 py-4 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex items-center">
                    <div className="p-2 rounded-full bg-purple-500 mr-4 group-hover:bg-purple-600 transition-colors">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.464-.881-6.08-2.33M15 13.291A7.962 7.962 0 0118 11c0-1.014-.21-1.973-.57-2.85M13 16.172a4 4 0 00-5.656 0L5 18.5h14l-2.344-2.328z" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 group-hover:text-purple-800 transition-colors">View Orders</span>
                      <p className="text-sm text-gray-600 group-hover:text-purple-700 transition-colors">Track customer orders</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="lg:col-span-4">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20 h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Recent Orders</h3>
                <div className="p-2 rounded-full bg-gradient-to-r from-orange-100 to-red-100">
                  <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="space-y-4">
                {stats?.recentOrders?.slice(0, 4).map((order) => (
                  <div key={order.id} className="group p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:from-orange-50 hover:to-orange-100 hover:border-orange-200 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 group-hover:text-orange-800 transition-colors">{order.customerName}</p>
                        <p className="text-sm text-gray-600 group-hover:text-orange-700 transition-colors">Order #{order.id}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-gray-900 group-hover:text-orange-800 transition-colors">${order.total.toFixed(2)}</p>
                        <div className="w-2 h-2 bg-green-400 rounded-full ml-auto mt-1"></div>
                      </div>
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-8">
                    <div className="p-4 rounded-full bg-gray-100 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.464-.881-6.08-2.33M15 13.291A7.962 7.962 0 0118 11c0-1.014-.21-1.973-.57-2.85M13 16.172a4 4 0 00-5.656 0L5 18.5h14l-2.344-2.328z" />
                      </svg>
                    </div>
                    <p className="text-gray-500 font-medium">No recent orders</p>
                    <p className="text-sm text-gray-400">Orders will appear here</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="lg:col-span-4">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20 h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Top Products</h3>
                <div className="p-2 rounded-full bg-gradient-to-r from-yellow-100 to-orange-100">
                  <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
              </div>
              <div className="space-y-4">
                {stats?.topProducts?.slice(0, 4).map((product, index) => (
                  <div key={product.id} className="group p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:from-yellow-50 hover:to-yellow-100 hover:border-yellow-200 transition-all duration-300">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mr-4 text-white font-bold text-sm group-hover:from-yellow-500 group-hover:to-orange-500 transition-all">
                        #{index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 group-hover:text-yellow-800 transition-colors truncate">{product.name}</p>
                        <p className="text-sm text-gray-600 group-hover:text-yellow-700 transition-colors">{product.orderCount} orders</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 group-hover:text-yellow-800 transition-colors">${product.price.toFixed(2)}</p>
                        <div className="text-xs text-gray-500 group-hover:text-yellow-600 transition-colors">each</div>
                      </div>
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-8">
                    <div className="p-4 rounded-full bg-gray-100 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <p className="text-gray-500 font-medium">No product data</p>
                    <p className="text-sm text-gray-400">Add products to see analytics</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;