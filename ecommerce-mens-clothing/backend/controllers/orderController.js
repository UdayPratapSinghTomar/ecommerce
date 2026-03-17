const Order = require('../models/Order');
const Product = require('../models/Product');
const Razorpay = require('razorpay');
const crypto = require('crypto');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create order
const createOrder = async (req, res) => {
  try {
    const { products, shippingAddress, paymentMethod } = req.body;
    const userId = req.user.id;

    let totalPrice = 0;
    const orderProducts = [];

    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.title}` });
      }

      orderProducts.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.discountPrice || product.price,
      });

      totalPrice += (product.discountPrice || product.price) * item.quantity;

      // Update stock
      product.stock -= item.quantity;
      await product.save();
    }

    const order = await Order.create({
      userId,
      products: orderProducts,
      totalPrice,
      shippingAddress,
      paymentMethod,
      razorpayOrder: paymentMethod === 'razorpay' ? {
        id: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
      } : undefined,
    });

    if (paymentMethod === 'razorpay') {
      const options = {
        amount: totalPrice * 100, // Razorpay expects amount in paisa
        currency: 'INR',
        receipt: `order_${order._id}`,
      };

      const razorpayOrder = await razorpay.orders.create(options);

      res.json({ order, razorpayOrder });
    } else {
      res.status(201).json(order);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user orders
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .populate('products.productId')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get vendor orders
const getVendorOrders = async (req, res) => {
  try {
    const products = await Product.find({ vendorId: req.user.id }).select('_id');
    const productIds = products.map(p => p._id);

    const orders = await Order.find({
      'products.productId': { $in: productIds },
    }).populate('products.productId').populate('userId', 'name email');

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all orders (admin)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('products.productId')
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if vendor owns the products in the order
    if (req.user.role === 'vendor') {
      const products = await Product.find({ vendorId: req.user.id }).select('_id');
      const productIds = products.map(p => p._id);
      const hasVendorProduct = order.products.some(p => productIds.includes(p.productId));

      if (!hasVendorProduct) {
        return res.status(403).json({ message: 'Not authorized' });
      }
    }

    order.orderStatus = status;
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify Razorpay payment
const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      const order = await Order.findOneAndUpdate(
        { 'razorpayOrder.id': razorpay_order_id },
        { paymentStatus: 'paid' },
        { new: true }
      );

      res.json({ message: 'Payment verified successfully', order });
    } else {
      res.status(400).json({ message: 'Payment verification failed' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getVendorOrders,
  getAllOrders,
  updateOrderStatus,
  verifyPayment,
};