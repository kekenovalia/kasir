var slideSekarang = 1;
var kotakPerSlide = 5;

tampilkanSlide(slideSekarang);

function tampilkanSlide(nomorSlide) {
    var semuaKotak = document.getElementsByClassName("tabel-baris");
    var totalKotak = semuaKotak.length;
    var totalSlide = Math.ceil(totalKotak / kotakPerSlide);

    var indeksAwal = (nomorSlide - 1) * kotakPerSlide;
    var indeksAkhir = indeksAwal + kotakPerSlide;

    for (var i = 0; i < totalKotak; i++) {
        if (i >= indeksAwal && i < indeksAkhir) {
            semuaKotak[i].style.display = "table";
        } else {
            semuaKotak[i].style.display = "none";
        }
    }

    document.getElementById("infoSlide").textContent = "Slide " + nomorSlide + " dari " + totalSlide;
}

function gantiSlide(arah) {
    var semuaKotak = document.getElementsByClassName("tabel-baris");
    var totalSlide = Math.ceil(semuaKotak.length / kotakPerSlide);
    var slideTujuan = slideSekarang + arah;

    if (slideTujuan >= 1 && slideTujuan <= totalSlide) {
        slideSekarang = slideTujuan;
        tampilkanSlide(slideSekarang);
    } else {
        if (slideTujuan < 1) {
            alert("Anda sudah berada di slide pertama.");
        } else {
            alert("Tidak ada slide berikutnya.");
        }
    }
}

function tombolKembali() {
    alert("Kembali ke halaman sebelumnya");
}

function pindahMenu(namaMenu) {
    if (namaMenu == "Menu") {
        alert("Membuka halaman Menu");
    } else if (namaMenu == "Profil") {
        alert("Membuka halaman Profil");
    }
}

function filterLaporan() {
    var tanggal = document.getElementById("inputTanggal").value;
    var daftarBaris = document.getElementById("daftarBaris");
    var totalTeks = document.getElementById("totalPendapatan");

    if (tanggal == "20/09/2026" || tanggal == "") {
        daftarBaris.style.display = "block";
        totalTeks.textContent = "13.000";
    } else {
        daftarBaris.style.display = "none";
        totalTeks.textContent = "0";
    }
}