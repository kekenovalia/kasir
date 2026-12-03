// Data mati (statis) menu jus menggunakan Array of Object (Modul 10)
let daftarJus = [
    { nama: "Jus Jambu", harga: "Rp. 13.000", gambar: "jambu.jpeg" },
    { nama: "Jus Melon", harga: "Rp. 13.000", gambar: "melon.jpeg" },
    { nama: "Jus Tomat", harga: "Rp. 11.000", gambar: "tonas.jpeg" },
    { nama: "Jus Mangga", harga: "Rp. 15.000", gambar: "mangga.jpeg" },
    { nama: "Jus Sirna", harga: "Rp. 16.000", gambar: "sirna.jpeg" },
    { nama: "Jus Nasir", harga: "Rp. 17.000", gambar: "nasir.jpeg" }
];

// Mengambil wadah grid produk menggunakan DOM (Modul 11)
let wadahProduk = document.getElementById("daftar-produk");

// Menampilkan setiap data jus ke HTML menggunakan perulangan forEach (Modul 10)
daftarJus.forEach(function(item) {
    wadahProduk.innerHTML +=
        '<div class="produk-card">' +
            '<img src="' + item.gambar + '" alt="' + item.nama + '">' +
            '<h3>' + item.nama + '</h3>' +
            '<p>' + item.harga + '</p>' +
        '</div>';
});

// Fungsi tombol sederhana menggunakan alert (Modul 9)
function aksiPrint() {
    alert("Mencetak struk pesanan...");
}
function aksiSelesai() {
    alert("Transaksi selesai!");
    window.open("beranda.html", "_self");
}