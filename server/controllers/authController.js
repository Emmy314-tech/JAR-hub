const User = require('../models/User');
const Coupon = require('../models/Coupon');
const Settings = require('../models/Settings');
const Transaction = require('../models/Transaction');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.registerUser = async (req, res) => {
  const { username, email, password, couponCode, referralCode } = req.body;

  try {
    // 1. Basic duplicate account safety check
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email already registered' });

    // 2. COUPON SYSTEM VALIDATION
    const coupon = await Coupon.findOne({ couponCode: couponCode?.toUpperCase() });
    if (!coupon) return res.status(400).json({ message: 'Invalid coupon code. Purchase from an authorized vendor.' });
    if (coupon.used) return res.status(400).json({ message: 'This coupon code has already been used' });

    // 3. Fetch current system reward rates set by admin
    let systemSettings = await Settings.findOne();
    if (!systemSettings) {
      systemSettings = await Settings.create({}); // fallback default values setup
    }

    // 4. Handle Referral Tracking Verification
    let referredBy = null;
    if (referralCode) {
      const referrer = await User.findOne({ referralCode: referralCode.toUpperCase() });
      if (referrer) {
        referredBy = referrer.referralCode;
      }
    }

    // 5. Generate unique referral code for the new user
    const personalRefCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    // 6. Create the active user with their Welcome Bonus loaded into the Main Wallet
    const newUser = await User.create({
      username,
      email,
      password,
      isActive: true,
      balance: systemSettings.welcomeBonus, 
      referralCode: personalRefCode,
      referredBy
    });

    // 7. Burn the coupon code permanently
    coupon.used = true;
    coupon.usedBy = newUser._id;
    await coupon.save();

    // Log the welcome bonus receipt
    await Transaction.create({
      userId: newUser._id,
      amount: systemSettings.welcomeBonus,
      type: 'welcome_bonus'
    });

    // 8. REFERRAL SYSTEM RULES: Pay the referrer into their Referral Wallet *only* after activation complete!
    if (referredBy) {
      const actualReferrer = await User.findOne({ referralCode: referredBy });
      if (actualReferrer) {
        actualReferrer.referralBalance += systemSettings.referralReward;
        actualReferrer.totalReferrals += 1;
        await actualReferrer.save();

        // Log transaction receipt for the referrer
        await Transaction.create({
          userId: actualReferrer._id,
          amount: systemSettings.referralReward,
          type: 'referral'
        });
      }
    }

    res.status(201).json({
      _id: newUser._id,
      username: newUser.username,
      role: newUser.role,
      token: generateToken(newUser._id, newUser.role)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN CONTROL
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        role: user.role,
        token: generateToken(user._id, user.role)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

