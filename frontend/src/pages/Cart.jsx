import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';
import { 
  MinusIcon, 
  PlusIcon, 
  TrashIcon, 
  ArrowLeftIcon,
  ShoppingBagIcon,
  HeartIcon
} from '@heroicons/react/24/outline';

const Cart = () => {
  const { cart, loading, removeFromCart, updateCartItem } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = async (itemId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      await updateCartItem(itemId, newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-600 font-medium">Loading your elegant collection...</p>
        </motion.div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-16">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl shadow-xl p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-32 h-32 bg-gradient-to-br from-amber-50 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-8"
              >
                <ShoppingBagIcon className="w-16 h-16 text-amber-500" />
              </motion.div>
              
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Your Cart Awaits
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Your curated collection is empty. Discover exceptional products that match your sophisticated taste.
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/products')}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-12 py-4 rounded-xl font-semibold transition-all duration-300 inline-flex items-center gap-3"
              >
                <HeartIcon className="w-5 h-5" />
                <span>Discover Excellence</span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-8">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <motion.button
            whileHover={{ x: -5 }}
            onClick={() => navigate('/products')}
            className="flex items-center text-amber-600 hover:text-amber-700 font-semibold mb-6 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5 mr-3" />
            Continue Your Journey
          </motion.button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-3">
                Your Collection
              </h1>
              <p className="text-lg text-gray-600">
                {cart.items.length} exquisite item{cart.items.length !== 1 ? 's' : ''} curated for you
              </p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-right"
            >
              <div className="text-2xl font-bold text-amber-600">
                ${cart.total.toFixed(2)}
              </div>
              <div className="text-sm text-gray-500">Total Value</div>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cart.items.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <motion.div 
                        className="w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden"
                        whileHover={{ scale: 1.05 }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                              {item.name}
                            </h3>
                            <p className="text-amber-600 font-medium text-lg">
                              ${item.price.toFixed(2)}
                            </p>
                          </div>
                          
                          <motion.button
                            whileHover={{ scale: 1.1, color: "#dc2626" }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeFromCart(item._id)}
                            className="text-gray-400 hover:text-red-600 p-2 transition-colors"
                          >
                            <TrashIcon className="w-5 h-5" />
                          </motion.button>
                        </div>

                        <div className="flex items-center justify-between mt-6">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-4">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleQuantityChange(item._id, item.quantity, -1)}
                              className="w-10 h-10 bg-gray-100 hover:bg-amber-100 text-gray-600 hover:text-amber-600 rounded-lg flex items-center justify-center transition-all duration-200"
                            >
                              <MinusIcon className="w-4 h-4" />
                            </motion.button>
                            
                            <span className="text-lg font-semibold text-gray-900 min-w-8 text-center">
                              {item.quantity}
                            </span>
                            
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleQuantityChange(item._id, item.quantity, 1)}
                              className="w-10 h-10 bg-gray-100 hover:bg-amber-100 text-gray-600 hover:text-amber-600 rounded-lg flex items-center justify-center transition-all duration-200"
                            >
                              <PlusIcon className="w-4 h-4" />
                            </motion.button>
                          </div>

                          {/* Item Total */}
                          <div className="text-right">
                            <p className="text-2xl font-bold text-gray-900">
                              ${item.total.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-8 sticky top-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-200">
                Order Summary
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${cart.subTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax & Fees</span>
                  <span className="font-semibold">${cart.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="font-semibold text-emerald-600">COMPLIMENTARY</span>
                </div>
                
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-900">Total</span>
                    <span className="text-4xl font-bold text-amber-600">
                      ${cart.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 20px 40px rgba(245,158,11,0.3)" 
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/checkout')}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-5 rounded-xl transition-all duration-300 mb-4"
              >
                Secure Checkout
              </motion.button>

              <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-2">
                <ShieldCheckIcon className="w-4 h-4" />
                SSL Encrypted • Premium Protection
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;