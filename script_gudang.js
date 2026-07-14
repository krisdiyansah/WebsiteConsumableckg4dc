document.getElementById('formUpdateStok').addEventListener('submit', function(event) {
    const karyawan = document.getElementById('karyawan_update').value;
    
    if (karyawan === "") {
        event.preventDefault(); // Batalkan pengiriman form
        alert("Peringatan: Nama karyawan yang memperbarui stok harus diisi!");
    }
});