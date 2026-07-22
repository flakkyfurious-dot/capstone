import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res, next) => {
  try {
    const { items, shipping } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order must include at least one item" });
    }

    let total = 0;
    const resolvedItems = [];

    // Validate stock and build line items before touching the database.
    for (const item of items) {
      const product = await Product.findById(item.id);
      if (!product) {
        return res.status(400).json({ message: `Product ${item.id} not found` });
      }
      if (item.quantity < 1 || item.quantity > product.stock) {
        return res.status(400).json({
          message: `Only ${product.stock} left of "${product.name}"`,
        });
      }
      total += product.price * item.quantity;
      resolvedItems.push({ product: product._id, name: product.name, price: product.price, quantity: item.quantity });
    }

    // Decrement stock for each product now that everything checked out.
    await Promise.all(
      resolvedItems.map((item) =>
        Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
      )
    );

    const order = await Order.create({
      user: req.user ? req.user._id : null,
      items: resolvedItems,
      shipping,
      total: Number(total.toFixed(2)),
    });

    res.status(201).json(order.toJSON());
  } catch (err) {
    next(err);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  } catch (err) {
    return res.status(404).json({ message: "Order not found" });
  }
};
