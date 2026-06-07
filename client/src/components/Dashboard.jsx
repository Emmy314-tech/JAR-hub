import React, { useState, useEffect } from 'react';
import API from '../api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Fetch profile and active tasks simultaneously 
    API.get('/user/profile').then(res => setUser(res.data)).catch(err => console.log(err));
    API.get('/user/tasks').then(res => setTasks(res.data)).catch(err => console.log(err));
  }, []);

  const claimTask = async (taskId) => {
    try {
      const res = await API.post('/user/complete-task', { taskId });
      setMessage(`Success! ${res.data.message}`);
      setUser({ ...user, balance: res.data.balance }); // Instantly adjust wallet on screen!
    } catch (err) {
      setMessage(err.response?.data?.message || 'Task claim failed');
    }
  };

  if (!user) return <p style={{ padding: '20px', fontFamily: 'sans-serif' }}>Loading Dashboard Infrastructure...</p>;

  return (
    <div style={{ maxWidtH: '600px', margin: '20px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Welcome Back, {user.username}!</h2>
      {message && <p style={{ background: '#eee', padding: '10px', color: 'blue' }}>{message}</p>}
      
      {/* SEPARATED AUTOMATED WALLETS MATRICES */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ flex: 1, padding: '15px', background: '#e3f2fd', borderRadius: '8px' }}>
          <h4>Main Wallet (Tasks)</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>₦{user.balance}</p>
        </div>
        <div style={{ flex: 1, padding: '15px', background: '#e8f5e9', borderRadius: '8px' }}>
          <h4>Referral Wallet</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>₦{user.referralBalance}</p>
        </div>
      </div>

      {/* CUSTOM AUTOMATED REFERRAL LINK */}
      <div style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginBottom: '30px' }}>
        <h4>Your Referral Link (₦2,000 Per Activate)</h4>
        <input type="text" readOnly value={`${window.location.origin}/register?ref=${user.username}`} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} onClick={(e) => { e.target.select(); alert('Link copied!'); }} />
      </div>

      {/* AVAILABLE TASKS LAYER */}
      <h3>Daily Monetization Tasks</h3>
      {tasks.map(task => (
        <div key={task._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', alignItems: 'center' }}>
          <div>
            <strong>{task.title}</strong>
            <p style={{ margin: 0, color: 'green', fontSize: '14px' }}>Reward: ₦{task.reward}</p>
          </div>
          <button onClick={() => claimTask(task._id)} style={{ padding: '6px 12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Complete</button>
        </div>
      ))}
    </div>
  );
}

