const db = require('../config/db');

const getDashboardSummary = async (req, res) => {
  try {
    // Total Pemasukan
    const [pemasukanRows] = await db.query(
      "SELECT COALESCE(SUM(amount), 0) AS total_pemasukan FROM transactions WHERE type = 'pemasukan'"
    );
    const total_pemasukan = Number(pemasukanRows[0].total_pemasukan);

    // Total Pengeluaran
    const [pengeluaranRows] = await db.query(
      "SELECT COALESCE(SUM(amount), 0) AS total_pengeluaran FROM transactions WHERE type = 'pengeluaran'"
    );
    const total_pengeluaran = Number(pengeluaranRows[0].total_pengeluaran);

    // Saldo Akhir = Pemasukan - Pengeluaran
    const total_saldo = total_pemasukan - total_pengeluaran;

    // Jumlah Transaksi
    const [countRows] = await db.query('SELECT COUNT(*) AS total_count FROM transactions');
    const jumlah_transaksi = countRows[0].total_count;

    // Transaksi Terbaru (Limit 5)
    const [recentRows] = await db.query(
      'SELECT * FROM transactions ORDER BY date DESC, id DESC LIMIT 5'
    );

    res.status(200).json({
      success: true,
      message: 'Data dashboard berhasil diambil.',
      data: {
        total_saldo,
        total_pemasukan,
        total_pengeluaran,
        jumlah_transaksi,
        recent_transactions: recentRows
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDashboardSummary };