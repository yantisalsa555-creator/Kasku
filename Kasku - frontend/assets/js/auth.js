document.addEventListener('DOMContentLoaded', () => {
  // Toggle Password
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      togglePassword.innerHTML = type === 'password' ? '<i class="bi bi-eye text-muted"></i>' : '<i class="bi bi-eye-slash text-primary"></i>';
    });
  }

  // Elemen Kotak Peringatan Login
  const loginAlert = document.getElementById('loginAlert');
  const loginAlertMessage = document.getElementById('loginAlertMessage');

  // Form Login Handler
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      // Sembunyikan alert terlebih dahulu setiap kali tombol login ditekan
      if (loginAlert) loginAlert.classList.add('d-none');

      try {
        /* 
          -- KODE JIKA NANTI TERHUBUNG KE BACKEND NODE.JS --
          const response = await fetch(`${CONFIG.BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
          });
          const result = await response.json();
          if(result.success) {
            sessionStorage.setItem('token', result.data.token);
            window.location.href = 'dashboard.html';
          } else {
            // Tampilkan pesan error dari backend
            loginAlertMessage.innerText = result.message || 'Email atau password salah!';
            loginAlert.classList.remove('d-none');
          }
        */

        // SIMULASI LOGIN OFFLINE / DEMO KELAS (KETAT):
        // Hanya mengizinkan akun yang valid di bawah ini
        const akunValid = [
          { email: 'admin@kelas.sch.id', password: '123456' },
          { email: 'siswa@kelas.sch.id', password: 'siswa123' },
          { email: 'yantisalsa555@gmail.com', password: 'rahmatganteng18' } // Tambahkan akun hasil register jika diperlukan
        ];

        // Cek kecocokan email dan password
        const userDitemukan = akunValid.find(u => u.email === email && u.password === password);

        if (userDitemukan) {
          sessionStorage.setItem('token', 'dummy-jwt-token-12345');
          window.location.href = 'dashboard.html';
        } else {
          // Jika salah, munculkan kotak peringatan merah dan cegah masuk beranda
          if (loginAlertMessage) {
            loginAlertMessage.innerText = 'Email atau password salah! Silakan periksa kembali.';
          }
          if (loginAlert) {
            loginAlert.classList.remove('d-none');
          }
        }

      } catch (err) {
        console.error('Error login:', err);
        if (loginAlertMessage) {
          loginAlertMessage.innerText = 'Terjadi kesalahan koneksi ke server backend.';
        }
        if (loginAlert) {
          loginAlert.classList.remove('d-none');
        }
      }
    });
  }

  // Form Register Handler
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('regEmail').value;
      const password = document.getElementById('regPassword').value;
      const confirmPassword = document.getElementById('confirmPassword').value;

      if (password !== confirmPassword) {
        document.getElementById('errorMsg').style.display = 'block';
        document.getElementById('errorMsg').innerText = 'Konfirmasi password tidak cocok.';
        return;
      }

      alert('Registrasi berhasil! Silakan login.');
      window.location.href = 'login.html';
    });
  }
});