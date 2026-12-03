// Tombol Edit Foto: ganti warna latar avatar sesuai array
function editFoto() {
    indexWarna = indexWarna + 1;
    if (indexWarna >= daftarWarna.length) {
        indexWarna = 0;
    }
    document.getElementById("avatar1").style.backgroundColor = daftarWarna[indexWarna];
    document.getElementById("avatar2").style.backgroundColor = daftarWarna[indexWarna];
}
// Tombol Selesai: simpan nama dan password ke tampilan
function simpan() {
    let nama = document.getElementById("nama").value;
    let password = document.getElementById("password").value;
    if (nama == "" || password == "") {
        alert("Nama dan Password harus diisi!");
    } else {
        kasir.nama = nama;
        kasir.password = password;
        // password ditampilkan dalam bentuk bintang
        let bintang = "";
        for (let i = 0; i < password.length; i++) {
            bintang = bintang + "*";
        }
        document.getElementById("namaKasir").innerHTML = kasir.nama;
        document.getElementById("passwordKasir").innerHTML = bintang;
        document.getElementById("nama").value = "";
        document.getElementById("password").value = "";
        alert("Profil berhasil diperbarui!");
    }
    return false; // agar halaman tidak reload
}
// Tombol Keluar
function keluar() {
    let yakin = confirm("Apakah Anda yakin ingin keluar?");
    if (yakin == true) {
        alert("Anda telah keluar.");
        window.location.href = "login.html";
    }
}