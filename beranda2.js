// 1. ARRAY OF OBJECT DATA MENU JUS (Modul 10)
const daftarJus = [
    {
        id: 1,
        nama: "Jus Jambu",
        harga: 13000,
        kategori: "Original",
        gambar: "jambu.jpeg"
    },
    {
        id: 2,
        nama: "Jus Melon",
        harga: 13000,
        kategori: "Original",
        gambar: "melon.jpeg"
    },
    {
        id: 3,
        nama: "Jus Tomat",
        harga: 11000,
        kategori: "Original",
        gambar: "tonas.jpeg"
    },
    {
        id: 4,
        nama: "Jus Mangga",
        harga: 15000,
        kategori: "Original",
        gambar: "mangga.jpeg"
    },
    {
        id: 5,
        nama: "Jus Sirna",
        harga: 16000,
        kategori: "Poligami",
        gambar: "sirna.jpeg"
    },
    {
        id: 6,
        nama: "Jus Nasir",
        harga: 17000,
        kategori: "Poligami",
        gambar: "nasir.jpeg"
    }
];

// 2. VARIABEL STATUS APLIKASI (Modul 9)
let kategoriAktif = "Semua";
let metodeBayar = "Tunai";

// Array keranjang pesanan (maksimal 3 slot sesuai tampilan)
let keranjang = [
    {
        nama: "Jus Jambu",
        harga: 13000,
        jumlah: 1,
        es: "Normal ice",
        gula: "Normal sugar",
        skm: "SKM"
    }
];

// Fungsi pembantu format Rupiah
function formatRupiah(angka) {
    return "Rp. " + angka.toLocaleString("id-ID");
}

// 3. MENAMPILKAN KATALOG MENU KE HTML DOM (Modul 10 & 11)
function tampilkanMenu() {
    const wadahMenu = document.getElementById("daftarMenu");
    const kataKunci = document.getElementById("inputCari").value.toLowerCase();
    wadahMenu.innerHTML = "";

    // Perulangan forEach pada Array of Object (Modul 10)
    daftarJus.forEach(function (item) {
        // Percabangan if untuk filter kategori & pencarian (Modul 9)
        let cocokKategori = (kategoriAktif === "Semua" || item.kategori === kategoriAktif);
        let cocokCari = item.nama.toLowerCase().includes(kataKunci);

        if (cocokKategori && cocokCari) {
            wadahMenu.innerHTML += `
                <div class="menu-card" onclick="tambahKePesanan(${item.id})">
                    <img src="${item.gambar}" alt="${item.nama}">
                    <h3>${item.nama}</h3>
                    <p>${formatRupiah(item.harga)}</p>
                </div>
            `;
        }
    });
}

// Fungsi Filter Kategori
function filterKategori(kategori) {
    kategoriAktif = kategori;

    // Mengubah class active pada tombol kategori menggunakan DOM (Modul 11)
    document.getElementById("btnSemua").className = "cat-btn";
    document.getElementById("btnOriginal").className = "cat-btn";
    document.getElementById("btnPoligami").className = "cat-btn";

    if (kategori === "Semua") {
        document.getElementById("btnSemua").className = "cat-btn active";
    } else if (kategori === "Original") {
        document.getElementById("btnOriginal").className = "cat-btn active";
    } else if (kategori === "Poligami") {
        document.getElementById("btnPoligami").className = "cat-btn active";
    }

    tampilkanMenu();
}

// Fungsi Pencarian Real-time
function cariMenu() {
    tampilkanMenu();
}

// 4. MENAMBAH ITEM KE SLOT PESANAN KANAN
function tambahKePesanan(idJus) {
    let jusDipilih = null;

    // Mencari data jus berdasarkan id menggunakan perulangan for (Modul 9)
    for (let i = 0; i < daftarJus.length; i++) {
        if (daftarJus[i].id === idJus) {
            jusDipilih = daftarJus[i];
            break;
        }
    }

    if (jusDipilih !== null) {
        // Cek apakah jus sudah ada di keranjang
        let sudahAda = false;
        for (let j = 0; j < keranjang.length; j++) {
            if (keranjang[j].nama === jusDipilih.nama) {
                keranjang[j].jumlah += 1;
                sudahAda = true;
                break;
            }
        }

        // Jika belum ada, tambahkan ke slot jika masih kurang dari 3 slot
        if (!sudahAda) {
            if (keranjang.length < 3) {
                keranjang.push({
                    nama: jusDipilih.nama,
                    harga: jusDipilih.harga,
                    jumlah: 1,
                    es: "Normal ice",
                    gula: "Normal sugar",
                    skm: "SKM"
                });
            } else {
                alert("Maksimal 3 jenis menu dalam 1 tampilan pesanan!");
            }
        }
    }

    tampilkanPesanan();
}

// Mengubah jumlah (+ / -) pesanan
function ubahJumlah(index, perubahan) {
    keranjang[index].jumlah += perubahan;

    // Jika jumlah 0 atau kurang, hapus dari keranjang
    if (keranjang[index].jumlah <= 0) {
        keranjang.splice(index, 1);
    }

    tampilkanPesanan();
}

// Menyimpan pilihan radio button kustomisasi (Modul 9 Objek Radio)
function ubahKustom(index, jenis, nilai) {
    if (jenis === "es") {
        keranjang[index].es = nilai;
    } else if (jenis === "gula") {
        keranjang[index].gula = nilai;
    } else if (jenis === "skm") {
        keranjang[index].skm = nilai;
    }
}

// 5. MERENDER 3 SLOT PESANAN & MENGHITUNG TOTAL HARGA
function tampilkanPesanan() {
    let total = 0;

    // Loop 3 slot kotak pesanan (Modul 9)
    for (let i = 0; i < 3; i++) {
        const slot = document.getElementById("slotPesanan" + (i + 1));

        if (i < keranjang.length) {
            let item = keranjang[i];
            let subtotal = item.harga * item.jumlah;
            total += subtotal;

            slot.className = "cart-card";
            slot.innerHTML = `
                <div class="cart-header">
                    <h4>${item.nama}</h4>
                    <span>${formatRupiah(subtotal)}</span>
                </div>
                <div class="custom-title">Kustomisasi</div>
                <div class="custom-grid">
                    <div class="custom-col">
                        <label><input type="radio" name="es${i}" ${item.es === "Normal ice" ? "checked" : ""} onclick="ubahKustom(${i}, 'es', 'Normal ice')"> Normal ice</label>
                        <label><input type="radio" name="es${i}" ${item.es === "Less ice" ? "checked" : ""} onclick="ubahKustom(${i}, 'es', 'Less ice')"> Less ice</label>
                        <label><input type="radio" name="es${i}" ${item.es === "No ice" ? "checked" : ""} onclick="ubahKustom(${i}, 'es', 'No ice')"> No ice</label>
                    </div>
                    <div class="custom-col">
                        <label><input type="radio" name="gula${i}" ${item.gula === "Normal sugar" ? "checked" : ""} onclick="ubahKustom(${i}, 'gula', 'Normal sugar')"> Normal sugar</label>
                        <label><input type="radio" name="gula${i}" ${item.gula === "Less sugar" ? "checked" : ""} onclick="ubahKustom(${i}, 'gula', 'Less sugar')"> Less sugar</label>
                        <label><input type="radio" name="gula${i}" ${item.gula === "No sugar" ? "checked" : ""} onclick="ubahKustom(${i}, 'gula', 'No sugar')"> No sugar</label>
                    </div>
                    <div class="custom-col">
                        <label><input type="radio" name="skm${i}" ${item.skm === "SKM" ? "checked" : ""} onclick="ubahKustom(${i}, 'skm', 'SKM')"> SKM</label>
                        <label><input type="radio" name="skm${i}" ${item.skm === "No SKM" ? "checked" : ""} onclick="ubahKustom(${i}, 'skm', 'No SKM')"> No SKM</label>
                    </div>
                </div>
                <div class="qty-row">
                    <button type="button" class="qty-btn" onclick="ubahJumlah(${i}, -1)">-</button>
                    <span><b>${item.jumlah}</b></span>
                    <button type="button" class="qty-btn" onclick="ubahJumlah(${i}, 1)">+</button>
                </div>
            `;
        } else {
            // Jika slot kosong, tampilkan kotak abu-abu sesuai gambar desain
            slot.className = "cart-card empty-slot";
            slot.innerHTML = "";
        }
    }

    // Update teks Total Harga di DOM (Modul 11)
    document.getElementById("totalHarga").textContent = formatRupiah(total);
}

// 6. PILIH METODE PEMBAYARAN
function pilihMetode(metode) {
    metodeBayar = metode;
    document.getElementById("btnTunai").className = "pay-btn";
    document.getElementById("btnQris").className = "pay-btn";

    if (metode === "Tunai") {
        document.getElementById("btnTunai").className = "pay-btn active";
    } else {
        document.getElementById("btnQris").className = "pay-btn active";
    }
}
// 7. CETAK STRUK (Simpan data ke localStorage & arahkan ke struk.html)
function cetakStruk() {
    const nama = document.getElementById("namaPelanggan").value;
    const noPesanan = document.getElementById("noPesanan").textContent;
    const tanggal = document.getElementById("tanggalPesanan").textContent;
    const total = document.getElementById("totalHarga").textContent;

    if (keranjang.length === 0) {
        alert("Silakan pilih menu jus terlebih dahulu!");
        return;
    }

    if (nama === "") {
        alert("Silakan masukkan nama pelanggan!");
        return;
    }

    // Bungkus semua data transaksi ke dalam satu object
    const dataTransaksi = {
        noPesanan: noPesanan,
        tanggal: tanggal,
        pelanggan: nama,
        metode: metodeBayar,
        items: keranjang,
        total: total
    };

    // Simpan ke localStorage agar bisa dibaca oleh struk.html
    localStorage.setItem("dataStruk", JSON.stringify(dataTransaksi));

    // Pindah halaman ke struk.html
    window.location.href = "struk.html";
}
// Jalankan fungsi pertama kali saat halaman dibuka
tampilkanMenu();
tampilkanPesanan();