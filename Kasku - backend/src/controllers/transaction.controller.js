const db = require('../config/db');

const validCategories = ['Pendidikan', 'Makan', 'Belanja', 'Lainnya'];

// 1. Ambil Seluruh Transaksi
const getAllTransactions = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM transactions ORDER BY date DESC, id DESC');
    res.status(200).json({
      success: true,
      message: 'Berhasil mengambil seluruh data transaksi.',
      data: rows
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Ambil Detail Transaksi Berdasarkan ID
const getTransactionById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM transactions WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan.' });
    }

    res.status(200).json({
      success: true,
      message: 'Berhasil mengambil detail transaksi.',
      data: rows[0]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Tambah Transaksi Baru
const createTransaction = async (req, res) => {
  try {
    const { title, type, amount, category, date, notes } = req.body;
    const transactionTitle = title || notes;

    // Validasi input
    if (!transactionTitle || !type || amount === undefined || !category || !date) {
      return res.status(400).json({ success: false, message: 'Semua kolom wajib diisi.' });
    }

    const lowerType = type.toLowerCase();
    if (!['pemasukan', 'pengeluaran'].includes(lowerType)) {
      return res.status(400).json({ success: false, message: 'Jenis transaksi harus pemasukan atau pengeluaran.' });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({ success: false, message: 'Nominal transaksi harus berupa angka positif.' });
    }

    if (!validCategories.includes(category)) {
      return res.status(400).json({ success: false, message: 'Kategori tidak valid.' });
    }

    const query = 'INSERT INTO transactions (title, type, amount, category, date) VALUES (?, ?, ?, ?, ?)';
    const [result] = await db.query(query, [transactionTitle, lowerType, amount, category, date]);

    const [newTransaction] = await db.query('SELECT * FROM transactions WHERE id = ?', [result.insertId]);

    res.status(201).json({
      success: true,
      message: 'Transaksi berhasil ditambahkan.',
      data: newTransaction[0]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. Update Transaksi
const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, type, amount, category, date, notes } = req.body;
    const transactionTitle = title || notes;

    const [existing] = await db.query('SELECT * FROM transactions WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan.' });
    }

    if (amount !== undefined && Number(amount) <= 0) {
      return res.status(400).json({ success: false, message: 'Nominal transaksi harus berupa angka positif.' });
    }

    const query = 'UPDATE transactions SET title = ?, type = ?, amount = ?, category = ?, date = ? WHERE id = ?';
    await db.query(query, [
      transactionTitle || existing[0].title,
      type ? type.toLowerCase() : existing[0].type,
      amount !== undefined ? amount : existing[0].amount,
      category || existing[0].category,
      date || existing[0].date,
      id
    ]);

    const [updated] = await db.query('SELECT * FROM transactions WHERE id = ?', [id]);

    res.status(200).json({
      success: true,
      message: 'Transaksi berhasil diperbarui.',
      data: updated[0]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5. Hapus Transaksi
const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await db.query('SELECT * FROM transactions WHERE id = ?', [id]);
    
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan.' });
    }

    await db.query('DELETE FROM transactions WHERE id = ?', [id]);

    res.status(200).json({
      success: true,
      message: 'Transaksi berhasil dihapus.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction
};