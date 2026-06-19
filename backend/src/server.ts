import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import enquiryRoutes from './routes/enquiry.routes';
import { errorHandler } from './middleware/error';

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Enable CORS and JSON body parser
app.use(cors());
app.use(express.json());

// Main enquiry route mounted at /api
app.use('/api', enquiryRoutes);

// Simple API status check
app.get('/api/status', (req, res) => {
  res.status(200).json({ success: true, message: 'API is running' });
});

// Centralized error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
