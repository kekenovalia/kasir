document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector(".login-akun");
  const usernameInput = document.querySelector(".input-username input");
  const passwordInput = document.getElementById("password");
  const togglePasswordBtn = document.getElementById("togglePassword");

  // SVG Mata Terbuka (saat password disembunyikan)
  const eyeOpenSVG = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  `;

  // SVG Mata Dicoret (saat password ditampilkan)
  const eyeOffSVG = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
  `;

  // 1. Fitur Show / Hide Password
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener("click", function () {
      const isHidden = passwordInput.getAttribute("type") === "password";

      passwordInput.setAttribute("type", isHidden ? "text" : "password");
      togglePasswordBtn.innerHTML = isHidden ? eyeOffSVG : eyeOpenSVG;
    });
  }

  // 2. Validasi Sederhana saat Submit Form
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const usernameValue = usernameInput.value.trim();
      const passwordValue = passwordInput.value.trim();

      if (!usernameValue && !passwordValue) {
        alert("Username dan Password tidak boleh kosong!");
        usernameInput.focus();
        return;
      }

      if (!usernameValue) {
        alert("Silakan masukkan Username terlebih dahulu!");
        usernameInput.focus();
        return;
      }

      if (!passwordValue) {
        alert("Silakan masukkan Password terlebih dahulu!");
        passwordInput.focus();
        return;
      }

      // Lanjutkan ke halaman beranda.html jika kedua kolom sudah terisi
      alert("Login berhasil! Selamat datang, " + usernameValue);
      window.location.href = "beranda.html";
    });
  }
});