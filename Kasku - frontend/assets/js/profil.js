document.addEventListener('DOMContentLoaded', () => {
  const btnLogout = document.getElementById('btnLogout');
  if(btnLogout) {
    btnLogout.addEventListener('click', () => {
      if(confirm('Apakah Anda yakin ingin keluar dari aplikasi?')) {
        sessionStorage.clear();
        window.location.href = 'login.html';
      }
    });
  }
});