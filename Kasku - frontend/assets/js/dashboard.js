document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await fetch(`${CONFIG.BASE_URL}/dashboard`);
    const result = await response.json();

    if(result.success) {
      const data = result.data;
      
      document.getElementById('totalSaldo').innerText = `Rp ${data.total_saldo.toLocaleString('id-ID')}`;
      document.getElementById('totalPemasukan').innerText = `Rp ${data.total_pemasukan.toLocaleString('id-ID')}`;
      document.getElementById('totalPengeluaran').innerText = `Rp ${data.total_pengeluaran.toLocaleString('id-ID')}`;

      const listContainer = document.getElementById('recentTransactionsList');
      if (listContainer) {
        if(data.recent_transactions.length === 0) {
          listContainer.innerHTML = `<p class="text-muted small text-center">Belum ada transaksi.</p>`;
          return;
        }

        listContainer.innerHTML = data.recent_transactions.map(t => {
          // Format tanggal dari database
          const formattedDate = new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
          return `
            <div class="card border-0 bg-light p-3 rounded-4 shadow-sm" style="cursor: pointer;" onclick="window.location.href='detail-transaksi.html?id=${t.id}'">
              <div class="d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center gap-3">
                  <div class="rounded-3 d-flex justify-content-center align-items-center ${t.type === 'pemasukan' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'}" style="width: 40px; height: 40px;">
                    <i class="bi ${t.type === 'pemasukan' ? 'bi-arrow-down-left' : 'bi-arrow-up-right'}"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold text-navy mb-0 small">${t.title}</h6>
                    <small class="text-muted" style="font-size: 11px;">${formattedDate} · ${t.category}</small>
                  </div>
                </div>
                <span class="fw-bold ${t.type === 'pemasukan' ? 'text-success' : 'text-danger'} small">
                  ${t.type === 'pemasukan' ? '+' : '-'} Rp ${Number(t.amount).toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          `;
        }).join('');
      }
    }
  } catch (error) {
    console.error('Gagal memuat data dashboard:', error);
  }
});