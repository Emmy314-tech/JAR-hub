const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema({
  packagePrice: { type: Number, default: 3000 },
  welcomeBonus: { type: Number, default: 400 },
  dailyTaskReward: { type: Number, default: 700 },
  referralReward: { type: Number, default: 2000 },
  minTaskWithdraw: { type: Number, default: 5000 },
  minRefWithdraw: { type: Number, default: 4000 }
});

module.exports = mongoose.model('Settings', SettingsSchema);

