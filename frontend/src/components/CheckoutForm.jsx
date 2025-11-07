import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { checkoutAPI } from '../utils/api';
import { ShieldCheckIcon, EnvelopeIcon, MapPinIcon, UserIcon } from '@heroicons/react/24/outline';
import { useCart } from '../context/CartContext'; // Import useCart

const CheckoutForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  // Add this line to get cart context
  const { fetchCart } = useCart();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Shipping address is required';
    } else if (formData.address.trim().length < 4) {
      newErrors.address = 'Please provide a complete address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please check your information and try again', {
        position: 'top-center',
        autoClose: 3000,
      });
      return;
    }

    setLoading(true);
    
    try {
      const response = await checkoutAPI.process(formData);
      
      // ✅ IMPORTANT: Refresh cart after successful checkout
      await fetchCart();
      
      toast.success('🎉 Your order has been placed successfully!', {
        position: 'top-center',
        autoClose: 3000,
      });
      onSuccess(response.data.data);
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error.response?.data?.error || 'Unable to process your order. Please try again.', {
        position: 'top-center',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const inputVariants = {
    focus: {
      scale: 1.02,
      boxShadow: "0 0 0 3px rgba(245,158,11,0.1)",
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto border border-gray-200"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4"
        >
          <ShieldCheckIcon className="w-8 h-8 text-white" />
        </motion.div>
        <h2 className="text-4xl font-bold text-gray-900 mb-3">
          Complete Your Order
        </h2>
        <p className="text-lg text-gray-600">
          Provide your details for a seamless delivery experience
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-6">
        {/* Name Field */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-amber-500" />
            Full Name <span className="text-rose-500">*</span>
          </label>
          <motion.input
            variants={inputVariants}
            whileFocus="focus"
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:border-amber-500 transition-all duration-300 bg-gray-50 text-gray-900 placeholder-gray-400 ${
              errors.name ? 'border-rose-500 focus:border-rose-500' : 'border-gray-200'
            }`}
            placeholder="Enter your full name"
            disabled={loading}
          />
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-rose-600 font-medium flex items-center gap-1"
            >
              ⚠️ {errors.name}
            </motion.p>
          )}
        </motion.div>

        {/* Email Field */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <EnvelopeIcon className="w-5 h-5 text-amber-500" />
            Email Address <span className="text-rose-500">*</span>
          </label>
          <motion.input
            variants={inputVariants}
            whileFocus="focus"
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:border-amber-500 transition-all duration-300 bg-gray-50 text-gray-900 placeholder-gray-400 ${
              errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-gray-200'
            }`}
            placeholder="your.email@example.com"
            disabled={loading}
          />
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-rose-600 font-medium flex items-center gap-1"
            >
              ⚠️ {errors.email}
            </motion.p>
          )}
        </motion.div>

        {/* Address Field */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <MapPinIcon className="w-5 h-5 text-amber-500" />
            Shipping Address <span className="text-rose-500">*</span>
          </label>
          <motion.textarea
            variants={inputVariants}
            whileFocus="focus"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="4"
            className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:border-amber-500 transition-all duration-300 bg-gray-50 text-gray-900 placeholder-gray-400 resize-none ${
              errors.address ? 'border-rose-500 focus:border-rose-500' : 'border-gray-200'
            }`}
            placeholder="Enter your complete shipping address including city, state, and ZIP code"
            disabled={loading}
          />
          {errors.address && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-rose-600 font-medium flex items-center gap-1"
            >
              ⚠️ {errors.address}
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={loading}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={loading ? {} : { scale: 1.02, boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}
        whileTap={loading ? {} : { scale: 0.98 }}
        className="w-full mt-8 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-5 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg shadow-lg"
      >
        {loading ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-6 h-6 border-3 border-white border-t-transparent rounded-full"
            />
            Processing Your Order...
          </>
        ) : (
          <>
            <ShieldCheckIcon className="w-6 h-6" />
            Complete Secure Purchase
          </>
        )}
      </motion.button>

      {/* Security Note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-center text-sm text-gray-500 mt-6 flex items-center justify-center gap-2"
      >
        <ShieldCheckIcon className="w-4 h-4 text-emerald-500" />
        This is a demonstration. No real payment will be processed.
      </motion.p>
    </motion.form>
  );
};

export default CheckoutForm;