<?php
// process_peminjaman.php
require_once 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $id_barang     = $_POST['id_barang'];
    $jumlah_pinjam = intval($_POST['jumlah']);
    $nama_karyawan = trim($_POST['nama_karyawan']); // <--- Menangkap inputan karyawan

    if (empty($id_barang) || empty($jumlah_pinjam) || empty($nama_karyawan)) {
        die("Error: Semua data termasuk Nama Karyawan harus diisi.");
    }

    try {
        $pdo->beginTransaction();

        // 1. Masukkan data ke tabel transaksi pengambilan
        $sql = "INSERT INTO pengambilan (id_barang, nama_karyawan, jumlah, tanggal_pinjam) VALUES (?, ?, ?, NOW())";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$id_barang, $nama_karyawan, $jumlah_pinjam]);

        // 2. Kurangi stok barang di gudang otomatis karena sedang dipinjam
        $sql_reduce = "UPDATE stok_gudang SET jumlah_stok = jumlah_stok - ? WHERE id_barang = ?";
        $stmt_reduce = $pdo->prepare($sql_reduce);
        $stmt_reduce->execute([$jumlah_pinjam, $id_barang]);

        $pdo->commit();
        echo "<script>
                alert('Peminjaman berhasil dicatat atas nama: " . htmlspecialchars($nama_karyawan) . "');
                window.location.href = 'peminjaman.php';
              </script>";

    } catch (PDOException $e) {
        $pdo->rollBack();
        echo "Gagal memproses peminjaman: " . $e->getMessage();
    }
}
?>