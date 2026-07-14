-- Menambahkan kolom nama_karyawan ke tabel peminjaman
ALTER TABLE `peminjaman` 
ADD COLUMN `nama_karyawan` VARCHAR(100) NOT NULL AFTER `id_barang`;

-- Contoh query saat tombol "Simpan & Update Aktual Stok" ditekan
INSERT INTO log_consumable 
(waktu_timestamp, kode_barang, tipe_aktivitas, qty, pic_admin, pengambil_consumable, keterangan_keperluan) 
VALUES 
(NOW(), 'C-003', 'KELUAR', -50, 'Krisdiyansah (SOC ADMIN)', ?, ?);
-- Parameter 1 (?) diisi oleh nilai dari input "OPSID Pengambilan"
-- Parameter 2 (?) diisi oleh nilai dari input "Keterangan / Alokasi Area"

SELECT 
    waktu_timestamp AS timestamp,
    kode_barang AS kode,
    nama_barang AS nama,
    tipe_aktivitas AS tipe,
    qty,
    pic_admin AS pic,
    pengambil_consumable AS pengambil, -- Ini yang akan masuk ke kolom "Pengambil Consumable"
    keterangan_keperluan AS keterangan  -- Ini yang akan masuk ke kolom "Keterangan / Keperluan"
FROM log_consumable 
ORDER BY waktu_timestamp DESC;