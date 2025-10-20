// backend/controllers/subscriptionController.js
const Subscription = require("../models/Subscription");

exports.addSubscription = async (req, res) => {
  try {
    const payload = { ...req.body, userId: req.userId };
    const sub = await Subscription.create(payload);
    res.json(sub);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getSubscriptions = async (req, res) => {
  try {
    const subs = await Subscription.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(subs);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteSubscription = async (req, res) => {
  try {
    const sub = await Subscription.findById(req.params.id);
    if (!sub) return res.status(404).json({ message: "Not found" });
    if (sub.userId.toString() !== req.userId) return res.status(403).json({ message: "Not authorized" });
    await sub.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
