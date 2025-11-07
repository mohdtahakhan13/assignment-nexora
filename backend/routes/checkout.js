const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @route   POST /api/checkout
// @desc    Process checkout and create order
// @access  Public
// router.post('/', async (req, res) => {
//   try {
//     const { userDetails } = req.body;
    
//     // Validate user details
//     if (!userDetails || !userDetails.name || !userDetails.email || !userDetails.address) {
//       return res.status(400).json({
//         success: false,
//         error: 'Please provide all required user details (name, email, address)'
//       });
//     }
    
//     // Get cart with populated products
//     const cart = await Cart.findOne({ userId: 'guest' }).populate('items.productId');
    
//     if (!cart || cart.items.length === 0) {
//       return res.status(400).json({
//         success: false,
//         error: 'Cart is empty'
//       });
//     }
    
//     // Filter out items with invalid products and validate cart
//     const validCartItems = cart.items.filter(item => item.productId && item.productId._id);
    
//     if (validCartItems.length === 0) {
//       return res.status(400).json({
//         success: false,
//         error: 'Cart contains invalid products. Please refresh your cart.'
//       });
//     }
    
//     // If some items are invalid, update the cart
//     if (validCartItems.length !== cart.items.length) {
//       console.log(`Removed ${cart.items.length - validCartItems.length} invalid items from cart`);
//       cart.items = validCartItems;
//       await cart.save();
//     }
    
//     // Generate unique order ID
//     const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
//     // Prepare cart items for order with null checks
//     const cartItems = validCartItems.map(item => ({
//       productId: item.productId._id,
//       name: item.productId.name || 'Product',
//       price: item.price || item.productId.price || 0,
//       quantity: item.quantity || 1,
//       total: item.total || (item.price * item.quantity) || 0,
//       image: item.image || item.productId.image || ''
//     }));
    
//     // Recalculate totals to ensure accuracy
//     const subTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//     const tax = Math.round(subTotal * 0.1 * 100) / 100; // 10% tax
//     const total = Math.round((subTotal + tax) * 100) / 100;
    
//     // Create order
//     const order = new Order({
//       orderId,
//       cartItems,
//       userDetails: {
//         name: userDetails.name.trim(),
//         email: userDetails.email.toLowerCase().trim(),
//         address: userDetails.address.trim()
//       },
//       subTotal,
//       tax,
//       total,
//       status: 'processing',
//       timestamp: new Date()
//     });
    
//     await order.save();
    
//     // Clear cart after successful checkout
//     cart.items = [];
//     cart.subTotal = 0;
//     cart.tax = 0;
//     cart.total = 0;
//     await cart.save();
    
//     // Prepare response data
//     const responseData = {
//       orderId: order.orderId,
//       total: order.total,
//       subTotal: order.subTotal,
//       tax: order.tax,
//       timestamp: order.timestamp,
//       userDetails: order.userDetails,
//       items: order.cartItems,
//       estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
//       status: order.status
//     };
    
//     console.log(`✅ Order created successfully: ${order.orderId}`);
    
//     res.status(201).json({
//       success: true,
//       message: 'Order placed successfully! 🎉',
//       data: responseData
//     });
    
//   } catch (error) {
//     console.error('Error processing checkout:', error);
//     res.status(500).json({
//       success: false,
//       error: 'Checkout failed. Please try again.',
//       message: error.message
//     });
//   }
// });

// @route   POST /api/checkout/clear-cart
// @desc    Clear invalid cart items
// @access  Public
router.post('/clear-cart', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: 'guest' }).populate('items.productId');
    
    if (!cart) {
      return res.json({
        success: true,
        message: 'No cart found'
      });
    }
    
    // Filter out invalid items
    const originalCount = cart.items.length;
    const validItems = cart.items.filter(item => item.productId && item.productId._id);
    
    if (validItems.length === originalCount) {
      return res.json({
        success: true,
        message: 'No invalid items found in cart'
      });
    }
    
    // Update cart with only valid items
    cart.items = validItems;
    await cart.save();
    
    console.log(`🧹 Cleared ${originalCount - validItems.length} invalid items from cart`);
    
    res.json({
      success: true,
      message: `Cleared ${originalCount - validItems.length} invalid items from cart`,
      data: {
        removedItems: originalCount - validItems.length,
        remainingItems: validItems.length
      }
    });
    
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to clear cart',
      message: error.message
    });
  }
});

// @route   GET /api/checkout/orders
// @desc    Get all orders (for order history)
// @access  Public
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(10);
    
    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch orders',
      message: error.message
    });
  }
});

// @route   GET /api/checkout/orders/:orderId
// @desc    Get single order by order ID
// @access  Public
router.get('/orders/:orderId', async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch order',
      message: error.message
    });
  }
});
// @route   POST /api/checkout
// @desc    Process checkout and create order
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { userDetails } = req.body;
    
    // Validate user details
    if (!userDetails || !userDetails.name || !userDetails.email || !userDetails.address) {
      return res.status(400).json({
        success: false,
        error: 'Please provide all required user details (name, email, address)'
      });
    }
    
    // Get cart with populated products
    const cart = await Cart.findOne({ userId: 'guest' }).populate('items.productId');
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Cart is empty'
      });
    }
    
    // Filter out items with invalid products
    const validCartItems = cart.items.filter(item => item.productId && item.productId._id);
    
    if (validCartItems.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Cart contains invalid products. Please refresh your cart.'
      });
    }
    
    // Generate better order ID
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 11).toUpperCase();
    const orderId = `ELEG-${timestamp}-${randomString}`;
    
    // Prepare cart items for order
    const orderItems = validCartItems.map(item => ({
      productId: item.productId._id,
      name: item.productId.name || 'Product',
      price: item.price || item.productId.price || 0,
      quantity: item.quantity || 1,
      total: item.total || (item.price * item.quantity) || 0,
      image: item.image || item.productId.image || ''
    }));
    
    // Calculate order totals
    const subTotal = orderItems.reduce((sum, item) => sum + item.total, 0);
    const tax = Math.round(subTotal * 0.1 * 100) / 100;
    const total = Math.round((subTotal + tax) * 100) / 100;
    
    // Create order
    const order = new Order({
      orderId,
      cartItems: orderItems,
      userDetails: {
        name: userDetails.name.trim(),
        email: userDetails.email.toLowerCase().trim(),
        address: userDetails.address.trim()
      },
      subTotal,
      tax,
      total,
      status: 'processing',
      timestamp: new Date()
    });
    
    await order.save();
    
    // ✅ FIX: Properly clear the cart
    // Method 1: Remove the entire cart document
    await Cart.findOneAndDelete({ userId: 'guest' });
    
    // OR Method 2: Reset cart to empty (uncomment one method)
    // cart.items = [];
    // cart.subTotal = 0;
    // cart.tax = 0;
    // cart.total = 0;
    // await cart.save();
    
    console.log(`✅ Order ${orderId} created successfully. Cart cleared.`);
    
    // Prepare response
    const responseData = {
      orderId: order.orderId,
      total: order.total,
      subTotal: order.subTotal,
      tax: order.tax,
      timestamp: order.timestamp,
      userDetails: order.userDetails,
      items: order.cartItems,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      status: order.status
    };
    
    res.status(201).json({
      success: true,
      message: 'Order placed successfully! 🎉',
      data: responseData
    });
    
  } catch (error) {
    console.error('Error processing checkout:', error);
    res.status(500).json({
      success: false,
      error: 'Checkout failed. Please try again.',
      message: error.message
    });
  }
});

// @route   POST /api/checkout/debug-cart
// @desc    Debug cart state
// @access  Public
router.post('/debug-cart', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: 'guest' }).populate('items.productId');
    
    if (!cart) {
      return res.json({
        success: true,
        message: 'No cart found',
        data: null
      });
    }
    
    res.json({
      success: true,
      data: {
        cartId: cart._id,
        itemsCount: cart.items.length,
        items: cart.items.map(item => ({
          productId: item.productId?._id || 'null',
          name: item.productId?.name || 'null',
          quantity: item.quantity,
          price: item.price
        })),
        subTotal: cart.subTotal,
        tax: cart.tax,
        total: cart.total
      }
    });
    
  } catch (error) {
    console.error('Error debugging cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to debug cart',
      message: error.message
    });
  }
});

// @route   POST /api/checkout/force-clear-cart
// @desc    Force clear cart (for testing)
// @access  Public
router.post('/force-clear-cart', async (req, res) => {
  try {
    // Method 1: Delete the cart document
    const result = await Cart.findOneAndDelete({ userId: 'guest' });
    
    // Method 2: Or reset it to empty
    // const result = await Cart.findOneAndUpdate(
    //   { userId: 'guest' },
    //   { 
    //     items: [],
    //     subTotal: 0,
    //     tax: 0,
    //     total: 0
    //   },
    //   { new: true }
    // );
    
    if (!result) {
      return res.json({
        success: true,
        message: 'No cart found to clear'
      });
    }
    
    console.log('🛒 Cart forcefully cleared');
    
    res.json({
      success: true,
      message: 'Cart cleared successfully',
      data: {
        cleared: true,
        method: 'document_deleted'
      }
    });
    
  } catch (error) {
    console.error('Error force clearing cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to clear cart',
      message: error.message
    });
  }
});

module.exports = router;