// Data Menu Jus menggunakan Array of Object (Modul 10)
const dataJus = [
    { nama: "Jus Jambu", harga: "Rp. 13.000", kategori: "Original", gambar: "jambu.jpeg" },
    { nama: "Jus Melon", harga: "Rp. 13.000", kategori: "Original", gambar: "melon.jpeg" },
    { nama: "Jus Tomat", harga: "Rp. 11.000", kategori: "Original", gambar: "tonas.jpeg" },
    { nama: "Jus Nanas", harga: "Rp. 11.000", kategori: "Original", gambar: "nanas.jpeg" },
    { nama: "Jus Alpukat", harga: "Rp. 15.000", kategori: "Original", gambar: "alpukat.jpeg" },
    { nama: "Jus Mangga", harga: "Rp. 15.000", kategori: "Original", gambar: "mangga.jpeg" },
    { nama: "Jus Sirna", harga: "Rp. 16.000", kategori: "Poligami", gambar: "sirna.jpeg" },
    { nama: "Jus Nasir", harga: "Rp. 17.000", kategori: "Poligami", gambar: "nasir.jpeg" },
    { nama: "Jus Tomas", harga: "Rp. 15.000", kategori: "Poligami", gambar: "tonas.jpeg" },
    { nama: "Jus Sirly", harga: "Rp. 17.000", kategori: "Poligami", gambar: "sirly.jpeg" }
];

// Mengambil elemen HTML dengan DOM (Modul 11)
const wadahMenu = document.getElementById("daftarMenu");
const inputCari = document.getElementById("inputCari");
const btnSemua = document.getElementById("btnSemua");
const btnOriginal = document.getElementById("btnOriginal");
const btnPoligami = document.getElementById("btnPoligami");

let kategoriAktif = "Semua";

// Fungsi untuk menampilkan daftar kartu jus ke dalam HTML
function tampilkanMenu() {
    wadahMenu.innerHTML = "";
    const kataKunci = inputCari.value.toLowerCase();

    // Perulangan forEach (Modul 10) dan Percabangan if (Modul 9)
    dataJus.forEach(function(item) {
        const cocokKategori = (kategoriAktif === "Semua") || (item.kategori === kategoriAktif);
        const cocokNama = item.nama.toLowerCase().indexOf(kataKunci) !== -1;

        if (cocokKategori && cocokNama) {
            const kartu = document.createElement("div");
            kartu.className = "card-jus";

            kartu.innerHTML =
                '<img src="' + item.gambar + '" alt="' + item.nama + '">' +
                '<h3>' + item.nama + '</h3>' +
                '<p>' + item.harga + '</p>';

            // Event klik pada kartu menu (Modul 11)
            kartu.addEventListener("click", function() {
                if (item.nama === "Jus Jambu") {
                    // Pindah ke halaman beranda 2 jika yang diklik adalah Jus Jambu
                    window.location.href = "beranda2.html";
                } else {
                    alert("Anda memilih: " + item.nama + " (" + item.harga + ")");
                }
            });

            wadahMenu.appendChild(kartu);
        }
    });
}

// Fungsi mengubah tombol kategori yang aktif
function ubahKategori(kategoriBaru, tombolAktif) {
    kategoriAktif = kategoriBaru;

    btnSemua.classList.remove("aktif");
    btnOriginal.classList.remove("aktif");
    btnPoligami.classList.remove("aktif");

    tombolAktif.classList.add("aktif");
    tampilkanMenu();
}

// Event Listener tombol filter & kolom pencarian (Modul 11)
btnSemua.addEventListener("click", function() {
    ubahKategori("Semua", btnSemua);
});

btnOriginal.addEventListener("click", function() {
    ubahKategori("Original", btnOriginal);
});

btnPoligami.addEventListener("click", function() {
    ubahKategori("Poligami", btnPoligami);
});

inputCari.addEventListener("keyup", function() {
    tampilkanMenu();
});

// Tampilkan semua menu saat halaman pertama kali dibuka
tampilkanMenu();