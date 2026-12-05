document.addEventListener('DOMContentLoaded', () => {
  let transactionType = 'pemasukan';
  let selectedCategory = 'Belanja';

  const btnPemasukan = document.getElementById('btnPemasukan');
  const btnPengeluaran = document.getElementById('btnPengeluaran');

  btnPemasukan.addEventListener('click', () => {
    transactionType = 'pemasukan';
    btnPemasukan.className = 'flex-fill btn btn-sm rounded-3 fw-medium btn-primary-custom py-2';
    btnPengeluaran.className = 'flex-fill btn btn-sm rounded-3 fw-medium text-muted py-2 bg-transparent';
  });

  btnPengeluaran.addEventListener('click', () => {
    transactionType = 'pengeluaran';
    btnPengeluaran.className = 'flex-fill btn btn-sm rounded-3 fw-medium btn-primary-custom py-2';
    btnPemasukan.className = 'flex-fill btn btn-sm rounded-3 fw-medium text-muted py-2 bg-transparent';
  });

  // Kategori selector
  const catButtons = document.querySelectorAll('.cat-btn');
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.className = 'btn btn-light w-100 py-2 small rounded-3 cat-btn');
      btn.className = 'btn btn-primary-custom w-100 py-2 small rounded-3 cat-btn active-cat';
      selectedCategory = btn.getAttribute('data-cat');
      document.getElementById('selectedCategoryLabel').innerText = selectedCategory;
    });
  });

  // Default tanggal hari ini format YYYY-MM-DD
  const dateInput = document.getElementById('transactionDate');
  if(dateInput) {
    dateInput.valueAsDate = new Date();
  }

  // Elemen Custom Modal
  const successModal = document.getElementById('customSuccessModal');
  const modalOkBtn = document.getElementById('modalOkBtn');

  // Aksi ketika tombol OK di dalam modal diklik
  if (modalOkBtn) {
    modalOkBtn.addEventListener('click', () => {
      successModal.style.display = 'none';
      window.location.href = 'dashboard.html';
    });
  }

  // Handle Submit Transaksi ke Backend API
  const form = document.getElementById('transactionForm');
  if(form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const amountRaw = document.getElementById('amount').value;
      const cleanAmount = parseFloat(amountRaw.replace(/[^0-9]/g, '')) || 0;
      const dateValue = document.getElementById('transactionDate').value;
      const notesValue = document.getElementById('notes').value;

      try {
        const response = await fetch(`${CONFIG.BASE_URL}/transactions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: notesValue || selectedCategory,
            type: transactionType,
            amount: cleanAmount,
            category: selectedCategory,
            date: dateValue || new Date().toISOString().split('T')[0]
          })
        });

        const result = await response.json();
        if(result.success) {
          // Ganti alert sukses dengan menampilkan modal kustom kita
          if (successModal) {
            successModal.style.display = 'flex';
          } else {
            // Fallback jaga-jaga jika elemen modal belum termuat
            alert('Transaksi berhasil disimpan ke database MySQL!');
            window.location.href = 'dashboard.html';
          }
        } else {
          alert('Gagal menyimpan: ' + result.message);
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan koneksi ke server backend.');
      }
    });
  }
});