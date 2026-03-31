function kirimData() {
    // 1. Ambil data dari semua input HTML
    var nama = document.getElementById("nama").value;
    var nim = document.getElementById("nim").value;
    var angkatan = document.getElementById("angkatan").value;
    var peminatanRaw = document.querySelector('input[name="peminatan"]:checked');
    var tanggal = document.getElementById("tanggal").value;
    var alamat = document.getElementById("alamat").value;

    // 2. Validasi: Cek apakah ada kolom yang kosong
    if (!nama || !nim || !angkatan || !peminatanRaw || !tanggal || !alamat) {
        alert("Mohon lengkapi semua data pendaftaran!");
        return; // Berhenti jika belum lengkap
    }

    // Ambil nilai dari radio button peminatan
    var peminatan = peminatanRaw.value;

    // 3. Jika lengkap, tampilkan notifikasi (alert) dengan data yang diisi
    alert(
        "Pendaftaran Berhasil Disimpan!\n" +
        "------------------------------\n" +
        "Nama      : " + nama + "\n" +
        "NIM       : " + nim + "\n" +
        "Angkatan  : " + angkatan + "\n" +
        "Peminatan : " + peminatan + "\n" +
        "Tanggal   : " + tanggal + "\n" +
        "Alamat    : " + alamat
    );

    // 4. Bersihkan formulir setelah notifikasi muncul
    clearForm();
}

function clearForm() {
    // Kosongkan inputan teks dan textarea
    document.getElementById("nama").value = "";
    document.getElementById("nim").value = "";
    document.getElementById("angkatan").value = "";
    document.getElementById("tanggal").value = "";
    document.getElementById("alamat").value = "";

    // Hapus centang pada radio button
    var radioPeminatan = document.querySelectorAll('input[name="peminatan"]');
    for (var i = 0; i < radioPeminatan.length; i++) {
        radioPeminatan[i].checked = false;
    }
}