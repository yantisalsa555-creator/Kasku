document.addEventListener('DOMContentLoaded', async () => {
  let allTransactions = [];
  const container = document.getElementById('fullTransactionList');

  async function fetchTransactions() {
    try {
      const response = await fetch(`${CONFIG.BASE_URL}/transactions`);
      const result = await response.json();
      if(result.success) {
        allTransactions = result.data;
        renderList(allTransactions);
      }
    } catch (error) {
      console.error('Gagal mengambil riwayat:', error);
    }
  }

  function renderList(data) {
    if(!container) return;
    if(data.length === 0) {
      container.innerHTML = `<p class="text-center text-muted small py-4">Belum ada riwayat transaksi.</p>`;
      return;
    }
    container.innerHTML = data.map(t => {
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

  await fetchTransactions();

  // Filter Tombol
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('btn-primary-custom', 'active');
        b.classList.add('btn-light');
      });
      btn.classList.add('btn-primary-custom', 'active');
      btn.classList.remove('btn-light');

      const filter = btn.getAttribute('data-filter');
      if(filter === 'all') {
        renderList(allTransactions);
      } else {
        renderList(allTransactions.filter(t => t.type === filter));
      }
    });
  });

  // Pencarian
  const searchInput = document.getElementById('searchTransaction');
  if(searchInput) {
    searchInput.addEventListener('input', (e) => {
      const keyword = e.target.value.toLowerCase();
      const filtered = allTransactions.filter(t => t.title.toLowerCase().includes(keyword) || t.category.toLowerCase().includes(keyword));
      renderList(filtered);
    });
  }
});