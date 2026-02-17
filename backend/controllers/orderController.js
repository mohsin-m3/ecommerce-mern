const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  const { orderItems, totalPrice } = req.body;

  if (orderItems.length === 0) {
    return res.status(400).json({ message: "No order items" });
  }

  const order = new Order({
    orderItems,
    user: req.user._id,
    totalPrice
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
};

exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
};
