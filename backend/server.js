require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const tenantRoutes = require('./routes/tenantRoutes');
const { closeAllConnections } = require('./config/dbManager');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tenantos_master';

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'TenantOS API', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/tenants', tenantRoutes);

// Connect master database and start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to TenantOS master database');
    app.listen(PORT, () => {
      console.log(`TenantOS server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Master database connection failed:', err);
    process.exit(1);
  });

// Graceful shutdown
process.on('SIGINT', async () => {
  await closeAllConnections();
  await mongoose.connection.close();
  process.exit(0);
});
