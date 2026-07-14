<?php
// process_update_stok.php
require_once 'config.php'; // Menggunakan koneksi PDO yang sudah dibuat sebelumnya

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $id_barang = $_POST['id_barang'];
    $stok_baru = intval($_POST['jumlah_stok']);
    $karyawan   = trim($_POST['karyawan_update']); // Menerima input nama karyawan

    if (empty($id_barang) || empty($stok_baru) || empty($karyawan)) {
        die("Semua data update stok termasuk nama karyawan wajib diisi!");
    }

    try {
        // Mulai transaksi database agar perubahan aman
        $pdo->beginTransaction();

        // 1. Update jumlah stok di tabel barang utama beserta nama karyawan yang mengubahnya
        $sql_update = "UPDATE stok_gudang SET jumlah_stok = ?, karyawan_update = ? WHERE id_barang = ?";
        $stmt_update = $pdo->prepare($sql_update);
        $stmt_update->execute([$stok_baru, $karyawan, $id_barang]);

        // 2. (Opsional) Catat riwayat perubahan ke tabel log biar jejak history-nya tidak hilang
        $sql_log = "INSERT INTO log_update_stok (id_barang, stok_terbaru, karyawan_update) VALUES (?, ?, ?)";
        $stmt_log = $pdo->prepare($sql_log);
        $stmt_log->execute([$id_barang, $stok_baru, $karyawan]);

        // Commit perubahan
        $pdo->commit();

        echo "<script>
                alert('Stok gudang berhasil diperbarui oleh " . htmlspecialchars($karyawan) . "!');
                window.location.href = 'gudang.php';
              </script>";

    } catch (PDOException $e) {
        $pdo->rollBack(); // Batalkan jika terjadi error database
        echo "Gagal memperbarui data stok gudang: " . $e->getMessage();
    }
} else {
    header("Location: gudang.php");
    exit();
}
?>