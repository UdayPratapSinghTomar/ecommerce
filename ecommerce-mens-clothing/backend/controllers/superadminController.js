const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// Get all vendors with basic statistics
const getVendors = async (req, res) => {
  try {
    const vendors = await User.find({ role: 'vendor' }).select('-password');
    const vendorIds = vendors.map(v => v._id);

    const products = await Product.find({ vendorId: { $in: vendorIds } }).select('vendorId');
    const productIds = products.map(p => p._id);

    const orders = await Order.find({
      'products.productId': { $in: productIds },
      paymentStatus: 'paid',
    });

    const vendorStats = vendors.map(vendor => {
      const vendorProducts = products.filter(p => p.vendorId.toString() === vendor._id.toString());
      const vendorProductIds = new Set(vendorProducts.map(p => p._id.toString()));

      let totalOrders = 0;
      let totalSales = 0;

      orders.forEach(order => {
        const vendorItems = order.products.filter(item => vendorProductIds.has(item.productId.toString()));
        if (vendorItems.length > 0) {
          totalOrders += 1;
          totalSales += vendorItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        }
      });

      return {
        ...vendor.toObject(),
        totalProducts: vendorProducts.length,
        totalOrders,
        totalSales,
      };
    });

    res.json(vendorStats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get analytics for a specific vendor
const getVendorAnalytics = async (req, res) => {
  try {
    const vendorId = req.params.id;
    const vendor = await User.findById(vendorId).select('-password');

    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    const products = await Product.find({ vendorId }).select('_id');
    const productIds = products.map(p => p._id);

    const orders = await Order.find({
      'products.productId': { $in: productIds },
      paymentStatus: 'paid',
    });

    const totalRevenue = orders.reduce((sum, order) => {
      const vendorItems = order.products.filter(item => productIds.includes(item.productId));
      return sum + vendorItems.reduce((inner, item) => inner + item.price * item.quantity, 0);
    }, 0);

    const totalOrders = orders.length;
    const totalProducts = products.length;

    // Sales by last 7 days
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const salesLast7Days = orders.reduce((sum, order) => {
      if (new Date(order.createdAt) >= sevenDaysAgo) {
        const vendorItems = order.products.filter(item => productIds.includes(item.productId));
        return sum + vendorItems.reduce((inner, item) => inner + item.price * item.quantity, 0);
      }
      return sum;
    }, 0);

    res.json({
      vendor: {
        id: vendor._id,
        name: vendor.name,
        email: vendor.email,
        isApproved: vendor.isApproved,
        isBlocked: vendor.isBlocked,
      },
      totalProducts,
      totalOrders,
      totalRevenue,
      salesLast7Days,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update vendor status (block/unblock, approve)
const updateVendorStatus = async (req, res) => {
  try {
    const { isBlocked, isApproved } = req.body;
    const vendor = await User.findById(req.params.id);

    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    if (isBlocked !== undefined) vendor.isBlocked = isBlocked;
    if (isApproved !== undefined) vendor.isApproved = isApproved;

    await vendor.save();
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get overall realtime stats for the platform
const getRealtimeStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalVendors = await User.countDocuments({ role: 'vendor' });
    const totalOrders = await Order.countDocuments({ paymentStatus: 'paid' });

    const totalRevenueRes = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, revenue: { $sum: '$totalPrice' } } },
    ]);

    const totalRevenue = totalRevenueRes.length ? totalRevenueRes[0].revenue : 0;

    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const last24hOrders = await Order.countDocuments({
      paymentStatus: 'paid',
      createdAt: { $gte: last24h },
    });

    const last24hRevenueRes = await Order.aggregate([
      { $match: { paymentStatus: 'paid', createdAt: { $gte: last24h } } },
      { $group: { _id: null, revenue: { $sum: '$totalPrice' } } },
    ]);

    const last24hRevenue = last24hRevenueRes.length ? last24hRevenueRes[0].revenue : 0;

    res.json({
      totalUsers,
      totalVendors,
      totalOrders,
      totalRevenue,
      last24hOrders,
      last24hRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new superadmin user
const createSuperAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: 'superadmin',
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products by vendors
const getAllProductsByVendors = async (req, res) => {
  try {
    const products = await Product.find({})
      .populate('vendorId', 'name email')
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getVendors,
  getVendorAnalytics,
  updateVendorStatus,
  getRealtimeStats,
  createSuperAdmin,
  getAllProductsByVendors,
};
