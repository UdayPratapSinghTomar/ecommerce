const Product = require('../models/Product');
const Order = require('../models/Order');

// Get single vendor product
const getVendorProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      vendorId: req.user._id
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get vendor products
const getVendorProducts = async (req, res) => {
  try {
    const products = await Product.find({ vendorId: req.user._id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new product
const createProduct = async (req, res) => {
  try {
    const { title, description, price, discountPrice, category, sizes, colors, stock, images, vendorId } = req.body;

    // Validate required fields
    if (!title || !description || !price || !category || stock === undefined) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (isNaN(price) || price <= 0) {
      return res.status(400).json({ message: 'Invalid price' });
    }

    if (isNaN(stock) || stock < 0) {
      return res.status(400).json({ message: 'Invalid stock quantity' });
    }

    const productData = {
      title: title.trim(),
      description: description.trim(),
      price: parseFloat(price),
      category,
      sizes: sizes || [],
      colors: colors || [],
      stock: parseInt(stock),
      images: images || [],
      vendorId: req.user._id, // Use req.user._id instead of from body
    };

    // Add optional discount price
    if (discountPrice && !isNaN(discountPrice) && parseFloat(discountPrice) > 0) {
      productData.discountPrice = parseFloat(discountPrice);
    }

    const product = new Product(productData);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: error.message });
  }
};

// Update product
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      vendorId: req.user._id
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { title, description, price, discountPrice, category, sizes, colors, stock, images } = req.body;

    // Validate required fields if provided
    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ message: 'Title cannot be empty' });
    }
    if (description !== undefined && !description.trim()) {
      return res.status(400).json({ message: 'Description cannot be empty' });
    }
    if (price !== undefined && (isNaN(price) || price <= 0)) {
      return res.status(400).json({ message: 'Invalid price' });
    }
    if (stock !== undefined && (isNaN(stock) || stock < 0)) {
      return res.status(400).json({ message: 'Invalid stock quantity' });
    }

    // Update fields
    if (title !== undefined) product.title = title.trim();
    if (description !== undefined) product.description = description.trim();
    if (price !== undefined) product.price = parseFloat(price);
    if (category !== undefined) product.category = category;
    if (sizes !== undefined) product.sizes = sizes;
    if (colors !== undefined) product.colors = colors;
    if (stock !== undefined) product.stock = parseInt(stock);
    if (images !== undefined) product.images = images;

    // Handle discount price
    if (discountPrice !== undefined) {
      if (discountPrice && !isNaN(discountPrice) && parseFloat(discountPrice) > 0) {
        product.discountPrice = parseFloat(discountPrice);
      } else {
        product.discountPrice = undefined;
      }
    }

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: error.message });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      vendorId: req.user._id
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get vendor analytics
const getVendorAnalytics = async (req, res) => {
  try {
    const products = await Product.find({ vendorId: req.user._id }).select('_id');
    const productIds = products.map(p => p._id);

    const orders = await Order.find({
      'products.productId': { $in: productIds },
      paymentStatus: 'paid',
    });

    const totalSales = orders.reduce((sum, order) => sum + order.totalPrice, 0);
    const totalOrders = orders.length;

    const topProducts = await Product.find({ vendorId: req.user._id })
      .sort({ ratings: -1 })
      .limit(5);

    // Calculate monthly sales for the last 6 months
    const monthlySales = [];
    const currentDate = new Date();

    for (let i = 5; i >= 0; i--) {
      const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() - i + 1, 0);

      const monthOrders = orders.filter(order => {
        const orderDate = new Date(order.createdAt);
        return orderDate >= monthStart && orderDate <= monthEnd;
      });

      const monthTotal = monthOrders.reduce((sum, order) => sum + order.totalPrice, 0);

      monthlySales.push({
        month: monthStart.toLocaleString('default', { month: 'short' }),
        sales: monthTotal
      });
    }

    res.json({
      totalSales,
      totalOrders,
      topProducts,
      monthlySales,
      totalProducts: products.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get vendor orders
const getVendorOrders = async (req, res) => {
  try {
    const products = await Product.find({ vendorId: req.user._id }).select('_id');
    const productIds = products.map(p => p._id);

    const orders = await Order.find({
      'products.productId': { $in: productIds },
    }).populate('user', 'name email').sort({ createdAt: -1 });

    // Filter orders to only include products from this vendor
    const filteredOrders = orders.map(order => ({
      ...order.toObject(),
      products: order.products.filter(p => productIds.includes(p.productId.toString()))
    }));

    res.json(filteredOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getVendorProducts,
  getVendorProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getVendorAnalytics,
  getVendorOrders,
};