import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ClockIcon, 
  CheckCircleIcon, 
  ShoppingBagIcon,
  TruckIcon,
  SparklesIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import api from '../utils/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/checkout/orders');
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to load your order history');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        color: 'bg-amber-100 text-amber-800 border-amber-200',
        icon: ClockIcon
      },
      processing: {
        color: 'bg-blue-100 text-blue-800 border-blue-200',
        icon: ArrowPathIcon
      },
      shipped: {
        color: 'bg-purple-100 text-purple-800 border-purple-200',
        icon: TruckIcon
      },
      delivered: {
        color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        icon: CheckCircleIcon
      },
      cancelled: {
        color: 'bg-red-100 text-red-800 border-red-200',
        icon: ClockIcon
      }
    };
    return configs[status] || { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: ClockIcon };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-6"
            />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Loading Your Journey</h3>
            <p className="text-gray-600">Fetching your order history...</p>
          </motion.div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <SparklesIcon className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Unable to Load</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={fetchOrders}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Try Again
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-8">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
              <ShoppingBagIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-2">Order History</h1>
              <p className="text-lg text-gray-600">Track and manage your purchases</p>
            </div>
          </div>
        </motion.div>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-xl p-16 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-32 h-32 bg-gradient-to-br from-amber-50 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <ShoppingBagIcon className="w-16 h-16 text-amber-500" />
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">No Orders Yet</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Your journey to exceptional products begins here. Start exploring our curated collection.
            </p>
            <Link
              to="/products"
              className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 text-white px-12 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300"
            >
              Begin Your Journey
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-8">
            <AnimatePresence>
              {orders.map((order, index) => {
                const statusConfig = getStatusConfig(order.status);
                const StatusIcon = statusConfig.icon;
                
                return (
                  <motion.div
                    key={order._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -2 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                  >
                    {/* Order Header */}
                    <div className="bg-gradient-to-r from-gray-50 to-white px-8 py-6 border-b border-gray-200">
                      <div className="flex flex-wrap items-center justify-between gap-6">
                        <div>
                          <p className="text-xs text-gray-500 mb-2 font-medium">ORDER REFERENCE</p>
                          <p className="font-bold text-gray-900 text-lg">{order.orderId}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-2 font-medium">ORDER DATE</p>
                          <p className="font-medium text-gray-900 flex items-center gap-2">
                            <ClockIcon className="w-4 h-4 text-amber-500" />
                            {formatDate(order.timestamp)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-2 font-medium">TOTAL AMOUNT</p>
                          <p className="text-2xl font-bold text-amber-600">
                            ₹{order.total.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div>
                          <span className={`px-4 py-2 text-sm font-semibold rounded-full border ${statusConfig.color} flex items-center gap-2`}>
                            <StatusIcon className="w-4 h-4" />
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="px-8 py-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-3">
                        <ShoppingBagIcon className="w-5 h-5 text-amber-500" />
                        Order Items
                      </h3>
                      <div className="space-y-4">
                        {order.cartItems.map((item, itemIndex) => (
                          <motion.div
                            key={itemIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: itemIndex * 0.05 }}
                            className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0"
                          >
                            <motion.img
                              whileHover={{ scale: 1.05 }}
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded-xl bg-gray-50 border border-gray-200"
                            />
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900 text-lg mb-1">{item.name}</p>
                              <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                            </div>
                            <p className="font-bold text-gray-900 text-xl">₹{item.total.toLocaleString('en-IN')}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="bg-gradient-to-r from-emerald-50 to-green-50 px-8 py-6 border-t border-gray-200">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <CheckCircleIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-lg mb-2">Delivery Information</p>
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="font-semibold text-gray-700">{order.userDetails.name}</p>
                              <p className="text-gray-600">{order.userDetails.email}</p>
                            </div>
                            <div>
                              <p className="text-gray-700">{order.userDetails.address}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;