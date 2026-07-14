-- Menambahkan kolom nama karyawan penanggung jawab ke tabel stok gudang
ALTER TABLE `stok_gudang` 
ADD COLUMN `karyawan_update` VARCHAR(100) NOT NULL AFTER `jumlah_stok`;

-- Atau jika Anda membuat tabel log aktivitas/riwayat update stok terpisah:
CREATE TABLE IF NOT EXISTS `log_update_stok` (
  `id_log` INT AUTO_INCREMENT PRIMARY KEY,
  `id_barang` INT NOT NULL,
  `stok_sebelumnya` INT NOT NULL,
  `stok_terbaru` INT NOT NULL,
  `karyawan_update` VARCHAR(100) NOT NULL,
  `waktu_update` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;