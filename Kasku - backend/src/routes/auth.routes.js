const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Sesuaikan jalur koneksi database

// 1. Endpoint Register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Semua kolom harus diisi!' });
  }

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Kesalahan pada database.' });
    }

    if (results.length > 0) {
      return res.status(400).json({ success: false, message: 'Email sudah terdaftar!' });
    }

    const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    db.query(query, [name, email, password], (err, result) => {
      if (err) {
        return res.status(500).json({ success: false, message: 'Gagal mendaftarkan akun.' });
      }

      return res.status(201).json({
        success: true,
        message: 'Registrasi berhasil!'
      });
    });
  });
});

// 2. Endpoint Login (Penting agar halaman login & akun demo bisa masuk)
router.post('/login', async (req, res) => {
  const { email, password } = req.body; // Catatan: variabel 'email' di sini menerima nilai dari input 'Email atau username'

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email dan password harus diisi!' });
  }

  // Cek apakah data user cocok berdasarkan email (atau bisa disesuaikan dengan kolom username jika ada)
  const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
  db.query(query, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Kesalahan pada database.' });
    }

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: 'Email atau password salah!' });
    }

    return res.status(200).json({
      success: true,
      message: 'Login berhasil!',
      user: {
        id: results[0].id,
        name: results[0].name,
        email: results[0].email
      }
    });
  });
});

module.exports = router;