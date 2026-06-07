import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 1. PUBLIC IMPORTS
import Landing from './components/Landing';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import Faq from './components/Faq';
import Contact from './components/Contact';
import TermsPrivacy from './components/TermsPrivacy';

// 2. USER CORE IMPORTS
import Dashboard from './components/Dashboard';
import Wallet from './components/Wallet';
import Tasks from './components/Tasks';
import Withdraw from './components/Withdraw';
import Referrals from './components/Referrals';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import Transactions from './components/Transactions';
import Activate from './components/Activate';

// 3. SPECIALIZED USER MODULES IMPORTS
import Vtu from './components/services/Vtu';
import Giftcards from './components/services/Giftcards';
import Deposit from './components/services/Deposit';
import Learn from './components/learning/Learn';
import Games from './components/games/Games';

// 4. ADMIN PLATFORM IMPORTS
import AdminDashboard from './components/admin/AdminDashboard';
import UsersMgmt from './components/admin/UsersMgmt';
import PlansMgmt from './components/admin/PlansMgmt';
import TasksMgmt from './components/admin/TasksMgmt';
import CouponsMgmt from './components/admin/CouponsMgmt';
import WithdrawalsMgmt from './components/admin/WithdrawalsMgmt';
import Reports from './components/admin/Reports';

function App() {
  return (
    <Router>
      <Routes>
        {/* ==========================================
            🌍 PUBLIC INTERFACES (PRE-AUTHENTICATION)
           ========================================== */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<TermsPrivacy />} />
        <Route path="/privacy" element={<TermsPrivacy />} />

        {/* ==========================================
            👤 PROTECTED USER ARCHITECTURE (POST-LOGIN)
           ========================================== */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/referrals" element={<Referrals />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/activate" element={<Activate />} />

        {/* 📱 USER SERVICES SUB-ROUTES */}
        <Route path="/services/vtu" element={<Vtu />} />
        <Route path="/services/giftcards" element={<Giftcards />} />
        <Route path="/services/deposit" element={<Deposit />} />

        {/* 📚 LEARNING MODULE */}
        <Route path="/learn" element={<Learn />} />

        {/* 🎮 ENTERTAINMENT PORTAL */}
        <Route path="/games" element={<Games />} />

        {/* ==========================================
            🛠️ PROTECTED ADMIN COMMAND DECK ARCHITECTURE
           ========================================== */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UsersMgmt />} />
        <Route path="/admin/plans" element={<PlansMgmt />} />
        <Route path="/admin/tasks" element={<TasksMgmt />} />
        <Route path="/admin/coupons" element={<CouponsMgmt />} />
        <Route path="/admin/withdrawals" element={<WithdrawalsMgmt />} />
        <Route path="/admin/reports" element={<Reports />} />
      </Routes>
    </Router>
  );
}

export default App;

