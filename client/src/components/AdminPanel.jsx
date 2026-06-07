import React, { useState } from 'react';
import API from '../api';

export default function AdminPanel() {
  const [amount, setAmount] = useState(10);
  const [generatedCodes, setGeneratedCodes] = useState([]);

  const handleGenerate = async () => {
    try {
      const res = await API.post('/admin/generate-coupons', { count: Number(amount) });
      setGeneratedCodes(res.data.codes);
    } catch (err) {
      alert('Error generating codes');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>JAR Hub Admin Control Deck</h2>
      <hr />
      
      <div style={{ marginTop: '20px', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
        <h3>Bulk Coupon Code Generator</h3>
        <label>How many registration codes to generate? </label>
        <input type="number" value={amount} onChange={e => setAmount(e.target.value)} style={{ width: '60px', padding: '5px', marginRight: '10px' }} />
        <button onClick={handleGenerate} style={{ padding: '6px 15px', background: '#343a40', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Generate Codes</button>
        
        {generatedCodes.length > 0 && (
          <div style={{ marginTop: '15px' }}>
            <h4>Generated Codes (Copy & send to your WhatsApp Vendors):</h4>
            <textarea readOnly value={generatedCodes.join('\n')} style={{ width: '100%', height: '150px', padding: '10px' }} />
          </div>
        )}
      </div>
    </div>
  );
}

