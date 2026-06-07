const User = require('../models/User');
const Settings = require('../models/Settings');
const Transaction = require('../models/Transaction');

exports.requestWithdrawal = async (req, res) => {
  const { amount, walletType } = req.body; // walletType must be either 'main' or 'referral'
  try {
    const user = await User.findById(req.user.id);
    const systemSettings = await Settings.findOne() || { minTaskWithdraw: 5000, minRefWithdraw: 4000 };

    if (walletType === 'main') {
      if (amount < systemSettings.minTaskWithdraw) {
        return res.status(400).json({ message: `Minimum task cashout is ₦${systemSettings.minTaskWithdraw}` });
      }
      if (user.balance < amount) return res.status(400).json({ message: 'Insufficient Main Wallet balance' });
      
      user.balance -= amount;
    } else if (walletType === 'referral') {
      if (amount < systemSettings.minRefWithdraw) {
        return res.status(400).json({ message: `Minimum referral cashout is ₦${systemSettings.minRefWithdraw}` });
      }
      if (user.referralBalance < amount) return res.status(400).json({ message: 'Insufficient Referral Wallet balance' });
      
      user.referralBalance -= amount;
    } else {
      return res.status(400).json({ message: 'Invalid wallet selection parameter' });
    }

    await user.save();

    await Transaction.create({
      userId: user._id,
      amount: amount,
      type: 'withdrawal',
      status: 'pending' // Admin approval screen required
    });

    res.json({ message: 'Cashout request routed to admin queue.', balance: user.balance, referralBalance: user.referralBalance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Leave getUserProfile and getAvailableTasks exactly how they were!
exports.getUserProfile = async (req, res) => {
  try { const user = await User.findById(req.user.id).select('-password'); res.json(user); } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.getAvailableTasks = async (req, res) => {
  try { const tasks = await require('../models/Task').find(); res.json(tasks); } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.completeTask = async (req, res) => {
  try {
    const task = await require('../models/Task').findById(req.body.taskId);
    if (!task) return res.status(404).json({ message: 'Task missing' });
    
    const user = await User.findById(req.user.id);
    user.balance += task.reward;
    await user.save(); // Now this 'await' is perfectly valid!
    
    await Transaction.create({ userId: user._id, amount: task.reward, type: 'task_complete' });
    res.json({ message: 'Task claimed!', balance: user.balance });
  } catch (e) { 
    res.status(500).json({ message: e.message }); 
  }
};

