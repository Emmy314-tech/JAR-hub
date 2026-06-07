const User = require('../models/User');
const Task = require('../models/Task');
const Coupon = require('../models/Coupon');
const Settings = require('../models/Settings');
const Transaction = require('../models/Transaction');

// 1. Generate unique activation tokens (Coupons)
exports.generateCoupons = async (req, res) => {
  const { count, amountPaid } = req.body; // e.g., generate 50 codes
  try {
    const createdCoupons = [];
    for (let i = 0; i < count; i++) {
      // Generate unique random string prefixing 'JAR-'
      const uniqueCode = 'JAR-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      
      const coupon = await Coupon.create({
        couponCode: uniqueCode,
        amountPaid: amountPaid || 3000
      });
      createdCoupons.push(coupon.couponCode);
    }
    res.status(201).json({ message: `${count} Coupons generated successfully.`, coupons: createdCoupons });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Dynamically modify global platform rules, rewards, and pricing packages
exports.updateSystemSettings = async (req, res) => {
  const { packagePrice, welcomeBonus, dailyTaskReward, referralReward, minTaskWithdraw, minRefWithdraw } = req.body;
  try {
    let config = await Settings.findOne();
    if (!config) config = new Settings();

    if (packagePrice) config.packagePrice = packagePrice;
    if (welcomeBonus) config.welcomeBonus = welcomeBonus;
    if (dailyTaskReward) config.dailyTaskReward = dailyTaskReward;
    if (referralReward) config.referralReward = referralReward;
    if (minTaskWithdraw) config.minTaskWithdraw = minTaskWithdraw;
    if (minRefWithdraw) config.minRefWithdraw = minRefWithdraw;

    await config.save();
    res.json({ message: 'Platform config parameters updated instantly.', settings: config });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Keep old operations intact
exports.getSystemAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const pendingWithdrawals = await Transaction.find({ type: 'withdrawal', status: 'pending' }).populate('userId', 'username email');
    res.json({ totalUsers, pendingWithdrawals });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.createNewTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ message: 'Task deployed', task });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.approveSystemWithdrawal = async (req, res) => {
  try {
    const tx = await Transaction.findById(req.body.transactionId);
    if(tx) { tx.status = 'completed'; await tx.save(); }
    res.json({ message: 'Payout approved.' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

