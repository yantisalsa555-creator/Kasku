const express = require('express');
const cors = require('cors');

const transactionRoutes = require('./routes/transaction.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const authRoutes = require('./routes/auth.routes'); // Pindahkan ke atas

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/transactions', transactionRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api', authRoutes); // Daftarkan auth routes di sini

// Root route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Selamat datang di API Backend KasKu (Kas Kelas) 🚀'
  });
});

// Error handling middleware 404 (Harus ditaruh di paling bawah setelah semua rute)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint API tidak ditemukan.'
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server Backend Kasku berjalan di port ${PORT}`);
});