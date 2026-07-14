<?php
// process_register.php
require_once 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama_lengkap = trim($_POST['nama_lengkap']);
    $username = trim($_POST['username']);
    $email = trim($_POST['email']);
    $password = $_POST['password'];

    // Validasi dasar di sisi server
    if (empty($nama_lengkap) || empty($username) || empty($email) || empty($password)) {
        die("Semua data formulir wajib diisi!");
    }

    // Mengamankan password dengan enkripsi hash (Bcrypt)
    $hashed_password = password_hash($password, PASSWORD_BCRYPT);

    try {
        // Menyiapkan SQL Query menggunakan Prepared Statements untuk mencegah SQL Injection
        $sql = "INSERT INTO users (nama_lengkap, username, email, password) VALUES (?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        
        // Menjalankan query
        $stmt->execute([$nama_lengkap, $username, $email, $hashed_password]);

        // Jika berhasil, arahkan kembali ke form dengan notifikasi sukses
        echo "<script>
                alert('Registrasi akun berhasil! Data Anda tersimpan dengan aman.');
                window.location.href = 'index.php';
              </script>";
              
    } catch (PDOException $e) {
        // Menangani jika ada username atau email kembar yang didaftarkan
        if ($e->getCode() == 23000) {
            echo "<script>
                    alert('Gagal Mendaftar: Username atau Email sudah terdaftar digunakan!');
                    window.history.back();
                  </script>";
        } else {
            echo "Terjadi kesalahan sistem: " . $e->getMessage();
        }
    }
} else {
    // Jika file diakses langsung tanpa method POST, kembalikan ke form
    header("Location: index.php");
    exit();
}
?>