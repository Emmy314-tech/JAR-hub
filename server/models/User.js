const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  isActive: { type: Boolean, default: false }, // User must use a coupon to activate!
  
  // WALLET SYSTEM (Separated)
  balance: { type: Number, default: 0 },         // Daily task earnings (Main Wallet)
  referralBalance: { type: Number, default: 0 }, // Referral earnings only (Referral Wallet)
  
  // REFERRAL TRACKING
  referralCode: { type: String, unique: true },
  referredBy: { type: String, default: null },   // Tracks who invited this user
  totalReferrals: { type: Number, default: 0 },
  
  createdAt: { type: Date, default: Date.now }
});

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);

