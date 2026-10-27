const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Route imports
const authRoutes = require('./routes/authRoutes');
const placeRoutes = require('./routes/placeRoutes');
const agentRoutes = require('./routes/agentRoutes');
const collectionRoutes = require('./routes/collectionRoutes');
const sellRequestRoutes = require('./routes/sellRequestRoutes');
const rateRoutes = require('./routes/rateRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const chayaRoutes = require('./routes/chayaRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Standard Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health Check / API Root
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    message: 'AgroTea Market Backend API is up and running 🍃',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/places', placeRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/collections', collectionRoutes);
app.use('/api/sell-requests', sellRequestRoutes);
app.use('/api/rates', rateRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/chaya', chayaRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 AgroTea Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  console.log(`🌿 Health check at: http://localhost:${PORT}/api/health`);
});
