const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes'); // 1. Import admin paths

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes); // 2. Hook up admin paths

app.get('/', (req, res) => {
  res.send('JAR Hub Backend Server is running on Termux!');
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));









