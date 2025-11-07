import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  XMarkIcon, 
  CheckCircleIcon, 
  PrinterIcon,
  ShoppingBagIcon,
  TruckIcon
} from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

const ReceiptModal = ({ isOpen, onClose, orderData }) => {
  const navigate = useNavigate();

  if (!orderData) return null;

  const handleContinueShopping = () => {
    onClose();
    navigate('/products');
  };

  const handleViewOrders = () => {
    onClose();
    navigate('/orders');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[95vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="relative p-12 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 border-b border-amber-200">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="absolute top-6 right-6 p-3 text-amber-600 hover:text-amber-700 hover:bg-amber-100 rounded-xl transition-all duration-300"
                >
                  <XMarkIcon className="w-6 h-6" />
                </motion.button>

                <div className="flex flex-col items-center text-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-6 shadow-lg"
                  >
                    <CheckCircleIcon className="w-12 h-12 text-white" />
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl font-bold text-gray-900 mb-3"
                  >
                    Order Confirmed!
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg text-gray-700 mb-2"
                  >
                    Thank you for your trust, <span className="font-semibold text-amber-600">{orderData.userDetails.name}</span>
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-600"
                  >
                    Your exquisite items are being prepared with care
                  </motion.p>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-8 space-y-8">
                {/* Order ID & Summary */}
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200"
                  >
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <ShoppingBagIcon className="w-5 h-5 text-amber-500" />
                      Order Reference
                    </h3>
                    <p className="font-mono font-bold text-2xl text-amber-600 bg-amber-50 px-4 py-3 rounded-lg">
                      {orderData.orderId}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-gradient-to-br from-emerald-50 to-green-50 p-6 rounded-2xl border border-emerald-200"
                  >
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <TruckIcon className="w-5 h-5 text-emerald-500" />
                      Delivery Timeline
                    </h3>
                    <p className="text-emerald-700 font-medium">
                      {new Date(orderData.estimatedDelivery).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </motion.div>
                </div>

                {/* Customer Details */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Customer Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Email Address</p>
                      <p className="font-semibold text-gray-900">{orderData.userDetails.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Shipping Address</p>
                      <p className="font-semibold text-gray-900">{orderData.userDetails.address}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Order Items */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Order Items
                  </h3>
                  <div className="space-y-4">
                    {orderData.items.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center gap-6 p-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300"
                      >
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-xl shadow-md"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2">
                            {item.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            Quantity: {item.quantity} × ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <span className="text-2xl font-bold text-amber-600">
                          ${item.total.toFixed(2)}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Order Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-8"
                >
                  <h3 className="text-2xl font-bold mb-6 text-center">Order Summary</h3>
                  <div className="space-y-4 max-w-md mx-auto">
                    <div className="flex justify-between text-gray-300">
                      <span>Subtotal</span>
                      <span className="font-semibold">${orderData.subTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Tax & Fees</span>
                      <span className="font-semibold">${orderData.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-emerald-400">
                      <span>Delivery</span>
                      <span className="font-semibold">COMPLIMENTARY</span>
                    </div>
                    <div className="pt-4 border-t border-gray-700">
                      <div className="flex justify-between items-center text-2xl font-bold">
                        <span>Total Amount</span>
                        <span className="text-amber-400">${orderData.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                  className="flex flex-col sm:flex-row gap-4 pt-6"
                >
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleContinueShopping}
                    className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-3"
                  >
                    <ShoppingBagIcon className="w-5 h-5" />
                    Continue Shopping
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleViewOrders}
                    className="flex-1 bg-white border border-amber-500 text-amber-600 hover:bg-amber-50 font-semibold py-4 rounded-xl transition-all duration-300"
                  >
                    View Orders
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.print()}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-3"
                  >
                    <PrinterIcon className="w-5 h-5" />
                    Print Receipt
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ReceiptModal;